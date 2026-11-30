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
// Evaluate contrast against the sampled gradient, retaining hue where possible.
export function contrastRatio(a:string,b:string) {
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
export function gradientSample(colors:string[],position:number) {
  return position<=.52?mixAppearance(colors[0],colors[1],position/.52):mixAppearance(colors[1],colors[2],(position-.52)/.48);
}
export function contrastColor(original:string, backgrounds:string[], target:number, preferred:string) {
  const score=(c:string)=>Math.min(...backgrounds.map(b=>contrastRatio(c,b)));
  if(score(original)>=target) return original;
  let best=original, bestScore=score(original);
  for(const endpoint of [preferred,"#000000","#ffffff"]) {
    for(let i=1;i<=100;i++) {
      const candidate=mixAppearance(original,endpoint,i/100), value=score(candidate);
      if(value>=target) return candidate;
      if(value>bestScore){best=candidate;bestScore=value;}
    }
  }
  return best;
}
export function clockAppearance(design:string, amount:number, ink:string, accent:string, wave:string, backgrounds?:string[]) {
  const [darkInk,darkAccent]=palettes[design]??["#293849","#62462B"];
  const adapt=(color:string,target=darkInk,ratio=4.5)=> {
    if(!backgrounds) return color;
    return contrastColor(color==="currentColor"?"#E9E5F3":color,backgrounds,ratio,target);
  };
  return {ink:adapt(ink),accent:adapt(accent,darkAccent,3),wave:adapt(wave,darkAccent,3),glow:1-.8*amount,adapt};
}
export function interfaceAppearance(original:string,backgrounds:string[]) {
  return contrastColor(original,backgrounds,4.5,"#142C40");
}
