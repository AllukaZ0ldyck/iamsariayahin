import * as THREE from "three";

function canvasTexture(
  size: number,
  paint: (ctx: CanvasRenderingContext2D, size: number) => void,
  repeat = 1,
) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D is required for procedural journey textures.");
  }
  paint(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function noise(ctx: CanvasRenderingContext2D, size: number, alpha: number) {
  const image = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 255 * alpha;
    image.data[i] = Math.min(255, Math.max(0, image.data[i] + n));
    image.data[i + 1] = Math.min(255, Math.max(0, image.data[i + 1] + n));
    image.data[i + 2] = Math.min(255, Math.max(0, image.data[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}

export function makePlasterTexture(base: string, dirt = 0.08) {
  return canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    noise(ctx, size, dirt);
    ctx.globalAlpha = 0.08;
    for (let i = 0; i < 18; i += 1) {
      ctx.fillStyle = i % 2 ? "#000000" : "#ffffff";
      ctx.fillRect(Math.random() * size, Math.random() * size, 40, 2);
    }
    ctx.globalAlpha = 1;
  }, 2);
}

export function makeRoofTexture(base: string) {
  return canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "rgba(20,16,12,0.28)";
    ctx.lineWidth = 2;
    for (let y = 0; y < size; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
    noise(ctx, size, 0.1);
  }, 3);
}

export function makeRoadTexture() {
  return canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = "#4a4d4c";
    ctx.fillRect(0, 0, size, size);
    noise(ctx, size, 0.16);
    ctx.fillStyle = "rgba(230,230,220,0.55)";
    ctx.fillRect(size * 0.48, 0, 6, size);
  }, 1);
}

export function makeSandTexture() {
  return canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = "#3a3532";
    ctx.fillRect(0, 0, size, size);
    noise(ctx, size, 0.22);
    ctx.fillStyle = "rgba(90,82,74,0.25)";
    for (let i = 0; i < 40; i += 1) {
      ctx.beginPath();
      ctx.arc(Math.random() * size, Math.random() * size, Math.random() * 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }, 8);
}

export function makeFoliageTexture() {
  return canvasTexture(128, (ctx, size) => {
    ctx.fillStyle = "#46663a";
    ctx.fillRect(0, 0, size, size);
    noise(ctx, size, 0.2);
  }, 1);
}

export function makeNormalFromNoise(size = 128, strength = 18) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D is required for procedural journey textures.");
  }
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4;
      const nx = 128 + (Math.random() - 0.5) * strength;
      const ny = 128 + (Math.random() - 0.5) * strength;
      image.data[i] = nx;
      image.data[i + 1] = ny;
      image.data[i + 2] = 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  return texture;
}

export type JourneyMaterials = ReturnType<typeof createJourneyMaterials>;

