import * as THREE from 'three';
import { VoxelTextureSet } from './textures';

export interface ObstacleCollider {
  x: number;
  z: number;
  radius: number;
}

export interface HeartParticle {
  mesh: THREE.Mesh;
  active: boolean;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  vz: number;
}

export interface MeadowWorld {
  group: THREE.Group;
  obstacles: ObstacleCollider[];
  sunLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  rimLight: THREE.DirectionalLight;
  campLight: THREE.PointLight;
  lanternLights: THREE.PointLight[];
  clouds: THREE.Group[];
  bees: THREE.Group[];
  rabbit: THREE.Group;
  fireFlames: THREE.Mesh[];
  fireflies: THREE.Points;
  petals: THREE.Points;
  stars: THREE.Points;
  objectiveBeacon: THREE.Group;
  waterMesh: THREE.Mesh;
  spawnHeartBurst: (x: number, y: number, z: number, count?: number) => void;
  updateAtmosphere: (timePhase: number, elapsed: number, dt: number) => void;
  dispose: () => void;
}

export function groundHeightAt(x: number, z: number): number {
  // Wooden dock extends over the water edge at (-11 to -13.6, z around -1.4)
  if (x <= -10.5 && x >= -14.0 && z >= -2.4 && z <= -0.4) {
    return 0.18;
  }
  if (x < -12.5) return -0.7;
  if (x > 11.5 && z < -2) return 2.0;
  if (x > 10.5 || z < -9.5) return 1.0;
  return 0;
}

const _daySky = new THREE.Color('#8ecae6');
const _sunsetSky = new THREE.Color('#f4a261');
const _nightSky = new THREE.Color('#0f172a');

const _daySun = new THREE.Color('#fff5d6');
const _sunsetSun = new THREE.Color('#ff8c42');
const _nightMoon = new THREE.Color('#a5b4fc');

const _dayHemiSky = new THREE.Color('#9be0ff');
const _sunsetHemiSky = new THREE.Color('#fbcfe8');
const _nightHemiSky = new THREE.Color('#312e81');

const _dayHemiGround = new THREE.Color('#3f6212');
const _sunsetHemiGround = new THREE.Color('#451a03');
const _nightHemiGround = new THREE.Color('#090d16');

const _tempSky = new THREE.Color();
const _tempSun = new THREE.Color();
const _tempHemiSky = new THREE.Color();
const _tempHemiGround = new THREE.Color();

function createVoxelHeartGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.08);
  shape.bezierCurveTo(0, 0.14, -0.1, 0.18, -0.14, 0.1);
  shape.bezierCurveTo(-0.18, 0.02, -0.06, -0.08, 0, -0.15);
  shape.bezierCurveTo(0.06, -0.08, 0.18, 0.02, 0.14, 0.1);
  shape.bezierCurveTo(0.1, 0.18, 0, 0.14, 0, 0.08);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  });
  geo.center();
  return geo;
}

