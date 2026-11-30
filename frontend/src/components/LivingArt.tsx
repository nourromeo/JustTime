import { reducedMotionQuery } from "../appConfig";
import { useEffect, useRef } from "react";
import * as THREE from "three";
const fragment = `
uniform float t;uniform vec2 res;uniform vec3 tint;uniform int mode;
varying vec2 v;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,-1.2,1.2,1.6)*p;a*=.5;}return s;}
void main(){vec2 p=(v-.5)*vec2(res.x/res.y,1.);float time=t*.12;vec3 c=vec3(0.);float a=0.;
if(mode==0){for(int i=0;i<7;i++){float k=float(i);float y=p.y+.28*sin(p.x*3.+k*.48+time)+.09*sin(p.x*7.-time+k*.7)+.12*p.x-k*.075+.23;float band=exp(-abs(y)*18.);float fold=.35+.65*pow(.5+.5*sin(y*90.+p.x*4.+k),2.);c+=band*fold*mix(tint,vec3(1.,.84,.62),.22+k*.035)*.7;a+=band*.35;}}
else if(mode==1){for(int i=0;i<4;i++){float k=float(i);float ridge=.12+.12*sin(p.x*4.+time+k*.6)+.06*sin(p.x*10.-time+k)+k*.08;float d=p.y-ridge;float curtain=exp(-abs(d)*9.)*smoothstep(-.35,-.02,d);float rays=.3+.7*fb(vec2(p.x*55.+k*8.,p.y*2.+time));vec3 hue=mix(tint,vec3(.18,.85,.66),.48+.12*sin(k));c+=curtain*rays*hue*.85;a+=curtain*.5;}}
else{vec2 q=p*3.;vec2 warp=vec2(fb(q+time),fb(q+vec2(4.,2.)-time));float f=fb(q+warp*3.);float vein=pow(.5+.5*sin(f*24.+warp.x*4.),9.);float pool=smoothstep(.25,.75,f);c=mix(tint*.16,mix(tint,vec3(.12,.45,.65),.4),pool)*.65+vein*vec3(.8,.58,.29)*.55;a=.75;}
float vign=1.-.55*smoothstep(.25,1.2,length(p));gl_FragColor=vec4(clamp(c*vign,0.,1.),clamp(a*vign,0.,.85));}
`;
export default function LivingArt({ scene }: { scene: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
      });
    } catch {
      return;
    }
    const compact = matchMedia("(max-width: 700px), (pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1 : 1.5));
    el.appendChild(renderer.domElement);
    const world = new THREE.Scene(),
      camera = new THREE.Camera();
    const uniforms = {
      t: { value: 0 },
      res: { value: new THREE.Vector2(1, 1) },
      tint: { value: new THREE.Color("#8066aa") },
      mode: { value: scene === "silk" ? 0 : scene === "aurora" ? 1 : 2 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: fragment,
    });
    const geo = new THREE.PlaneGeometry(2, 2);
    world.add(new THREE.Mesh(geo, material));
    const resize = () => {
      const w = Math.max(1, el.clientWidth),
        h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h);
      uniforms.res.value.set(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const motion = matchMedia(reducedMotionQuery);
    let frame = 0,
      last = 0;
    const start = performance.now();
    function draw(now: number) {
      if (now - last > (compact ? 50 : 32) || !last) {
        last = now;
        uniforms.t.value = motion.matches ? 0 : (now - start) / 1000;
        const color = getComputedStyle(el!).getPropertyValue("--glow").trim();
        if (color) uniforms.tint.value.setStyle(color);
        renderer.render(world, camera);
      }
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }
    const configure = () => { cancelAnimationFrame(frame); last = 0; if (!document.hidden) draw(performance.now()); };
    const refresh = () => { if (motion.matches && !document.hidden) configure(); };
    const staticObserver = new ResizeObserver(refresh);
    staticObserver.observe(el);
    motion.addEventListener("change", configure);
    document.addEventListener("visibilitychange", configure);
    configure();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      staticObserver.disconnect();
      motion.removeEventListener("change", configure);
      document.removeEventListener("visibilitychange", configure);
      geo.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [scene]);
  return <div ref={ref} className="living-art" aria-hidden="true" />;
}
