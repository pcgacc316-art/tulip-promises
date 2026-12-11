import * as THREE from 'three';
import { EmoteType } from '../types/game';
import { VoxelTextureSet } from './textures';

export interface CharacterRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  headPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  blushMeshes: THREE.Mesh[];
  eyelids: THREE.Mesh[];
  heldTulip?: THREE.Group;
  vestOverlay?: THREE.Group;
  borrowedVest?: THREE.Group;
  shadowPlane: THREE.Mesh;
  nameSprite: THREE.Sprite;
  walkPhase: number;
  blinkTimer: number;
  crouchBlend: number;
  jumpY: number;
  jumpVelY: number;
  emote: EmoteType;
  emoteTimer: number;
  dispose: () => void;
}

function makeSolidMat(color: number, roughness = 0.85, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeTexMat(map: THREE.CanvasTexture, roughness = 0.82, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ map, roughness, metalness });
}

function createTulipBouquet(): THREE.Group {
  const g = new THREE.Group();
  const offsets: Array<[number, number, number]> = [
    [0, 0, 0],
    [-0.07, -0.02, 0.05],
    [0.07, -0.01, -0.04],
  ];
  offsets.forEach(([ox, oy, oz], idx) => {
    const stem = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.34, 0.05),
      makeSolidMat(0x4ba338, 0.85),
    );
    stem.position.set(ox, 0.17 + oy, oz);
    const cup = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.15, 0.14),
      makeSolidMat(idx === 1 ? 0xfb923c : 0xf97316, 0.62),
    );
    cup.position.set(ox, 0.38 + oy, oz);
    const tip = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.06, 0.09),
      makeSolidMat(0xfdba74, 0.6),
    );
    tip.position.set(ox, 0.46 + oy, oz);
    g.add(stem, cup, tip);
  });
  return g;
}

