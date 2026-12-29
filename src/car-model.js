import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCarGeometry, CarRig } from './apex-car/CarModel.ts';
import { CarMaterialLibrary } from './apex-car/materials.ts';

const MODEL_MANIFEST_URL = '/assets/formula-brasil1-model.json';
let modelPromise;
const geometries = new Map();

function getGeometry(detail) {
  if (!geometries.has(detail)) geometries.set(detail, buildCarGeometry(detail));
  return geometries.get(detail);
}

function colorCss(color) {
  return `#${new THREE.Color(color).getHexString()}`;
}

function createApexCar(paintHex, detail) {
  const primary = colorCss(paintHex);
  const teamId = `formula-brasil1-${new THREE.Color(paintHex).getHexString()}-${detail}`;
  const team = {
    id: teamId,
    name: 'Brasil Racing',
    shortName: 'BR1',
    country: 'BR',
    primaryColor: primary,
    secondaryColor: '#f1c83b',
    accentColor: '#174f91',
    liveryStyle: 'stripes',
    engineSupplier: 'Brasil Racing Power',
    performance: { power: 1, aero: 1, reliability: 1, pitCrew: 1 },
    pitBoxIndex: 0,
  };
  const driver = {
    id: `${teamId}-driver`,
    name: 'Piloto Brasil',
    code: 'BR1',
    number: 1,
    teamId,
    country: 'BR',
    helmet: ['#f1c83b', '#174f91', '#f4f4ef'],
    skill: { pace: 0.85, consistency: 0.85, aggression: 0.7, racecraft: 0.8, wet: 0.75, defending: 0.8 },
    bio: 'Piloto do Formula Brasil 1',
  };

  const materials = new CarMaterialLibrary(detail === 'high' ? 1024 : 512);
  const rig = new CarRig(getGeometry(detail), materials, team, driver, 'soft', {
    arms: detail === 'high',
    driver: true,
  });
  // Apex uses +Z as forward; Formula Brasil 1's vehicle root faces -Z.
  rig.root.rotation.y = Math.PI;
  const visual = new THREE.Group();
  visual.add(rig.root);
  visual.userData.apexRig = rig;
  visual.userData.frontWheels = rig.wheels.slice(0, 2).map((wheel) => wheel.hub);
  visual.userData.wheelSpins = rig.wheels.map((wheel) => wheel.spin);
  visual.userData.steeringGroup = rig.steering;
  visual.userData.carSource = 'apex-formula · MIT · procedural 3D';
  visual.userData.usesGeneratedAsset = false;
  return visual;
}

function normalizeModel(model) {
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  if (!Number.isFinite(size.x + size.y + size.z) || Math.max(size.x, size.y, size.z) <= 0) {
    throw new Error('O GLB do carro não tem dimensões válidas.');
  }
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
        console.info('Mantendo o carro Apex procedural:', error?.message || error);
        return null;
      });
  }
  return modelPromise;
}

export function createCarVisualGroup(paintHex = 0x087f4b, onStatus = () => {}, detail = 'high') {
  const visual = new THREE.Group();
  const fallback = createApexCar(paintHex, detail);
  visual.add(fallback);
  visual.userData.frontWheels = fallback.userData.frontWheels;
  visual.userData.wheelSpins = fallback.userData.wheelSpins;
  visual.userData.steeringGroup = fallback.userData.steeringGroup;
  visual.userData.carSource = fallback.userData.carSource;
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
    visual.userData.wheelSpins = [];
    visual.userData.steeringGroup = null;
    visual.userData.carSource = 'GLB configurado no manifesto';
    visual.userData.usesGeneratedAsset = true;
    onStatus('Modelo 3D GLB do carro carregado.');
  });
  return visual;
}

export function steerFrontWheels(visual, amount) {
  for (const wheel of visual.userData.frontWheels || []) {
    wheel.rotation.y = -amount * 0.42;
  }
  if (visual.userData.steeringGroup) {
    visual.userData.steeringGroup.rotation.z = -amount * 0.16;
  }
}

export function spinCarWheels(visual, angle) {
  for (const wheel of visual.userData.wheelSpins || []) wheel.rotation.x = angle;
}
