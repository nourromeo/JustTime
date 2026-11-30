// Shared appearance policy. Input is the interpolated atmosphere, not wall-clock hours.
type RGB = [number, number, number];
function rgb(color: string): RGB {
  if (color.startsWith("#")) return [1,3,5].map(i => parseInt(color.slice(i,i+2),16)) as RGB;
  return (color.match(/[\d.]+/g) ?? ["0","0","0"]).slice(0,3).map(Number) as RGB;
}
function luminance(color: string) {
  const [r,g,b] = rgb(color).map(v => { const x=v/255; return x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4; });
  return .2126*r+.7152*g+.0722*b;
}
export function mixAppearance(a:string,b:string,t:number) {
  const x=rgb(a), y=rgb(b);
  return "rgb("+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(",")+")";
}
export function daylightAppearance(colors: string[]) {
  const l = .2*luminance(colors[0])+.6*luminance(colors[1])+.2*luminance(colors[2]);
  const t=Math.max(0,Math.min(1,(l-.08)/.25));
  return t*t*(3-2*t);
}
const palettes: Record<string,[string,string]> = {
  classic:["#243B50","#79501D"], "modern-glow":["#185477","#07577D"],
  roman:["#775019","#815014"], slim:["#8C2858","#9B3566"],
  skeuomorphic:["#343B46","#A32130"], aurora:["#405E12","#456614"],
  premium:["#465363","#79501D"], futuristic:["#563080","#075C79"],
};
export function clockAppearance(design:string, amount:number, ink:string, accent:string, wave:string) {
  const [darkInk,darkAccent]=palettes[design]??["#293849","#62462B"];
  const adapt=(color:string,target=darkInk)=>amount===0?color:mixAppearance(color==="currentColor"?"#E9E5F3":color,target,amount);
  return {ink:adapt(ink),accent:adapt(accent,darkAccent),wave:adapt(wave,darkAccent),glow:1-.8*amount,adapt};
}
export function interfaceAppearance(original:string,amount:number) {
  return mixAppearance(original,"#142C40",amount);
}