export function createJourneyMaterials() {
  const plasterWhite = makePlasterTexture("#f3eee4", 0.07);
  const plasterCream = makePlasterTexture("#efe4cf", 0.08);
  const plasterWarm = makePlasterTexture("#e7d7c0", 0.09);
  const roofClay = makeRoofTexture("#8d4a32");
  const roofMetal = makeRoofTexture("#8b9094");
  const roofDark = makeRoofTexture("#5c4638");
  const road = makeRoadTexture();
  const sand = makeSandTexture();
  const foliage = makeFoliageTexture();
  const plasterNormal = makeNormalFromNoise(128, 14);
  const sandNormal = makeNormalFromNoise(128, 22);

  const materials = {
    plasterWhite: new THREE.MeshStandardMaterial({
      map: plasterWhite,
      normalMap: plasterNormal,
      roughness: 0.86,
      metalness: 0.02,
      color: "#f4efe6",
    }),
    plasterCream: new THREE.MeshStandardMaterial({
      map: plasterCream,
      normalMap: plasterNormal,
      roughness: 0.84,
      metalness: 0.02,
      color: "#f0e4cf",
    }),
    plasterWarm: new THREE.MeshStandardMaterial({
      map: plasterWarm,
      roughness: 0.88,
      metalness: 0.02,
      color: "#e6d3b8",
    }),
    weatheredWhite: new THREE.MeshStandardMaterial({
      map: plasterWhite,
      roughness: 0.92,
      metalness: 0.01,
      color: "#ddd6c8",
    }),
    roofClay: new THREE.MeshStandardMaterial({
      map: roofClay,
      roughness: 0.78,
      metalness: 0.04,
      color: "#9a5236",
    }),
    roofMetal: new THREE.MeshStandardMaterial({
      map: roofMetal,
      roughness: 0.48,
      metalness: 0.28,
      color: "#9aa0a4",
    }),
    roofDark: new THREE.MeshStandardMaterial({
      map: roofDark,
      roughness: 0.7,
      metalness: 0.08,
      color: "#5a4336",
    }),
    trim: new THREE.MeshStandardMaterial({
      color: "#c4b49a",
      roughness: 0.7,
      metalness: 0.04,
    }),
    shutter: new THREE.MeshStandardMaterial({
      color: "#7a2f28",
      roughness: 0.62,
      metalness: 0.05,
    }),
    wood: new THREE.MeshStandardMaterial({
      color: "#6b4a32",
      roughness: 0.8,
      metalness: 0.02,
    }),
    glass: new THREE.MeshStandardMaterial({
      color: "#8fb4c4",
      roughness: 0.18,
      metalness: 0.08,
      transparent: true,
      opacity: 0.78,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: "#b7b1a6",
      roughness: 0.9,
      metalness: 0.03,
    }),
    road: new THREE.MeshStandardMaterial({
      map: road,
      roughness: 0.92,
      metalness: 0.02,
      color: "#f2efe8",
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    }),
    street: new THREE.MeshStandardMaterial({
      color: "#7c7870",
      roughness: 0.95,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
    sand: new THREE.MeshStandardMaterial({
      map: sand,
      normalMap: sandNormal,
      roughness: 0.95,
      metalness: 0.01,
      color: "#3d3834",
    }),
    foliage: new THREE.MeshStandardMaterial({
      map: foliage,
      roughness: 0.9,
      metalness: 0,
      color: "#ffffff",
    }),
    foliageDeep: new THREE.MeshStandardMaterial({
      roughness: 0.88,
      metalness: 0,
      color: "#3d5c36",
    }),
    foliageFoothill: new THREE.MeshStandardMaterial({
      roughness: 0.9,
      metalness: 0,
      color: "#547240",
    }),
    foliageMontane: new THREE.MeshStandardMaterial({
      roughness: 0.9,
      metalness: 0,
      color: "#3a5a38",
    }),
    foliageMountain: new THREE.MeshStandardMaterial({
      roughness: 0.88,
      metalness: 0,
      color: "#ffffff",
      vertexColors: true,
    }),
    canopyClump: new THREE.MeshStandardMaterial({
      roughness: 0.9,
      metalness: 0,
      color: "#ffffff",
      vertexColors: true,
    }),
    trunk: new THREE.MeshStandardMaterial({
      color: "#6d5138",
      roughness: 0.92,
      metalness: 0,
    }),
    plaza: new THREE.MeshStandardMaterial({
      color: "#c9b7a4",
      roughness: 0.86,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
    emissivePin: new THREE.MeshStandardMaterial({
      color: "#d4452f",
      emissive: "#d4452f",
      emissiveIntensity: 0.55,
      roughness: 0.4,
      metalness: 0.1,
    }),
  };

  return materials;
}

export function disposeJourneyMaterials(materials: JourneyMaterials) {
  Object.values(materials).forEach((material) => {
    const std = material as THREE.MeshStandardMaterial;
    std.map?.dispose();
    std.normalMap?.dispose();
    material.dispose();
  });
}
