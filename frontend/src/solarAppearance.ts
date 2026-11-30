// Artistic sky driven by approximate solar elevation (degrees).
export function solarElevation(now:Date, latitude:number, longitude:number) {
  const day=(now.getTime()-Date.UTC(now.getUTCFullYear(),0,1))/86400000;
  const g=2*Math.PI/365*(day-.5);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const minutes=now.getUTCHours()*60+now.getUTCMinutes()+now.getUTCSeconds()/60;
  const angle=(minutes+eq+4*longitude-720)*Math.PI/720;
  const lat=latitude*Math.PI/180;
  return Math.asin(Math.max(-1,Math.min(1,Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(angle))))*180/Math.PI;
}
export function enhancedStars(elevation:number) {
  const t=Math.max(0,Math.min(1,(1-elevation)/19));
  return t*t*(3-2*t);
}
export function atmosphereHour(elevation:number, morning:boolean) {
  // Keep full night until astronomical twilight; reach dawn at civil twilight.
  const stops=morning?[[-18,0],[-12,2],[-6,5],[0,8],[15,10],[45,12]]:[[-18,24],[-12,22],[-6,20],[0,18],[15,15.5],[45,12]];
  if(elevation<=-18)return stops[0][1];
  for(let i=1;i<stops.length;i++) {
    const [x,y]=stops[i], [a,b]=stops[i-1];
    if(elevation<=x)return b+(y-b)*(elevation-a)/(x-a);
  }
  return 12;
}
