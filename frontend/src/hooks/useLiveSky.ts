import { useEffect, useState, type CSSProperties } from "react";
import { solarLocations, timing } from "../appConfig";
type Weather = { code:number; cloud:number; wind:number; direction:number; precipitation:number };
const cache = new Map<string,{ weather:Weather; time:number }>();
export function useLiveSky(enabled:boolean, zone:string, now:Date) {
  const [data,setData] = useState<{zone:string; weather:Weather}|null>(null);
  useEffect(() => {
    const loc = solarLocations[zone];
    if (!enabled || !loc) return;
    const controller = new AbortController();
    async function refresh() {
      const old = cache.get(zone);
      if (old && Date.now()-old.time < timing.weatherRefreshMs) { setData({zone,weather:old.weather}); return; }
      try {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude="+loc![0]+"&longitude="+loc![1]+"&current=weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,precipitation",{signal:controller.signal});
        if (!response.ok) throw Error();
        const {current:c} = await response.json();
        const weather = {code:c.weather_code,cloud:c.cloud_cover,wind:c.wind_speed_10m,direction:c.wind_direction_10m,precipitation:c.precipitation};
        if (!Object.values(weather).every(Number.isFinite)) throw Error();
        if (!controller.signal.aborted) { cache.set(zone,{weather,time:Date.now()}); setData({zone,weather}); }
      } catch { if (!controller.signal.aborted) setData(old && Date.now()-old.time < timing.weatherStaleMs ? {zone,weather:old.weather}:null); }
    }
    void refresh();
    const timer = setInterval(refresh,timing.weatherRefreshMs);
    return () => { controller.abort(); clearInterval(timer); };
  },[enabled,zone]);
  const loc = solarLocations[zone], weather = data?.zone === zone ? data.weather : undefined;
  if (!enabled || !loc || !weather) return {style:undefined,stars:1,weather:undefined};
  const rad = Math.PI/180;
  const day = (now.getTime()-Date.UTC(now.getUTCFullYear(),0,1))/86400000;
  const g = 2*Math.PI/365*(day-1);
  const dec = .006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const eq = 229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const angle = (now.getUTCHours()*60+now.getUTCMinutes()+now.getUTCSeconds()/60+4*loc[1]+eq-720)/4*rad;
  const elevation = Math.asin(Math.sin(loc[0]*rad)*Math.sin(dec)+Math.cos(loc[0]*rad)*Math.cos(dec)*Math.cos(angle))/rad;
  const clamp = (v:number)=>Math.max(0,Math.min(1,v));
  const daylight = clamp((elevation+8)/20), twilight = clamp(1-Math.abs(elevation)/12), cloud = clamp(weather.cloud/100);
  const mix = (a:number[],b:number[],t:number)=>a.map((v,i)=>v+(b[i]-v)*t);
  const color = (night:number[],day:number[],warm:number[])=>"rgb("+mix(mix(mix(night,day,daylight),warm,twilight*(1-cloud)*.65),mix([19,24,36],[135,149,160],daylight),cloud*.8).map(Math.round).join(",")+")";
  return {style:{"--glow":color([18,30,62],[181,224,248],[255,168,100]),"--mid":color([9,17,38],[77,156,217],[158,108,144]),"--dark":color([4,8,22],[38,109,177],[56,65,112]),color:daylight>.65?"#142d48":"#f2f4ff"} as CSSProperties,stars:clamp((-elevation-5)/10)*(1-cloud),weather};
}
