import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  CameraPreset,
  EmoteType,
  ExploreObjective,
  LookTarget,
  PlayableCharacter,
  VirtualControlState,
} from '../types/game';
import {
  createAdibaRig,
  createItachiRig,
  updateCharacterAnimation,
} from '../three/characters';
import { createVoxelTextures } from '../three/textures';
import { createMeadowWorld, groundHeightAt } from '../three/world';

export interface SceneControlProps {
  started: boolean;
  beatId: string;
  selectedCharacter: PlayableCharacter;
  timePhase: number;
  cameraPreset: CameraPreset;
  resetCameraSignal: number;
  itachiTarget?: [number, number];
  adibaTarget?: [number, number];
  itachiFace?: LookTarget;
  adibaFace?: LookTarget;
  heldTulip: boolean;
  vestGiven: boolean;
  exploreObjective?: ExploreObjective;
  freeRoam: boolean;
  activeEmote: { id: number; target: 'itachi' | 'adiba'; emote: EmoteType; heartBurst?: boolean } | null;
  virtualInputRef: React.MutableRefObject<VirtualControlState>;
  onObjectiveReached: (objectiveId: string) => void;
  onFootstep: () => void;
}

const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _groundHit = new THREE.Vector3();

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from + Math.PI) % (Math.PI * 2);
  if (diff < 0) diff += Math.PI * 2;
  return diff - Math.PI;
}

