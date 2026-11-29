import { useEffect, useMemo, useState, useRef } from "react";
import Clock from "./Clock";
import * as THREE from "three";
import "./Timepieces.css";

type Timepiece = { id: string; title: string; date: string; maker?: string | null; region?: string | null; type?: string | null; imageUrl: string; sourceUrl: string; imageRights: string; attribution: string };
const unsuitable = /\b(back|rear|mechanism|movement|illustration|diagram|drawing|audio|bleeps|map|human|multiple)\b|\.(ogg|svg)$/i;

function periodTheme(item: Timepiece) {
  const text = `${item.title} ${item.date}`.toLowerCase();
  if (/roman|brass|sundial|antique|18th|17th/.test(text)) return "archive";
  if (/art deco|atomic|luminescent|modern|aero/.test(text)) return "modern";
  return "atelier";
}


/** Interpretive reconstruction, calibrated to Nuremberg (49.45 N, 11.08 E).
 * Solar position uses UTC instant, not civil clock hours. */
function solarVector(now: Date) {
  const rad = Math.PI / 180;
  const d = (now.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const g = (357.529 + 0.98560028 * d) * rad;
  const q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2*g)) * rad;
  const e = (23.439 - 0.00000036*d) * rad;
  const ra = Math.atan2(Math.cos(e)*Math.sin(l), Math.cos(l));
  const dec = Math.asin(Math.sin(e)*Math.sin(l));
  const h = (280.46061837 + 360.98564736629*d + 11.08)*rad - ra;
  const lat = 49.45*rad;
  return new THREE.Vector3(-Math.cos(dec)*Math.sin(h), Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h), Math.cos(lat)*Math.sin(dec)-Math.sin(lat)*Math.cos(dec)*Math.cos(h));
}

function DiptychSundial({ now }: { now: Date }) {
  const host = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{sun: THREE.DirectionalLight; ambient: THREE.HemisphereLight; render: () => void} | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { setUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    node.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 50);
    camera.position.set(5, 6, 8);
    camera.lookAt(0, .8, 0);
    const ivory = new THREE.MeshStandardMaterial({color:0xe0c79a, roughness:.72});
    const brass = new THREE.MeshStandardMaterial({color:0xb78b43, metalness:.65, roughness:.38});
    const ink = new THREE.MeshStandardMaterial({color:0x493622, roughness:1});
    function box(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; scene.add(m); return m;
    }
    box(3.6,.18,3.8,0,.09,0,ivory);
    box(3.6,3.5,.18,0,1.75,-1.81,ivory);
    for(const x of [-1.25,1.25]) box(.45,.22,.28,x,.18,-1.65,brass);
    const floor = box(18,.12,18,0,-.08,0,new THREE.MeshStandardMaterial({color:0x382317,roughness:.95}));
    floor.castShadow=false;
    const canvas = document.createElement("canvas"); canvas.width=1024; canvas.height=1024;
    const ctx=canvas.getContext("2d");
    if(ctx){
      ctx.fillStyle="#e0c79a";ctx.fillRect(0,0,1024,1024);
      ctx.strokeStyle="#735331";ctx.lineWidth=4;
      for(const inset of [32,48,70])ctx.strokeRect(inset,inset,1024-2*inset,1024-2*inset);
      const ox=512,oy=815,lat=49.45*Math.PI/180;
      ctx.fillStyle="#493622";ctx.font="36px Georgia";ctx.textAlign="center";
      for(let hour=6;hour<=18;hour++){
        const a=Math.atan2(Math.sin(lat)*Math.sin((hour-12)*Math.PI/12),Math.cos((hour-12)*Math.PI/12));
        const dx=Math.sin(a),dy=-Math.cos(a);
        ctx.beginPath();ctx.moveTo(ox+dx*90,oy+dy*90);ctx.lineTo(ox+dx*390,oy+dy*390);ctx.stroke();
        ctx.fillText(String(hour>12?hour-12:hour),ox+dx*435,oy+dy*435);
      }
      ctx.font="25px Georgia";ctx.fillText("NÜRNBERG · 49°",512,950);
      const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
      const dial=new THREE.Mesh(new THREE.PlaneGeometry(3.42,3.62),new THREE.MeshStandardMaterial({map:tex,roughness:.9}));
      dial.rotation.x=-Math.PI/2;dial.position.y=.185;dial.receiveShadow=true;scene.add(dial);
    }
    const start=new THREE.Vector3(0,.21,1.07);
    const end=new THREE.Vector3(0,.21+2.78*Math.tan(49.45*Math.PI/180),-1.71);
    const direction=end.clone().sub(start);
    const thread=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,direction.length(),12),ink);
    thread.position.copy(start.clone().add(end).multiplyScalar(.5));
    thread.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
    thread.castShadow=true;scene.add(thread);
    const ambient=new THREE.HemisphereLight(0xffe6bd,0x443329,1.1);scene.add(ambient);
    const sun=new THREE.DirectionalLight(0xffdfad,3);
    sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
    Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:30});
    sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0002;scene.add(sun,sun.target);
    const render=()=>renderer.render(scene,camera);
    sceneRef.current={sun,ambient,render};
    const resize=()=>{const w=node.clientWidth,h=node.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);render();};
    const observer=new ResizeObserver(resize);observer.observe(node);resize();
    return ()=>{observer.disconnect();sceneRef.current=null;scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];for(const m of mats){if(m instanceof THREE.MeshStandardMaterial)m.map?.dispose();m.dispose();}}});sun.shadow.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  const daylight=solarVector(now).y>0;
  useEffect(()=>{
    const s=sceneRef.current;if(!s)return;
    const v=solarVector(now);
    // World +Z is south; solarVector.z is north.
    s.sun.position.set(v.x*12,v.y*12,-v.z*12);
    s.sun.intensity=v.y>0?3*Math.min(1,v.y*5):0;
    s.ambient.intensity=v.y>0?1.1:.35;
    s.render();
  },[now]);
  return <div style={{width:"min(92vw,900px)",height:"min(72vh,650px)",position:"relative"}} role="img" aria-label="Interpretive diptych sundial, calibrated to Nuremberg">
    <div ref={host} style={{width:"100%",height:"100%"}}/>
    <span style={{position:"absolute",bottom:8,left:0,right:0,textAlign:"center",fontSize:12,color:"#e0c79a"}}>{unavailable?"3D rendering unavailable":daylight?"Apparent solar time · Nuremberg":"Night · no solar shadow"}</span>
  </div>;
}

