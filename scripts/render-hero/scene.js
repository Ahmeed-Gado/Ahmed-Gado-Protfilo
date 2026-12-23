/* Offline renderer for the hero camera move. Runs in headless Chrome only; nothing here ships to visitors. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const params = new URLSearchParams(location.search);
const WIDTH = Number(params.get("w") ?? 1600);
const HEIGHT = Number(params.get("h") ?? 900);
const SAMPLES = Number(params.get("samples") ?? 48);
const PORTRAIT = HEIGHT > WIDTH;

const canvas = document.createElement("canvas");
document.body.append(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setSize(WIDTH, HEIGHT, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#ffffff");
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.62;

const metal = (color, roughness) => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness });
const shell = new THREE.MeshStandardMaterial({ color: "#d20a14", metalness: 0.35, roughness: 0.38 });
const shellDark = metal("#8f0a11", 0.42);
const black = new THREE.MeshStandardMaterial({ color: "#08080a", roughness: 0.6 });
const keyMat = new THREE.MeshStandardMaterial({ color: "#101113", roughness: 0.7 });

function add(parent, geometry, material, x, y, z, { cast = true, receive = true } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

function slab(w, d, h, radius, bevel = 0.018) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2, r = radius;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + d - r); s.absarc(x + w - r, y + d - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + d); s.absarc(x + r, y + d - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 5, curveSegments: 20 });
  g.translate(0, 0, bevel);
  g.rotateX(-Math.PI / 2);
  return g;
}

/* ---------- laptop: units are decimetres, the user sits at +z ---------- */
const W = 3.12, D = 2.21, BASE_H = 0.11, LID_H = 0.045;
const laptop = new THREE.Group();
scene.add(laptop);
add(laptop, slab(W, D, BASE_H, 0.13), shell, 0, 0.02, 0);
for (const [x, z] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) add(laptop, new THREE.CylinderGeometry(0.08, 0.08, 0.03, 24), black, x, 0.01, z);

const deckY = 0.02 + BASE_H;
add(laptop, slab(2.76, 1.12, 0.012, 0.05, 0.004), black, 0, deckY - 0.008, -0.33, { cast: false });
add(laptop, slab(1.3, 0.78, 0.008, 0.05, 0.003), shellDark, 0, deckY - 0.004, 0.65, { cast: false });
add(laptop, slab(1.285, 0.765, 0.01, 0.045, 0.003), new THREE.MeshStandardMaterial({ color: "#c20b14", metalness: 0.3, roughness: 0.32 }), 0, deckY - 0.004, 0.65, { cast: false });

const ROWS = [
  { h: 0.12, keys: [["esc", 1.5], ..."F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12".split(" ").map((k) => [k, 1]), ["", 1]] },
  { h: 0.185, keys: [..."` 1 2 3 4 5 6 7 8 9 0 - =".split(" ").map((k) => [k, 1]), ["delete", 1.5]] },
  { h: 0.185, keys: [["tab", 1.5], ..."Q W E R T Y U I O P [ ] \\".split(" ").map((k) => [k, 1])] },
  { h: 0.185, keys: [["caps", 1.75], ..."A S D F G H J K L ; '".split(" ").map((k) => [k, 1]), ["return", 1.75]] },
  { h: 0.185, keys: [["shift", 2.25], ..."Z X C V B N M , . /".split(" ").map((k) => [k, 1]), ["shift", 2.25]] },
  { h: 0.185, keys: [["fn", 1], ["ctrl", 1], ["opt", 1], ["cmd", 1.25], ["", 5.5], ["cmd", 1.25], ["opt", 1], ["", 0.83], ["", 0.84], ["", 0.83]] },
];
const keys = [];
function legend(text, w, h) {
  const c = document.createElement("canvas");
  c.width = Math.round(w * 700); c.height = Math.round(h * 700);
  const g = c.getContext("2d");
  g.fillStyle = "#e9eaec"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `500 ${text.length > 1 ? 30 : 54}px Arial`;
  g.fillText(text, c.width / 2, c.height / 2 + 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return new THREE.MeshBasicMaterial({ map: t, transparent: true });
}
{
  const gap = 0.022, unit = (2.7 + gap) / 14.5;
  let z = -0.33 - 0.535;
  for (const row of ROWS) {
    let x = -1.35;
    for (const [label, size] of row.keys) {
      const w = size * unit - gap, h = row.h - gap;
      const key = new THREE.Group();
      key.position.set(x + w / 2, deckY + 0.012, z + h / 2);
      add(key, new RoundedBoxGeometry(w, 0.03, h, 3, 0.012), keyMat, 0, 0, 0);
      if (label) {
        const p = add(key, new THREE.PlaneGeometry(w, h), legend(label, w, h), 0, 0.0158, 0, { cast: false, receive: false });
        p.rotation.x = -Math.PI / 2;
      }
      laptop.add(key);
      keys.push({ key, label, y: key.position.y });
      x += w + gap;
    }
    z += row.h;
  }
}

/* lid: hinged at the back edge, tilted 18 degrees past upright */
const lid = new THREE.Group();
lid.position.set(0, deckY + 0.005, -D / 2 + 0.05);
lid.rotation.x = Math.PI / 2 - THREE.MathUtils.degToRad(18);
laptop.add(lid);
add(lid, slab(W, D - 0.06, LID_H, 0.13, 0.014), shell, 0, -LID_H, -(D - 0.06) / 2);
const bezelW = W - 0.05, bezelD = D - 0.11;
add(lid, slab(bezelW, bezelD, 0.006, 0.11, 0.002), black, 0, -0.002, -(D - 0.06) / 2, { cast: false });
add(laptop, new THREE.CylinderGeometry(0.045, 0.045, 2.5, 32).rotateZ(Math.PI / 2), black, 0, deckY + 0.005, -D / 2 + 0.045);

/* monogram on the outside of the lid, instead of a real maker's logo */
{
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.font = "italic 190px Georgia"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff";
  g.fillText("ag", 236, 118);
  g.beginPath(); g.arc(350, 170, 15, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  const m = add(lid, new THREE.PlaneGeometry(0.72, 0.36), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.4, metalness: 0.2 }), 0, -LID_H - 0.002, -(D - 0.06) / 2, { cast: false });
  m.geometry.rotateZ(Math.PI);
  m.rotation.x = Math.PI / 2;
}

