import { reducedMotionQuery } from "../appConfig";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Deterministic, lightweight fallback for browsers without a usable WebGL context.
const fallbackStars = Array.from({ length: 280 }, (_, i) => {
  const sample = (n: number) => {
    const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  return { x: sample(i * 3) * 100, y: sample(i * 3 + 1) * 100,
    size: 0.65 + sample(i * 3 + 2) ** 3 * 1.8,
    opacity: 0.35 + sample(i * 3 + 3) * 0.6 };
});

export default function Particles({ visibility = 1 }: { visibility?: number }) {
  const [fallback, setFallback] = useState(false);
  const visibilityRef = useRef(visibility);
  visibilityRef.current = visibility;
  const redraw = useRef<(() => void) | null>(null);
  useEffect(() => { redraw.current?.(); }, [visibility]);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const motion = matchMedia(reducedMotionQuery);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFallback(true);
      return;
    }
    const onContextLost = () => setFallback(true);
    const onContextRestored = () => setFallback(false);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 150);
    const geometry = new THREE.BufferGeometry();
    const compact = matchMedia("(max-width: 700px), (pointer: coarse)").matches;
    const count = compact ? 1400 : 2300;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const brightness = new Float32Array(count);
    const twinkle = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 150;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = -5 - Math.random() * 95;
      // Three visual tiers; sizes are expressed in CSS pixels.
      const tier = Math.random();
      const variation = Math.random();
      sizes[i] = tier < 0.78
        ? 0.7 + variation * 0.55
        : tier < 0.97
          ? 1.25 + variation * 0.8
          : 2.1 + variation * 0.8;
      phases[i] = Math.random() * 6.283;
      brightness[i] = tier < 0.78 ? 0.38 + Math.random() * 0.42 : tier < 0.97 ? 0.58 + Math.random() * 0.3 : 0.85 + Math.random() * 0.15;
      // Only a minority scintillate; independent amplitudes and frequencies.
      twinkle[i * 2] = Math.random() < 0.24 ? 0.04 + Math.random() * 0.08 : 0;
      twinkle[i * 2 + 1] = 0.35 + Math.random() * 0.85;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aTwinkle", new THREE.BufferAttribute(twinkle, 2));
    geometry.setAttribute(
      "aBrightness",
      new THREE.BufferAttribute(brightness, 1),
    );
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uVisibility: { value: visibilityRef.current },
        uPixelRatio: { value: 1 },
        uViewportWidth: { value: 1 },
      },
      vertexShader: `
        attribute float aSize; attribute float aPhase; attribute float aBrightness;
        attribute vec2 aTwinkle;
        uniform float uVisibility; uniform float uTime; uniform float uPixelRatio; uniform float uViewportWidth;
        varying float vLight; varying float vPhase; varying float vGlow;
        void main() {
          vec4 p = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * p;
          // Continuous leftward drift in CSS pixels, with depth-dependent speed.
          float speed = mix(0.65, 0.35, clamp((-p.z - 5.0) / 95.0, 0.0, 1.0));
          float span = max(2.0 + 24.0 / uViewportWidth, 150.0 * projectionMatrix[0][0] / gl_Position.w);
          float x = gl_Position.x / gl_Position.w;
          x = mod(x + span * 0.5 - uTime * speed * 2.0 / uViewportWidth, span) - span * 0.5;
          gl_Position.x = x * gl_Position.w;
          vGlow = smoothstep(1.9, 2.6, aSize);
          // Allow room for the soft edge around the visible stellar core.
          gl_PointSize = aSize * (2.4 + vGlow * 0.3) * uPixelRatio;
          vLight = aBrightness * (1.0 - aTwinkle.x * (0.5 + 0.5 * sin(uTime * aTwinkle.y + aPhase)));
          float threshold = mix(0.65, 0.0, smoothstep(0.35, 1.0, aBrightness));
          vLight *= smoothstep(threshold, min(1.0, threshold + 0.35), uVisibility);
          vPhase = aPhase;
        }`,
      fragmentShader: `
        varying float vLight; varying float vPhase; varying float vGlow;
        void main() {
          float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
          float core = exp(-r*r*9.0);
          float halo = exp(-r*r*3.0) * 0.09 * vGlow;
          float alpha = (core + halo) * (1.0 - smoothstep(0.7,1.0,r)) * vLight;
          vec3 color = mix(vec3(0.66,0.79,1.0), vec3(1.0,0.89,0.73), sin(vPhase)*0.5+0.5);
          gl_FragColor = vec4(color, alpha);
        }`,
    });
    scene.add(new THREE.Points(geometry, material));
    const random = (min: number, max: number) =>
      min + Math.random() * (max - min);
    // Screen-space trails maintain natural proportions across aspect ratios.
    const meteors = Array.from({ length: 2 }, () => {
      const geometry = new THREE.BufferGeometry();
      const trail = new Float32Array(24 * 3),
        colors = new Float32Array(24 * 3);
      geometry.setAttribute("position", new THREE.BufferAttribute(trail, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const material = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(geometry, material);
      line.frustumCulled = false;
      line.visible = false;
      scene.add(line);
      const headMaterial = new THREE.PointsMaterial({
        size: 0.035,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const headGeometry = new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.BufferAttribute(new Float32Array(3), 3),
      );
      const head = new THREE.Points(headGeometry, headMaterial);
      head.frustumCulled = false;
      head.visible = false;
      scene.add(head);
      return {
        geometry,
        trail,
        colors,
        material,
        line,
        head,
        headGeometry,
        headMaterial,
        start: -100,
        duration: 1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        light: 1,
        tail: 0.2,
      };
    });
    function spawn(m: (typeof meteors)[number], start: number) {
      const kind = Math.random(),
        rare = kind >= 0.98,
        bright = kind >= 0.75;
      const angle = random(0, Math.PI * 2),
        speed = random(0.65, 1.8);
      m.start = start;
      m.duration = rare ? random(0.85, 1.5) : random(0.3, 1.2);
      m.x = random(-0.85, 0.85);
      m.y = random(-0.8, 0.85);
      m.vx = Math.cos(angle) * speed;
      m.vy = Math.sin(angle) * speed;
      m.light = rare ? 1 : bright ? random(0.65, 0.95) : random(0.18, 0.48);
      m.tail = rare ? 0.45 : bright ? random(0.18, 0.32) : random(0.08, 0.2);
      const tint = Math.random(),
        color = new THREE.Color(
          tint < 0.12 ? 0xcbdfff : tint > 0.94 ? 0xffe0b0 : 0xffffff,
        );
      for (let i = 0; i < 24; i++) {
        const f = Math.pow(1 - i / 23, 2);
        m.colors.set([color.r * f, color.g * f, color.b * f], i * 3);
      }
      m.geometry.attributes.color.needsUpdate = true;
      m.headMaterial.color.copy(color);
      m.headMaterial.size = rare ? 0.075 : bright ? 0.045 : 0.025;
    }
    el.appendChild(renderer.domElement);
    const resize = () => {
      camera.aspect = el.clientWidth / Math.max(1, el.clientHeight);
      camera.updateProjectionMatrix();
      const ratio = Math.min(devicePixelRatio, compact ? 1.25 : 2);
      renderer.setPixelRatio(ratio);
      material.uniforms.uPixelRatio.value = ratio;
      material.uniforms.uViewportWidth.value = Math.max(1, el.clientWidth);
      renderer.setSize(el.clientWidth, el.clientHeight);
      if (motion.matches) renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    let elapsed = 0,
      previous = 0,
      nextMeteor = random(8, 35);
    // Seasonal enhancement is artistic, not a live astronomical prediction.
    function interval() {
      const d = new Date(),
        md = (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
      const shower =
        (md >= 810 && md <= 814) ||
        (md >= 1212 && md <= 1215) ||
        (md >= 103 && md <= 105) ||
        (md >= 1116 && md <= 1118) ||
        (md >= 1020 && md <= 1022);
      return Math.max(
        4,
        -Math.log(Math.max(0.000001, 1 - Math.random())) * (shower ? 20 : 45),
      );
    }
    const animate = (ms: number) => {
      const dt = previous ? Math.min((ms - previous) / 1000, 0.05) : 0;
      previous = ms;
      if (!motion.matches) elapsed += dt;
      material.uniforms.uTime.value = elapsed;
      const visibility = visibilityRef.current;
      material.uniforms.uVisibility.value = visibility;
      if (visibility < 0.85) nextMeteor = elapsed + 8;
      if (visibility >= 0.85 && !motion.matches && elapsed >= nextMeteor) {
        spawn(meteors[0], elapsed);
        if (Math.random() < 0.12)
          spawn(meteors[1], elapsed + random(0.25, 0.9));
        nextMeteor = elapsed + interval();
      }
      const halfHeight = 18 * Math.tan(Math.PI / 6),
        halfWidth = halfHeight * camera.aspect;
      for (const m of meteors) {
        const age = elapsed - m.start;
        m.line.visible = m.head.visible =
          visibility >= 0.85 && !motion.matches && age >= 0 && age < m.duration;
        if (!m.line.visible) continue;
        for (let i = 0; i < 24; i++) {
          const t = Math.max(0, age - (i / 23) * m.tail);
          m.trail.set(
            [
              m.x * halfWidth + t * m.vx * halfHeight,
              m.y * halfHeight + t * m.vy * halfHeight,
              -18,
            ],
            i * 3,
          );
        }
        m.geometry.attributes.position.needsUpdate = true;
        const fade =
          Math.min(1, age / 0.07) *
          Math.min(1, (m.duration - age) / 0.18) *
          m.light;
        m.material.opacity = fade;
        m.headMaterial.opacity = fade;
        const p = m.headGeometry.attributes.position;
        p.setXYZ(0, m.trail[0], m.trail[1], -18);
        p.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    let running = false;
    const configure = () => {
      previous = 0;
      running = !motion.matches && !document.hidden && visibilityRef.current > 0.001;
      renderer.setAnimationLoop(running ? animate : null);
      if (!running) {
        material.uniforms.uVisibility.value = visibilityRef.current;
        for (const m of meteors) {
          m.line.visible = m.head.visible = false;
        }
        renderer.render(scene, camera);
      }
    };
    redraw.current = () => { const shouldRun = !motion.matches && !document.hidden && visibilityRef.current > 0.001; if (shouldRun !== running) configure(); else if (!running && !document.hidden) { material.uniforms.uVisibility.value = visibilityRef.current; renderer.render(scene, camera); } };
    resize();
    configure();
    motion.addEventListener("change", configure);
    document.addEventListener("visibilitychange", configure);
    return () => {
      redraw.current = null;
      motion.removeEventListener("change", configure);
      document.removeEventListener("visibilitychange", configure);
      observer.disconnect();
      renderer.setAnimationLoop(null);
      geometry.dispose();
      material.dispose();
      for (const m of meteors) {
        m.geometry.dispose();
        m.material.dispose();
        m.headGeometry.dispose();
        m.headMaterial.dispose();
      }
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="particles" aria-hidden="true">
    <div ref={host} style={{ position: "absolute", inset: 0, visibility: fallback ? "hidden" : "visible" }} />
    {fallback && <div style={{ position: "absolute", inset: 0, opacity: Math.max(0, Math.min(1, visibility)) }}>
      {fallbackStars.map((star, i) => <span key={i} style={{
        position: "absolute", left: star.x + "%", top: star.y + "%",
        width: star.size, height: star.size, borderRadius: "50%",
        background: i % 5 === 0 ? "#ffe4c2" : "#dce9ff", opacity: star.opacity,
      }} />)}
    </div>}
  </div>;
}
