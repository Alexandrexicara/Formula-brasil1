import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_MANIFEST_URL = '/assets/formula-brasil1-model.json';
let modelPromise;

function material(color, options = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.42, ...options });
}

function mesh(geometry, mat, parent, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(...position);
  object.rotation.set(...rotation);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function createFallbackCar(paintHex) {
  const root = new THREE.Group();
  const paint = material(paintHex, { metalness: 0.48, roughness: 0.3 });
  const dark = material(0x111820, { metalness: 0.76, roughness: 0.3 });
  const carbon = material(0x080b10, { metalness: 0.62, roughness: 0.38 });
  const rubber = material(0x08090c, { roughness: 0.88 });
  const rim = material(0x87919c, { metalness: 0.83, roughness: 0.27 });
  const gold = material(0xf4c928, { metalness: 0.42, roughness: 0.32 });
  const blue = material(0x174b9a, { metalness: 0.32, roughness: 0.36 });
  const white = material(0xf2f1e9, { metalness: 0.22, roughness: 0.4 });

  // Low central monocoque and pointed nose, with the car facing local -Z.
  mesh(new THREE.BoxGeometry(1.12, 0.42, 2.45), paint, root, [0, 0.42, 0.04]);
  mesh(new THREE.ConeGeometry(0.56, 1.48, 4, 1), paint, root, [0, 0.39, -1.71], [-Math.PI / 2, Math.PI / 4, 0]);
  mesh(new THREE.BoxGeometry(0.54, 0.15, 1.2), carbon, root, [0, 0.27, -2.23]);
  // Brazil-inspired gold stripe with narrow blue pinstripes on the upper body.
  mesh(new THREE.BoxGeometry(0.15, 0.025, 1.82), gold, root, [0, 0.644, 0.01]);
  for (const side of [-1, 1]) {
    mesh(new THREE.BoxGeometry(0.045, 0.024, 1.52), blue, root, [side * 0.115, 0.645, 0.06]);
    // Side pods with a blue lower panel and gold/white upper accents.
    mesh(new THREE.BoxGeometry(0.66, 0.4, 1.26), paint, root, [side * 0.79, 0.42, 0.12]);
    mesh(new THREE.BoxGeometry(0.64, 0.105, 0.92), blue, root, [side * 0.79, 0.37, 0.12]);
    mesh(new THREE.BoxGeometry(0.055, 0.035, 0.96), gold, root, [side * 0.79, 0.633, 0.12]);
    mesh(new THREE.BoxGeometry(0.035, 0.025, 0.72), white, root, [side * 0.79, 0.655, 0.12]);

    // Slick wheels and metallic hubs; front pair are steering pivots.
    for (const z of [-1.42, 1.22]) {
      const wheelPivot = new THREE.Group();
      wheelPivot.position.set(side * 1.18, 0.43, z);
      root.add(wheelPivot);
      mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.31, 24), rubber, wheelPivot, [0, 0, 0], [0, 0, Math.PI / 2]);
      mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.325, 20), rim, wheelPivot, [0, 0, 0], [0, 0, Math.PI / 2]);
      wheelPivot.userData.isSteeringWheel = z < 0;
      wheelPivot.userData.wheelSide = side;
      if (z < 0) root.userData.frontWheels ??= [], root.userData.frontWheels.push(wheelPivot);
    }
  }

  // Front and rear wings, livery-colored planes, endplates and diffuser.
  mesh(new THREE.BoxGeometry(3.15, 0.13, 0.48), paint, root, [0, 0.29, -2.52]);
  mesh(new THREE.BoxGeometry(2.78, 0.035, 0.12), gold, root, [0, 0.375, -2.52]);
  for (const side of [-1, 1]) mesh(new THREE.BoxGeometry(0.09, 0.39, 0.52), blue, root, [side * 1.48, 0.47, -2.48]);
  mesh(new THREE.BoxGeometry(2.9, 0.14, 0.62), carbon, root, [0, 0.82, 1.7]);
  mesh(new THREE.BoxGeometry(2.72, 0.09, 0.14), paint, root, [0, 1.02, 1.89]);
  mesh(new THREE.BoxGeometry(2.18, 0.025, 0.15), gold, root, [0, 1.074, 1.89]);
  for (const side of [-1, 1]) mesh(new THREE.BoxGeometry(0.09, 0.5, 0.62), blue, root, [side * 1.38, 0.62, 1.71]);
  mesh(new THREE.BoxGeometry(0.72, 0.12, 0.62), carbon, root, [0, 0.25, 1.7]);

  // Cockpit, visible driver, blue/yellow helmet and bright safety halo.
  mesh(new THREE.CylinderGeometry(0.25, 0.36, 0.23, 20), dark, root, [0, 0.72, -0.14]);
  mesh(new THREE.CapsuleGeometry(0.2, 0.22, 4, 12), paint, root, [0, 0.69, 0.13]);
  mesh(new THREE.SphereGeometry(0.19, 18, 14), gold, root, [0, 0.91, -0.12]);
  const helmetBand = mesh(new THREE.SphereGeometry(0.194, 18, 14), blue, root, [0, 0.92, -0.12]);
  helmetBand.scale.set(1.01, 0.34, 1.02);
  mesh(new THREE.SphereGeometry(0.115, 18, 12), material(0x182c38, { metalness: 0.5, roughness: 0.18 }), root, [0, 0.93, -0.23]);
  const haloPoints = [
    new THREE.Vector3(0, 0.82, -0.49), new THREE.Vector3(0, 1.31, -0.57),
    new THREE.Vector3(0, 1.34, 0.03), new THREE.Vector3(0, 0.82, 0.14),
    new THREE.Vector3(0, 0.82, -0.49),
  ];
  const halo = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(haloPoints), 40, 0.035, 8, false), gold);
  halo.castShadow = true;
  root.add(halo);
  root.userData.frontWheels ??= [];
  return root;
}

