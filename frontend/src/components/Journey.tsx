import {useEffect,useState} from 'react';
type Article={title?:string;normalizedtitle?:string;thumbnail?:{source:string};content_urls?:{desktop?:{page:string}}};
type HistoricalEvent={year:number;text?:string;title?:string;imageUrl?:string;sourceUrl?:string;sourceName?:string;license?:string;pages?:Article[]};
const cache=new Map<string,HistoricalEvent[]>();
export default function Journey({now,zone,silent}:{now:Date;zone:string;silent:boolean}){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:zone,month:'2-digit',day:'2-digit'}).formatToParts(now);
 const day=parts.find(p=>p.type==='day')!.value,month=parts.find(p=>p.type==='month')!.value,key=month+'/'+day;
 const [data,setData]=useState<{key:string;events:HistoricalEvent[]}>({key:'',events:[]});
 const [index,setIndex]=useState(0),[error,setError]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{const controller=new AbortController();setIndex(0);setError(false);
 const saved=cache.get(key);if(saved){setData({key,events:saved});return}
 setData({key,events:[]});
 async function load(){try{
 const response=await fetch(import.meta.env.BASE_URL+'history/'+month+'-'+day+'.json',{signal:controller.signal});
 if(!response.ok)throw Error();const payload=await response.json();if(!Array.isArray(payload.events))throw Error();
 const list:HistoricalEvent[]=payload.events.filter((e:HistoricalEvent)=>Number.isFinite(e.year)&&typeof (e.title||e.text)==='string'&&(e.title||e.text)!.length>0);
 const events=list.slice(0,10);if(!events.length)throw Error();if(controller.signal.aborted)return;cache.set(key,events);setData({key,events});
 }catch{if(!controller.signal.aborted)setError(true)}}void load();return()=>controller.abort();
 },[key,retry]);
 const events=data.key===key?data.events:[],count=events.length;
 useEffect(()=>{if(count<2)return;let timer:number;let lastMinute=Math.floor(Date.now()/60000);const sync=()=>{const currentMinute=Math.floor(Date.now()/60000);const elapsed=currentMinute-lastMinute;lastMinute=currentMinute;if(elapsed>0)setIndex(i=>(i+elapsed)%count);window.clearTimeout(timer);timer=window.setTimeout(sync,60000-Date.now()%60000);};timer=window.setTimeout(sync,60000-Date.now()%60000);document.addEventListener('visibilitychange',sync);return()=>{window.clearTimeout(timer);document.removeEventListener('visibilitychange',sync)}},[key,count]);
 const event=events[index%Math.max(1,count)];const article=event?.pages?.find(p=>p.thumbnail)||event?.pages?.[0];
 const [failedImage,setFailedImage]=useState('');const image=event?.imageUrl||article?.thumbnail?.source;
 return <section className="journey" aria-label="On this day"><div className="journey-kicker">ON THIS DAY</div>
 {event?<><article className="journey-event" key={key+'-'+index}>
 {image&&image!==failedImage&&<img src={image} alt="" onError={()=>setFailedImage(image)}/>}
 <div className="journey-copy"><div className="journey-year">{event.year<0?Math.abs(event.year)+' BC':event.year}</div><p>{event.title||event.text}</p></div></article>
 <div className={'journey-controls'+(silent?' journey-controls-hidden':'')}><button aria-label="Previous event" onClick={()=>setIndex(i=>(i+count-1)%count)}>‹</button><span>{String(index+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><button aria-label="Next event" onClick={()=>setIndex(i=>(i+1)%count)}>›</button>{(event.sourceUrl||article?.content_urls?.desktop?.page)&&<a href={event.sourceUrl||article?.content_urls?.desktop?.page} target="_blank" rel="noreferrer">{event.sourceName||'Source'}</a>}<span className="journey-license">{event.license||'Attribution at source'}</span></div></>:<div className="journey-empty">{error?<><p>Historical events are unavailable.</p><button onClick={()=>setRetry(i=>i+1)}>Try again</button></>:<p>Discovering the past…</p>}</div>}
 </section>
}
