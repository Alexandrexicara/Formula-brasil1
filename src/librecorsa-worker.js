import init, { WasmSimWorld } from '../public/wasm/librecorsa/lc-sim-st.js';

const ABI_BYTES = 27648;
const CMD = 64;
const POSE = 320;
const CAR_STRIDE = 192;
const VALID = 1;
const ABI_MAGIC = 0x4c435634;
const ABI_VERSION = 2;
let world;
let shared;
let dv;
let seq = 0;
let running = false;
let lastPose = null;

// LCTG v1: one grid cell containing the triangulated asphalt ribbon. This is a real
// ground collider payload (not visual mesh metadata); walls are intentionally absent.
function makeTrackBlob(points, width = 19) {
  const tris = [];
  const triLayer = [];
  const triUVAt = [];
  const triUV = [];
  const triNormal = [];
  const triVertNormal = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const a = points[i], b = points[(i + 1) % n];
    const tx = b.x - a.x, tz = b.z - a.z, len = Math.hypot(tx, tz) || 1;
    const sx = -tz / len * width / 2, sz = tx / len * width / 2;
    const v = [[a.x - sx, 0, a.z - sz], [a.x + sx, 0, a.z + sz], [b.x - sx, 0, b.z - sz], [b.x + sx, 0, b.z + sz]];
    // Upward-facing triangles in the LCTG coordinate system.
    for (const tri of [[v[0], v[2], v[1]], [v[1], v[2], v[3]]]) {
      tris.push(...tri[0], ...tri[1], ...tri[2]);
      triLayer.push(0); triUVAt.push(-1); triNormal.push(0, 1, 0); triVertNormal.push(0,1,0, 0,1,0, 0,1,0);
    }
  }
  const count = triLayer.length;
  const header = 64, layer = 64, start = header + layer;
  const sections = [new Float32Array(tris), new Uint8Array(triLayer), new Int32Array(triUVAt), new Float32Array(triUV), new Float32Array(triNormal), new Float32Array(triVertNormal), new Uint32Array([0, count]), new Uint32Array(Array.from({length:count},(_,i)=>i)), new Int32Array([-1]), new Uint8Array([0])];
  const align = n => (n + 7) & ~7;
  const offsets=[]; let total=start;
  for (const s of sections) { offsets.push(total); total=align(total+s.byteLength); }
  const name = new TextEncoder().encode('Formula Brasil 1 asphalt'); total += align(name.length);
  const out = new Uint8Array(total), d = new DataView(out.buffer);
  d.setUint32(0,0x4754434c,true); d.setUint32(4,1,true);
  const xs=points.map(p=>p.x), zs=points.map(p=>p.z);
  d.setFloat64(8,Math.min(...xs)-width/2,true); d.setFloat64(16,Math.min(...zs)-width/2,true);
  d.setUint32(24,1,true); d.setUint32(28,1,true); d.setUint32(32,1,true); d.setUint32(36,1,true); d.setUint32(40,count,true); d.setUint32(44,0,true); d.setUint32(48,2,true); d.setUint32(52,count,true); d.setUint32(56,1,true);
  const lo=64; d.setUint8(lo,0); d.setUint8(lo+1,1|4|32); // road collider, drivable, valid track
  [1,1,1,.012,0,0,0,0,Infinity,1].forEach((v,i)=>d.setFloat32(lo+4+i*4,v,true));
  d.setUint32(lo+44,0,true); d.setUint32(lo+48,name.length,true);
  let at=start;
  for (const s of sections) { out.set(new Uint8Array(s.buffer),at); at=align(at+s.byteLength); }
  out.set(name,at);
  return out;
}

function emit(type, data={}) { postMessage({type,...data}); }
function readPose() {
  // wasm writes a three-slot pose ring; choose the newest pose front index.
  const front = dv.getUint32(8, true) % 3;
  const at = POSE + front * 20 * CAR_STRIDE;
  const flags = dv.getUint32(at + 184, true);
  if (!(flags & VALID)) return null;
  return { x:dv.getFloat64(at,true), y:dv.getFloat64(at+8,true), z:dv.getFloat64(at+16,true), qx:dv.getFloat64(at+24,true), qy:dv.getFloat64(at+32,true), qz:dv.getFloat64(at+40,true), qw:dv.getFloat64(at+48,true), speed:dv.getFloat32(at+76,true), gear:dv.getInt8(at+178) };
}

onmessage = async ({data}) => {
  try {
    if (data.type === 'init') {
      await init(new URL('../public/wasm/librecorsa/lc-sim-st_bg.wasm', import.meta.url));
      if (world) world.free();
      world = new WasmSimWorld(); world.set_hash_in_hud(false);
      const track = makeTrackBlob(data.points);
      world.load_track_lctg(track);
      world.spawn_car(0,0,data.x,0.08,data.z,data.yaw,0);
      shared = new Uint8Array(ABI_BYTES); dv = new DataView(shared.buffer);
      dv.setUint32(0,ABI_MAGIC,true); dv.setUint32(4,ABI_VERSION,true);
      dv.setFloat64(CMD + 16, 0.002, true);
      dv.setUint32(CMD + 76, 0, true);
      world.step_500hz(shared, 1);
      lastPose = readPose();
      emit('ready', {trackBytes:track.byteLength, trackTriangles:(data.points.length*2)});
      if (lastPose) emit('pose', lastPose);
      return;
    }
    if (data.type === 'input' && world) {
      const at=CMD;
      shared.fill(0,at,at+128);
      dv.setUint32(at,++seq,true);
      dv.setFloat64(at+16,Math.max(.001,Math.min(.1,data.dt||1/30)),true);
      dv.setFloat32(at+24,Math.max(0,Math.min(1,data.throttle||0)),true);
      dv.setFloat32(at+28,Math.max(0,Math.min(1,data.brake||0)),true);
      dv.setFloat32(at+32,Math.max(-1,Math.min(1,data.steer||0)),true);
      dv.setFloat32(at+36,0,true); dv.setUint32(at+68,1,true);
      world.step_500hz(shared,Math.max(1,Math.min(50,Math.round((data.dt||1/30)*500))));
      lastPose=readPose();
      if(lastPose) emit('pose',lastPose);
      return;
    }
    if (data.type === 'dispose' && world) { world.free(); world=null; }
  } catch(error) { emit('error',{message:error?.stack||String(error)}); }
};
