import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}

function finalizePixelTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.anisotropy = Math.min(anisotropy, 8);
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function createCleanNameTagTexture(name: string, accentHex: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 56);
  ctx.clearRect(0, 0, 256, 56);
  ctx.fillStyle = 'rgba(15, 19, 28, 0.72)';
  ctx.fillRect(34, 10, 188, 36);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 10, 188, 36);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export interface VoxelTextureSet {
  grassTop: THREE.CanvasTexture;
  grassSide: THREE.CanvasTexture;
  dirt: THREE.CanvasTexture;
  birchBark: THREE.CanvasTexture;
  oakBark: THREE.CanvasTexture;
  leaves: THREE.CanvasTexture;
  woodPlank: THREE.CanvasTexture;
  water: THREE.CanvasTexture;
  stone: THREE.CanvasTexture;
  picnicCloth: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  adibaNameTag: THREE.CanvasTexture;
  itachiNameTag: THREE.CanvasTexture;
  anbuMaskFront: THREE.CanvasTexture;
  itachiFace: THREE.CanvasTexture;
  itachiTorso: THREE.CanvasTexture;
  itachiBack: THREE.CanvasTexture;
  itachiArm: THREE.CanvasTexture;
  itachiLeg: THREE.CanvasTexture;
  adibaFace: THREE.CanvasTexture;
  adibaTorso: THREE.CanvasTexture;
  adibaBack: THREE.CanvasTexture;
  adibaArm: THREE.CanvasTexture;
  adibaLeg: THREE.CanvasTexture;
  dispose: () => void;
}

