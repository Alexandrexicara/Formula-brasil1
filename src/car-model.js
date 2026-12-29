import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = '/assets/formula-brasil1-f1.glb';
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
  const paint = material(paintHex, { metalness: 0.58, roughness: 0.27 });
  const dark = material(0x111820, { metalness: 0.76, roughness: 0.3 });
  const carbon = material(0x080b10, { metalness: 0.62, roughness: 0.38 });
  const rubber = material(0x08090c, { roughness: 0.88 });
  const rim = material(0x87919c, { metalness: 0.83, roughness: 0.27 });
  const gold = material(0xf4c738, { metalness: 0.48, roughness: 0.3 });
  const green = material(0x21a451, { metalness: 0.28, roughness: 0.38 });
  const white = material(0xf2f1e9, { metalness: 0.22, roughness: 0.4 });

  // Low central monocoque and pointed nose, with the car facing local -Z.
  mesh(new THREE.BoxGeometry(1.12, 0.42, 2.45), paint, root, [0, 0.42, 0.04]);
  mesh(new THREE.ConeGeometry(0.56, 1.48, 4, 1), paint, root, [0, 0.39, -1.71], [-Math.PI / 2, Math.PI / 4, 0]);
  mesh(new THREE.BoxGeometry(0.54, 0.15, 1.2), carbon, root, [0, 0.27, -2.23]);
  // Side pods and contrasting Brazilian-inspired accent stripes.
  for (const side of [-1, 1]) {
    mesh(new THREE.BoxGeometry(0.66, 0.4, 1.26), paint, root, [side * 0.79, 0.42, 0.12]);
    mesh(new THREE.BoxGeometry(0.055, 0.09, 0.92), white, root, [side * 0.79, 0.635, 0.12]);
    mesh(new THREE.BoxGeometry(0.06, 0.045, 0.76), green, root, [side * 0.79, 0.687, 0.12]);
    // Slick wheels and metallic hubs, front pair attached to steering pivots.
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
  // Front and rear wings, endplates, diffuser and supports.
  mesh(new THREE.BoxGeometry(3.15, 0.13, 0.48), carbon, root, [0, 0.29, -2.52]);
  for (const side of [-1, 1]) mesh(new THREE.BoxGeometry(0.09, 0.39, 0.52), dark, root, [side * 1.48, 0.47, -2.48]);
  mesh(new THREE.BoxGeometry(2.9, 0.14, 0.62), carbon, root, [0, 0.82, 1.7]);
  mesh(new THREE.BoxGeometry(2.72, 0.09, 0.14), paint, root, [0, 1.02, 1.89]);
  for (const side of [-1, 1]) mesh(new THREE.BoxGeometry(0.09, 0.5, 0.62), dark, root, [side * 1.38, 0.62, 1.71]);
  mesh(new THREE.BoxGeometry(0.72, 0.12, 0.62), carbon, root, [0, 0.25, 1.7]);
  // Cockpit, helmet and a bright safety halo.
  mesh(new THREE.CylinderGeometry(0.25, 0.36, 0.23, 20), dark, root, [0, 0.72, -0.14]);
  mesh(new THREE.SphereGeometry(0.19, 18, 14), gold, root, [0, 0.91, -0.12]);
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

function loadTemplate() {
  if (!modelPromise) {
    modelPromise = new Promise((resolve, reject) => {
      new GLTFLoader().load(MODEL_URL, (gltf) => {
        const model = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        if (!Number.isFinite(size.x + size.y + size.z) || Math.max(size.x, size.y, size.z) <= 0) {
          reject(new Error('O GLB do carro não tem dimensões válidas.'));
          return;
        }
        // Normalize incoming models to the game's ~5.3-unit car length and ground level.
        const length = Math.max(size.x, size.z);
        const scale = 5.3 / length;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
        model.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.material) node.material = Array.isArray(node.material)
              ? node.material.map((mat) => mat.clone())
              : node.material.clone();
          }
        });
        resolve(model);
      }, undefined, reject);
    });
  }
  return modelPromise;
}

export function createCarVisualGroup(paintHex = 0xc91929, onStatus = () => {}) {
  const visual = new THREE.Group();
  const fallback = createFallbackCar(paintHex);
  visual.add(fallback);
  visual.userData.frontWheels = fallback.userData.frontWheels;
  loadTemplate().then((template) => {
    const model = template.clone(true);
    model.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        if (node.material) node.material = Array.isArray(node.material)
          ? node.material.map((mat) => mat.clone())
          : node.material.clone();
      }
    });
    visual.remove(fallback);
    visual.add(model);
    visual.userData.frontWheels = [];
    visual.userData.usesGeneratedAsset = true;
    onStatus('Modelo 3D GLB do carro carregado.');
  }).catch((error) => {
    visual.userData.usesGeneratedAsset = false;
    onStatus('Usando carro 3D provisório: o arquivo ' + MODEL_URL + ' ainda não está disponível.');
    console.info('Asset GLB não encontrado; mantendo o modelo provisório 3D.', error?.message || error);
  });
  return visual;
}

export function steerFrontWheels(visual, amount) {
  for (const wheel of visual.userData.frontWheels || []) {
    wheel.rotation.y = -amount * 0.42;
  }
}