/* screen */
const SCREEN_W = 2.96, SCREEN_H = 1.85;
const screenCanvas = document.createElement("canvas");
screenCanvas.width = 2560; screenCanvas.height = 1600;
const sg = screenCanvas.getContext("2d");
const screenTexture = new THREE.CanvasTexture(screenCanvas);
screenTexture.colorSpace = THREE.SRGBColorSpace; screenTexture.anisotropy = 16;
const screen = add(lid, new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), new THREE.MeshBasicMaterial({ map: screenTexture }), 0, 0.0065, -(D - 0.06) / 2 - 0.02, { cast: false, receive: false });
screen.rotation.x = -Math.PI / 2;

const CODE = [
  [["test", "#E50914"], ["(", "#111"], ["'counsellor cannot open another agent file'", "#6b6f76"], [", async () => {", "#111"]],
  [["  const ", "#E50914"], ["counsellor = ", "#111"], ["await ", "#E50914"], ["signIn(", "#111"], ["'counsellor'", "#6b6f76"], [");", "#111"]],
  [["  const ", "#E50914"], ["response = ", "#111"], ["await ", "#E50914"], ["counsellor.get(", "#111"], ["'/students/42/files'", "#6b6f76"], [");", "#111"]],
  [],
  [["  expect", "#E50914"], ["(response.status).toBe(", "#111"], ["403", "#E50914"], [");", "#111"]],
  [["});", "#111"]],
  [],
  [["test", "#E50914"], ["(", "#111"], ["'admin can open the same file'", "#6b6f76"], [", async () => {", "#111"]],
  [["  const ", "#E50914"], ["admin = ", "#111"], ["await ", "#E50914"], ["signIn(", "#111"], ["'admin'", "#6b6f76"], [");", "#111"]],
  [["  const ", "#E50914"], ["response = ", "#111"], ["await ", "#E50914"], ["admin.get(", "#111"], ["'/students/42/files'", "#6b6f76"], [");", "#111"]],
  [],
  [["  expect", "#E50914"], ["(response.status).toBe(", "#111"], ["200", "#E50914"], [");", "#111"]],
  [["});", "#111"]],
];
const TOTAL = CODE.flat().reduce((n, [t]) => n + t.length, 0);
let lastChar = "";
function drawScreen(typed, whiteout) {
  sg.globalAlpha = 1;
  sg.fillStyle = "#fff"; sg.fillRect(0, 0, 2560, 1600);
  sg.fillStyle = "#f4f4f5"; sg.fillRect(0, 0, 2560, 96);
  ["#E50914", "#c9cacd", "#c9cacd"].forEach((c, i) => { sg.fillStyle = c; sg.beginPath(); sg.arc(64 + i * 52, 48, 15, 0, 7); sg.fill(); });
  sg.font = "36px Consolas, monospace"; sg.fillStyle = "#6b6f76"; sg.textBaseline = "middle"; sg.fillText("access.test.ts", 250, 50);
  let left = Math.floor(typed * TOTAL), done = false;
  sg.font = "50px Consolas, monospace";
  CODE.forEach((line, i) => {
    const y = 220 + i * 98;
    sg.fillStyle = "#b9bbbf"; sg.fillText(String(i + 1).padStart(2, " "), 70, y);
    let x = 200;
    for (const [text, color] of line) {
      const part = text.slice(0, Math.max(0, left)); left -= text.length;
      if (part) lastChar = part.at(-1);
      sg.fillStyle = color; sg.fillText(part, x, y); x += sg.measureText(part).width;
      if (left <= 0 && !done) { done = true; sg.fillStyle = "#E50914"; sg.fillRect(x + 4, y - 32, 6, 62); }
    }
  });
  sg.globalAlpha = whiteout; sg.fillStyle = "#fff"; sg.fillRect(0, 0, 2560, 1600);
  screenTexture.needsUpdate = true;
}