function fillNoiseGrid(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: string[],
  seed: number,
) {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

export function createVoxelTextures(maxAnisotropy: number): VoxelTextureSet {
  const created: THREE.CanvasTexture[] = [];
  const reg = (t: THREE.CanvasTexture) => {
    created.push(t);
    return t;
  };

  // Grass top
  const [gtC, gtCtx] = makeCanvas(16, 16);
  fillNoiseGrid(gtCtx, 16, ['#4ea43a', '#55ae3f', '#469734', '#5bb844', '#408b30'], 101);
  const grassTop = reg(finalizePixelTexture(gtC, maxAnisotropy));

  // Dirt
  const [dC, dCtx] = makeCanvas(16, 16);
  fillNoiseGrid(dCtx, 16, ['#6d4c34', '#79553a', '#5e402b', '#835e43'], 202);
  const dirt = reg(finalizePixelTexture(dC, maxAnisotropy));

  // Grass side
  const [gsC, gsCtx] = makeCanvas(16, 16);
  gsCtx.drawImage(dC, 0, 0);
  const grassPalette = ['#4ea43a', '#55ae3f', '#459533'];
  for (let x = 0; x < 16; x++) {
    const overhang = 3 + ((x * 7 + 3) % 3);
    for (let y = 0; y < overhang; y++) {
      gsCtx.fillStyle = grassPalette[(x + y) % grassPalette.length];
      gsCtx.fillRect(x, y, 1, 1);
    }
  }
  const grassSide = reg(finalizePixelTexture(gsC, maxAnisotropy));

  // Birch bark
  const [bbC, bbCtx] = makeCanvas(16, 16);
  fillNoiseGrid(bbCtx, 16, ['#eceae2', '#e4e0d5', '#f3f1ea', '#dcd7cb'], 303);
  bbCtx.fillStyle = '#302f2d';
  bbCtx.fillRect(2, 3, 5, 1);
  bbCtx.fillRect(10, 6, 4, 1);
  bbCtx.fillRect(1, 10, 6, 2);
  bbCtx.fillRect(9, 13, 5, 1);
  const birchBark = reg(finalizePixelTexture(bbC, maxAnisotropy));

  // Oak bark
  const [obC, obCtx] = makeCanvas(16, 16);
  fillNoiseGrid(obCtx, 16, ['#4e3824', '#5c422a', '#3f2c1b', '#664a30'], 404);
  for (let x = 0; x < 16; x += 3) {
    obCtx.fillStyle = '#362516';
    obCtx.fillRect(x, 0, 1, 16);
  }
  const oakBark = reg(finalizePixelTexture(obC, maxAnisotropy));

  // Leaves
  const [lfC, lfCtx] = makeCanvas(16, 16);
  fillNoiseGrid(lfCtx, 16, ['#2f6b24', '#397b2c', '#25591c', '#458c34', '#2c6421'], 505);
  const leaves = reg(finalizePixelTexture(lfC, maxAnisotropy));

  // Wood plank
  const [wpC, wpCtx] = makeCanvas(16, 16);
  fillNoiseGrid(wpCtx, 16, ['#9c7248', '#8c643d', '#a97d50', '#7e5935'], 606);
  wpCtx.fillStyle = '#5c3f24';
  wpCtx.fillRect(0, 3, 16, 1);
  wpCtx.fillRect(0, 7, 16, 1);
  wpCtx.fillRect(0, 11, 16, 1);
  wpCtx.fillRect(0, 15, 16, 1);
  const woodPlank = reg(finalizePixelTexture(wpC, maxAnisotropy));

  // Water
  const [wtC, wtCtx] = makeCanvas(16, 16);
  fillNoiseGrid(wtCtx, 16, ['#3a7cb8', '#4489c7', '#336fa8', '#559ad6'], 707);
  wtCtx.fillStyle = '#7ec4f2';
  wtCtx.fillRect(2, 4, 4, 1);
  wtCtx.fillRect(9, 11, 5, 1);
  const water = reg(finalizePixelTexture(wtC, maxAnisotropy, 6, 10));

  // Stone
  const [stC, stCtx] = makeCanvas(16, 16);
  fillNoiseGrid(stCtx, 16, ['#6e737b', '#7b8088', '#5e636b', '#888d95'], 808);
  const stone = reg(finalizePixelTexture(stC, maxAnisotropy));

  // Picnic woven gingham cloth
  const [pcC, pcCtx] = makeCanvas(16, 16);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const rx = Math.floor(x / 4) % 2;
      const ry = Math.floor(y / 4) % 2;
      pcCtx.fillStyle =
        rx === 0 && ry === 0
          ? '#fb7185'
          : rx === 1 && ry === 1
            ? '#fef3c7'
            : '#fda4af';
      pcCtx.fillRect(x, y, 1, 1);
    }
  }
  const picnicCloth = reg(finalizePixelTexture(pcC, maxAnisotropy, 2, 2));

  // Radial contact shadow
  const [csC, csCtx] = makeCanvas(64, 64);
  const grad = csCtx.createRadialGradient(32, 32, 4, 32, 32, 30);
  grad.addColorStop(0, 'rgba(10, 14, 20, 0.55)');
  grad.addColorStop(0.6, 'rgba(10, 14, 20, 0.25)');
  grad.addColorStop(1, 'rgba(10, 14, 20, 0)');
  csCtx.fillStyle = grad;
  csCtx.fillRect(0, 0, 64, 64);
  const contactShadow = new THREE.CanvasTexture(csC);
  contactShadow.colorSpace = THREE.SRGBColorSpace;
  contactShadow.needsUpdate = true;
  created.push(contactShadow);

  // Clean Nametags — NO [MEMBER] tag, just Adiba & Itachi!
  const adibaNameTag = reg(createCleanNameTagTexture('Adiba', 'rgba(94, 234, 212, 0.5)'));
  const itachiNameTag = reg(createCleanNameTagTexture('Itachi', 'rgba(248, 113, 113, 0.45)'));

  // Anbu Porcelain Mask Texture (white with red fox markings & eye slits)
  const [amC, amCtx] = makeCanvas(8, 8);
  amCtx.fillStyle = '#f8fafc';
  amCtx.fillRect(0, 0, 8, 8);
  amCtx.fillStyle = '#dc2626'; // red Anbu markings
  amCtx.fillRect(0, 0, 2, 2);
  amCtx.fillRect(6, 0, 2, 2);
  amCtx.fillRect(3, 5, 2, 2);
  amCtx.fillStyle = '#0f172a'; // eye slits
  amCtx.fillRect(1, 3, 2, 1);
  amCtx.fillRect(5, 3, 2, 1);
  const anbuMaskFront = reg(finalizePixelTexture(amC, maxAnisotropy));

  // ==========================================================
  // ITACHI (ANBU BLACK OPS SKIN)
  // ==========================================================
  // Face (8x8): black spiky hair, headband with metallic Konoha plate, Sharingan crimson eyes, subtle tear-trough lines
  const [kfC, kfCtx] = makeCanvas(8, 8);
  kfCtx.fillStyle = '#f1c7a8';
  kfCtx.fillRect(0, 0, 8, 8);
  kfCtx.fillStyle = '#141519';
  kfCtx.fillRect(0, 0, 8, 3);
  kfCtx.fillRect(0, 3, 1, 3);
  kfCtx.fillRect(7, 3, 1, 3);
  // Headband
  kfCtx.fillStyle = '#25272d';
  kfCtx.fillRect(0, 2, 8, 1);
  kfCtx.fillStyle = '#9ca3af';
  kfCtx.fillRect(2, 2, 4, 1);
  kfCtx.fillStyle = '#d1d5db';
  kfCtx.fillRect(3, 2, 2, 1);
  // Signature hair strands framing face
  kfCtx.fillStyle = '#141519';
  kfCtx.fillRect(1, 2, 1, 2);
  kfCtx.fillRect(6, 2, 1, 2);
  kfCtx.fillRect(3, 3, 1, 1);
  // Sharingan crimson eyes
  kfCtx.fillStyle = '#ffffff';
  kfCtx.fillRect(1, 4, 1, 1);
  kfCtx.fillRect(6, 4, 1, 1);
  kfCtx.fillStyle = '#b91c1c';
  kfCtx.fillRect(2, 4, 1, 1);
  kfCtx.fillRect(5, 4, 1, 1);
  kfCtx.fillStyle = '#450a0a';
  kfCtx.fillRect(2, 5, 1, 1);
  kfCtx.fillRect(5, 5, 1, 1);
  // Itachi subtle stress/tear-trough lines under eyes
  kfCtx.fillStyle = '#c89b82';
  kfCtx.fillRect(2, 6, 1, 1);
  kfCtx.fillRect(5, 6, 1, 1);
  kfCtx.fillStyle = '#b67d65';
  kfCtx.fillRect(3, 6, 2, 1);
  const itachiFace = reg(finalizePixelTexture(kfC, maxAnisotropy));

  // Itachi Anbu Torso (8x12): black undershirt + grey Anbu tactical vest + straps
  const [ktC, ktCtx] = makeCanvas(8, 12);
  ktCtx.fillStyle = '#141519';
  ktCtx.fillRect(0, 0, 8, 12);
  ktCtx.fillStyle = '#eab897';
  ktCtx.fillRect(3, 0, 2, 1);
  ktCtx.fillStyle = '#6b7280';
  ktCtx.fillRect(1, 1, 6, 9);
  ktCtx.fillStyle = '#4b5563';
  ktCtx.fillRect(3, 1, 2, 9);
  ktCtx.fillStyle = '#9ca3af';
  ktCtx.fillRect(1, 2, 2, 2);
  ktCtx.fillRect(5, 2, 2, 2);
  ktCtx.fillRect(1, 6, 2, 3);
  ktCtx.fillRect(5, 6, 2, 3);
  ktCtx.fillStyle = '#24262b';
  ktCtx.fillRect(0, 10, 8, 2);
  ktCtx.fillStyle = '#9ca3af';
  ktCtx.fillRect(3, 10, 2, 1);
  const itachiTorso = reg(finalizePixelTexture(ktC, maxAnisotropy));

  const [kbC, kbCtx] = makeCanvas(8, 12);
  kbCtx.fillStyle = '#141519';
  kbCtx.fillRect(0, 0, 8, 12);
  kbCtx.fillStyle = '#626770';
  kbCtx.fillRect(1, 1, 6, 9);
  kbCtx.fillStyle = '#4f545c';
  kbCtx.fillRect(2, 2, 4, 7);
  kbCtx.fillStyle = '#24262b';
  kbCtx.fillRect(0, 10, 8, 2);
  const itachiBack = reg(finalizePixelTexture(kbC, maxAnisotropy));

  // Itachi Arm (4x12): black sleeve, subtle red Anbu mark, metal arm guard, skin hand
  const [kaC, kaCtx] = makeCanvas(4, 12);
  kaCtx.fillStyle = '#141519';
  kaCtx.fillRect(0, 0, 4, 9);
  kaCtx.fillStyle = '#b91c1c'; // subtle red Anbu band/tattoo accent
  kaCtx.fillRect(1, 3, 2, 1);
  kaCtx.fillStyle = '#525864';
  kaCtx.fillRect(0, 5, 4, 3);
  kaCtx.fillStyle = '#2c2f36';
  kaCtx.fillRect(0, 8, 4, 1);
  kaCtx.fillStyle = '#f1c7a8';
  kaCtx.fillRect(0, 9, 4, 3);
  const itachiArm = reg(finalizePixelTexture(kaC, maxAnisotropy));

  // Itachi Leg (4x12): black pants + white/grey shinobi bandage wrap + boots
  const [klC, klCtx] = makeCanvas(4, 12);
  klCtx.fillStyle = '#141519';
  klCtx.fillRect(0, 0, 4, 10);
  klCtx.fillStyle = '#9ca3af';
  klCtx.fillRect(0, 3, 4, 1);
  klCtx.fillRect(0, 5, 4, 1);
  klCtx.fillStyle = '#2c2f35';
  klCtx.fillRect(0, 10, 4, 2);
  klCtx.fillStyle = '#6b7280';
  klCtx.fillRect(1, 11, 2, 1);
  const itachiLeg = reg(finalizePixelTexture(klC, maxAnisotropy));

  // ==========================================================
  // ADIBA (GIRL SKIN FROM SCREENSHOT)
  // ==========================================================
  const [afC, afCtx] = makeCanvas(8, 8);
  afCtx.fillStyle = '#f5cfb4';
  afCtx.fillRect(0, 0, 8, 8);
  afCtx.fillStyle = '#6f513d';
  afCtx.fillRect(0, 0, 8, 2);
  afCtx.fillRect(0, 2, 2, 2);
  afCtx.fillRect(6, 2, 2, 3);
  afCtx.fillStyle = '#84624b';
  afCtx.fillRect(2, 1, 4, 2);
  afCtx.fillRect(1, 2, 2, 1);
  afCtx.fillStyle = '#ffffff';
  afCtx.fillRect(1, 4, 1, 2);
  afCtx.fillRect(6, 4, 1, 2);
  afCtx.fillStyle = '#4f8f82';
  afCtx.fillRect(2, 4, 1, 2);
  afCtx.fillRect(5, 4, 1, 2);
  afCtx.fillStyle = '#2d5950';
  afCtx.fillRect(2, 4, 1, 1);
  afCtx.fillRect(5, 4, 1, 1);
  afCtx.fillStyle = '#f2a29b';
  afCtx.fillRect(1, 6, 1, 1);
  afCtx.fillRect(6, 6, 1, 1);
  afCtx.fillStyle = '#c47b6c';
  afCtx.fillRect(3, 6, 2, 1);
  const adibaFace = reg(finalizePixelTexture(afC, maxAnisotropy));

  const [atC, atCtx] = makeCanvas(8, 12);
  atCtx.fillStyle = '#f5cfb4';
  atCtx.fillRect(0, 0, 8, 12);
  atCtx.fillStyle = '#6f513d';
  atCtx.fillRect(0, 0, 1, 6);
  atCtx.fillRect(7, 0, 1, 5);
  atCtx.fillStyle = '#ede8dc';
  atCtx.fillRect(1, 2, 6, 6);
  atCtx.fillStyle = '#dbd3c3';
  atCtx.fillRect(2, 3, 4, 4);
  atCtx.fillStyle = '#f8f5ee';
  atCtx.fillRect(2, 2, 4, 1);
  atCtx.fillStyle = '#7e838c';
  atCtx.fillRect(0, 9, 8, 3);
  atCtx.fillStyle = '#686d76';
  atCtx.fillRect(3, 9, 2, 3);
  atCtx.fillStyle = '#b4b8bf';
  atCtx.fillRect(2, 10, 1, 1);
  atCtx.fillRect(5, 10, 1, 1);
  const adibaTorso = reg(finalizePixelTexture(atC, maxAnisotropy));

  const [abC, abCtx] = makeCanvas(8, 12);
  abCtx.fillStyle = '#ede8dc';
  abCtx.fillRect(0, 2, 8, 7);
  abCtx.fillStyle = '#6f513d';
  abCtx.fillRect(1, 0, 6, 8);
  abCtx.fillStyle = '#84624b';
  abCtx.fillRect(2, 1, 4, 6);
  abCtx.fillStyle = '#7e838c';
  abCtx.fillRect(0, 9, 8, 3);
  const adibaBack = reg(finalizePixelTexture(abC, maxAnisotropy));

  const [aaC, aaCtx] = makeCanvas(4, 12);
  aaCtx.fillStyle = '#f5cfb4';
  aaCtx.fillRect(0, 0, 4, 12);
  aaCtx.fillStyle = '#ede8dc';
  aaCtx.fillRect(0, 1, 4, 6);
  aaCtx.fillStyle = '#dbd3c3';
  aaCtx.fillRect(0, 6, 4, 1);
  const adibaArm = reg(finalizePixelTexture(aaC, maxAnisotropy));

  const [alC, alCtx] = makeCanvas(4, 12);
  alCtx.fillStyle = '#7e838c';
  alCtx.fillRect(0, 0, 4, 2);
  alCtx.fillStyle = '#f5cfb4';
  alCtx.fillRect(0, 2, 4, 5);
  alCtx.fillStyle = '#7c523b';
  alCtx.fillRect(0, 7, 4, 5);
  alCtx.fillStyle = '#926349';
  alCtx.fillRect(1, 7, 2, 2);
  alCtx.fillStyle = '#5a3a28';
  alCtx.fillRect(0, 11, 4, 1);
  const adibaLeg = reg(finalizePixelTexture(alC, maxAnisotropy));

  return {
    grassTop,
    grassSide,
    dirt,
    birchBark,
    oakBark,
    leaves,
    woodPlank,
    water,
    stone,
    picnicCloth,
    contactShadow,
    adibaNameTag,
    itachiNameTag,
    anbuMaskFront,
    itachiFace,
    itachiTorso,
    itachiBack,
    itachiArm,
    itachiLeg,
    adibaFace,
    adibaTorso,
    adibaBack,
    adibaArm,
    adibaLeg,
    dispose: () => created.forEach((t) => t.dispose()),
  };
}