export function createItachiRig(textures: VoxelTextureSet): CharacterRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();

  // Contact shadow
  const shadowGeo = new THREE.PlaneGeometry(1.18, 1.18);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.52,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.025;
  root.add(shadowPlane);
  disposables.push(shadowGeo, shadowMat);

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.24, 0.72, 0.24);
  const legTexMat = makeTexMat(textures.itachiLeg, 0.86);
  const legSideMat = makeSolidMat(0x16181d, 0.88);
  const legMats = [legSideMat, legSideMat, legSideMat, legSideMat, legTexMat, legSideMat];
  disposables.push(legGeo, legTexMat, legSideMat);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.13, 0.72, 0);
  const leftLegMesh = new THREE.Mesh(legGeo, legMats);
  leftLegMesh.position.y = -0.36;
  leftLegMesh.castShadow = true;
  leftLegPivot.add(leftLegMesh);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.13, 0.72, 0);
  const rightLegMesh = new THREE.Mesh(legGeo, legMats);
  rightLegMesh.position.y = -0.36;
  rightLegMesh.castShadow = true;
  rightLegPivot.add(rightLegMesh);
  bodyPivot.add(leftLegPivot, rightLegPivot);

  // Torso
  const torsoGeo = new THREE.BoxGeometry(0.5, 0.72, 0.26);
  const torsoSideMat = makeSolidMat(0x181a20, 0.88);
  const torsoFrontMat = makeTexMat(textures.itachiTorso, 0.84);
  const torsoBackMat = makeTexMat(textures.itachiBack, 0.84);
  const torsoMesh = new THREE.Mesh(torsoGeo, [
    torsoSideMat,
    torsoSideMat,
    torsoSideMat,
    torsoSideMat,
    torsoFrontMat,
    torsoBackMat,
  ]);
  torsoMesh.position.y = 1.08;
  torsoMesh.castShadow = true;
  bodyPivot.add(torsoMesh);
  disposables.push(torsoGeo, torsoSideMat, torsoFrontMat, torsoBackMat);

  // Anbu Tactical Grey Vest + Shoulder Straps + Back Katana Sheath
  const vestOverlay = new THREE.Group();
  const collarMat = makeSolidMat(0x6b7280, 0.72, 0.14);
  const collarGeo = new THREE.BoxGeometry(0.54, 0.11, 0.3);
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.position.set(0, 1.4, 0);
  const chestPlateGeo = new THREE.BoxGeometry(0.52, 0.46, 0.29);
  const chestPlate = new THREE.Mesh(chestPlateGeo, makeSolidMat(0x5a606a, 0.76, 0.1));
  chestPlate.position.set(0, 1.14, 0);

  // Anbu Katana Sheath strapped diagonally across back
  const sheathGeo = new THREE.BoxGeometry(0.08, 0.92, 0.08);
  const sheathMat = makeSolidMat(0x1f2937, 0.55, 0.45);
  const hiltGeo = new THREE.BoxGeometry(0.11, 0.22, 0.11);
  const hiltMat = makeSolidMat(0xb91c1c, 0.7);
  const sheath = new THREE.Mesh(sheathGeo, sheathMat);
  sheath.position.set(0.04, 1.18, -0.18);
  sheath.rotation.z = -0.58;
  const hilt = new THREE.Mesh(hiltGeo, hiltMat);
  hilt.position.set(0.32, 1.56, -0.18);
  hilt.rotation.z = -0.58;

  vestOverlay.add(collar, chestPlate, sheath, hilt);
  bodyPivot.add(vestOverlay);
  disposables.push(collarMat, collarGeo, chestPlateGeo, sheathGeo, sheathMat, hiltGeo, hiltMat);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.22, 0.7, 0.22);
  const armTexMat = makeTexMat(textures.itachiArm, 0.84);
  const armSideMat = makeSolidMat(0x16181d, 0.88);
  const armMats = [armSideMat, armSideMat, armSideMat, armSideMat, armTexMat, armSideMat];
  disposables.push(armGeo, armTexMat, armSideMat);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.37, 1.4, 0);
  const leftArmMesh = new THREE.Mesh(armGeo, armMats);
  leftArmMesh.position.y = -0.32;
  leftArmMesh.castShadow = true;
  leftArmPivot.add(leftArmMesh);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.37, 1.4, 0);
  const rightArmMesh = new THREE.Mesh(armGeo, armMats);
  rightArmMesh.position.y = -0.32;
  rightArmMesh.castShadow = true;
  rightArmPivot.add(rightArmMesh);

  const heldTulip = createTulipBouquet();
  heldTulip.position.set(0, -0.62, 0.16);
  heldTulip.rotation.x = Math.PI / 4;
  heldTulip.visible = false;
  rightArmPivot.add(heldTulip);

  bodyPivot.add(leftArmPivot, rightArmPivot);

  // Head + Spiky Hair + Headband + Anbu Mask strapped to side of head
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.44, 0);
  const headGeo = new THREE.BoxGeometry(0.52, 0.52, 0.52);
  const hairMat = makeSolidMat(0x141519, 0.9);
  const faceMat = makeTexMat(textures.itachiFace, 0.8);
  const headMesh = new THREE.Mesh(headGeo, [
    hairMat,
    hairMat,
    hairMat,
    hairMat,
    faceMat,
    hairMat,
  ]);
  headMesh.position.y = 0.26;
  headMesh.castShadow = true;
  headPivot.add(headMesh);
  disposables.push(headGeo, hairMat, faceMat);

  const tuftGeo = new THREE.BoxGeometry(0.16, 0.11, 0.18);
  const tuft1 = new THREE.Mesh(tuftGeo, hairMat);
  tuft1.position.set(-0.14, 0.54, 0.04);
  tuft1.rotation.z = 0.25;
  const tuft2 = new THREE.Mesh(tuftGeo, hairMat);
  tuft2.position.set(0.14, 0.54, 0.02);
  tuft2.rotation.z = -0.25;
  const bandTailGeo = new THREE.BoxGeometry(0.08, 0.24, 0.04);
  const bandMat = makeSolidMat(0x2a2d34, 0.8);
  const tail1 = new THREE.Mesh(bandTailGeo, bandMat);
  tail1.position.set(-0.07, 0.26, -0.29);
  tail1.rotation.set(0.35, 0, 0.18);
  const tail2 = new THREE.Mesh(bandTailGeo, bandMat);
  tail2.position.set(0.07, 0.24, -0.29);
  tail2.rotation.set(0.45, 0, -0.2);

  // Anbu Fox Mask strapped neatly to the left side of his head
  const maskGeo = new THREE.BoxGeometry(0.08, 0.36, 0.34);
  const maskSideMat = makeSolidMat(0xf1f5f9, 0.5);
  const maskFaceMat = makeTexMat(textures.anbuMaskFront, 0.45);
  const anbuMask = new THREE.Mesh(maskGeo, [
    maskSideMat,
    maskFaceMat,
    maskSideMat,
    maskSideMat,
    maskSideMat,
    maskSideMat,
  ]);
  anbuMask.position.set(-0.29, 0.34, -0.04);
  anbuMask.rotation.set(0.12, -0.22, 0.15);

  headPivot.add(tuft1, tuft2, tail1, tail2, anbuMask);
  disposables.push(tuftGeo, bandTailGeo, bandMat, maskGeo, maskSideMat, maskFaceMat);

  // Eyelids & Blush
  const lidGeo = new THREE.BoxGeometry(0.12, 0.07, 0.02);
  const lidMat = makeSolidMat(0xf1c7a8, 0.8);
  const leftLid = new THREE.Mesh(lidGeo, lidMat);
  leftLid.position.set(-0.13, 0.23, 0.265);
  leftLid.visible = false;
  const rightLid = new THREE.Mesh(lidGeo, lidMat);
  rightLid.position.set(0.13, 0.23, 0.265);
  rightLid.visible = false;
  headPivot.add(leftLid, rightLid);

  const blushGeo = new THREE.BoxGeometry(0.1, 0.045, 0.02);
  const blushMat = new THREE.MeshBasicMaterial({
    color: 0xfb7185,
    transparent: true,
    opacity: 0,
  });
  const blushL = new THREE.Mesh(blushGeo, blushMat);
  blushL.position.set(-0.16, 0.16, 0.265);
  const blushR = new THREE.Mesh(blushGeo, blushMat);
  blushR.position.set(0.16, 0.16, 0.265);
  headPivot.add(blushL, blushR);
  disposables.push(lidGeo, lidMat, blushGeo, blushMat);

  bodyPivot.add(headPivot);

  // Clean "Itachi" Nametag (NO MEMBER!)
  const spriteMat = new THREE.SpriteMaterial({
    map: textures.itachiNameTag,
    transparent: true,
    depthTest: true,
    depthWrite: false,
  });
  const nameSprite = new THREE.Sprite(spriteMat);
  nameSprite.position.set(0, 2.38, 0);
  nameSprite.scale.set(1.38, 0.31, 1);
  root.add(nameSprite);
  disposables.push(spriteMat);

  return {
    root,
    bodyPivot,
    headPivot,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    blushMeshes: [blushL, blushR],
    eyelids: [leftLid, rightLid],
    heldTulip,
    vestOverlay,
    shadowPlane,
    nameSprite,
    walkPhase: 0,
    blinkTimer: 2.2,
    crouchBlend: 0,
    jumpY: 0,
    jumpVelY: 0,
    emote: 'none',
    emoteTimer: 0,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export function createAdibaRig(textures: VoxelTextureSet): CharacterRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(1.12, 1.12);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.5,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.025;
  root.add(shadowPlane);
  disposables.push(shadowGeo, shadowMat);

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const legGeo = new THREE.BoxGeometry(0.23, 0.72, 0.23);
  const legTexMat = makeTexMat(textures.adibaLeg, 0.82);
  const legSkinMat = makeSolidMat(0xdca989, 0.82);
  const legMats = [legTexMat, legTexMat, legSkinMat, legSkinMat, legTexMat, legTexMat];
  disposables.push(legGeo, legTexMat, legSkinMat);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.12, 0.72, 0);
  const leftLegMesh = new THREE.Mesh(legGeo, legMats);
  leftLegMesh.position.y = -0.36;
  leftLegMesh.castShadow = true;
  leftLegPivot.add(leftLegMesh);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.12, 0.72, 0);
  const rightLegMesh = new THREE.Mesh(legGeo, legMats);
  rightLegMesh.position.y = -0.36;
  rightLegMesh.castShadow = true;
  rightLegPivot.add(rightLegMesh);
  bodyPivot.add(leftLegPivot, rightLegPivot);

  const torsoGeo = new THREE.BoxGeometry(0.46, 0.7, 0.24);
  const torsoSideMat = makeSolidMat(0xede8dc, 0.82);
  const torsoFrontMat = makeTexMat(textures.adibaTorso, 0.82);
  const torsoBackMat = makeTexMat(textures.adibaBack, 0.82);
  const torsoMesh = new THREE.Mesh(torsoGeo, [
    torsoSideMat,
    torsoSideMat,
    torsoSideMat,
    torsoSideMat,
    torsoFrontMat,
    torsoBackMat,
  ]);
  torsoMesh.position.y = 1.07;
  torsoMesh.castShadow = true;
  bodyPivot.add(torsoMesh);
  disposables.push(torsoGeo, torsoSideMat, torsoFrontMat, torsoBackMat);

  // Itachi's borrowed Anbu grey vest draped over Adiba's shoulders
  const borrowedVest = new THREE.Group();
  const bvMat = makeSolidMat(0x6b7280, 0.76, 0.1);
  const bvBackGeo = new THREE.BoxGeometry(0.52, 0.45, 0.28);
  const bvBack = new THREE.Mesh(bvBackGeo, bvMat);
  bvBack.position.set(0, 1.18, -0.01);
  const bvCollarGeo = new THREE.BoxGeometry(0.54, 0.1, 0.3);
  const bvCollar = new THREE.Mesh(bvCollarGeo, bvMat);
  bvCollar.position.set(0, 1.38, 0);
  borrowedVest.add(bvBack, bvCollar);
  borrowedVest.visible = false;
  bodyPivot.add(borrowedVest);
  disposables.push(bvMat, bvBackGeo, bvCollarGeo);

  const armGeo = new THREE.BoxGeometry(0.19, 0.68, 0.19);
  const armTexMat = makeTexMat(textures.adibaArm, 0.82);
  const armSideMat = makeSolidMat(0xede8dc, 0.84);
  const armMats = [armTexMat, armTexMat, armSideMat, armSideMat, armTexMat, armTexMat];
  disposables.push(armGeo, armTexMat, armSideMat);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.34, 1.38, 0);
  const leftArmMesh = new THREE.Mesh(armGeo, armMats);
  leftArmMesh.position.y = -0.31;
  leftArmMesh.castShadow = true;
  leftArmPivot.add(leftArmMesh);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.34, 1.38, 0);
  const rightArmMesh = new THREE.Mesh(armGeo, armMats);
  rightArmMesh.position.y = -0.31;
  rightArmMesh.castShadow = true;
  rightArmPivot.add(rightArmMesh);
  bodyPivot.add(leftArmPivot, rightArmPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.42, 0);
  const headGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  const hairMat = makeSolidMat(0x6f513d, 0.85);
  const faceMat = makeTexMat(textures.adibaFace, 0.8);
  const headMesh = new THREE.Mesh(headGeo, [
    hairMat,
    hairMat,
    hairMat,
    hairMat,
    faceMat,
    hairMat,
  ]);
  headMesh.position.y = 0.25;
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  const backHairGeo = new THREE.BoxGeometry(0.52, 0.44, 0.12);
  const backHair = new THREE.Mesh(backHairGeo, makeSolidMat(0x634634, 0.88));
  backHair.position.set(0, 0.06, -0.22);
  const sideLockGeo = new THREE.BoxGeometry(0.08, 0.34, 0.12);
  const lockL = new THREE.Mesh(sideLockGeo, hairMat);
  lockL.position.set(-0.24, 0.08, 0.12);
  const lockR = new THREE.Mesh(sideLockGeo, hairMat);
  lockR.position.set(0.24, 0.08, 0.12);
  headPivot.add(backHair, lockL, lockR);
  disposables.push(headGeo, hairMat, faceMat, backHairGeo, sideLockGeo);

  const lidGeo = new THREE.BoxGeometry(0.12, 0.09, 0.02);
  const lidMat = makeSolidMat(0xf5cfb4, 0.8);
  const leftLid = new THREE.Mesh(lidGeo, lidMat);
  leftLid.position.set(-0.125, 0.22, 0.255);
  leftLid.visible = false;
  const rightLid = new THREE.Mesh(lidGeo, lidMat);
  rightLid.position.set(0.125, 0.22, 0.255);
  rightLid.visible = false;
  headPivot.add(leftLid, rightLid);

  const blushGeo = new THREE.BoxGeometry(0.1, 0.045, 0.02);
  const blushMat = new THREE.MeshBasicMaterial({
    color: 0xfb7185,
    transparent: true,
    opacity: 0.22,
  });
  const blushL = new THREE.Mesh(blushGeo, blushMat);
  blushL.position.set(-0.15, 0.14, 0.255);
  const blushR = new THREE.Mesh(blushGeo, blushMat);
  blushR.position.set(0.15, 0.14, 0.255);
  headPivot.add(blushL, blushR);
  disposables.push(lidGeo, lidMat, blushGeo, blushMat);

  bodyPivot.add(headPivot);

  // Clean "Adiba" Nametag (NO MEMBER!)
  const spriteMat = new THREE.SpriteMaterial({
    map: textures.adibaNameTag,
    transparent: true,
    depthTest: true,
    depthWrite: false,
  });
  const nameSprite = new THREE.Sprite(spriteMat);
  nameSprite.position.set(0, 2.38, 0);
  nameSprite.scale.set(1.38, 0.31, 1);
  root.add(nameSprite);
  disposables.push(spriteMat);

  return {
    root,
    bodyPivot,
    headPivot,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    blushMeshes: [blushL, blushR],
    eyelids: [leftLid, rightLid],
    borrowedVest,
    shadowPlane,
    nameSprite,
    walkPhase: 0,
    blinkTimer: 1.5,
    crouchBlend: 0,
    jumpY: 0,
    jumpVelY: 0,
    emote: 'none',
    emoteTimer: 0,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export function updateCharacterAnimation(
  rig: CharacterRig,
  dt: number,
  elapsed: number,
  isMoving: boolean,
  headLookYaw: number,
  headLookPitch: number,
  isCrouching = false,
  airborneHeight = 0,
) {
  rig.blinkTimer -= dt;
  const isBlinking = rig.blinkTimer < 0.12 && rig.blinkTimer > 0;
  if (rig.blinkTimer <= 0) {
    rig.blinkTimer = 2.4 + Math.random() * 2.8;
  }
  rig.eyelids[0].visible = isBlinking;
  rig.eyelids[1].visible = isBlinking;

  if (rig.emote !== 'none') {
    rig.emoteTimer -= dt;
    if (rig.emoteTimer <= 0) {
      rig.emote = 'none';
      rig.emoteTimer = 0;
    }
  }

  rig.crouchBlend = THREE.MathUtils.damp(rig.crouchBlend, isCrouching ? 1 : 0, 14, dt);
  const cb = rig.crouchBlend;
  const isAirborne = airborneHeight > 0.06;

  if (isMoving && !isAirborne) {
    rig.walkPhase += dt * (isCrouching ? 6.5 : 9.5);
  } else {
    rig.walkPhase = THREE.MathUtils.damp(
      rig.walkPhase,
      Math.round(rig.walkPhase / Math.PI) * Math.PI,
      8,
      dt,
    );
  }

  const swing = isMoving && !isAirborne ? Math.sin(rig.walkPhase) * (isCrouching ? 0.36 : 0.58) : 0;
  const bob = isAirborne
    ? 0
    : isMoving
      ? Math.abs(Math.sin(rig.walkPhase)) * (isCrouching ? 0.025 : 0.045)
      : Math.sin(elapsed * 2.1) * 0.014;

  rig.bodyPivot.position.y = THREE.MathUtils.damp(rig.bodyPivot.position.y, bob - cb * 0.17, 12, dt);
  rig.bodyPivot.rotation.x = THREE.MathUtils.damp(rig.bodyPivot.rotation.x, cb * 0.28, 12, dt);

  rig.leftLegPivot.position.z = -0.055 * cb;
  rig.rightLegPivot.position.z = -0.055 * cb;

  // Keep ground shadow pinned to the terrain below when jumping
  rig.shadowPlane.position.y = 0.025 - airborneHeight;
  const shadowScale = Math.max(0.55, 1 - airborneHeight * 0.26);
  rig.shadowPlane.scale.set(shadowScale, shadowScale, 1);
  (rig.shadowPlane.material as THREE.MeshBasicMaterial).opacity = Math.max(
    0.16,
    0.52 - airborneHeight * 0.22,
  );

  // Subtle sneak nametag lower & dim (Minecraft-style)
  rig.nameSprite.position.y = 2.38 - cb * 0.18;
  (rig.nameSprite.material as THREE.SpriteMaterial).opacity = THREE.MathUtils.damp(
    (rig.nameSprite.material as THREE.SpriteMaterial).opacity,
    cb > 0.5 ? 0.45 : 1.0,
    12,
    dt,
  );

  let targetLArmX = -swing - cb * 0.2;
  let targetRArmX = swing - cb * 0.2;
  let targetLArmZ = 0.05 + cb * 0.06;
  let targetRArmZ = -0.05 - cb * 0.06;
  let targetHeadZ = 0;
  let targetBlush = 0;

  if (!isMoving && !isAirborne) {
    targetLArmX += Math.sin(elapsed * 1.7) * 0.03;
    targetRArmX -= Math.sin(elapsed * 1.7) * 0.03;
  }

  if (isAirborne) {
    targetLArmX = -0.45;
    targetRArmX = -0.45;
    targetLArmZ = 0.24;
    targetRArmZ = -0.24;
  }

  if (rig.heldTulip?.visible) {
    targetRArmX = -0.58;
    targetRArmZ = -0.18;
  }

  if (rig.emote === 'wave') {
    targetRArmX = -2.45;
    targetRArmZ = -0.35 + Math.sin(elapsed * 12) * 0.35;
  } else if (rig.emote === 'offer_tulip') {
    targetRArmX = -1.25;
    targetRArmZ = -0.1;
    targetBlush = 0.72;
  } else if (rig.emote === 'blush') {
    targetBlush = 0.88;
    targetHeadZ = 0.1;
  } else if (rig.emote === 'nervous') {
    targetRArmX = -2.1;
    targetRArmZ = 0.35 + Math.sin(elapsed * 14) * 0.1;
    targetHeadZ = -0.12;
    targetBlush = 0.65;
  } else if (rig.emote === 'happy_hop') {
    rig.bodyPivot.position.y += Math.abs(Math.sin(elapsed * 8)) * 0.14;
    targetLArmZ = 0.38;
    targetRArmZ = -0.38;
    targetBlush = 0.55;
  } else if (rig.emote === 'shiver') {
    rig.bodyPivot.position.x = Math.sin(elapsed * 32) * 0.015;
    targetLArmX = -0.75;
    targetRArmX = -0.75;
    targetLArmZ = -0.35;
    targetRArmZ = 0.35;
  } else if (rig.emote === 'tease_bonk') {
    // Playful wagging hand / teasing threat pose!
    targetRArmX = -1.55 + Math.sin(elapsed * 16) * 0.45;
    targetRArmZ = -0.2;
    targetLArmX = -0.45;
    targetLArmZ = 0.25;
  } else if (rig.emote === 'embrace') {
    // Warm embrace / arms reaching out lovingly
    targetLArmX = -1.05;
    targetRArmX = -1.05;
    targetLArmZ = -0.25;
    targetRArmZ = 0.25;
    targetBlush = 0.92;
  } else {
    rig.bodyPivot.position.x = THREE.MathUtils.damp(rig.bodyPivot.position.x, 0, 12, dt);
  }

  const legCounterTilt = -cb * 0.28;
  const targetLLegX = (isAirborne ? 0.28 : swing) + legCounterTilt;
  const targetRLegX = (isAirborne ? -0.22 : -swing) + legCounterTilt;
  rig.leftLegPivot.rotation.x = THREE.MathUtils.damp(rig.leftLegPivot.rotation.x, targetLLegX, 12, dt);
  rig.rightLegPivot.rotation.x = THREE.MathUtils.damp(rig.rightLegPivot.rotation.x, targetRLegX, 12, dt);

  rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, targetLArmX, 10, dt);
  rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, targetRArmX, 10, dt);
  rig.leftArmPivot.rotation.z = THREE.MathUtils.damp(rig.leftArmPivot.rotation.z, targetLArmZ, 10, dt);
  rig.rightArmPivot.rotation.z = THREE.MathUtils.damp(rig.rightArmPivot.rotation.z, targetRArmZ, 10, dt);

  rig.headPivot.rotation.y = THREE.MathUtils.damp(rig.headPivot.rotation.y, headLookYaw, 7, dt);
  rig.headPivot.rotation.x = THREE.MathUtils.damp(
    rig.headPivot.rotation.x,
    headLookPitch - cb * 0.24,
    8,
    dt,
  );
  rig.headPivot.rotation.z = THREE.MathUtils.damp(rig.headPivot.rotation.z, targetHeadZ, 8, dt);

  rig.blushMeshes.forEach((m) => {
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.opacity = THREE.MathUtils.damp(mat.opacity, targetBlush, 6, dt);
  });
}