/* ---------- desk props ---------- */
const desk = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: "#20242c", opacity: 0.62 }));
desk.rotation.x = -Math.PI / 2; desk.receiveShadow = true; desk.renderOrder = 2; scene.add(desk);
/* white table top: hides everything of the person below its far edge */
const DESK_EDGE = 2.1;
const top = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ color: "#ffffff" }));
top.rotation.x = -Math.PI / 2; top.position.set(0, -0.004, DESK_EDGE - 10); scene.add(top);

/* ---------- the person: the profile portrait as a cutout, sitting at the desk ---------- */
const portrait = await new THREE.TextureLoader().loadAsync("/person.png");
portrait.colorSpace = THREE.SRGBColorSpace; portrait.anisotropy = 16;
const PERSON_H = 6.1;
const person = new THREE.Mesh(
  new THREE.PlaneGeometry(PERSON_H * portrait.image.width / portrait.image.height, PERSON_H),
  new THREE.MeshBasicMaterial({ map: portrait, transparent: true, depthWrite: false }));
person.position.set(0, PERSON_H / 2 - 0.22, DESK_EDGE + 0.4); person.rotation.y = Math.PI; person.renderOrder = 1;
scene.add(person);
const props = new THREE.Group(); scene.add(props);
{
  const ceramic = new THREE.MeshStandardMaterial({ color: "#f6f6f4", roughness: 0.35 });
  const mug = new THREE.Group(); mug.position.set(2.45, 0, 0.1); props.add(mug);
  const profile = [[0, 0], [0.3, 0], [0.34, 0.03], [0.36, 0.1], [0.36, 0.86], [0.345, 0.88], [0.325, 0.86], [0.32, 0.12], [0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
  const cup = add(mug, new THREE.LatheGeometry(profile, 72), ceramic, 0, 0, 0); cup.material.side = THREE.DoubleSide;
  add(mug, new THREE.CircleGeometry(0.322, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#2a1710", roughness: 0.15 }), 0, 0.72, 0, { cast: false });
  const handle = add(mug, new THREE.TorusGeometry(0.22, 0.045, 16, 48, Math.PI), ceramic, 0.34, 0.45, 0); handle.rotation.z = -Math.PI / 2;
  const book = new THREE.Group(); book.position.set(-2.75, 0, 0.35); book.rotation.y = 0.16; props.add(book);
  add(book, slab(1.35, 1.95, 0.13, 0.05, 0.01), new THREE.MeshStandardMaterial({ color: "#f3f2ee", roughness: 0.9 }), 0, 0, 0);
  add(book, slab(1.4, 2.0, 0.025, 0.06, 0.008), new THREE.MeshStandardMaterial({ color: "#b8000a", roughness: 0.7 }), 0, 0.13, 0);
  const pencil = add(book, new THREE.CylinderGeometry(0.034, 0.034, 1.5, 6).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#17181a", roughness: 0.4 }), 0.18, 0.19, 0.05); pencil.rotation.y = 0.5;
}

/* ---------- light: one soft key plus a sampled dome, averaged per frame ---------- */
function shadowLight(intensity, size) {
  const l = new THREE.DirectionalLight("#fff", intensity);
  l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.012;
  Object.assign(l.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 30 });
  scene.add(l, l.target); return l;
}
const key = shadowLight(1.5, 5.5);
const dome = shadowLight(0.9, 5.5);
/* unshadowed fill on the back of the lid so the opening frame reads as a clear red */
const fill = new THREE.DirectionalLight("#fff", 1.7);
fill.position.set(-2, 3, -9);
scene.add(fill);

function halton(i, b) { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }

/* ---------- camera path ---------- */
const camera = new THREE.PerspectiveCamera(32, WIDTH / HEIGHT, 0.02, 80);
scene.updateMatrixWorld(true);
const screenCentre = screen.getWorldPosition(new THREE.Vector3());
const screenNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(screen.getWorldQuaternion(new THREE.Quaternion()));
const ease = (t) => t * t * (3 - 2 * t);
const ramp = (t, a, b) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const lerp = THREE.MathUtils.lerp;

function placeCamera(t) {
  /* face to face across the desk, in towards the laptop, round to 24deg (over the right shoulder), then square on to the screen */
  const orbit = ramp(t, 0.05, 0.66), approach = ramp(t, 0, 0.26), push = ramp(t, 0.56, 1);
  const azimuth = THREE.MathUtils.degToRad(lerp(180, 24, orbit));
  const elevation = THREE.MathUtils.degToRad(lerp(lerp(3.5, 13, approach), 33, Math.sin(orbit * Math.PI * 0.62) / Math.sin(Math.PI * 0.62)));
  const radius = PORTRAIT ? lerp(19, 13.6, approach) : lerp(11.7, 7.4, approach);
  const target = new THREE.Vector3(0, lerp(PORTRAIT ? 2.6 : 2.8, 0.7, approach), 0);
  const pos = new THREE.Vector3(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation)).multiplyScalar(radius).add(target);
  const vFov = THREE.MathUtils.degToRad(camera.fov);
  /* final distance: the screen overfills the frame in both directions */
  const fit = Math.min(SCREEN_H / 2 / Math.tan(vFov / 2), SCREEN_W / 2 / Math.tan(vFov / 2) / camera.aspect) * 0.8;
  const endPos = screenCentre.clone().addScaledVector(screenNormal, fit);
  const travel = push * push * 0.35 + push * 0.65;
  camera.position.copy(pos).lerp(endPos, travel);
  camera.lookAt(target.clone().lerp(screenCentre, ramp(t, 0.5, 0.82)));
  person.material.opacity = 1 - ramp(t, 0.09, 0.175);
  person.visible = person.material.opacity > 0;
  /* on phones the name fills the top half, so the person starts lower down */
  return PORTRAIT ? { x: 0, y: -0.2 * (1 - approach) } : { x: 0, y: 0 };
}

/* ---------- float accumulation ---------- */
const target = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType });
const accum = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.FloatType });
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quad = (frag, uniforms, blending) => {
  const m = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, transparent: true, blending,
    blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    vertexShader: "varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: `varying vec2 u; ${frag}` });
  const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); return s;
};
const addPass = quad("uniform sampler2D t; uniform float k; void main(){ gl_FragColor=vec4(min(texture2D(t,u).rgb, vec3(1.6))*k,1.); }", { t: { value: target.texture }, k: { value: 1 / SAMPLES } }, THREE.CustomBlending);
const outPass = quad("uniform sampler2D t; vec3 enc(vec3 c){ return mix(1.055*pow(c,vec3(1./2.4))-.055, c*12.92, step(c,vec3(.0031308))); } void main(){ gl_FragColor=vec4(enc(clamp(texture2D(t,u).rgb,0.,1.)),1.); }", { t: { value: accum.texture } }, THREE.NoBlending);