export default function Timepieces({ now, zone, silent }: { now: Date; zone: string; silent: boolean }) {
  const [all, setAll] = useState<Timepiece[]>([]);
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  useEffect(() => { const c = new AbortController(); fetch(`${import.meta.env.BASE_URL}timepieces/timepieces.json`, { signal: c.signal }).then(r => r.ok ? r.json() : Promise.reject()).then(d => setAll(d.entries || [])).catch(() => setAll([])); return () => c.abort(); }, []);
  const items = useMemo(() => all.filter(item => !unsuitable.test(item.title) && item.imageUrl && !failed.includes(item.id)), [all, failed]);
  useEffect(() => { if (manual || items.length < 2) return; const id = window.setTimeout(() => setIndex(i => (i + 1) % items.length), 60000 - Date.now() % 60000); return () => window.clearTimeout(id); }, [manual, items.length, now.getMinutes()]);
  if (!items.length) return <section className="timepieces-loading" role="status">No verified readable timepieces are available.</section>;
  const item = items[index % items.length];
  const move = (delta: number) => { setManual(true); setIndex(i => (i + delta + items.length) % items.length); };
  return <section className={`timepieces timepieces-${periodTheme(item)}${silent ? " timepieces-silent" : ""}`} aria-label="Historical timepiece">
    {item.id === "met-188849" ? <DiptychSundial now={now} /> : <><div className="timepiece-image"><img src={item.imageUrl} alt={item.title} loading="lazy" onError={() => setFailed(ids => [...ids, item.id])} /></div>
    <div className="timepiece-clock"><Clock now={now} zone={zone} face="minimal" design="classic" /></div></>}
    <div className="timepiece-meta"><h1>{item.title}</h1><p>{item.date}{item.region && item.region !== "unknown" ? ` · ${item.region}` : ""}{item.maker ? ` · ${item.maker}` : ""}</p><a href={item.sourceUrl} target="_blank" rel="noreferrer">Source · {item.imageRights}</a></div>
    <nav className="timepiece-nav" aria-label="Timepiece navigation"><button onClick={() => move(-1)} aria-label="Previous timepiece">‹</button><span>{index % items.length + 1} / {items.length}</span><button onClick={() => move(1)} aria-label="Next timepiece">›</button>{manual && <button className="timepiece-resume" onClick={() => setManual(false)}>Resume</button>}</nav>
  </section>;
}
