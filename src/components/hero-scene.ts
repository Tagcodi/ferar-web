import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/* The tracking screen of the app as a real phone: Addis rises out of the map and a parcel rides the route.
   Units: the screen is 0.66 wide. Screen positions are written in the pixels of public/app/track.webp. */

const W = 0.66;
const PX = { w: 780, h: 1688 };
const H = (W * PX.h) / PX.w;
const DEPTH = 0.075;
const FACE = DEPTH / 2 + 0.002;
const C = { primary: "#5B3DF5", night: "#14112B", lime: "#C8F560", lavender: "#E9E4FF", white: "#FFFFFF" };

const at = (x: number, y: number, z = 0) => new THREE.Vector3((x / PX.w - 0.5) * W, (0.5 - y / PX.h) * H, FACE + z);

// Edna Mall to Taitu Hotel, traced from the app's own route line
const ROUTE = [[660, 1014], [618, 975], [557, 914], [511, 876], [474, 808], [458, 755], [424, 712], [366, 662], [318, 617], [350, 588], [332, 540], [344, 508], [294, 490], [286, 442], [215, 400], [172, 336], [150, 375], [120, 414]] as const;

function roundRect(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function sheet(w: number, h: number, r: number, material: THREE.Material) {
  const g = new THREE.ShapeGeometry(roundRect(w, h, r), 24);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return new THREE.Mesh(g, material);
}

function slab(w: number, h: number, d: number, r: number, bevel: number, material: THREE.Material) {
  const g = new THREE.ExtrudeGeometry(roundRect(w - 2 * bevel, h - 2 * bevel, r - bevel), {
    depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 24,
  });
  g.translate(0, 0, -d / 2 + bevel);
  return new THREE.Mesh(g, material);
}

/** Lid print of the parcel: tape and the "t" of the Tolo icon. */
function lidTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  x.fillStyle = C.lime;
  x.fillRect(0, 0, 256, 256);
  x.translate(-8, 0);
  x.scale(0.26, 0.26);
  x.strokeStyle = C.night;
  x.lineWidth = 124;
  x.lineCap = x.lineJoin = "round";
  x.stroke(new Path2D("M410 236 V610 Q410 776 576 776 H612 M292 432 H556"));
  x.fillStyle = C.primary;
  x.beginPath();
  x.arc(730, 432, 84, 0, Math.PI * 2);
  x.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Small room of bright panels for the reflections on the phone frame. */
function room(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color("#a9a4c4");
  const panel = (color: string, power: number, w: number, h: number, p: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel("#fff6e8", 5, 7, 5, [2, 7, 4]);
  panel("#ffffff", 4, 2, 8, [-7, 1, 3]);
  panel("#9d86ff", 5, 6, 3, [4, -2, -6]);
  const pm = new THREE.PMREMGenerator(renderer);
  const target = pm.fromScene(s, 0.03);
  pm.dispose();
  s.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  return target;
}

const smooth = (t: number) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };

/** Starts the scene in `host`. Resolves to a stop function once the first frame is drawn; throws without WebGL. */
export async function startHero(host: HTMLElement, onLost: () => void) {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "The Tolo app tracking a parcel across a 3D map of Addis Ababa, from Edna Mall to Taitu Hotel");

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  const env = room(renderer);
  scene.environment = env.texture;
  scene.environmentIntensity = 1.0;

  const off = new AbortController();
  let raf = 0, stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    off.abort();
    sizes.disconnect();
    views.disconnect();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) { m.map?.dispose(); m.dispose(); }
    });
    env.dispose();
    renderer.dispose();
    canvas.remove();
  };

  /* ── the phone ── */
  const tilt = new THREE.Group(), spin = new THREE.Group();
  tilt.add(spin);
  scene.add(tilt);

  const metal = new THREE.MeshPhysicalMaterial({ color: "#2a2542", metalness: 0.9, roughness: 0.3, clearcoat: 0.5 });
  const body = slab(W + 0.052, H + 0.052, DEPTH, 0.12, 0.014, metal);
  body.castShadow = true;
  spin.add(body);
  const bezel = sheet(W + 0.03, H + 0.03, 0.107, new THREE.MeshPhysicalMaterial({ color: "#050507", roughness: 0.25 }));
  bezel.position.z = DEPTH / 2 + 0.0008;
  spin.add(bezel);
  for (const [side, y, l] of [[1, 0.28, 0.2], [-1, 0.36, 0.12], [-1, 0.2, 0.12]]) {
    const b = new THREE.Mesh(new RoundedBoxGeometry(0.014, l, 0.03, 3, 0.005), metal);
    b.position.set(side * (W / 2 + 0.027), y, 0);
    spin.add(b);
  }

  const map = await new THREE.TextureLoader().loadAsync("/app/track.webp");
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = sheet(W, H, 0.092, new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  screen.position.z = FACE;
  spin.add(screen);
  const shade = sheet(W, H, 0.092, new THREE.ShadowMaterial({ color: "#2a1b6b", opacity: 0.34 }));
  shade.position.z = FACE + 0.001;
  shade.receiveShadow = true;
  spin.add(shade);

  /* ── the route: lies right on the line painted in the screenshot, so the two read as one ── */
  const n = ROUTE.length - 1;
  const curve = new THREE.CatmullRomCurve3(ROUTE.map(([x, y]) => at(x, y, 0.008)), false, "centripetal");
  const tubeSegments = 220, tubeSides = 12;
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, tubeSegments, 0.0125, tubeSides),
    new THREE.MeshPhysicalMaterial({ color: C.primary, roughness: 0.28, clearcoat: 1, emissive: C.primary, emissiveIntensity: 0.25 }),
  );
  tube.castShadow = true;
  spin.add(tube);

  /* ── the city: blocks kept clear of the route, the pins, the labels and the app's own panels ── */
  const next = random(7);
  const keep: [number, number, number, number][] = [[30, 370, 210, 505], [580, 930, 740, 1105], [0, 590, 310, 740]];
  const spots: { p: THREE.Vector3; w: number; d: number; h: number; r: number; a: number }[] = [];
  for (let i = 0; i < 2600 && spots.length < 170; i++) {
    const x = 40 + next() * 700, y = 275 + next() * 1030, w = 24 + next() * 26, d = 24 + next() * 26;
    if (keep.some(([a, b, c, e]) => x > a - w && x < c + w && y > b - d && y < e + d)) continue;
    if (ROUTE.some(([rx, ry], k) => {
      const [qx, qy] = ROUTE[Math.min(k + 1, n)];
      const l = (qx - rx) ** 2 + (qy - ry) ** 2 || 1;
      const t = Math.min(1, Math.max(0, ((x - rx) * (qx - rx) + (y - ry) * (qy - ry)) / l));
      return Math.hypot(x - rx - t * (qx - rx), y - ry - t * (qy - ry)) < 50;
    })) continue;
    if (spots.some((s) => Math.hypot(s.p.x - at(x, y).x, s.p.y - at(x, y).y) < 0.049)) continue;
    const centre = 1 - Math.min(1, Math.hypot(x - 400, y - 760) / 620);
    const k = W / PX.w;
    spots.push({ p: at(x, y), w: w * k, d: d * k, h: 0.012 + (0.02 + 0.085 * centre) * next() ** 1.6, r: 0.42, a: next() * 0.5 });
  }
  const blocks = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.08), new THREE.MeshStandardMaterial({ roughness: 0.6 }), spots.length);
  blocks.castShadow = blocks.receiveShadow = true;
  blocks.frustumCulled = false;
  const tint = new THREE.Color();
  spots.forEach((_, i) => blocks.setColorAt(i, tint.set(i % 9 === 0 ? "#b7a8ff" : i % 4 === 0 ? C.lavender : "#ffffff")));
  spin.add(blocks);
  const pose = new THREE.Object3D();
  let grown = -1;
  const grow = (t: number) => {
    if (t === grown) return;
    grown = t;
    spots.forEach((s, i) => {
      const h = Math.max(0.0005, s.h * smooth(t * 1.7 - s.a - 0.1));
      pose.position.set(s.p.x, s.p.y, s.p.z + h / 2);
      pose.rotation.z = s.r;
      pose.scale.set(s.w, s.d, h);
      pose.updateMatrix();
      blocks.setMatrixAt(i, pose.matrix);
    });
    blocks.instanceMatrix.needsUpdate = true;
  };

  /* ── pins at both ends ── */
  const pin = (color: string, dot: string, square: boolean, [x, y]: readonly [number, number]) => {
    const g = new THREE.Group();
    const mat = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1 });
    const base = new THREE.Mesh(square ? new RoundedBoxGeometry(0.066, 0.066, 0.034, 4, 0.014) : new THREE.CylinderGeometry(0.035, 0.035, 0.034, 40).rotateX(Math.PI / 2), mat(color));
    const top = new THREE.Mesh(square ? new RoundedBoxGeometry(0.024, 0.024, 0.012, 3, 0.004) : new THREE.CylinderGeometry(0.013, 0.013, 0.012, 32).rotateX(Math.PI / 2), mat(dot));
    top.position.z = 0.019;
    base.castShadow = true;
    g.add(base, top);
    g.position.copy(at(x, y, 0.018));
    spin.add(g);
    return g;
  };
  const from = pin(C.lime, C.night, false, ROUTE[0]);
  const to = pin(C.primary, C.white, true, ROUTE[n]);

  /* ── the parcel ── */
  const lime = new THREE.MeshPhysicalMaterial({ color: C.lime, roughness: 0.42, clearcoat: 0.4 });
  const parcel = new THREE.Group();
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.12, 0.085, 4, 0.01), lime);
  box.castShadow = true;
  const lid = sheet(0.1, 0.1, 0.004, new THREE.MeshStandardMaterial({ map: lidTexture(), roughness: 0.5 }));
  lid.position.z = 0.0432;
  const tape = new THREE.Mesh(new RoundedBoxGeometry(0.1212, 0.03, 0.0862, 2, 0.008), new THREE.MeshStandardMaterial({ color: C.night, roughness: 0.4 }));
  tape.scale.z = 0.985;
  parcel.add(box, tape, lid);
  spin.add(parcel);

  /* ── light ── */
  const key = new THREE.DirectionalLight("#fff3e0", 2.6);
  key.position.set(-1.6, 3.4, 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 1, far: 8 });
  key.shadow.radius = 5;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.004;
  const rim = new THREE.DirectionalLight("#a48fff", 3);
  rim.position.set(3, 0.6, -2.5);
  scene.add(key, rim);

  /* ── motion ── */
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const hold = { on: false, x: 0, turn: 0, speed: 0 };
  let ratio = Math.min(devicePixelRatio || 1, 2);
  let width = 0, height = 0, time = 0, last = 0, scroll = 0, slow = 0, seen = 0, visible = true, distance = 4;

  const fit = () => {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const wide = width >= 1024;
    // how much of the scene (in units) must fit: height first, then the width left beside the text
    const need = wide ? Math.max(1.42, (1.36 * height) / (width * 0.5)) : Math.max(1.62, (1.36 * height) / width);
    distance = need / (2 * Math.tan((camera.fov * Math.PI) / 360));
    if (wide) camera.setViewOffset(width, height, -width * 0.225, 0, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  };

  const point = new THREE.Vector3();
  const draw = (dt: number) => {
    const still = calm.matches;
    const follow = still ? 1 : 1 - Math.exp(-dt * 5);
    pointer.x += (pointer.tx - pointer.x) * follow;
    pointer.y += (pointer.ty - pointer.y) * follow;
    scroll += (Math.min(1, Math.max(0, scrollY / Math.max(1, height))) - scroll) * follow;
    // after a drag it coasts, then settles back the right way up
    if (!hold.on) { hold.turn = (hold.turn + hold.speed * dt) * Math.exp(-dt * 0.9); hold.speed *= Math.exp(-dt * 3); }

    const intro = still ? 1 : smooth(time / 1.8);
    grow(still ? 1 : Math.min(1, time / 2.2));
    tube.geometry.setDrawRange(0, Math.floor(tubeSegments * (still ? 1 : smooth((time - 0.5) / 1.6))) * tubeSides * 6);

    tilt.rotation.x = -0.86 + scroll * 0.36 + pointer.y * 0.06 - (1 - intro) * 0.35;
    tilt.rotation.y = pointer.x * 0.1;
    tilt.position.y = -0.02 + (still ? 0 : Math.sin(time * 0.9) * 0.008) - (1 - intro) * 0.12;
    spin.rotation.z = 0.5 - scroll * 0.35 + hold.turn + (1 - intro) * 0.5;

    // one trip: lift off, ride with a soft start and stop, set down, rest
    const trip = still ? 0.62 : Math.max(0, time - 1.9) % 8;
    const u = still ? 0.62 : smooth(trip / 6.4);
    const size = still ? 1 : smooth((time - 1.6) / 0.5) * (trip > 7.5 ? 1 - smooth((trip - 7.5) / 0.4) : 1) * (time > 8 ? smooth(trip / 0.4) : 1);
    curve.getPointAt(u, point);
    parcel.position.set(point.x, point.y, point.z + 0.055);
    parcel.scale.setScalar(Math.max(0.001, size));
    parcel.rotation.z = -0.2 + u * 0.5;
    parcel.rotation.x = still ? 0 : Math.sin(time * 2.2) * 0.05;
    from.scale.setScalar(1 + (still ? 0 : 0.25 * Math.max(0, 1 - trip * 2)));
    to.scale.setScalar(1 + (still ? 0 : 0.35 * Math.max(0, 1 - Math.abs(trip - 6.5) * 2)));

    camera.position.set(0, 0, distance);
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    raf = 0;
    if (stopped || !visible || document.hidden || calm.matches) return;
    const ms = last ? now - last : 16;
    last = now;
    const dt = Math.min(ms / 1000, 0.05);
    time += dt;
    draw(dt);
    // sharpness drops when frames stay slow, and never climbs back, so it cannot flicker
    if (++seen > 40 && ms < 250) {
      slow = ms > 22 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 30 && ratio > 0.75) { ratio = Math.max(0.75, ratio * 0.8); slow = seen = 0; fit(); draw(0); }
    }
    raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (stopped) return;
    if (calm.matches) draw(1);
    else if (!raf) { last = seen = 0; raf = requestAnimationFrame(loop); }
  };

  const sizes = new ResizeObserver(() => { fit(); if (width) draw(0); });
  const views = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }, { rootMargin: "80px" });

  try {
    host.append(canvas);
    fit();
    await renderer.compileAsync(scene, camera);
    draw(0);
  } catch (error) {
    stop();
    throw error;
  }

  const opts = { signal: off.signal, passive: true };
  addEventListener("pointermove", (e) => {
    if (hold.on) {
      const dx = (e.clientX - hold.x) / 220;
      hold.x = e.clientX;
      hold.turn += dx;
      hold.speed = dx * 40;
      if (calm.matches) { hold.speed = 0; draw(0); }
    } else if (e.pointerType !== "touch" && !calm.matches) {
      pointer.tx = (e.clientX / innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / innerHeight) * 2 - 1;
    }
  }, opts);
  canvas.addEventListener("pointerdown", (e) => { hold.on = true; hold.x = e.clientX; hold.speed = 0; }, opts);
  for (const type of ["pointerup", "pointercancel"] as const) addEventListener(type, () => {
    if (hold.on && calm.matches) { hold.turn = 0; draw(0); }
    hold.on = false;
  }, opts);
  addEventListener("scroll", () => { if (calm.matches && visible) draw(1); }, opts);
  document.addEventListener("visibilitychange", wake, opts);
  calm.addEventListener("change", wake, opts);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); stop(); onLost(); }, { signal: off.signal });
  sizes.observe(host);
  views.observe(host);
  wake();
  return stop;
}
