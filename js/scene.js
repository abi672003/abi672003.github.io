/* =====================================================================
   scene.js — animated 3D background (three.js)
   Liquid noise-displaced blobs + drifting particle field.
   Degrades silently: if three.js fails to load, or the visitor prefers
   reduced motion, or the device is small/low-power, the CSS gradient
   background simply shows through instead.
   ===================================================================== */
(function () {
  "use strict";

  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tooSmall = window.matchMedia("(max-width: 640px)").matches;
  const lowCores = (navigator.hardwareConcurrency || 8) <= 2;

  if (reduce || tooSmall || lowCores || typeof THREE === "undefined") {
    canvas.style.display = "none";
    return;
  }

  /* ---------- shaders ---------- */
  const NOISE = `
    vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
    float snoise(vec3 v){
      const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
      vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
      vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g;
      vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
      vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
      i=mod289(i);
      vec4 p=permute(permute(permute(
          i.z+vec4(0.0,i1.z,i2.z,1.0))
        + i.y+vec4(0.0,i1.y,i2.y,1.0))
        + i.x+vec4(0.0,i1.x,i2.x,1.0));
      float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
      vec4 j=p-49.0*floor(p*ns.z*ns.z);
      vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
      vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
      vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
      vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
      vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
      vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y);
      vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
      vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
      p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
      vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
      return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
    }`;

  const VERT = NOISE + `
    uniform float uTime; uniform float uAmp; uniform float uFreq;
    varying float vDisp; varying vec3 vNormalW; varying vec3 vViewW;
    void main(){
      float n = snoise(normal * uFreq + vec3(uTime * 0.28));
      vDisp = n;
      vec3 pos = position + normal * n * uAmp;
      vec4 world = modelMatrix * vec4(pos, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewW = normalize(cameraPosition - world.xyz);
      gl_Position = projectionMatrix * viewMatrix * world;
    }`;

  const FRAG = `
    uniform vec3 uColorA; uniform vec3 uColorB; uniform float uOpacity;
    varying float vDisp; varying vec3 vNormalW; varying vec3 vViewW;
    void main(){
      float fres = pow(1.0 - clamp(dot(normalize(vNormalW), normalize(vViewW)), 0.0, 1.0), 2.2);
      vec3 base = mix(uColorA, uColorB, clamp(vDisp * 0.5 + 0.5, 0.0, 1.0));
      vec3 col  = base + fres * 0.65;
      gl_FragColor = vec4(col, uOpacity * (0.35 + fres * 0.75));
    }`;

  const PVERT = `
    uniform float uTime; uniform float uSize; attribute float aSeed;
    varying float vA;
    void main(){
      vec3 p = position;
      p.y += sin(uTime * 0.35 + aSeed * 6.2831) * 2.2;
      p.x += cos(uTime * 0.22 + aSeed * 9.4) * 1.6;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vA = 0.35 + 0.65 * abs(sin(uTime * 0.7 + aSeed * 12.0));
      gl_PointSize = uSize * (34.0 / -mv.z) * (0.5 + aSeed);
      gl_Position = projectionMatrix * mv;
    }`;

  const PFRAG = `
    uniform vec3 uColor; varying float vA;
    void main(){
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float a = smoothstep(0.5, 0.0, d) * vA;
      gl_FragColor = vec4(uColor, a * 0.7);
    }`;

  /* ---------- setup ---------- */
  let renderer, scene, camera, blobs = [], points, raf = null, running = false;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const clock = { t: 0, last: performance.now() };

  const PALETTE = {
    light: { a: [0.18, 0.31, 0.78], b: [0.56, 0.68, 1.0], p: [0.35, 0.49, 0.95], op: 0.52 },
    dark:  { a: [0.22, 0.34, 0.85], b: [0.45, 0.58, 1.0], p: [0.60, 0.72, 1.0], op: 0.62 }
  };

  function init() {
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch (e) { canvas.style.display = "none"; return false; }
    if (!renderer.getContext()) { canvas.style.display = "none"; return false; }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 160);
    camera.position.z = 26;

    const pal = PALETTE[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];

    const specs = [
      { r: 6.2, d: 5, pos: [-11, 2.5, -6],  amp: 1.5, freq: 0.75, spin: 0.10 },
      { r: 4.1, d: 4, pos: [12, -3.5, -4],  amp: 1.2, freq: 1.05, spin: -0.14 },
      { r: 2.6, d: 4, pos: [6.5, 6.5, -10], amp: 0.9, freq: 1.5,  spin: 0.2 },
      { r: 1.9, d: 3, pos: [-7, -7, -2],    amp: 0.7, freq: 1.8,  spin: -0.26 }
    ];

    specs.forEach(function (s) {
      const geo = new THREE.IcosahedronGeometry(s.r, s.d);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG,
        transparent: true, depthWrite: false,
        side: THREE.FrontSide,
        uniforms: {
          uTime:    { value: Math.random() * 40 },
          uAmp:     { value: s.amp },
          uFreq:    { value: s.freq },
          uColorA:  { value: new THREE.Color().fromArray(pal.a) },
          uColorB:  { value: new THREE.Color().fromArray(pal.b) },
          uOpacity: { value: pal.op }
        }
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(s.pos[0], s.pos[1], s.pos[2]);
      m.userData.spin = s.spin;
      m.userData.baseY = s.pos[1];
      scene.add(m);
      blobs.push(m);
    });

    const COUNT = 320, pos = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 70;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 48;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 36 - 6;
      seed[i] = Math.random();
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pg.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    points = new THREE.Points(pg, new THREE.ShaderMaterial({
      vertexShader: PVERT, fragmentShader: PFRAG,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uTime:  { value: 0 },
        uSize:  { value: 2.4 },
        uColor: { value: new THREE.Color().fromArray(pal.p) }
      }
    }));
    scene.add(points);
    return true;
  }

  function resize() {
    if (!renderer) return;
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function tick() {
    raf = requestAnimationFrame(tick);
    const now = performance.now();
    const dt = Math.min((now - clock.last) / 1000, 0.05);
    clock.last = now;
    clock.t += dt;

    mouse.x += (mouse.tx - mouse.x) * 0.045;
    mouse.y += (mouse.ty - mouse.y) * 0.045;

    const scrollN = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);

    blobs.forEach(function (m, i) {
      m.material.uniforms.uTime.value += dt;
      m.rotation.y += dt * m.userData.spin;
      m.rotation.x += dt * m.userData.spin * 0.55;
      m.position.y = m.userData.baseY + Math.sin(clock.t * 0.4 + i) * 0.9 - scrollN * 9 * (0.4 + i * 0.22);
    });

    points.material.uniforms.uTime.value = clock.t;
    points.rotation.y = clock.t * 0.015;

    camera.position.x += (mouse.x * 3.2 - camera.position.x) * 0.05;
    camera.position.y += (-mouse.y * 2.4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  function start() { if (!running && renderer) { running = true; clock.last = performance.now(); tick(); } }
  function stop()  { if (running) { running = false; cancelAnimationFrame(raf); } }

  /* ---------- events ---------- */
  window.addEventListener("pointermove", function (e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  let rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 160); });

  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });

  /* repaint palette when the theme toggles */
  window.addEventListener("themechange", function (e) {
    if (!renderer) return;
    const pal = PALETTE[e.detail === "dark" ? "dark" : "light"];
    blobs.forEach(function (m) {
      m.material.uniforms.uColorA.value.fromArray(pal.a);
      m.material.uniforms.uColorB.value.fromArray(pal.b);
      m.material.uniforms.uOpacity.value = pal.op;
    });
    points.material.uniforms.uColor.value.fromArray(pal.p);
  });

  if (init()) start();
})();
