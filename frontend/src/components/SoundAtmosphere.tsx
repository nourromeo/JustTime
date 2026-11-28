import {useEffect,useRef,useState} from 'react';
type Session={ctx:AudioContext;source:AudioBufferSourceNode;meter:AnalyserNode;timer:number};
export default function SoundAtmosphere(){
 const [sound,setSound]=useState('off');const [error,setError]=useState('');const audio=useRef<Session|null>(null);
 function stop(){const a=audio.current;audio.current=null;if(a){window.clearTimeout(a.timer);try{a.source.stop()}catch{}void a.ctx.close().catch(()=>{})}}
 useEffect(()=>()=>{const a=audio.current;if(a){window.clearTimeout(a.timer);void a.ctx.close().catch(()=>{})}},[]);
 function start(kind:string){stop();setSound(kind);setError('');if(kind==='off')return;
 let ctx:AudioContext|undefined;
 try{
 const Ctor=window.AudioContext||(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext;
 ctx=new Ctor();const context=ctx;const resumed=context.resume();
 const seconds=24;const length=context.sampleRate*seconds;const buffer=context.createBuffer(1,length,context.sampleRate);const data=buffer.getChannelData(0);
 let slow=0,fast=0,peak=0;for(let i=0;i<length;i++){const w=Math.random()*2-1;slow=.995*slow+.005*w;fast=.94*fast+.06*w;const t=i/context.sampleRate;let x=w;
 if(kind==='rain')x=.65*w+.35*fast;
 if(kind==='brown')x=slow;
 if(kind==='wind')x=(fast*.35+slow*2)*(.65+.25*Math.sin(2*Math.PI*t/8));
 if(kind==='ocean')x=(fast*.6+slow*2)*(.6+.35*Math.sin(2*Math.PI*t/12));
 if(kind==='space')x=slow*.8+.015*Math.sin(2*Math.PI*55*t)+.01*Math.sin(2*Math.PI*82.5*t);
 data[i]=x;peak=Math.max(peak,Math.abs(x));}
 const scale=.75/Math.max(peak,.001);const fade=Math.floor(context.sampleRate*.08);for(let i=0;i<length;i++)data[i]*=scale*Math.min(1,i/fade,(length-1-i)/fade);
 const source=context.createBufferSource();source.buffer=buffer;source.loop=true;
 const gain=context.createGain();gain.gain.value=.65;const meter=context.createAnalyser();meter.fftSize=1024;
 source.connect(gain);gain.connect(meter);meter.connect(context.destination);source.start();
 const session:Session={ctx:context,source,meter,timer:0};audio.current=session;
 let attempts=0;const check=()=>{if(audio.current!==session)return;const samples=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(samples);const rms=Math.sqrt(samples.reduce((sum,x)=>sum+x*x,0)/samples.length);if(context.state==='running'&&rms>.0005){setError('');return}if(++attempts<5){session.timer=window.setTimeout(check,600);return}setError(context.state!=='running'?'Audio engine did not start. Select Off and try again.':'No audio signal detected. Select Off and try again.');};session.timer=window.setTimeout(check,600);
 void resumed.catch(()=>{if(audio.current===session){stop();setSound('off');setError('Audio could not start. Select a sound again.')}});
 }catch{if(ctx&&audio.current?.ctx!==ctx)void ctx.close().catch(()=>{});stop();setSound('off');setError('Audio unavailable in this browser.')}
 }
 return <><label>Sound <select value={sound} onChange={e=>start(e.target.value)}>{[['off','Off'],['rain','Rain'],['ocean','Ocean'],['wind','Wind'],['white','White noise'],['brown','Brown noise'],['space','Space']].map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>{error&&<span role="alert">{error}</span>}</>;
}
