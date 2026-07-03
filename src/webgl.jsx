// WebGL 3D / ambient-motion layer (Three.js) — ONE fixed full-screen canvas,
// ONE GL context, rendered in two passes:
//   1. a full-screen fragment-shader plasma (ambient "video" background), and
//   2. a real perspective 3D icosahedron (wireframe + point halo) that lives in
//      the first viewport and fades out as you scroll.
//
// Single context = no multi-context limits on low-end devices, one rAF loop.
// DPR-capped, FPS-capped, paused when hidden, and honours prefers-reduced-motion
// (renders one static frame). Falls back to the CSS background if WebGL is
// unavailable. Loaded as a deferred async chunk (see main.jsx), so three.js
// never blocks first paint.
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => typeof window !== 'undefined' && (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);

const pointer = { x: 0, y: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
}

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FRAG = `
precision highp float;
uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse; uniform float uScroll;
varying vec2 vUv;
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
  vec2 u=f*f*(3.0-2.0*f); return mix(a,b,u.x)+(c-a)*u.y*(1.0-u.x)+(d-b)*u.x*u.y; }
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=0.5; } return v; }
void main(){
  vec2 p = (gl_FragCoord.xy - 0.5*uRes)/uRes.y;
  p += uMouse*0.10; p.y += uScroll*0.12;
  float t = uTime*0.045;
  float n  = fbm(p*2.2 + vec2(t,-t*0.6) + fbm(p*1.5 - t)*0.6);
  float n2 = fbm(p*3.6 - t*0.8);
  vec3 base   = vec3(0.039,0.039,0.043);
  vec3 violet = vec3(0.486,0.427,1.0);
  vec3 indigo = vec3(0.227,0.184,0.56);
  vec3 col = base;
  col += violet*smoothstep(0.55,1.05,n)*0.45;
  col += indigo*smoothstep(0.40,0.90,n2)*0.30;
  float vig = smoothstep(1.35,0.15,length(p));
  col *= mix(0.55,1.0,vig);
  col += (hash(vUv*(uTime+1.0))-0.5)*0.013;
  gl_FragColor = vec4(col,1.0);
}`;

export function SiteBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' })
      || canvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) return; // no WebGL → CSS background remains
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true }); }
    catch (e) { return; }
    window.__siteBgReady = true;
    renderer.autoClear = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1 : 1.5));

    // Pass 1 — full-screen shader plasma
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.Camera();
    const uniforms = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2() }, uMouse: { value: new THREE.Vector2() }, uScroll: { value: 0 } };
    const bgMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, depthTest: false, depthWrite: false });
    bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

    // Pass 2 — the 3D hero object (fades out on scroll)
    const objScene = new THREE.Scene();
    const objCam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    objCam.position.z = 5;
    const group = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(1.5, 1);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0x8b7dff, transparent: true, opacity: 0.7 }));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfc8ff, size: 0.06, transparent: true, opacity: 0.95 }));
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.46, 1), new THREE.MeshBasicMaterial({ color: 0x1a1240, transparent: true, opacity: 0.55 }));
    group.add(core, wire, pts);
    objScene.add(group);

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      renderer.getDrawingBufferSize(uniforms.uRes.value);
      objCam.aspect = w / h; objCam.updateProjectionMatrix();
      group.position.x = objCam.aspect > 1 ? 0.35 : 0; // just right of centre on desktop
      group.scale.setScalar(objCam.aspect > 1 ? 1.05 : 0.78);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = uniforms.uMouse.value;
    const rot = { x: 0, y: 0 };
    const still = reduced();
    let raf, last = 0, running = true;
    const setOpacity = (o) => { wire.material.opacity = 0.55 * o; pts.material.opacity = 0.9 * o; core.material.opacity = 0.5 * o; };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      if (now - last < 33) return; // ~30fps
      last = now;
      const sy = window.scrollY || 0, ih = Math.max(window.innerHeight, 1);
      uniforms.uTime.value = now * 0.001;
      mouse.x += (pointer.x - mouse.x) * 0.04;
      mouse.y += (-pointer.y - mouse.y) * 0.04;
      uniforms.uScroll.value = sy / ih;

      const sp = Math.min(sy / ih, 1); // 0 at top → 1 after first screen
      group.visible = sp < 0.98;
      setOpacity(1 - sp);
      if (!still) {
        group.rotation.y += 0.0016; group.rotation.x += 0.0007;
        rot.y += (pointer.x * 0.35 - rot.y) * 0.05;
        group.rotation.z = rot.y * 0.15;
        group.position.y = Math.sin(now * 0.0006) * 0.12 - sp * 1.2;
      }

      renderer.clear();
      renderer.render(bgScene, bgCam);
      if (group.visible) { renderer.clearDepth(); renderer.render(objScene, objCam); }
      if (still) cancelAnimationFrame(raf); // single frame for reduced motion
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => { running = !document.hidden; };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      bgMat.dispose(); geo.dispose(); wire.geometry.dispose(); wire.material.dispose();
      pts.material.dispose(); core.geometry.dispose(); core.material.dispose(); renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} className="site-bg" aria-hidden="true" />;
}