export const MeadowViewport: React.FC<SceneControlProps> = ({
  started,
  beatId,
  selectedCharacter,
  timePhase,
  cameraPreset,
  resetCameraSignal,
  itachiTarget,
  adibaTarget,
  itachiFace = 'camera',
  adibaFace = 'camera',
  heldTulip,
  vestGiven,
  exploreObjective,
  freeRoam,
  activeEmote,
  virtualInputRef,
  onObjectiveReached,
  onFootstep,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const stateRef = useRef({
    started,
    beatId,
    selectedCharacter,
    timePhase,
    cameraPreset,
    itachiTarget: itachiTarget ?? ([0.95, 0.2] as [number, number]),
    adibaTarget: adibaTarget ?? ([-0.95, 0.2] as [number, number]),
    itachiFace,
    adibaFace,
    heldTulip,
    vestGiven,
    exploreObjective,
    freeRoam,
    onObjectiveReached,
    onFootstep,
    virtualInputRef,
    clickMoveTarget: null as [number, number] | null,
    objectiveTriggeredId: '' as string,
    lastEmoteId: 0,
    pendingEmote: null as { target: 'itachi' | 'adiba'; emote: EmoteType; heartBurst?: boolean } | null,
    userCameraOverride: false,
    userMovedInBeat: false,
    lastPreset: cameraPreset,
    lastResetSignal: resetCameraSignal,
    lastBeatId: beatId,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.started = started;
    s.selectedCharacter = selectedCharacter;
    s.timePhase = timePhase;

    if (s.lastBeatId !== beatId) {
      s.lastBeatId = beatId;
      s.beatId = beatId;
      s.userMovedInBeat = false;
    }

    if (s.lastPreset !== cameraPreset || s.lastResetSignal !== resetCameraSignal) {
      s.userCameraOverride = false;
      if (s.lastResetSignal !== resetCameraSignal) {
        s.userMovedInBeat = false;
      }
      s.lastPreset = cameraPreset;
      s.lastResetSignal = resetCameraSignal;
    }

    s.cameraPreset = cameraPreset;
    if (itachiTarget) {
      s.itachiTarget = itachiTarget;
      if (selectedCharacter === 'itachi') s.clickMoveTarget = null;
    }
    if (adibaTarget) {
      s.adibaTarget = adibaTarget;
      if (selectedCharacter === 'adiba') s.clickMoveTarget = null;
    }
    s.itachiFace = itachiFace;
    s.adibaFace = adibaFace;
    s.heldTulip = heldTulip;
    s.vestGiven = vestGiven;
    s.exploreObjective = exploreObjective;
    s.freeRoam = freeRoam;
    s.onObjectiveReached = onObjectiveReached;
    s.onFootstep = onFootstep;
    s.virtualInputRef = virtualInputRef;
    if (!exploreObjective) {
      s.objectiveTriggeredId = '';
    }
  }, [
    started,
    beatId,
    selectedCharacter,
    timePhase,
    cameraPreset,
    resetCameraSignal,
    itachiTarget,
    adibaTarget,
    itachiFace,
    adibaFace,
    heldTulip,
    vestGiven,
    exploreObjective,
    freeRoam,
    onObjectiveReached,
    onFootstep,
  ]);

  useEffect(() => {
    if (activeEmote && activeEmote.id !== stateRef.current.lastEmoteId) {
      stateRef.current.lastEmoteId = activeEmote.id;
      stateRef.current.pendingEmote = {
        target: activeEmote.target,
        emote: activeEmote.emote,
        heartBurst: activeEmote.heartBurst,
      };
    }
  }, [activeEmote]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#8ecae6');
    scene.fog = new THREE.FogExp2('#8ecae6', 0.014);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.45;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120,
    );
    camera.position.set(0, 2.5, 5.8);

    // Movable / Orbitable 3D Camera (OrbitControls)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 17.5;
    controls.target.set(0, 1.3, 0.2);
    controls.update();

    const onControlStart = () => {
      stateRef.current.userCameraOverride = true;
    };
    controls.addEventListener('start', onControlStart);

    const textures = createVoxelTextures(renderer.capabilities.getMaxAnisotropy());
    const world = createMeadowWorld(scene, textures, isSoftwareGl);

    const itachi = createItachiRig(textures);
    itachi.root.position.set(0.95, 0, 0.2);
    scene.add(itachi.root);

    const adiba = createAdibaRig(textures);
    adiba.root.position.set(-0.95, 0, 0.2);
    scene.add(adiba.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Keyboard & Click-vs-Drag Input
    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (
        stateRef.current.started &&
        (e.code === 'Space' ||
          e.code === 'ArrowUp' ||
          e.code === 'ArrowDown' ||
          e.code === 'ArrowLeft' ||
          e.code === 'ArrowRight')
      ) {
        e.preventDefault();
      }
      keys[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    const onWindowBlur = () => {
      for (const k of Object.keys(keys)) {
        keys[k] = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);

    const raycaster = new THREE.Raycaster();
    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.exploreObjective && !s.freeRoam) return;
      if (e.button !== 0) return;
      // Only walk if it was a quick click (< 6px drag), so camera orbiting never triggers walking
      if (Math.hypot(e.clientX - downX, e.clientY - downY) >= 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      if (raycaster.ray.intersectPlane(_groundPlane, _groundHit)) {
        const clampedX = THREE.MathUtils.clamp(_groundHit.x, -13.6, 9.6);
        const clampedZ = THREE.MathUtils.clamp(_groundHit.z, -8.0, 9.0);
        s.clickMoveTarget = [clampedX, clampedZ];
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let smoothTimePhase = stateRef.current.timePhase;
    let itachiYaw = 0;
    let adibaYaw = 0;
    let footstepAccum = 0;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function resolveCollisions(x: number, z: number): [number, number] {
      // Allow walking onto the wooden dock (-13.6 to -10.5, z in [-2.2, -0.6])
      const onDock = z >= -2.2 && z <= -0.6 && x <= -10.0;
      let nx = THREE.MathUtils.clamp(x, onDock ? -13.6 : -10.8, 9.6);
      let nz = THREE.MathUtils.clamp(z, -8.2, 9.2);
      for (const obs of world.obstacles) {
        const dx = nx - obs.x;
        const dz = nz - obs.z;
        const dist = Math.hypot(dx, dz);
        if (dist < obs.radius && dist > 0.0001) {
          const push = (obs.radius - dist) / dist;
          nx += dx * push;
          nz += dz * push;
        }
      }
      return [nx, nz];
    }

    function computeLookYaw(
      fromX: number,
      fromZ: number,
      face: LookTarget,
      otherX: number,
      otherZ: number,
    ): number {
      if (face === 'adiba' || face === 'itachi') {
        return Math.atan2(otherX - fromX, otherZ - fromZ);
      }
      if (face === 'fire') {
        return Math.atan2(2.5 - fromX, 4.5 - fromZ);
      }
      if (face === 'tulip') {
        return Math.atan2(-4.2 - fromX, -3.2 - fromZ);
      }
      if (face === 'water') {
        return -Math.PI / 2;
      }
      if (face === 'sky') {
        return 0.2;
      }
      return 0;
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      if (s.pendingEmote) {
        const targetRig = s.pendingEmote.target === 'itachi' ? itachi : adiba;
        targetRig.emote = s.pendingEmote.emote;
        targetRig.emoteTimer = s.pendingEmote.emote === 'embrace' ? 6.0 : 2.2;
        if (s.pendingEmote.heartBurst) {
          world.spawnHeartBurst(
            targetRig.root.position.x,
            targetRig.root.position.y + 2.0,
            targetRig.root.position.z,
            9,
          );
        }
        s.pendingEmote = null;
      }

      smoothTimePhase = THREE.MathUtils.damp(smoothTimePhase, s.timePhase, 2.2, dt);
      world.updateAtmosphere(smoothTimePhase, elapsed, dt);

      if (itachi.heldTulip) itachi.heldTulip.visible = s.heldTulip;
      if (itachi.vestOverlay) itachi.vestOverlay.visible = !s.vestGiven;
      if (adiba.borrowedVest) adiba.borrowedVest.visible = s.vestGiven;

      const playerRig = s.selectedCharacter === 'itachi' ? itachi : adiba;
      const partnerRig = s.selectedCharacter === 'itachi' ? adiba : itachi;
      const playerScriptTarget = s.selectedCharacter === 'itachi' ? s.itachiTarget : s.adibaTarget;
      const partnerScriptTarget = s.selectedCharacter === 'itachi' ? s.adibaTarget : s.itachiTarget;
      const playerFace = s.selectedCharacter === 'itachi' ? s.itachiFace : s.adibaFace;
      const partnerFace = s.selectedCharacter === 'itachi' ? s.adibaFace : s.itachiFace;

      let playerMoving = false;
      let partnerMoving = false;
      const vInput = s.virtualInputRef.current;
      const isCrouching = s.started && (Boolean(keys['ShiftLeft']) || vInput.crouch);

      // Jump physics (Spacebar or Touch Jump always jumps during gameplay)
      if (s.started && (keys['Space'] || vInput.jump) && playerRig.jumpY <= 0.001) {
        playerRig.jumpVelY = 6.2;
        s.onFootstep();
      }
      if (playerRig.jumpY > 0 || playerRig.jumpVelY !== 0) {
        playerRig.jumpVelY -= 19.5 * dt;
        playerRig.jumpY += playerRig.jumpVelY * dt;
        if (playerRig.jumpY <= 0) {
          playerRig.jumpY = 0;
          playerRig.jumpVelY = 0;
          s.onFootstep();
        }
      }

      const px = playerRig.root.position.x;
      const pz = playerRig.root.position.z;

      // Camera-relative directions:
      // W = samne (camera forward), S = piche (camera backward),
      // A = bame (camera left), D = dane (camera right)
      _camForward.set(
        controls.target.x - camera.position.x,
        0,
        controls.target.z - camera.position.z,
      );
      if (_camForward.lengthSq() < 0.0001) {
        _camForward.set(0, 0, -1);
      } else {
        _camForward.normalize();
      }
      _camRight.set(-_camForward.z, 0, _camForward.x);

      let fwdInput = 0;
      let rightInput = 0;
      if (s.started) {
        if (keys['KeyW'] || keys['ArrowUp']) fwdInput += 1;
        if (keys['KeyS'] || keys['ArrowDown']) fwdInput -= 1;
        if (keys['KeyA'] || keys['ArrowLeft']) rightInput -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) rightInput += 1;
        fwdInput = THREE.MathUtils.clamp(fwdInput + vInput.fwd, -1, 1);
        rightInput = THREE.MathUtils.clamp(rightInput + vInput.right, -1, 1);
      }

      const hasKeyboardMove = fwdInput !== 0 || rightInput !== 0;
      if (hasKeyboardMove) {
        s.clickMoveTarget = null;
        if (!s.exploreObjective && !s.freeRoam) {
          s.userMovedInBeat = true;
        }
        const rawX = _camForward.x * fwdInput + _camRight.x * rightInput;
        const rawZ = _camForward.z * fwdInput + _camRight.z * rightInput;
        const len = Math.hypot(rawX, rawZ) || 1;
        const speed = isCrouching ? 2.1 : 3.9;
        const [nx, nz] = resolveCollisions(
          px + (rawX / len) * speed * dt,
          pz + (rawZ / len) * speed * dt,
        );
        playerRig.root.position.set(nx, groundHeightAt(nx, nz) + playerRig.jumpY, nz);
        const moveYaw = Math.atan2(rawX, rawZ);
        if (s.selectedCharacter === 'itachi') {
          itachiYaw += shortestAngleDiff(itachiYaw, moveYaw) * Math.min(1, dt * 10);
        } else {
          adibaYaw += shortestAngleDiff(adibaYaw, moveYaw) * Math.min(1, dt * 10);
        }
        if (s.userCameraOverride || s.userMovedInBeat) {
          const shiftX = nx - px;
          const shiftZ = nz - pz;
          camera.position.x += shiftX;
          camera.position.z += shiftZ;
          controls.target.x += shiftX;
          controls.target.z += shiftZ;
        }
        playerMoving = true;
      } else if ((s.exploreObjective || s.freeRoam) && s.clickMoveTarget) {
        const dx = s.clickMoveTarget[0] - px;
        const dz = s.clickMoveTarget[1] - pz;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.18) {
          const speed = isCrouching ? 2.1 : 3.9;
          const step = Math.min(dist, speed * dt);
          const [nx, nz] = resolveCollisions(
            px + (dx / dist) * step,
            pz + (dz / dist) * step,
          );
          playerRig.root.position.set(nx, groundHeightAt(nx, nz) + playerRig.jumpY, nz);
          const moveYaw = Math.atan2(dx, dz);
          if (s.selectedCharacter === 'itachi') {
            itachiYaw += shortestAngleDiff(itachiYaw, moveYaw) * Math.min(1, dt * 10);
          } else {
            adibaYaw += shortestAngleDiff(adibaYaw, moveYaw) * Math.min(1, dt * 10);
          }
          if (s.userCameraOverride) {
            const shiftX = nx - px;
            const shiftZ = nz - pz;
            camera.position.x += shiftX;
            camera.position.z += shiftZ;
            controls.target.x += shiftX;
            controls.target.z += shiftZ;
          }
          playerMoving = true;
        } else {
          s.clickMoveTarget = null;
          playerRig.root.position.y = groundHeightAt(px, pz) + playerRig.jumpY;
        }
      } else if (!s.exploreObjective && !s.freeRoam && !s.userMovedInBeat) {
        const dx = playerScriptTarget[0] - px;
        const dz = playerScriptTarget[1] - pz;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.08) {
          const step = Math.min(dist, 2.8 * dt);
          const nx = px + (dx / dist) * step;
          const nz = pz + (dz / dist) * step;
          playerRig.root.position.set(nx, groundHeightAt(nx, nz) + playerRig.jumpY, nz);
          const moveYaw = Math.atan2(dx, dz);
          if (s.selectedCharacter === 'itachi') {
            itachiYaw += shortestAngleDiff(itachiYaw, moveYaw) * Math.min(1, dt * 10);
          } else {
            adibaYaw += shortestAngleDiff(adibaYaw, moveYaw) * Math.min(1, dt * 10);
          }
          playerMoving = true;
        } else {
          playerRig.root.position.y = groundHeightAt(px, pz) + playerRig.jumpY;
          const goalYaw = computeLookYaw(
            px,
            pz,
            playerFace,
            partnerRig.root.position.x,
            partnerRig.root.position.z,
          );
          if (s.selectedCharacter === 'itachi') {
            itachiYaw += shortestAngleDiff(itachiYaw, goalYaw) * Math.min(1, dt * 6);
          } else {
            adibaYaw += shortestAngleDiff(adibaYaw, goalYaw) * Math.min(1, dt * 6);
          }
        }
      } else {
        playerRig.root.position.y = groundHeightAt(px, pz) + playerRig.jumpY;
      }

      if (playerMoving && playerRig.jumpY <= 0.02) {
        footstepAccum += dt;
        if (footstepAccum >= (isCrouching ? 0.5 : 0.34)) {
          footstepAccum = 0;
          s.onFootstep();
        }
      }

      // Partner movement (in freeRoam, gently follows player at a sweet 1.5m distance!)
      const ptx = partnerRig.root.position.x;
      const ptz = partnerRig.root.position.z;
      const goalX = s.freeRoam ? playerRig.root.position.x - 1.35 : partnerScriptTarget[0];
      const goalZ = s.freeRoam ? playerRig.root.position.z - 0.3 : partnerScriptTarget[1];
      const pdx = goalX - ptx;
      const pdz = goalZ - ptz;
      const pdist = Math.hypot(pdx, pdz);
      if (pdist > (s.freeRoam ? 0.55 : 0.08)) {
        const step = Math.min(pdist, 2.8 * dt);
        const nx = ptx + (pdx / pdist) * step;
        const nz = ptz + (pdz / pdist) * step;
        partnerRig.root.position.set(nx, groundHeightAt(nx, nz), nz);
        const moveYaw = Math.atan2(pdx, pdz);
        if (s.selectedCharacter === 'itachi') {
          adibaYaw += shortestAngleDiff(adibaYaw, moveYaw) * Math.min(1, dt * 10);
        } else {
          itachiYaw += shortestAngleDiff(itachiYaw, moveYaw) * Math.min(1, dt * 10);
        }
        partnerMoving = true;
      } else {
        const goalYaw = computeLookYaw(
          ptx,
          ptz,
          s.freeRoam ? 'itachi' : partnerFace,
          playerRig.root.position.x,
          playerRig.root.position.z,
        );
        if (s.selectedCharacter === 'itachi') {
          adibaYaw += shortestAngleDiff(adibaYaw, goalYaw) * Math.min(1, dt * 6);
        } else {
          itachiYaw += shortestAngleDiff(itachiYaw, goalYaw) * Math.min(1, dt * 6);
        }
      }

      itachi.root.rotation.y = itachiYaw;
      adiba.root.rotation.y = adibaYaw;

      const iHeadPitch = s.itachiFace === 'sky' ? -0.35 : 0;
      const aHeadPitch = s.adibaFace === 'sky' ? -0.35 : 0;
      updateCharacterAnimation(
        itachi,
        dt,
        elapsed,
        s.selectedCharacter === 'itachi' ? playerMoving : partnerMoving,
        0,
        iHeadPitch,
        s.selectedCharacter === 'itachi' ? isCrouching : false,
        s.selectedCharacter === 'itachi' ? playerRig.jumpY : 0,
      );
      updateCharacterAnimation(
        adiba,
        dt,
        elapsed,
        s.selectedCharacter === 'adiba' ? playerMoving : partnerMoving,
        0,
        aHeadPitch,
        s.selectedCharacter === 'adiba' ? isCrouching : false,
        s.selectedCharacter === 'adiba' ? playerRig.jumpY : 0,
      );

      // Objective beacon & proximity check
      if (s.exploreObjective) {
        world.objectiveBeacon.visible = true;
        world.objectiveBeacon.position.set(
          s.exploreObjective.x,
          groundHeightAt(s.exploreObjective.x, s.exploreObjective.z),
          s.exploreObjective.z,
        );
        const distToObj = Math.hypot(
          playerRig.root.position.x - s.exploreObjective.x,
          playerRig.root.position.z - s.exploreObjective.z,
        );
        if (
          distToObj <= s.exploreObjective.radius &&
          s.objectiveTriggeredId !== s.exploreObjective.id
        ) {
          s.objectiveTriggeredId = s.exploreObjective.id;
          s.clickMoveTarget = null;
          s.onObjectiveReached(s.exploreObjective.id);
        }
      } else {
        world.objectiveBeacon.visible = false;
      }

      // Camera Preset Framing (automatically yields to OrbitControls whenever user drags/zooms!)
      const midX = (itachi.root.position.x + adiba.root.position.x) * 0.5;
      const midZ = (itachi.root.position.z + adiba.root.position.z) * 0.5;

      switch (s.cameraPreset) {
        case 'meadow_wide':
          _camGoal.set(midX, 2.35, midZ + 5.6);
          _lookGoal.set(midX, 1.3, midZ);
          break;
        case 'side_by_side':
          _camGoal.set(midX + 0.4, 1.75, midZ + 3.8);
          _lookGoal.set(midX, 1.25, midZ);
          break;
        case 'itachi_closeup':
          _camGoal.set(itachi.root.position.x + 1.25, 1.65, itachi.root.position.z + 2.45);
          _lookGoal.set(itachi.root.position.x, 1.42, itachi.root.position.z);
          break;
        case 'adiba_closeup':
          _camGoal.set(adiba.root.position.x - 1.25, 1.68, adiba.root.position.z + 2.5);
          _lookGoal.set(adiba.root.position.x, 1.42, adiba.root.position.z);
          break;
        case 'picnic_warm':
          _camGoal.set(5.8, 2.25, 5.4);
          _lookGoal.set(5.8, 1.15, 1.8);
          break;
        case 'dock_sunset':
          _camGoal.set(-5.8, 2.4, 4.6);
          _lookGoal.set(-10.8, 1.1, -0.5);
          break;
        case 'campfire_night':
          _camGoal.set(2.5, 2.2, 8.2);
          _lookGoal.set(2.5, 1.15, 3.8);
          break;
        case 'starlight_climax':
          _camGoal.set(2.5, 1.85, 7.1);
          _lookGoal.set(2.5, 1.35, 3.6);
          break;
        case 'happy_embrace':
          _camGoal.set(2.5, 1.68, 6.0);
          _lookGoal.set(2.5, 1.35, 3.6);
          break;
        case 'free_follow':
        default:
          _camGoal.set(
            playerRig.root.position.x + 0.6,
            4.3,
            playerRig.root.position.z + 6.4,
          );
          _lookGoal.set(playerRig.root.position.x, 1.15, playerRig.root.position.z);
          break;
      }

      if (!s.userCameraOverride && !s.userMovedInBeat) {
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _lookGoal.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _lookGoal.y, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _lookGoal.z, 4.5, dt);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 3.8, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 3.8, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 3.8, dt);
      } else if (s.cameraPreset === 'free_follow' || s.userMovedInBeat) {
        // Keep orbit target following the moving player
        controls.target.x = THREE.MathUtils.damp(controls.target.x, playerRig.root.position.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, 1.15 + playerRig.jumpY * 0.4, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, playerRig.root.position.z, 4.5, dt);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      itachi.dispose();
      adiba.dispose();
      world.dispose();
      textures.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full touch-none">
      <div ref={mountRef} className="w-full h-full touch-none cursor-grab active:cursor-grabbing" />
      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95 p-6 text-center z-20">
          <p className="font-display text-xl font-semibold text-amber-300">
            3D Viewport Paused
          </p>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Graphics context was interrupted. Reload the page to restore the 3D tulip meadow.
          </p>
        </div>
      )}
    </div>
  );
};
