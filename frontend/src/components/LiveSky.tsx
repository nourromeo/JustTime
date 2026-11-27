import { useEffect, useRef } from 'react';
import { Equator, Horizon, Observer, Body, MoonPhase, SiderealTime } from 'astronomy-engine';

// Selected bright stars: J2000 right ascension (hours), declination (degrees), visual magnitude.
const fallbackStars = [
[6.7525,-16.7161,-1.46],[6.3992,-52.6957,-.74],[14.261,19.1824,-.05],[18.6156,38.7837,.03],[5.2782,45.998,.08],[5.2423,-8.2016,.13],[7.655,5.225,.34],[1.6286,-57.2368,.46],[5.9195,7.407,.5],[14.0637,-60.373,.61],[19.8464,8.8683,.77],[12.4433,-63.099,.77],[4.5987,16.5093,.85],[16.4901,-26.432,.96],[13.4199,-11.1613,.98],[7.7553,28.0262,1.14],[22.9608,-29.6222,1.16],[20.6905,45.2803,1.25],[12.7953,-59.6888,1.25],[10.1395,11.9672,1.35],[6.9771,-28.9721,1.5],[7.5767,31.8883,1.58],[17.5601,-37.1038,1.63],[5.4189,6.3497,1.64],[5.6036,-1.2019,1.69],[22.1372,-46.961,1.74],[12.9005,55.9598,1.76],[8.1589,-47.3366,1.78],[3.4054,49.8612,1.79],[11.0621,61.7508,1.79],[7.1399,-26.3932,1.83],[2.5303,89.2641,1.98],[2.1196,23.4624,2.0],[0.7265,-17.9866,2.04],[17.5822,12.56,2.08],[0.1398,29.0904,2.06],[14.8451,74.1555,2.08],[13.3987,54.9254,2.23],[11.0307,56.3824,2.37],[11.8972,53.6948,2.44],[12.2571,57.0326,3.31],[5.5334,-.2991,2.23],[5.6793,-1.9426,1.74],[5.7959,-9.6696,2.06],[0.6751,56.5373,2.23],[0.1529,59.1498,2.27],[0.9451,60.7167,2.47],[1.4303,60.2353,2.68],[1.9066,63.6701,3.35]
];
const locations: Record<string,[number,number]> = {'Europe/Stockholm':[59.3293,18.0686],'Asia/Tokyo':[35.6762,139.6503],'Asia/Riyadh':[21.3891,39.8579],'America/New_York':[40.7128,-74.006],'Europe/London':[51.5074,-.1278]};
const rad=Math.PI/180;
export default function LiveSky({zone}:{zone:string}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
 const canvas=ref.current!;const ctx=canvas.getContext('2d');if(!ctx)return;
 const coords=locations[zone];if(!coords)return;
 const observer=new Observer(coords[0],coords[1],0);
 let stars=fallbackStars.map(([ra,dec,mag])=>({ra:ra*15,dec,mag,ci:0}));let active=true;
 fetch(import.meta.env.BASE_URL+'data/hyg.json').then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()}).then(data=>{if(active&&Array.isArray(data)&&data.length>1000){stars=data;draw()}}).catch(console.error);
 function draw(){
 if(!ctx)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const ratio=Math.min(devicePixelRatio,2);canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.scale(ratio,ratio);
 const date=new Date(), lst=SiderealTime(date)*15+coords[1], lat=coords[0]*rad;
 // Zenith-centred azimuthal equidistant projection of the visible hemisphere.
 const project=(alt:number,az:number)=>{const r=(90-alt)/90*1;return [w/2+r*w*.49*Math.sin(az*rad),h/2-r*h*.49*Math.cos(az*rad)]};
 const dot=(alt:number,az:number,size:number,color:string)=>{if(alt<0)return;const [x,y]=project(alt,az);ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill()};
 for(const {ra,dec,mag,ci} of stars){const ha=(lst-ra)*rad,d=dec*rad;const alt=Math.asin(Math.sin(lat)*Math.sin(d)+Math.cos(lat)*Math.cos(d)*Math.cos(ha));const az=Math.atan2(-Math.sin(ha)*Math.cos(d),Math.sin(d)*Math.cos(lat)-Math.cos(d)*Math.sin(lat)*Math.cos(ha));if(alt<0)continue;const [x,y]=project(alt/rad,az/rad);const size=Math.max(.45,2.1-mag*.26);const alpha=Math.max(.18,Math.min(1,1.15-mag*.15));ctx.globalAlpha=alpha;ctx.fillStyle=ci>.9?'#ffe0b9':ci<.2?'#c9ddff':'#f4f1e8';ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();if(mag<2){ctx.globalAlpha=alpha*.15;ctx.beginPath();ctx.arc(x,y,size*2.7,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
 for(const body of [Body.Mercury,Body.Venus,Body.Mars,Body.Jupiter,Body.Saturn,Body.Moon]){const eq=Equator(body,date,observer,true,true);const hor=Horizon(date,observer,eq.ra,eq.dec,'normal');if(body!==Body.Moon){dot(hor.altitude,hor.azimuth,2.5,'#eacfa4');continue;}if(hor.altitude<0)continue;const [x,y]=project(hor.altitude,hor.azimuth);const r=13,phase=MoonPhase(date)*rad;ctx.fillStyle='#242938';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e8e4d7';ctx.beginPath();const side=Math.sin(phase)>=0?1:-1;for(let i=0;i<=60;i++){const a=-Math.PI/2+i*Math.PI/60;const px=x+side*r*Math.cos(a),py=y+r*Math.sin(a);if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}for(let i=60;i>=0;i--){const a=-Math.PI/2+i*Math.PI/60;ctx.lineTo(x+side*r*Math.cos(phase)*Math.cos(a),y+r*Math.sin(a));}ctx.closePath();ctx.fill();}
 }
 const resize=new ResizeObserver(draw);resize.observe(canvas);draw();const timer=setInterval(draw,1000);return()=>{active=false;resize.disconnect();clearInterval(timer)};
 },[zone]);
 return <canvas ref={ref} className="particles" style={{width:'100%',height:'100%'}} aria-hidden="true"/>;
}
export function supportsLiveSky(zone:string){return zone in locations}