export function createMeadowWorld(
  scene: THREE.Scene,
  textures: VoxelTextureSet,
  isSoftwareGl: boolean,
): MeadowWorld {
  const disposables: Array<{ dispose: () => void }> = [];
  const reg = <T extends { dispose: () => void }>(d: T): T => {
    disposables.push(d);
    return d;
  };

  const group = new THREE.Group();
  const obstacles: ObstacleCollider[] = [];
  const lanternLights: THREE.PointLight[] = [];

  // Lighting Rig
  const sunLight = new THREE.DirectionalLight(0xfff5d6, 1.85);
  sunLight.position.set(16, 24, 14);
  sunLight.castShadow = !isSoftwareGl;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 65;
  sunLight.shadow.camera.left = -18;
  sunLight.shadow.camera.right = 18;
  sunLight.shadow.camera.top = 18;
  sunLight.shadow.camera.bottom = -18;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.02;
  group.add(sunLight);
  group.add(sunLight.target);

  const hemiLight = new THREE.HemisphereLight(0x9be0ff, 0x3f6212, 0.85);
  group.add(hemiLight);

  const rimLight = new THREE.DirectionalLight(0xfde68a, 0.45);
  rimLight.position.set(-14, 10, -16);
  group.add(rimLight);

  const campLight = new THREE.PointLight(0xff9233, 0, 14, 1.6);
  campLight.position.set(2.5, 0.9, 4.5);
  group.add(campLight);

  // Extended Meadow Floor
  const grassTexTiled = textures.grassTop.clone();
  grassTexTiled.wrapS = THREE.RepeatWrapping;
  grassTexTiled.wrapT = THREE.RepeatWrapping;
  grassTexTiled.repeat.set(42, 42);
  grassTexTiled.needsUpdate = true;
  reg(grassTexTiled);

  const groundGeo = reg(new THREE.PlaneGeometry(76, 76));
  const groundMat = reg(
    new THREE.MeshStandardMaterial({
      map: grassTexTiled,
      roughness: 0.94,
      metalness: 0.0,
    }),
  );
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // Shimmering Stream on the Left
  const waterGeo = reg(new THREE.PlaneGeometry(24, 76));
  const waterMat = reg(
    new THREE.MeshStandardMaterial({
      map: textures.water,
      roughness: 0.18,
      metalness: 0.15,
      transparent: true,
      opacity: 0.9,
    }),
  );
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(-24.5, 0.03, 0);
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  const bankGeo = reg(new THREE.BoxGeometry(1.2, 0.35, 76));
  const bankMat = reg(new THREE.MeshStandardMaterial({ map: textures.dirt, roughness: 0.95 }));
  const bankMesh = new THREE.Mesh(bankGeo, bankMat);
  bankMesh.position.set(-12.2, 0.02, 0);
  bankMesh.receiveShadow = true;
  group.add(bankMesh);

  // Terraced Voxel Hills
  const hillBlockGeo = reg(new THREE.BoxGeometry(1, 1, 1));
  const hillMats = [
    reg(new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.92 })),
    reg(new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.92 })),
    reg(new THREE.MeshStandardMaterial({ map: textures.grassTop, roughness: 0.94 })),
    reg(new THREE.MeshStandardMaterial({ map: textures.dirt, roughness: 0.96 })),
    reg(new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.92 })),
    reg(new THREE.MeshStandardMaterial({ map: textures.grassSide, roughness: 0.92 })),
  ];

  const hillPositions: Array<[number, number, number]> = [];
  for (let x = -11; x <= 20; x++) {
    for (let z = -20; z <= 14; z++) {
      if (x > 10.5 || z < -9.5) {
        hillPositions.push([x, 0.5, z]);
        if (x > 12.5 && z < -2) {
          hillPositions.push([x, 1.5, z]);
        }
      }
    }
  }
  const hillInstanced = new THREE.InstancedMesh(hillBlockGeo, hillMats, hillPositions.length);
  hillInstanced.receiveShadow = true;
  hillInstanced.castShadow = !isSoftwareGl;
  const dummy = new THREE.Object3D();
  hillPositions.forEach(([x, y, z], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    hillInstanced.setMatrixAt(i, dummy.matrix);
  });
  hillInstanced.computeBoundingSphere();
  group.add(hillInstanced);

  // ==========================================================
  // TREES (Birch & Oak Groves)
  // ==========================================================
  const birchMat = reg(new THREE.MeshStandardMaterial({ map: textures.birchBark, roughness: 0.85 }));
  const oakMat = reg(new THREE.MeshStandardMaterial({ map: textures.oakBark, roughness: 0.9 }));
  const leafMat = reg(new THREE.MeshStandardMaterial({ map: textures.leaves, roughness: 0.88 }));
  const trunkGeo = reg(new THREE.BoxGeometry(0.85, 1, 0.85));
  const leafCubeGeo = reg(new THREE.BoxGeometry(1, 1, 1));

  const treeSpecs: Array<{ x: number; z: number; kind: 'birch' | 'oak'; h: number; blockWalk?: boolean }> = [
    { x: 9.2, z: 4.5, kind: 'birch', h: 5.2, blockWalk: true },
    { x: 11.8, z: -4.2, kind: 'birch', h: 5.6, blockWalk: true },
    { x: 8.6, z: -7.5, kind: 'oak', h: 4.5, blockWalk: true },
    { x: 4.2, z: -8.6, kind: 'oak', h: 4.8, blockWalk: true },
    { x: -1.5, z: -8.8, kind: 'oak', h: 4.6, blockWalk: true },
    { x: -6.2, z: -7.8, kind: 'birch', h: 5.4, blockWalk: true },
    { x: -9.8, z: -5.2, kind: 'oak', h: 4.7, blockWalk: true },
    { x: 14.5, z: 1.5, kind: 'birch', h: 5.5 },
    { x: 13.5, z: 8.2, kind: 'oak', h: 5.0 },
    { x: 16.0, z: -10.5, kind: 'birch', h: 5.8 },
    { x: 10.0, z: -14.2, kind: 'oak', h: 5.2 },
    { x: 2.5, z: -14.5, kind: 'birch', h: 5.6 },
    { x: -5.0, z: -13.8, kind: 'oak', h: 5.0 },
    { x: -11.5, z: -12.0, kind: 'birch', h: 5.4 },
    { x: 7.5, z: 10.5, kind: 'oak', h: 4.9, blockWalk: true },
    { x: -7.2, z: 10.2, kind: 'birch', h: 5.1, blockWalk: true },
  ];

  treeSpecs.forEach((spec) => {
    const baseH = groundHeightAt(spec.x, spec.z);
    const tree = new THREE.Group();
    tree.position.set(spec.x, baseH, spec.z);

    const trunk = new THREE.Mesh(trunkGeo, spec.kind === 'birch' ? birchMat : oakMat);
    trunk.scale.set(1, spec.h, 1);
    trunk.position.y = spec.h / 2;
    trunk.castShadow = true;
    trunk.receiveShadow = true;

    const canopyBottom = new THREE.Mesh(leafCubeGeo, leafMat);
    canopyBottom.scale.set(3.4, 1.4, 3.4);
    canopyBottom.position.y = spec.h - 0.3;
    canopyBottom.castShadow = true;
    canopyBottom.receiveShadow = true;

    const canopyMid = new THREE.Mesh(leafCubeGeo, leafMat);
    canopyMid.scale.set(2.4, 1.2, 2.4);
    canopyMid.position.y = spec.h + 0.9;
    canopyMid.castShadow = true;

    const canopyTop = new THREE.Mesh(leafCubeGeo, leafMat);
    canopyTop.scale.set(1.3, 0.8, 1.3);
    canopyTop.position.y = spec.h + 1.85;
    canopyTop.castShadow = true;

    tree.add(trunk, canopyBottom, canopyMid, canopyTop);
    group.add(tree);

    if (spec.blockWalk) {
      obstacles.push({ x: spec.x, z: spec.z, radius: 0.95 });
    }
  });

  // ==========================================================
  // WOODEN STREAM DOCK + HANGING LANTERN (Midday & Sunset Spot)
  // ==========================================================
  const plankMat = reg(new THREE.MeshStandardMaterial({ map: textures.woodPlank, roughness: 0.85 }));
  const dockGroup = new THREE.Group();
  dockGroup.position.set(-12.2, 0, -1.4);
  const dockDeck = new THREE.Mesh(reg(new THREE.BoxGeometry(3.8, 0.16, 2.0)), plankMat);
  dockDeck.position.y = 0.1;
  dockDeck.castShadow = true;
  dockDeck.receiveShadow = true;
  dockGroup.add(dockDeck);

  const postGeo = reg(new THREE.BoxGeometry(0.22, 1.25, 0.22));
  [
    [-1.6, -0.82],
    [-1.6, 0.82],
    [1.3, -0.82],
    [1.3, 0.82],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(postGeo, oakMat);
    post.position.set(px, 0.15, pz);
    post.castShadow = true;
    dockGroup.add(post);
  });

  // Lantern post on dock end
  const lPost = new THREE.Mesh(reg(new THREE.BoxGeometry(0.14, 1.6, 0.14)), oakMat);
  lPost.position.set(-1.6, 0.95, 0.82);
  const lGlowMat = reg(
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.4,
      roughness: 0.35,
    }),
  );
  const lBox = new THREE.Mesh(reg(new THREE.BoxGeometry(0.26, 0.32, 0.26)), lGlowMat);
  lBox.position.set(-1.35, 1.48, 0.82);
  const dockLight = new THREE.PointLight(0xfbbf24, 0, 8, 1.8);
  dockLight.position.set(-13.5, 1.5, -0.6);
  group.add(dockLight);
  lanternLights.push(dockLight);
  dockGroup.add(lPost, lBox);
  group.add(dockGroup);

  // ==========================================================
  // COZY PICNIC BLANKET, BASKET & LANTERN (Afternoon Spot)
  // ==========================================================
  const picnicGroup = new THREE.Group();
  picnicGroup.position.set(5.8, 0.03, 1.8);
  const clothMesh = new THREE.Mesh(
    reg(new THREE.BoxGeometry(2.6, 0.04, 2.2)),
    reg(new THREE.MeshStandardMaterial({ map: textures.picnicCloth, roughness: 0.9 })),
  );
  clothMesh.receiveShadow = true;
  const basketMesh = new THREE.Mesh(
    reg(new THREE.BoxGeometry(0.55, 0.34, 0.4)),
    reg(new THREE.MeshStandardMaterial({ color: 0xb47b44, roughness: 0.85 })),
  );
  basketMesh.position.set(0.65, 0.2, -0.55);
  basketMesh.castShadow = true;

  const picnicLantern = new THREE.Mesh(reg(new THREE.BoxGeometry(0.24, 0.32, 0.24)), lGlowMat);
  picnicLantern.position.set(-0.7, 0.18, -0.6);
  const picnicLight = new THREE.PointLight(0xfbbf24, 0, 7, 1.8);
  picnicLight.position.set(5.1, 0.45, 1.2);
  group.add(picnicLight);
  lanternLights.push(picnicLight);

  picnicGroup.add(clothMesh, basketMesh, picnicLantern);
  group.add(picnicGroup);

  // ==========================================================
  // BEEHIVE + BUZZING BEES
  // ==========================================================
  const hiveGroup = new THREE.Group();
  hiveGroup.position.set(-6.2, 1.5, -7.1);
  const hiveBody = new THREE.Mesh(
    reg(new THREE.BoxGeometry(0.7, 0.7, 0.7)),
    reg(new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.78 })),
  );
  const hiveBand = new THREE.Mesh(
    reg(new THREE.BoxGeometry(0.73, 0.16, 0.73)),
    reg(new THREE.MeshStandardMaterial({ color: 0x855312, roughness: 0.8 })),
  );
  hiveBand.position.y = -0.08;
  hiveGroup.add(hiveBody, hiveBand);
  group.add(hiveGroup);

  const bees: THREE.Group[] = [];
  const beeMatYellow = reg(new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.6 }));
  const beeMatBlack = reg(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
  const wingMat = reg(
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }),
  );
  for (let i = 0; i < 3; i++) {
    const bee = new THREE.Group();
    const b1 = new THREE.Mesh(reg(new THREE.BoxGeometry(0.14, 0.1, 0.18)), beeMatYellow);
    const b2 = new THREE.Mesh(reg(new THREE.BoxGeometry(0.15, 0.1, 0.06)), beeMatBlack);
    const w1 = new THREE.Mesh(reg(new THREE.BoxGeometry(0.24, 0.02, 0.1)), wingMat);
    w1.position.y = 0.07;
    bee.add(b1, b2, w1);
    bee.position.set(-5.6 + i * 0.5, 1.9, -6.5);
    group.add(bee);
    bees.push(bee);
  }

  // ==========================================================
  // HOPPING RABBIT
  // ==========================================================
  const rabbit = new THREE.Group();
  const rWhite = reg(new THREE.MeshStandardMaterial({ color: 0xc2b8a3, roughness: 0.85 }));
  const rPink = reg(new THREE.MeshStandardMaterial({ color: 0xf4a29e, roughness: 0.8 }));
  const rBody = new THREE.Mesh(reg(new THREE.BoxGeometry(0.34, 0.28, 0.44)), rWhite);
  rBody.position.y = 0.16;
  const rHead = new THREE.Mesh(reg(new THREE.BoxGeometry(0.26, 0.24, 0.26)), rWhite);
  rHead.position.set(0, 0.34, 0.18);
  const rEarL = new THREE.Mesh(reg(new THREE.BoxGeometry(0.07, 0.22, 0.07)), rWhite);
  rEarL.position.set(-0.07, 0.54, 0.16);
  const rEarR = new THREE.Mesh(reg(new THREE.BoxGeometry(0.07, 0.22, 0.07)), rWhite);
  rEarR.position.set(0.07, 0.54, 0.16);
  const rNose = new THREE.Mesh(reg(new THREE.BoxGeometry(0.06, 0.05, 0.04)), rPink);
  rNose.position.set(0, 0.32, 0.32);
  rabbit.add(rBody, rHead, rEarL, rEarR, rNose);
  rabbit.position.set(6.8, groundHeightAt(6.8, -5.2), -5.2);
  rabbit.rotation.y = -0.7;
  group.add(rabbit);

  // ==========================================================
  // RIVERSIDE BENCH
  // ==========================================================
  const benchGroup = new THREE.Group();
  const seat = new THREE.Mesh(reg(new THREE.BoxGeometry(1.1, 0.14, 2.5)), plankMat);
  seat.position.y = 0.48;
  seat.castShadow = true;
  seat.receiveShadow = true;
  const backRest = new THREE.Mesh(reg(new THREE.BoxGeometry(0.14, 0.65, 2.5)), plankMat);
  backRest.position.set(0.45, 0.85, 0);
  backRest.castShadow = true;
  const legGeoB = reg(new THREE.BoxGeometry(0.85, 0.45, 0.18));
  const bLeg1 = new THREE.Mesh(legGeoB, oakMat);
  bLeg1.position.set(0, 0.225, -0.95);
  const bLeg2 = new THREE.Mesh(legGeoB, oakMat);
  bLeg2.position.set(0, 0.225, 0.95);
  benchGroup.add(seat, backRest, bLeg1, bLeg2);
  benchGroup.position.set(-8.6, 0, 2.4);
  group.add(benchGroup);
  obstacles.push({ x: -8.6, z: 2.4, radius: 1.35 });

  // ==========================================================
  // CAMPFIRE RING
  // ==========================================================
  const campGroup = new THREE.Group();
  campGroup.position.set(2.5, 0, 4.5);
  const stoneMat = reg(new THREE.MeshStandardMaterial({ map: textures.stone, roughness: 0.9 }));
  const stoneGeo = reg(new THREE.BoxGeometry(0.32, 0.2, 0.32));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const st = new THREE.Mesh(stoneGeo, stoneMat);
    st.position.set(Math.cos(ang) * 0.62, 0.1, Math.sin(ang) * 0.62);
    st.rotation.y = ang;
    st.castShadow = true;
    campGroup.add(st);
  }
  const logGeo = reg(new THREE.BoxGeometry(0.95, 0.16, 0.18));
  const log1 = new THREE.Mesh(logGeo, oakMat);
  log1.position.y = 0.12;
  log1.rotation.y = 0.4;
  const log2 = new THREE.Mesh(logGeo, oakMat);
  log2.position.y = 0.16;
  log2.rotation.y = -0.8;
  campGroup.add(log1, log2);

  const fireFlames: THREE.Mesh[] = [];
  const flameMatOuter = reg(
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 }),
  );
  const flameMatInner = reg(
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 }),
  );
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(
      reg(new THREE.BoxGeometry(0.24 - i * 0.03, 0.42 - i * 0.04, 0.24 - i * 0.03)),
      i % 2 === 0 ? flameMatOuter : flameMatInner,
    );
    f.position.set((i - 1.5) * 0.08, 0.32, ((i % 2) - 0.5) * 0.08);
    f.visible = false;
    campGroup.add(f);
    fireFlames.push(f);
  }
  group.add(campGroup);
  obstacles.push({ x: 2.5, z: 4.5, radius: 0.95 });

  // ==========================================================
  // INSTANCED FLORA (ORANGE TULIPS, DAISIES, MUSHROOMS)
  // ==========================================================
  const tulipCoords: Array<[number, number]> = [];
  let fSeed = 4242;
  const fRand = () => {
    fSeed = (fSeed * 1664525 + 1013904223) >>> 0;
    return fSeed / 4294967296;
  };
  for (let i = 0; i < 92; i++) {
    const x = -9.5 + fRand() * 19.5;
    const z = -7.5 + fRand() * 16.5;
    if (Math.hypot(x - 0, z - 0) < 1.35) continue;
    if (Math.hypot(x - 2.5, z - 4.5) < 1.5) continue;
    if (Math.hypot(x + 8.6, z - 2.4) < 1.8) continue;
    if (Math.hypot(x - 5.8, z - 1.8) < 1.9) continue;
    tulipCoords.push([x, z]);
  }

  const stemGeo = reg(new THREE.BoxGeometry(0.06, 0.34, 0.06));
  const stemMat = reg(new THREE.MeshStandardMaterial({ color: 0x3b8c2a, roughness: 0.85 }));
  const cupGeo = reg(new THREE.BoxGeometry(0.18, 0.18, 0.18));
  const tulipCupMat = reg(new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.6 }));

  const stemsInst = new THREE.InstancedMesh(stemGeo, stemMat, tulipCoords.length);
  const cupsInst = new THREE.InstancedMesh(cupGeo, tulipCupMat, tulipCoords.length);
  const tintColor = new THREE.Color();
  tulipCoords.forEach(([x, z], i) => {
    const y = groundHeightAt(x, z);
    const sc = 0.85 + fRand() * 0.3;
    const yaw = fRand() * Math.PI;
    dummy.position.set(x, y + 0.17 * sc, z);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    stemsInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, y + 0.4 * sc, z);
    dummy.updateMatrix();
    cupsInst.setMatrixAt(i, dummy.matrix);

    tintColor.setHSL(0.06 + fRand() * 0.04, 0.92, 0.52 + fRand() * 0.08);
    cupsInst.setColorAt(i, tintColor);
  });
  stemsInst.computeBoundingSphere();
  cupsInst.computeBoundingSphere();
  group.add(stemsInst, cupsInst);

  const daisyCoords: Array<[number, number]> = [];
  for (let i = 0; i < 24; i++) {
    const dx = -9 + fRand() * 18;
    const dz = -7 + fRand() * 15;
    if (Math.hypot(dx - 5.8, dz - 1.8) < 1.8) continue;
    daisyCoords.push([dx, dz]);
  }
  const daisyCapMat = reg(new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.7 }));
  const daisyInst = new THREE.InstancedMesh(
    reg(new THREE.BoxGeometry(0.18, 0.07, 0.18)),
    daisyCapMat,
    daisyCoords.length,
  );
  daisyCoords.forEach(([x, z], i) => {
    dummy.position.set(x, groundHeightAt(x, z) + 0.16, z);
    dummy.rotation.set(0, fRand() * Math.PI, 0);
    dummy.scale.setScalar(0.9 + fRand() * 0.25);
    dummy.updateMatrix();
    daisyInst.setMatrixAt(i, dummy.matrix);
  });
  daisyInst.computeBoundingSphere();
  group.add(daisyInst);

  const mushSpots: Array<[number, number]> = [
    [-4.8, -6.5],
    [-8.2, -4.5],
    [7.4, -6.2],
    [8.2, 2.2],
  ];
  const mushCapMat = reg(new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.75 }));
  const mushStemMat = reg(new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 }));
  mushSpots.forEach(([mx, mz]) => {
    const my = groundHeightAt(mx, mz);
    const ms = new THREE.Mesh(reg(new THREE.BoxGeometry(0.14, 0.18, 0.14)), mushStemMat);
    ms.position.set(mx, my + 0.09, mz);
    const mc = new THREE.Mesh(reg(new THREE.BoxGeometry(0.28, 0.14, 0.28)), mushCapMat);
    mc.position.set(mx, my + 0.22, mz);
    group.add(ms, mc);
  });

  // ==========================================================
  // CLOUDS, DRIFTING PETALS, STARS & FIREFLIES
  // ==========================================================
  const clouds: THREE.Group[] = [];
  const cloudMat = reg(
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 }),
  );
  const cloudGeo = reg(new THREE.BoxGeometry(1, 0.45, 1));
  for (let i = 0; i < 8; i++) {
    const cg = new THREE.Group();
    const c1 = new THREE.Mesh(cloudGeo, cloudMat);
    c1.scale.set(4.5, 1, 2.5);
    const c2 = new THREE.Mesh(cloudGeo, cloudMat);
    c2.scale.set(2.8, 1.3, 1.8);
    c2.position.set(1.0, 0.25, 0.3);
    cg.add(c1, c2);
    cg.position.set(-22 + i * 7.5, 14 + (i % 3) * 1.5, -18 + (i % 4) * 9);
    group.add(cg);
    clouds.push(cg);
  }

  // Drifting Meadow Petals (daytime & golden hour warmth)
  const petalCount = 45;
  const petalPositions = new Float32Array(petalCount * 3);
  for (let i = 0; i < petalCount; i++) {
    petalPositions[i * 3] = -10 + fRand() * 20;
    petalPositions[i * 3 + 1] = 0.6 + fRand() * 4.5;
    petalPositions[i * 3 + 2] = -8 + fRand() * 16;
  }
  const petalGeo = reg(new THREE.BufferGeometry());
  petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPositions, 3));
  const petalMat = reg(
    new THREE.PointsMaterial({
      color: 0xfdba74,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
    }),
  );
  const petals = new THREE.Points(petalGeo, petalMat);
  group.add(petals);

  const starCount = 260;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = fRand() * Math.PI * 2;
    const phi = fRand() * Math.PI * 0.42;
    const r = 42;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = 10 + r * Math.cos(phi) * 0.65;
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = reg(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = reg(
    new THREE.PointsMaterial({
      color: 0xfef9c3,
      size: 0.36,
      transparent: true,
      opacity: 0,
      fog: false,
    }),
  );
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  const fireflyCount = 65;
  const ffPositions = new Float32Array(fireflyCount * 3);
  const ffSeeds = new Float32Array(fireflyCount);
  for (let i = 0; i < fireflyCount; i++) {
    ffPositions[i * 3] = -10 + fRand() * 20;
    ffPositions[i * 3 + 1] = 0.5 + fRand() * 2.8;
    ffPositions[i * 3 + 2] = -8 + fRand() * 16;
    ffSeeds[i] = fRand() * Math.PI * 2;
  }
  const ffGeo = reg(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
  const ffMat = reg(
    new THREE.PointsMaterial({
      color: 0xfde047,
      size: 0.22,
      transparent: true,
      opacity: 0,
    }),
  );
  const fireflies = new THREE.Points(ffGeo, ffMat);
  group.add(fireflies);

  // Objective Beacon
  const objectiveBeacon = new THREE.Group();
  const ringMat = reg(
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    }),
  );
  const ringGeo = reg(new THREE.RingGeometry(0.55, 0.72, 24));
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.04;
  const beaconDiamond = new THREE.Mesh(
    reg(new THREE.OctahedronGeometry(0.18, 0)),
    reg(new THREE.MeshBasicMaterial({ color: 0xfbbf24 })),
  );
  beaconDiamond.position.y = 0.85;
  objectiveBeacon.add(ringMesh, beaconDiamond);
  objectiveBeacon.visible = false;
  group.add(objectiveBeacon);

  // Heart Particle Pool
  const heartGeo = reg(createVoxelHeartGeometry());
  const heartPool: HeartParticle[] = [];
  for (let i = 0; i < 32; i++) {
    const hMat = reg(
      new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xfb7185 : i % 3 === 1 ? 0xf43f5e : 0xfda4af,
        transparent: true,
        opacity: 0,
      }),
    );
    const hMesh = new THREE.Mesh(heartGeo, hMat);
    hMesh.visible = false;
    group.add(hMesh);
    heartPool.push({
      mesh: hMesh,
      active: false,
      life: 0,
      maxLife: 1.6,
      vx: 0,
      vy: 1,
      vz: 0,
    });
  }

  function spawnHeartBurst(x: number, y: number, z: number, count = 6) {
    let spawned = 0;
    for (const p of heartPool) {
      if (!p.active) {
        p.active = true;
        p.life = 0;
        p.maxLife = 1.45 + Math.random() * 0.65;
        p.vx = (Math.random() - 0.5) * 0.75;
        p.vy = 0.95 + Math.random() * 0.6;
        p.vz = (Math.random() - 0.5) * 0.75;
        p.mesh.position.set(
          x + (Math.random() - 0.5) * 0.45,
          y,
          z + (Math.random() - 0.5) * 0.45,
        );
        p.mesh.scale.setScalar(0.85 + Math.random() * 0.45);
        p.mesh.visible = true;
        (p.mesh.material as THREE.MeshBasicMaterial).opacity = 1;
        spawned++;
        if (spawned >= count) break;
      }
    }
  }

  function updateAtmosphere(timePhase: number, elapsed: number, dt: number) {
    const t = THREE.MathUtils.clamp(timePhase, 0, 1);
    if (t <= 0.5) {
      const k = t / 0.5;
      _tempSky.copy(_daySky).lerp(_sunsetSky, k);
      _tempSun.copy(_daySun).lerp(_sunsetSun, k);
      _tempHemiSky.copy(_dayHemiSky).lerp(_sunsetHemiSky, k);
      _tempHemiGround.copy(_dayHemiGround).lerp(_sunsetHemiGround, k);
      sunLight.intensity = THREE.MathUtils.lerp(1.85, 1.45, k);
      hemiLight.intensity = THREE.MathUtils.lerp(0.85, 0.68, k);
      sunLight.position.set(16 - k * 24, 24 - k * 15, 14 - k * 6);
    } else {
      const k = (t - 0.5) / 0.5;
      _tempSky.copy(_sunsetSky).lerp(_nightSky, k);
      _tempSun.copy(_sunsetSun).lerp(_nightMoon, k);
      _tempHemiSky.copy(_sunsetHemiSky).lerp(_nightHemiSky, k);
      _tempHemiGround.copy(_sunsetHemiGround).lerp(_nightHemiGround, k);
      sunLight.intensity = THREE.MathUtils.lerp(1.45, 0.62, k);
      hemiLight.intensity = THREE.MathUtils.lerp(0.68, 0.45, k);
      sunLight.position.set(-8 - k * 6, 9 + k * 14, 8 - k * 18);
    }

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(_tempSky);
    }
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(_tempSky);
      scene.fog.density = THREE.MathUtils.lerp(0.014, 0.021, t);
    }
    sunLight.color.copy(_tempSun);
    hemiLight.color.copy(_tempHemiSky);
    hemiLight.groundColor.copy(_tempHemiGround);

    starMat.opacity = THREE.MathUtils.clamp((t - 0.52) * 2.1, 0, 0.95);
    cloudMat.opacity = THREE.MathUtils.lerp(0.88, 0.22, t);
    cloudMat.color.copy(_tempSky).lerp(_daySun, 0.45);

    // Lantern glow & point lights fade on smoothly from dusk to starlight
    const lanternStrength = THREE.MathUtils.clamp((t - 0.35) * 1.9, 0, 1);
    lGlowMat.emissiveIntensity = 0.25 + lanternStrength * 1.4;
    lanternLights.forEach((lt) => {
      lt.intensity = lanternStrength * 1.5;
    });

    // Drift petals softly
    petalMat.opacity = THREE.MathUtils.lerp(0.7, 0.25, t);
    const pAttr = petalGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < petalCount; i++) {
      let py = pAttr.getY(i) - dt * 0.28;
      let px = pAttr.getX(i) + Math.sin(elapsed * 0.8 + i) * dt * 0.22;
      if (py < 0.2) {
        py = 4.8;
        px = -9 + ((i * 1.7) % 18);
      }
      pAttr.setXY(i, px, py);
    }
    pAttr.needsUpdate = true;

    const ffOpacity = THREE.MathUtils.clamp((t - 0.42) * 1.8, 0, 0.92);
    ffMat.opacity = ffOpacity;
    if (ffOpacity > 0.02) {
      const posAttr = ffGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < fireflyCount; i++) {
        const s = ffSeeds[i];
        const yBase = 0.6 + ((i % 7) * 0.35);
        posAttr.setY(i, yBase + Math.sin(elapsed * 1.6 + s) * 0.32);
      }
      posAttr.needsUpdate = true;
    }

    const fireStrength = THREE.MathUtils.clamp((t - 0.48) * 2.2, 0, 1);
    campLight.intensity =
      fireStrength * (2.6 + Math.sin(elapsed * 11) * 0.45 + Math.cos(elapsed * 17) * 0.25);
    fireFlames.forEach((f, idx) => {
      f.visible = fireStrength > 0.1;
      if (f.visible) {
        f.scale.y = 0.8 + Math.sin(elapsed * 10 + idx * 1.7) * 0.3;
        f.rotation.y = elapsed * 2 + idx;
      }
    });

    clouds.forEach((c, idx) => {
      c.position.x += dt * (0.35 + (idx % 3) * 0.12);
      if (c.position.x > 34) c.position.x = -34;
    });

    bees.forEach((b, idx) => {
      const a = elapsed * (2.2 + idx * 0.4) + idx * 2.1;
      b.position.x = -5.5 + Math.cos(a) * 0.85;
      b.position.y = 1.75 + Math.sin(a * 2.1) * 0.22;
      b.position.z = -6.4 + Math.sin(a) * 0.85;
      b.rotation.y = -a;
    });

    const hopCycle = Math.max(0, Math.sin(elapsed * 2.2));
    rabbit.position.y = groundHeightAt(6.8, -5.2) + Math.pow(hopCycle, 2) * 0.22;

    textures.water.offset.y = (elapsed * 0.04) % 1;

    if (objectiveBeacon.visible) {
      beaconDiamond.position.y = 0.85 + Math.sin(elapsed * 3.5) * 0.15;
      beaconDiamond.rotation.y = elapsed * 2.2;
      const s = 1 + Math.sin(elapsed * 4) * 0.12;
      ringMesh.scale.set(s, s, 1);
    }

    for (const p of heartPool) {
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.y += dt * 2.4;
      const progress = p.life / p.maxLife;
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - Math.pow(progress, 1.8);
    }
  }

  scene.add(group);

  return {
    group,
    obstacles,
    sunLight,
    hemiLight,
    rimLight,
    campLight,
    lanternLights,
    clouds,
    bees,
    rabbit,
    fireFlames,
    fireflies,
    petals,
    stars,
    objectiveBeacon,
    waterMesh,
    spawnHeartBurst,
    updateAtmosphere,
    dispose: () => {
      scene.remove(group);
      disposables.forEach((d) => d.dispose());
    },
  };
}