window.renderFrame = (t) => {
  drawScreen(Math.min(1, 0.05 + t * 1.25), ramp(t, 0.84, 0.985));
  for (const k of keys) k.key.position.y = k.y - (k.label && k.label.toLowerCase() === lastChar.toLowerCase() && t < 0.8 ? 0.012 : 0);
  props.visible = t < 0.97;
  const shift = placeCamera(t);
  renderer.autoClear = true;
  renderer.setRenderTarget(accum); renderer.setClearColor(0x000000, 1); renderer.clear();
  for (let i = 1; i <= SAMPLES; i++) {
    const a = halton(i, 2), b = halton(i, 3), c = halton(i, 5), d = halton(i, 7);
    key.position.set(-4.2 + (a - 0.5) * 3.2, 8.5 + (b - 0.5) * 1.5, -2.2 + (c - 0.5) * 3.2);
    const phi = c * Math.PI * 2, y = 0.22 + 0.78 * Math.sqrt(d), r = Math.sqrt(1 - y * y);
    dome.position.set(Math.cos(phi) * r * 12, y * 12, Math.sin(phi) * r * 12);
    camera.setViewOffset(WIDTH, HEIGHT, -shift.x * WIDTH + a - 0.5, shift.y * HEIGHT + b - 0.5, WIDTH, HEIGHT);
    renderer.setRenderTarget(target); renderer.setClearColor(0xffffff, 1); renderer.clear(); renderer.render(scene, camera);
    renderer.autoClear = false; renderer.setRenderTarget(accum); renderer.render(addPass, quadCam); renderer.autoClear = true;
  }
  renderer.setRenderTarget(null); renderer.render(outPass, quadCam);
  return canvas.toDataURL("image/png");
};
window.ready = true;
