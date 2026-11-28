import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Particles() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, .1, 150);
    const geometry = new THREE.BufferGeometry();
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const brightness = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 150;
      positions[i * 3 + 1] = (Math.random() - .5) * 100;
      positions[i * 3 + 2] = -5 - Math.random() * 95;
      sizes[i] = .7 + Math.pow(Math.random(), 5) * 2.8;
      phases[i] = Math.random() * 6.283;
      brightness[i] = .25 + Math.random() * .75;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aBrightness', new THREE.BufferAttribute(brightness, 1));
    const material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uViewportWidth: { value: 1 } },
      vertexShader: `
        attribute float aSize; attribute float aPhase; attribute float aBrightness;
        uniform float uTime; uniform float uPixelRatio; uniform float uViewportWidth;
        varying float vLight; varying float vPhase;
        void main() {
          vec4 p = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * p;
          // Continuous leftward drift in CSS pixels, with depth-dependent speed.
          float speed = mix(2.0, 1.0, clamp((-p.z - 5.0) / 95.0, 0.0, 1.0));
          float span = max(2.0 + 24.0 / uViewportWidth, 150.0 * projectionMatrix[0][0] / gl_Position.w);
          float x = gl_Position.x / gl_Position.w;
          x = mod(x + span * 0.5 - uTime * speed * 2.0 / uViewportWidth, span) - span * 0.5;
          gl_Position.x = x * gl_Position.w;
          gl_PointSize = clamp(aSize * (0.65 + 12.0 / max(5.0, -p.z)), 0.8, 6.0) * 1.5 * uPixelRatio;
          vLight = aBrightness * (0.86 + 0.14 * sin(uTime * (0.5 + aBrightness) + aPhase));
          vPhase = aPhase;
        }`,
      fragmentShader: `
        varying float vLight; varying float vPhase;
        void main() {
          float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
          float core = exp(-r*r*9.0);
          float halo = exp(-r*r*3.0) * 0.22;
          float alpha = (core + halo) * (1.0 - smoothstep(0.7,1.0,r)) * vLight;
          vec3 color = mix(vec3(0.66,0.79,1.0), vec3(1.0,0.89,0.73), sin(vPhase)*0.5+0.5);
          gl_FragColor = vec4(color, alpha);
        }`
    });
    scene.add(new THREE.Points(geometry, material));
    const meteorGeometry = new THREE.BufferGeometry();
    const trail = new Float32Array(24 * 3);
    const colors = new Float32Array(24 * 3);
    for (let i=0;i<24;i++) { const f=Math.pow(1-i/23,2); colors.set([f,f*.87,f*.68],i*3); }
    meteorGeometry.setAttribute('position',new THREE.BufferAttribute(trail,3));
    meteorGeometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
    const meteorMaterial = new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
    const meteor = new THREE.Line(meteorGeometry,meteorMaterial);
    meteor.frustumCulled=false; scene.add(meteor);
    el.appendChild(renderer.domElement);
    const resize = () => {
      camera.aspect = el.clientWidth / Math.max(1,el.clientHeight);
      camera.updateProjectionMatrix();
      const ratio = Math.min(devicePixelRatio,2);
      renderer.setPixelRatio(ratio); material.uniforms.uPixelRatio.value=ratio;
      material.uniforms.uViewportWidth.value=Math.max(1,el.clientWidth);
      renderer.setSize(el.clientWidth,el.clientHeight);
      if(motion.matches) renderer.render(scene,camera);
    };
    const observer = new ResizeObserver(resize); observer.observe(el);
    let elapsed=0, previous=0, nextMeteor=9, start=-100, sx=0, sy=0;
    const animate=(ms:number)=>{
      const dt=previous?Math.min((ms-previous)/1000,.05):0; previous=ms;
      if(!motion.matches) elapsed+=dt;
      material.uniforms.uTime.value=elapsed;
      if(!motion.matches && elapsed>=nextMeteor){start=elapsed;sx=(Math.random()-.5)*12;sy=5+Math.random()*3;nextMeteor=elapsed+12+Math.random()*18;}
      const age=elapsed-start;
      meteor.visible=!motion.matches&&age>=0&&age<1.6;
      if(meteor.visible){
        for(let i=0;i<24;i++){const t=age-i*.018;trail.set([sx+t*10,sy-t*6,-18],i*3);}
        meteorGeometry.attributes.position.needsUpdate=true;
        meteorMaterial.opacity=Math.min(1,age*8)*Math.max(0,1-age/1.6);
      }
      const stage=el.closest('.stage') as HTMLElement|null;
      const x=Number(stage?.style.getPropertyValue('--lens-x')||0),y=Number(stage?.style.getPropertyValue('--lens-y')||0);
      camera.position.set(x*1.35,-y*.9,0);
      renderer.render(scene,camera);
    };
    const configure=()=>{previous=0;renderer.setAnimationLoop(motion.matches?null:animate);if(motion.matches){camera.position.set(0,0,0);meteor.visible=false;renderer.render(scene,camera);}};
    resize();configure();motion.addEventListener('change',configure);
    return ()=>{motion.removeEventListener('change',configure);observer.disconnect();renderer.setAnimationLoop(null);geometry.dispose();material.dispose();meteorGeometry.dispose();meteorMaterial.dispose();renderer.dispose();renderer.domElement.remove();};
  }, []);
  return <div className="particles" ref={host} aria-hidden="true"/>;
}