function normalizeModel(model) {
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  if (!Number.isFinite(size.x + size.y + size.z) || Math.max(size.x, size.y, size.z) <= 0) {
    throw new Error('O GLB do carro não tem dimensões válidas.');
  }
  // Normalize incoming models to the game's ~5.3-unit car length and ground level.
  const length = Math.max(size.x, size.z);
  const scale = 5.3 / length;
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  model.traverse((node) => {
    if (!node.isMesh) return;
    node.castShadow = true;
    node.receiveShadow = true;
    if (node.material) node.material = Array.isArray(node.material)
      ? node.material.map((mat) => mat.clone())
      : node.material.clone();
  });
  return model;
}

function loadTemplate() {
  if (!modelPromise) {
    modelPromise = fetch(MODEL_MANIFEST_URL)
      .then((response) => {
        if (!response.ok) throw new Error('O manifesto do modelo 3D não foi encontrado.');
        return response.json();
      })
      .then(async (config) => {
        const modelUrl = typeof config?.modelUrl === 'string' ? config.modelUrl.trim() : '';
        if (!modelUrl) return null;
        const gltf = await new GLTFLoader().loadAsync(modelUrl);
        return normalizeModel(gltf.scene);
      })
      .catch((error) => {
        console.info('Mantendo o carro 3D provisório:', error?.message || error);
        return null;
      });
  }
  return modelPromise;
}

export function createCarVisualGroup(paintHex = 0x087f4b, onStatus = () => {}) {
  const visual = new THREE.Group();
  const fallback = createFallbackCar(paintHex);
  visual.add(fallback);
  visual.userData.frontWheels = fallback.userData.frontWheels;
  visual.userData.usesGeneratedAsset = false;
  loadTemplate().then((template) => {
    if (!template) return;
    const model = template.clone(true);
    model.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      if (node.material) node.material = Array.isArray(node.material)
        ? node.material.map((mat) => mat.clone())
        : node.material.clone();
    });
    visual.remove(fallback);
    visual.add(model);
    visual.userData.frontWheels = [];
    visual.userData.usesGeneratedAsset = true;
    onStatus('Modelo 3D GLB do carro carregado.');
  });
  return visual;
}

export function steerFrontWheels(visual, amount) {
  for (const wheel of visual.userData.frontWheels || []) {
    wheel.rotation.y = -amount * 0.42;
  }
}
