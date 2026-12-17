(()=>{'use strict';
// All the masks, crystals and frosted needles are painted once at startup.
const TAU=Math.PI*2, {sin,cos,pow,sqrt,abs,min,max,exp,floor,PI}=Math;
let seed=456127;
function rand(){seed=Math.imul(seed,1664525)+1013904223|0; return (seed>>>0)/4294967296}
function range(a,b){return a+(b-a)*rand()}
function pick(a){return a[Math.floor(rand()*a.length)]}
function bell(){return rand()+rand()+rand()-1.5}
function sat(a){return max(0,min(1,a))}
function smooth(a,b,x){let p=sat((x-a)/(b-a));return p*p*(3-2*p)}
function sheet(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'));return c}
function disc(c,x,y,r,clr){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=clr;c.fill()}
function stops(g,colors){colors.forEach((e,i)=>Array.isArray(e)?g.addColorStop(e[0],e[1]):g.addColorStop(i/(colors.length-1),e));return g}
function halo(rgb,f=0){
 return sheet(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 for(let i=0;i<=32;i++){let v=i/32,k=f===1?.85*exp(-v*v*82)+.46*exp(-v*v*9):f===2?exp(-v*v*7.2):.37*exp(-v*v*10)+.7*exp(-v*v*120);g.addColorStop(v,'rgba('+rgb+','+min(1,k*(1-v*v))+')')}
 c.fillStyle=g;c.fillRect(0,0,128,128)})
}
const blush=halo('255,57,126',2),honey=halo('255,145,47',2),pink=halo('255,62,115',1),ivory=halo('255,201,117'),ice=halo('210,224,255',2);
function flare(tint,spikes=4){
 return sheet(160,160,c=>{
 c.globalAlpha=.44;c.drawImage(tint,0,0,160,160);c.globalAlpha=1;
 c.translate(80,80);
 for(let j=0;j<spikes;j++){
 let l=j%2?52:79;
 const g=stops(c.createLinearGradient(0,0,0,l),['#fff',[.18,'#fffbeecc'],'#ffdaaf00']);
 c.fillStyle=g;c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(-2.3,4,0,l);c.quadraticCurveTo(2.3,4,11,0);c.fill();c.rotate(TAU/spikes)
 }
 disc(c,0,0,5.5,'#fff')
 })
}
const flash=flare(ivory),whiteFlash=flare(ice),pinkFlash=flare(pink);
const crystal=sheet(96,96,c=>{
 c.translate(48,48);c.strokeStyle='#fff5eb';c.lineWidth=3;c.lineCap='round';c.lineJoin='round';
 for(let i=0;i<6;i++){c.rotate(TAU/6); c.beginPath();c.moveTo(0,0);c.lineTo(0,41);c.moveTo(0,12);c.lineTo(9,15.6);c.lineTo(10.4,6);for(let h=23;h<38;h+=8){c.moveTo(-7,h+6);c.lineTo(0,h);c.lineTo(7,h+6)}c.stroke();disc(c,0,41,2.2,'#fff')}
});
function star(isPink=false){
 return sheet(218,218,c=>{
 c.translate(109,109);let pts=[];
 for(let i=0;i<=10;i++){let a=TAU*i/10-PI*.5,r=i%2?46:105;pts.push([r*cos(a),r*sin(a)])}
 for(let i=0;i<10;i++){
  const b=pts[i],d=pts[i+1];
  let k=i%2?b:d;let g=c.createLinearGradient(0,0,k[0]*2,k[1]*2);
  stops(g,i%2?['#fffbe1','#fff1ba','#ffc777']:['#ffbe59','#df6328','#ffefad'])
  c.beginPath();c.moveTo(0,0);c.lineTo(...b);c.lineTo(...d);c.closePath();c.fillStyle=g;c.fill();c.lineWidth=1.4;c.strokeStyle='#fff3b9';c.stroke()
 }
 c.beginPath();pts.forEach(p=>c.lineTo(...p));c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#fffceb';c.stroke()
 })
}
const topper=star();
function bead(type){
return sheet(100,100,c=>{
 const cols=[['#fffaf0','#ffdd8f','#f1a44a','#89311a','#ffc86e'],['#fff4e4','#ff9aaf','#ff4976','#9c1645','#ff94b3'],['#fff4f3','#ff6179','#c6093c','#680323','#f93762'],['#fff','#fff7f5','#f4d3de','#af597c','#ffd0c9']][type];
 const grad=stops(c.createRadialGradient(36,31,0,50,52,46),cols)
 c.fillStyle='#f9c37e';c.fillRect(41,0,18,11);disc(c,50,52,45,grad);
 c.lineWidth=1.85;c.strokeStyle='#fff5dfbb';c.stroke()
 c.beginPath();c.ellipse(39,28,20,12,-.45,0,TAU);c.fillStyle='#fff8f86b';c.fill()
 disc(c,31,27,7,'#fff');disc(c,45,22,3,'#fff7ef')
 c.beginPath();c.arc(50,52,38,.21,1);c.strokeStyle='#ffeba6aa';c.lineWidth=3;c.stroke()
 for(let j=0;j<17;j++){let a=range(.24,2.75),r=range(19,43);disc(c,50+r*cos(a),52+r*sin(a),range(.7,2.5),'#ffeda56f')}
})}
const baubles=[0,1,2,3].map(bead);
const heartGem=sheet(120,120,c=>{
 c.beginPath();c.moveTo(60,109);c.bezierCurveTo(-52,39,35,-17,60,29);c.bezierCurveTo(85,-17,172,39,60,109);
 c.fillStyle=stops(c.createLinearGradient(38,8,66,110),['#fff4db','#ff839a','#e91c50','#901339','#ff8595']);c.fill();c.strokeStyle='#ffdc9c';c.lineWidth=3;c.stroke();
 c.beginPath();c.ellipse(31,28,12,6,-.58,0,TAU);c.fillStyle='#fffadd';c.fill();disc(c,24,36,3,'#fff')
});
function frond(level){
 return sheet(192,112,c=>{
  const palette=[['#19091f','#45122d','#841c47','#bd3863','#ef7a8d'],['#3b0e2b','#70163c','#a82555','#e83f78','#ffa0b1'],['#630e38','#9f1846','#d03c6a','#fb7798','#ffcebf'],['#911740','#d82d5d','#fa688a','#ffb3b7','#ffebda']][level];
  const tint=(k)=>palette[max(0,min(4,floor(k)))];
  c.lineCap='round';
  function stroke(x,y,q,r,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(q,r);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  stroke(14,56,160,56,6,tint(0));
  for(let j=0;j<46;j++){
   let f=rand(),x=10+131*f,y=56+bell()*10;
   let s=rand()>.5?-1:1;
   let dx=range(20,42),dy=s*range(5,36)*(1-.5*f),b=f+rand()*.9+(s<0?.52:-.45);
   stroke(x,y,x+dx,y+dy,range(2.5,6.3),tint(b-.5));
   for(let k=0;k<15;k++){
    let u=rand(),a=x+dx*u,e=y+dy*u;
    let tx=a+range(1,15),ty=e+bell()*10+dy*.23;
    stroke(a,e,tx,ty,range(1.2,2.6),tint(b+u*1.5+bell()*.83));
    if(rand()<.24)disc(c,tx,ty,range(.6,1.75),tint(b+u*1.8+rand()*1.55))
   }
  }
 })
}
const needles=Array.from({length:24},(_,i)=>frond(i%4));
const pearl=sheet(16,16,c=>disc(c,8,8,7.7,'white'));

const whiteTree=true;
const canvas=document.getElementById('scene'),bitmap=null;let ctx=null;

let W,H,S,D,portrait,C,Y,B,scale,X,rx,ry,turn=0,spin=0,heartStart=-100,age=0,when=-100,hitX=0,hitY=0,low=false;
const limbs=[],glitter=[],gems=[],lamps=[],rings=[],sky=[],sparkles=[],drift=[],splash=[],stream=[];
const tint=['#ffccab','#ff8098','#ffdcda','#f9538c','#ffb7c1','#ffeedb','#fff6d7'];
const layers=[128,201,281,371,470,579,697,825,963];
function radius(h){return (13+h*.353)*(1+.015*cos(h*.009))}
// Sample by arc length so the heart stays evenly lit at both cusps.
const heartPath=[];
{
 let total=0,prevX=0,prevY=0,line=[];
 for(let j=0;j<=1440;j++){
  let a=TAU*j/1440,x=16*sin(a)**3,y=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2.1);
  if(j)total+=Math.hypot(x-prevX,y-prevY);
  line.push([x,y,total]);prevX=x;prevY=y;
 }
 let k=0;
 for(let j=0;j<1024;j++){while(k<1440&&line[k][2]<total*j/1024)k++;heartPath.push(line[k])}
}
function particle(dest,phi,r,y,q={}){
 const [ax,ay]=pick(heartPath),f=1-pow(rand(),3.25)*.91;
 dest.push({a:phi,r,y,phase:TAU*rand(),f:rand(),hx:ax*23*f+bell()*24,hy:430+ay*23*f+bell()*26,hz:bell()*170,delay:rand()*.3,...q});
}
let U=1,opening=0,skipStart=0,art=false;
const rose=halo('146,217,255'),sugar=halo('220,239,255'),shell=halo('126,181,249',2);
const pinPink=sheet(24,24,c=>disc(c,12,12,11.7,'#a7e6ff'));
const pinPale=sheet(24,24,c=>disc(c,12,12,11.7,'#e5f7ff'));
const diamond=flare(sugar);
const haze=sheet(64,64,c=>{
 const g=stops(c.createRadialGradient(32,32,0,32,32,32),['#ffffff',[.12,'#ffe9f4e3'],[.29,'#bde6ff46'],[.54,'#92c8ff12'],'#ff9fbd00']);
 c.fillStyle=g;c.fillRect(0,0,64,64)
});
const silk=sheet(128,128,c=>{
 const g=stops(c.createRadialGradient(64,64,0,64,64,64),['#fff9ff',[.17,'#fff2ffb1'],[.46,'#d3eaff44'],'#ff739c00']);
 c.fillStyle=g;c.fillRect(0,0,128,128)
});
// A miniature box in isometric perspective. The lid, ribbons and base move separately.
function boxArt(lid){
 return sheet(432,410,c=>{
  c.translate(216,211);c.lineJoin='round';
  const lin=(a,b,l)=>stops(c.createLinearGradient(a,0,b,0),l);
  const poly=(color,...v)=>{c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(v[j],v[j+1]);c.closePath();c.fillStyle=color;c.fill()};
  const band=lin(-170,168,['#d3ab6f','#fff0f8','#eacda2','#fff0f8','#f2be67']);
  if(!lid){
   poly('#f6f1f3',-175,-60,8,-93,175,-57,0,-6);
   poly('#705366',-144,-53,0,-84,147,-55,0,-21);
   for(let d of [-1,1]){
    c.save();c.scale(d,1);
    poly(lin(0,176,d===1?['#fff8fc','#fff6f9','#ffcadd']:['#bca6b5','#e4cbd3','#ad95a9']),0,-6,175,-57,175,113,0,173);
    poly(lin(59,108,['#d09c66','#fff4d0','#ffdd92','#fcc270']),59,-22,109,-38,109,136,59,152);
    poly('#46082559',0,-7,175,-57,175,-29,0,25);
    c.restore()
   }
  }else{
   for(let d of [-1,1]){
    c.save();c.scale(d,1);
    poly(lin(0,186,d==-1?['#c6b5c6','#e2d2e1','#d3bcca']:['#fffaff','#fff2fc','#ffe9f3']),0,-26,185,-76,185,-35,0,21);
    poly(band,61,-46,115,-58,115,-13,61,3);c.restore()
   }
   poly('#fff5f9',-185,-76,4,-116,185,-76,0,-26);
   poly('#ffd293',-115,-57,-61,-41,115,-91,55,-103);
   poly('#ffebc7',-102,-95,-54,-105,115,-57,61,-41);
   for(let d of [-1,1]){
    c.save();c.scale(d,1);c.translate(0,-73);
    c.beginPath();c.moveTo(-8,-1);c.bezierCurveTo(40,-52,76,-137,121,-95);
    c.bezierCurveTo(178,-28,71,1,-8,-1);c.bezierCurveTo(68,-12,137,-51,103,-78);c.bezierCurveTo(84,-98,47,-39,17,-1);
    c.fillStyle=stops(c.createLinearGradient(40,-100,74,3),['#fff4fc','#d18643','#ffdb93','#fff2fb','#ae691d']);c.fill('evenodd');
    c.strokeStyle='#ffe8ef';c.lineWidth=2.7;c.stroke();c.restore()
   }
   disc(c,0,-80,18,'#ffdc86');disc(c,-3,-85,10,'#ffeaf7')
  }
 })
}
const tea=halo('255,208,135'),moon=halo('255,242,193'),sun=flare(moon,8);
// Arc-length samplers. Each grain has a stable birthplace, depth and twinkle clock.
function constellationField(gold){
 let n=gold?44782:89974;
 function rnd(){n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
 function tri(){return rnd()+rnd()+rnd()-1.5}
 const rim=[],dust=[];
 for(let j=0;j<2048;j++){
  if(gold){
   const t=10*j/2048,i=floor(t),v=t-i,A=i*PI*.2,B=A+PI*.2,a=i%2?23.2:53,b=i%2?53:23.2;
   rim.push([sin(A)*a*(1-v)+sin(B)*b*v,4-cos(A)*a*(1-v)-cos(B)*b*v]);
  }else{
   const p=heartPath[j>>1];rim.push([p[0]*3.038,p[1]*3.02])
  }
 }
 for(let i=0;i<1512;i++){
  let u=(i*.61803398875+rnd()*.002)%1,p=rim[floor(u*2048)],a=rnd()*TAU;
  let kind=i%12,r=1,z=0,size=0,lum=1,spread=0;
  if(kind<3){r=1+tri()*.028;z=tri()*2.9;size=1.14+1.54*rnd()**2;spread=.96;lum=.84}
  else if(kind<5){r=.864+.145*tri();z=tri()*6.1;size=.94+1.6*rnd()**3;spread=1.71;lum=.74}
  else if(kind<10){r=.07+.913*sqrt(rnd());z=tri()*21*sqrt(1-r*r);size=1.06+1.55*rnd()**5;spread=1.26;lum=.72}
  else if(kind===10){r=1.055+.26*rnd()**2;z=tri()*12;size=.91+1.65*rnd()**2;spread=1.42;lum=.54}
  else{r=1.08+.85*rnd()**2;z=tri()*39;size=.9+1.45*rnd()**3;spread=6.3;lum=.48}
  dust.push({x:p[0]*r+spread*tri(),y:p[1]*r+spread*tri(),z,r,kind,u,size,lum,a,f:rnd(),h:rnd(),d:rnd()})
 }
 return {rim,dust,gold}
}
function crystalSpire(){
 const a=[],dust=[];let seed=85797;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let j=0;j<2048;j++){
  const u=j/2048*6,q=PI/3*floor(u),f=u%1;
  const r=10+43*(1-abs(f*2-1));
  a.push([r*sin(q),-r*cos(q)])
 }
 for(let i=0;i<1512;i++){
  const j=i%6,b=floor(i/6),s=PI/3*j,ch=b%14;
  let x=0,y=0;
  if(ch<5){x=(rnd()-.5)*2.3;y=53*rnd()}
  else if(ch<12){
   let v=rnd(),f=ch%3;
   x=(rnd()<.5?-1:1)*v*(14-3*f);y=16+10*f+v*(15-2*f)
  }else{
   const u=rnd();
   x=11.62*u;y=13.41-6.71*u
  }
  let kind=1;
  if(i>1265){x+=(rnd()-.5)*7;y+=rnd()*5;kind=i>1475?11:7}
  const w=.97+(i>1265?2.66:1);
  x+=w*(rnd()-.5);y+=w*(rnd()-.5);
  dust.push({x:x*cos(s)+y*sin(s),y:x*sin(s)-y*cos(s),z:(rnd()-.5)*4,kind,u:i/1512,size:1.02+1.43*rnd()**3,lum:kind<5?.97:.67,a:rnd()*TAU,f:rnd(),h:rnd(),d:rnd()})
 }
 return {rim:a,dust,gold:true}
}
const gilt=crystalSpire(),petal=constellationField(false),leader=whiteTree?gilt:petal;
function sparkInk(color){return sheet(20,20,g=>disc(g,10,10,9.7,color))}
const flameInk=sparkInk('#9bdaff'),roseInk=sparkInk('#ff5197'),shellInk=sparkInk('#f0fbff'),glaceInk=sparkInk('#fff2fd');
const amberMist=halo('64,159,255',2),peonyMist=halo('255,10,104',2);
const narrowGlint=sheet(96,96,g=>{
 g.translate(48,48);
 for(let i=0;i<4;i++){
  const length=i%2===0?47:34;
  const grd=g.createLinearGradient(0,0,0,length);grd.addColorStop(0,'#fff');grd.addColorStop(.22,'#fff9eff5');grd.addColorStop(1,'#ffffff00');
  g.fillStyle=grd;g.beginPath();g.moveTo(-7,0);g.quadraticCurveTo(-1,1,0,length);g.quadraticCurveTo(1,1,7,0);g.fill();g.rotate(PI*.5)
 }
});
// Tiny splashes also use dots. Larger shapes are rendered grain by grain in 3D.
function tinyGrains(field){
 return sheet(120,120,g=>{
  const gold=field.gold;
  for(let i=0;i<field.dust.length;i+=5){
   let p=field.dust[i];if(p.kind>9)continue;
   g.globalAlpha=p.kind<3?.92:.52;
   disc(g,60+p.x,60+p.y,(p.kind<3?3.1:1.92)*(.7+p.f*.69),p.d>.61?'#fffef7':gold?'#ffdb83':'#ff78b4')
  }
 })
}
const hopIcon=tinyGrains(leader);
function stardustShape(field,x,y,span,roll,t,op,compress=0,drift=0,mirror=false){
 if(op<=.002)return;
 const gold=field.gold,haloInk=gold?amberMist:peonyMist,grain=gold?flameInk:roseInk,milk=gold?shellInk:glaceInk,light=gold?ice:sugar;
 const {dust,rim}=field;
 const beat=1+(gold?.012:.022)*sin(4.53*t)+.013*sin(t*2.7+.81),l=span*.01*beat;
 const sx=l*(1+.14*compress),sy=mirror?-l*.67:l*(1-.156*compress);
 const yaw=.21*sin(1.79*t+.79),pitch=.124*cos(t*2.15+.94),ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch);
 const h1=.136*t,h2=-.105*t+.52;
 ctx.save();ctx.translate(x,y);ctx.rotate(roll);
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=.16*op;draw(haloInk,0,0,span*2.36,span*2.08);
 if(!mirror&&!gold)for(let i=0;i<69;i++){
   const p=rim[floor(2048*i/69)];
   const v=sin(TAU*i/69*5-3*t);
   ctx.globalAlpha=(.061+.027*v)*op*(1-drift);draw(haloInk,p[0]*sx*.95,p[1]*sy*.96,l*38);
 }
 const sparse=low||mirror;
 const N=mirror?252:(low?780:1512);
 for(let i=0;i<N;i++){
  const p=dust[i],ring=p.kind<3,float=p.kind>=10,air=p.kind===11;
  let a=p.a+t*(1.06+p.f*1.42),shimmer=.5+.5*sin(p.a+t*(2.84+p.d*3.37));
  const wave=sin(TAU*(p.u*4-t*.43)+p.kind);
  let base=ring?.012:float?.072:.038;
  let scale=1+base*wave+compress*(p.f-.35)*.097+drift*p.d*(air?1.58:.65);
  let X=p.x*scale+cos(a)*(ring?.38:air?6:1.18),Y=p.y*scale+sin(a)*(ring?.47:air?6:1.4);
  let Z=p.z+sin(a)*(float?3.4:1.2);
  const xx=X*ca+Z*sa,zz=Z*ca-X*sa,yy=Y*cb+zz*sb,k=211/(211-zz*cb+Y*sb);
  const px=xx*k*sx,py=yy*k*sy;
  const spark=shimmer**5;
  const hot=(.5+.5*cos(TAU*(p.u-h1)))**72+(.5+.5*cos(TAU*(p.u-h2)))**86;
  const lum=op*(1-drift)*p.lum*(.55+.53*shimmer+.34*hot)*(sparse?1.28:1);
  const size=(p.size+.54*spark+.39*hot)*l*k*(sparse?1.17:1);
  const shade=ring?(p.h<.36?grain:p.h<.64?milk:pearl):(p.h<.62?grain:p.h<.85?milk:pearl);
  ctx.globalAlpha=min(1,lum);draw(shade,px,py,size);
  if(!mirror&&(ring||i%5===0)){
   ctx.globalAlpha=min(1,lum*(gold?.16:ring?.29:.46));draw(haloInk,px,py,size*(ring?5.28:4.4))
  }
  if(!mirror&&i%37===0&&spark>.028){
   ctx.globalAlpha=min(1,op*spark*(1-drift)*(.91+p.f*.44));draw(narrowGlint,px,py,(9+13*p.d)*l);
   draw(light,px,py,9*l)
  }
 }
 if(!mirror&&!gold){
  // A slowly revolving strand of silver grains just inside the outer shell.
  for(let i=0;i<(low?128:276);i++){
   let p=dust[i],u=(i*.61803399+.078*t)%1,c=rim[floor(2048*u)];
   let f=sin(12.5664*u-2.11*t),r=.816+.117*f+p.z*.01;
   let ax=c[0]*r,ay=c[1]*r,az=5*cos(12.5664*u-2.11*t);
   let x=(ax*ca+az*sa)*sx,y=(ay*cb+(az*ca-ax*sa)*sb)*sy;
   ctx.globalAlpha=op*(1-drift)*(.53+.36*cos(t*2.23+p.a));
   draw(i%4===0?milk:grain,x,y,l*(1.01+p.f*.86));
   if(i%11===0)draw(light,x,y,l*5)
  }
  for(let i=0;i<(gold?5:4);i++){
   const v=gold?i*.2:[.133,.351,.651,.873][i];
   const p=rim[floor(v*2048)];
   let z=-p[0]*sa,k=211/(211-z*cb+p[1]*sb),px=p[0]*ca*k*sx,py=(p[1]*cb+z*sb)*k*sy;
   const lum=.5+.5*cos(i*2.34-t*3.2);
   ctx.globalAlpha=op*(1-drift)*(.34+.66*lum);draw(narrowGlint,px,py,l*(13+lum*18));
   draw(haloInk,px,py,23*l);draw(milk,px,py,l*3.26)
  }
  for(let q=0;q<2;q++){
   const dir=q?-1:1;
   for(let j=0;j<(low?16:33);j++){
    let u=(q?h2:h1)-dir*j*.0027,p=rim[floor((u-floor(u))*2048)];
    const z=-p[0]*sa,k=211/(211-z*cb+p[1]*sb),px=p[0]*ca*k*sx,py=(p[1]*cb+z*sb)*k*sy;
    const intensity=(1-j/33)*op*(1-drift);
    ctx.globalAlpha=intensity*.36;draw(haloInk,px,py,l*(8-j*.09));
    ctx.globalAlpha=intensity*.98;draw(j%3?milk:pearl,px,py,l*(2.64-j*.043));
    if(j===0){
     draw(narrowGlint,px,py,l*(33+6*cos(t*5+3*q)));draw(light,px,py,24*l);
     draw(pearl,px,py,3.6*l)
    }
   }
  }
 }
 ctx.restore()
}

const present=boxArt(false),bow=boxArt(true),extras=[hopIcon,flameInk,roseInk,shellInk,glaceInk,amberMist,peonyMist,narrowGlint,tea,moon,sun,rose,sugar,shell,pinPink,pinPale,diamond,haze,silk,present,bow];
const grove=[],jewels=[],ties=[],shards=[],crown=[],pollen=[];
function needle(ang,r,h,edge,lum,w,seed0){
 const x=r*sin(ang),z=r*cos(ang);
 const p={x,z,h,r,edge,lum,w,seed0,k:rand(),j:rand(),f:rand(),phi:TAU*rand()};
 grove.push(p);
 if(p.k>.974)jewels.push(p)
}
// A layered canopy. The thin outer sprays end at different heights.
for(let j=0;j<3650;j++){
 const k=floor(pow(rand(),.67)*9),f=k/8,u=.042+.934*f;
 const phi=TAU*rand(),dy=bell()*(.021+.036*u)+.014*sin(7*phi+2*k);
 const end=u+dy,reach=(22+369*u)*(.86+.13*rand()+.046*cos(phi*8+k));
 const bend=bell()*.37,lift=65+92*u;
 for(let i=0;i<24;i++){
  const s=1-pow(rand(),1.46),fan=1-s;
  const a=phi+bend*fan+.084*bell()*(.24+fan);
  const r=reach*(.13+.87*s)+bell()*(2+17*fan);
  const y=1000*end-lift*(fan*fan+.1*sin(s*5.4))+bell()*(5+u*17+fan*28);
  const w=.79+rand()**4*1.94+rand()*.36;
  const bright=(.25+.64*rand()**1.65)*(.44+.89*s*s);
  needle(a,r,max(0,y),s,bright,w,rand());grove[grove.length-1].row=k
 }
}
for(let j=0;j<21500;j++){
 const v=rand()**.84,a=rand()*TAU,r=(15+v*393)*sqrt(rand());
 needle(a,r,1010*v,0,.14+.46*rand(),.9+rand()**3*1.61,rand())
}
// Every fan occupies a shallow cone. A small upturn at the rim catches the
// light, while the undersides trail toward the tier below. No solid surfaces.
{
 let i=0;
 for(const p of grove){
  const edge=p.edge;
  const a=Math.atan2(p.x,p.z);
  const seed=(p.f+p.j-1);
  let y=p.h,r=p.r,k=.47;
  if(edge>0){
   const level=p.row/8,u=.043+.941*level;
   const fan=1-edge,fold=9*a+2.3*p.row;
   const depth=125+86*u,lf=sin(fold),tuft=.71+.29*sin(7*a+u*3.7);
   const layer=1006*u;
   r=(12+390*u)*(.877+.061*lf+.036*cos(fold*2.23)+.064*seed)*(.185+.854*edge);
   y=layer-depth*(.65*fan+.28*fan*fan)+.105*depth*lf+seed*(31+u*17+36*fan);
   y-=34*pow(edge,5)*tuft;
   k=(.45+.68*edge*edge)*(.8+.22*lf+.24*p.k);
  }else{
   r*=.87;k=.61;
  }
  p.fx=r*sin(a);p.fz=r*cos(a);p.fy=max(-32,y);p.fw=k;
 }
}
for(let j=grove.length-1;j>0;j--){const k=floor(rand()*(j+1)),x=grove[j];grove[j]=grove[k];grove[k]=x}
for(let j=0;j<6100;j++){
 const p=grove[j];
 particle(glitter,Math.atan2(p.x,p.z),p.r,p.h,{size:range(1.5,4.34),co:pick(tint),hot:rand()>.5,major:j%5===0})
}
for(let j=0;j<308;j++){
 const p=grove[j+1001];
 particle(lamps,Math.atan2(p.x,p.z),p.r,p.h,{size:range(4,10),warm:rand()>.36,star:rand()>.69})
}
for(let j=0;j<7700;j++){
 const u=rand(),d=rand()>.18?7:17;
 ties.push({u,a:bell()*.027,y:bell()*d,r:bell()*d,ph:TAU*rand(),size:range(1.45,6),shine:rand()})
}
for(let j=0;j<1300;j++)shards.push({u:rand(),x:bell(),y:bell(),q:rand(),s:range(1,6),ph:TAU*rand()});
for(let j=0;j<1770;j++){
 const [x,y]=pick(heartPath),f=1-.88*rand()**2.3;
 crown.push({x:x*f*4+bell()*2.7,y:y*f*3.65+bell()*2,z:bell()*16,ph:TAU*rand(),s:range(1.6,5.3)})
}
for(let j=0;j<3200;j++){
 const d=rand()**1.55;
 pollen.push({x:rand(),y:rand(),d,wind:rand(),s:.6+3.9*d,ph:TAU*rand(),v:.02+.062*d})
}
for(let j=0;j<5580;j++)rings.push({r:range(46,840),a:TAU*rand(),h:bell()*13,sz:range(.67,3.4),phase:TAU*rand()});
for(let i=0;i<60;i++)splash.push({a:TAU*rand(),d:range(45,237),sp:range(.76,1.28),s:range(2,9)})
let economy=false,mode=2,dh=1;
function resolution(w,h){
 const native=window.devicePixelRatio||1;
 if(economy)return min(2,native,sqrt(2100000/(w*h)));
 // Render fine points at native pixel density or supersample the narrow axis.
 return min(4,max(native,min(w,h)<720?1440/min(w,h):1.55),sqrt(8500000/(w*h)),7200/max(w,h))
}
function resize(width=innerWidth,height=innerHeight,dpr=resolution(width,height)){
 W=width;H=height;D=dpr;
 const four=arguments.length===0&&mode===2;
 if(four)D=(W>H?3840:2160)/W;
 const sw=Math.round(W*D),sh=four?(W>H?2160:3840):Math.round(H*D);
 dh=sh/H;
 if(canvas.width!==sw)canvas.width=sw;if(canvas.height!==sh)canvas.height=sh;
 portrait=W/H<1.24; S=min(H,1.98*W);C=W*.5;Y=H*(portrait?.259:.247);B=H*(portrait?.75:.761);scale=(B-Y)/1000;
 U=min(H,W/1.766);
 C=W*.5;
 if(!portrait){scale=U*.711/1000;Y=H*.5-U*.333}
 else{
   const preview=arguments.length===0;
   const ui=preview&&!immersive;
   scale=min(W*1.008,H*(ui?.455:.478))/1000;Y=H*(ui?.459:.464)-scale*458;
  }
 B=Y+scale*1000;ry=scale;rx=portrait?min(.001004*W,1.135*ry):ry;X=min(rx,ry);layoutName();
}
function draw(tex,x,y,size,height=size){ctx.drawImage(tex,x-size*.5,y-height*.5,size,height)}
function spangle(tex,x,y,size,theta=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(theta);draw(tex,0,0,size);ctx.restore()
}
const panorama=document.createElement('canvas');
let bgKey='';
function project(p,theta,h){
 const a=p.a+theta,dx=sin(a),z=p.r*cos(a),q=1+z*.00027;
 const x=p.r*dx*q,y=p.y+z*(.097+p.y*.000052);
 p.z=z;p.q=q;p.dx=dx;
 if(h<=0){p.x=x;p.sy=y;p.blend=0;return}
 let l=smooth(0,.7,h-p.delay),wave=sin(l*PI);
 p.blend=l;
 let beat=1+.037*sin(age*4)+.016*sin(age*8);
 p.x=x*(1-l)+p.hx*l*beat+wave*(cos(p.phase+age*1.8)*p.hz*2);
 p.sy=y*(1-l)+(p.hy-423)*l*beat+l*479+wave*(sin(p.phase+age*1.8)*p.hz*1.73-76)
}
function treeSpace(){const d=ctx===bitmap?dh:D;ctx.setTransform(D*rx,0,0,d*ry,C*D,Y*d)}
function screenSpace(){ctx.setTransform(D,0,0,ctx===bitmap?dh:D,0,0)}
function burst(t){
 if(t-when>1.5||t<when)return;
 ctx.globalCompositeOperation='lighter';
 for(const p of splash){
  let v=sat((t-when)*p.sp*.9),r=(1-(1-v)**3)*p.d*scale,x=hitX+r*cos(p.a),y=hitY+r*sin(p.a)+v*v*103*scale;
  ctx.globalAlpha=(1-v**2);draw(p.d>142?flash:pinkFlash,x,y,p.s*scale*7)
 }ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

// Coordinates for the name are sampled from the glyphs on the current device.
// The same particles travel from branches to the name, then to a snow crystal.
const moteList=glitter.concat(lamps);
let letterInk=null,skyName='',nameWidth=1,nameHeight=1,ink=1,centerY=0,phrase=0,bloom=0,write=0,phaseTime=30;
function chunksFor(text){
 if(typeof Intl!=='undefined'&&Intl.Segmenter)return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),g=>g.segment);
 return Array.from(text)
}
function constellation(name){skyName=name}
function layoutName(){}
const nightSilk=halo('15,6,42',2),stardust=[];

let curtains=!/(?:[?&])bg=pure(?:&|$)/.test(location.search);
const sheets=new Map();
function cache(key,w,h,paint){
 if(sheets.has(key))return sheets.get(key);
 let pic=sheet(w,h,paint);pic.code=key;sheets.set(key,pic);return pic
}
function printPic(pic,x,y,w,h,alpha=1,q=1){
 if(alpha<.002||q<=0)return;
 q=min(1,q);
 if(ctx===bitmap){
  ctx.globalAlpha=alpha;ctx.drawImage(pic,0,0,pic.width*q,pic.height,x,y,w*q,h);ctx.globalAlpha=1
 }else ctx.label(pic,x,y,w,h,alpha,q)
}
const mountains=iceLandscape();
mountains.code='icegalaxy';

let shoreY=1;
function frostSky(){
 return cache('silence',256,1000,g=>{
  const grad=g.createLinearGradient(0,0,0,1000);
  for(const [k,c] of [[0,'#030818'],[.54,'#0e2245'],[.76,'#1a3861'],[1,'#050e20']])grad.addColorStop(k,c);
  g.fillStyle=grad;g.fillRect(0,0,256,1000)
 })
}
function snowShade(){
 return cache('drifts',720,920,g=>{
  const g1=g.createRadialGradient(360,460,28,360,460,356);
  for(const [k,a] of [[0,.5],[.33,.42],[.57,.28],[.81,.12],[1,0]])g1.addColorStop(k,'rgba(0,3,13,'+a+')');
  g.fillStyle=g1;g.fillRect(0,0,720,920);
 })
}
function lowLight(){
 return cache('snowDusk',32,728,g=>{
  const g1=g.createLinearGradient(0,0,0,728);
  for(const [k,a] of [[0,0],[.6,0],[.707,.37],[.794,.5],[.918,.55],[1,.26]])g1.addColorStop(k,'rgba(1,14,40,'+a+')');
  g.fillStyle=g1;g.fillRect(0,0,32,728)
 })
}
function backdrop(t,b,pan=0){
 if(ctx===bitmap){ctx.fillStyle='#02091b';ctx.fillRect(0,0,W,H)}
 const e=phaseTime,travel=e>=0?shot.truck:187*cos(.764*b)*(1-smooth(3.1,7.42,b));
 const high=smooth(.05,2.39,e),leave=high*(1-smooth(16.61,18.77,e));
 const lift=leave*(.41+.058*pan);
 const shore=H*((portrait?.718:.755)+min(1.8,pan)*.081+lift);
 const h=H*max(1.041,shore/H/.774+.012),w=max(W*1.08,min(H*.553,W*1.185))*(1+.039*max(0,pan)+.45*lift+.178*smooth(6.03,7.21,e)*(1-smooth(16.6,18.47,e)));
 const ox=-W*.000181*travel,py=min(0,max(H-h,shore-h*.774));
 const dim=.94-.53*leave-.18*smooth(19.4,23,e);
 const snow=curtains&&mountains.width>0;
 shoreY=snow?py+h*.774:H*.91;
 if(snow){
  printPic(mountains,C-w*.5+ox,py,w,h,dim);
  const k=smooth(3,9,b),u=1-smooth(.05,1.45,e);
  const r=min(W,H*.68)*(1.29+.35*(1-k)),l=H*(.93-.18*k);
  printPic(snowShade(),C-r/2,H*(.685-.155*k)-l*.5,r,l,(.28+.33*k)*u+.18*(1-u));
  printPic(lowLight(),0,0,W,H, .81+.19*smooth(5.63,10.15,b));
 }else printPic(frostSky(),0,0,W,H,1);
 ctx.globalCompositeOperation='lighter';
 const n=low?112:248;
 for(let i=0;i<n;i++){
  const p=pollen[i],x=((p.x+1+ox/W*.3+.00012*t)%1)*W;
  const y=(snow?shoreY:H)*p.y;
  const blink=.5+.5*sin(p.ph+t*(.45+.85*p.d));
  ctx.globalAlpha=(.18+.7*blink)*(.92-.52*p.y);
  const s=min(W,H)*(.0013+.0037*p.d**3);
  draw(pearl,x,y,s);
  if(i%28===0){
   draw(ice,x,y,11*s);
   ctx.globalAlpha=blink**4*.74;draw(narrowGlint,x,y,16*s)
  }
 }
 if(snow&&shoreY<H){
  // Wind lifts the finest grains, leaving the underlying ice crystals fixed.
  for(let i=0;i<7;i++){
   const x=C+W*(.51*sin(i*2.07+.038*t))+.61*ox;
   ctx.globalAlpha=.051*dim;draw(ice,x,shoreY-H*(.009+.009*sin(i+.272*t)),W*.67,H*(.019+.026*(.5+.5*cos(i*2+.13*t))))
  }
  for(let i=0;i<(low?186:468);i++){
   const p=pollen[i+330],u=p.y**1.46,z=.006+.204*u;
   const x=(p.x-.5)*w+C+ox*(1+u*.68),y=shoreY+z*h;
   if(y>H)continue;
   const blink=(.5+.5*sin(t*(1.84+2.29*p.d)+p.ph))**7;
   ctx.globalAlpha=(.055+.64*blink)*dim;
   draw(pearl,x,y,S*(.00078+.00191*p.d)*(.69+u));
   if(i%16===0){ctx.globalAlpha=dim*.85*blink;draw(narrowGlint,x,y,S*(.009+u*.029))}
  }
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 sparkSnow(t,snow?.46+.11*smooth(5.66,10.2,b):.37)
}
function reflection(t,a,weight){
 if(weight<.002||!curtains)return;
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=.15*weight;draw(ice,0,1094,1024,167);
 for(let i=0;i<(low?105:249);i++){
  const v=shards[i],u=(v.u+.071*t)%1;
  const x=804*(u-.5)*2,y=1085+v.y*64-(18+44*v.q)*sin(3.14159*u);
  ctx.globalAlpha=weight*sin(PI*u)*(.19+.15*cos(v.ph+t*2.51));
  draw(pearl,x,y,1.25+v.s*.64)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
const $=id=>document.getElementById(id);
const reduced=false;
let titleReady=false,subtitle='',clock=0,locked=false,last=0;
const heartShade=halo('31,6,30',2);
const brush='"Kaiti SC",KaiTi,"STKaiti","AR PL UKai CN",Snow,"Songti SC",serif';
const lines=[
 [0,'// Christmas Eve'],[.15,'const tree = new Pine();'],[.44,''],[.53,'const light = star();'],[1.25,'await light.jump();'],[2.18,'await light.bounce();'],[3.82,'await light.spiral();'],[4.25,'const dust = light.trail();'],[4.65,''],[5.07,'tree.formFrom(dust);'],[7.86,''],[8.14,'await dust.trace(ribbon);'],[10.35,'tree.tip = star(dust);'],[11,'write("Merry Christmas");']
];
function typeline(key,str,font,px,color='#eff9ff',code=false){
 return cache(key,Math.ceil(px*1.45*(str.length+1)),Math.ceil(px*1.89),g=>{
  g.font=font.replace('@',px);const w=g.measureText(str).width;
  g.canvas.width=Math.ceil(w+.52*px);
  g.font=font.replace('@',px);g.textBaseline='middle';
  g.fillStyle=color;g.shadowColor='#9dceff81';g.shadowBlur=px*.09;
  if(!code)g.fillText(str,px*.21,px*.965);
  else{
   let x=px*.21;
   const words=str.match(/(\/\/.*|"[^"]*"|\w+|.)/g)||[];
   for(const word of words){
    g.fillStyle=/^\/\//.test(word)?'#adbdc1':/^(const|new|await)$/.test(word)?'#9cd9fb':/^"/.test(word)?'#fff1c3':/^(gift|dust|tree|ribbon|light)$/.test(word)?'#c6dfed':'#eee5f2';
    g.fillText(word,x,px*.965);x+=g.measureText(word).width
   }
  }
 })
}
function line(key,str,x,y,size,color,maxW=Infinity,alpha=1,p=1,centered=false,style='serif'){
 if(!str||p<=0||alpha<=.003)return 0;
 const code=style==='code',ms=code?36:style==='script'?176:72;
 const font=code?'@px "SFMono-Regular",Consolas,"DejaVu Sans Mono",monospace':style==='script'?'@px Vibes,cursive':'@px '+brush;
 const pic=typeline(key,str,font,ms,color,code);
 let width=min(pic.width*size/ms,maxW),height=width*pic.height/pic.width;
 printPic(pic,x-(centered?width/2:0),y-height*.5,width,height,alpha,p);
 return width
}
function consoleSnow(t,age,opacity){
 const mobile=portrait;
 const f=mobile?min(W*.029,H*.015):U*.0193;
 const left=mobile?W*.052:C-U*.845,top=mobile?H*.087:H*.5-U*.417;
 const maxW=mobile?W*.84:U*.398;
 if(opacity<.01)return;
 if(mobile&&t>11){
  const k=smooth(11,12.7,t)*opacity,sz=min(W*.018,H*.0102);
  for(let j=0;j<lines.length;j++){
   line('source'+j,lines[j][1],W*.031,H*.243+j*sz*1.63,sz,'#ecdbe6',W*.305,(.248+.078*sin(.55*age+.76*j))*k,1,false,'code');
  }
  opacity*=1-smooth(11,11.57,t);if(opacity<.01)return;
 }
 const hd=mobile?'frost.js  /  12.25':'frost.js';
 line(mobile?'fileP':'file',hd,left,top,f*1.21,'#daf0ff',maxW,.77*opacity,1,false,'code');
 ctx.fillStyle='#f0afc5';ctx.globalAlpha=.24*opacity;ctx.fillRect(left,top+f*1.14,mobile?f*12.1:maxW*.92,.66);ctx.globalAlpha=1;
 let current=0;
 for(let j=1;j<lines.length;j++)if(t>=lines[j][0])current=j;
 let start=mobile?max(0,current-1):0;
 if(mobile&&(!lines[start][1]))start++;
 for(let i=start;i<=current;i++){
  const [at,str]=lines[i];
  const y=top+f*(3.02+1.759*(i-start));
  const q=min(1,max(0,(t-at)/max(.27,min(.77,str.length*.023))),i===current?1:1);
  const active=i===current;
  let a=opacity*(.45+.096*sin(.93*age+i*.44)+.042*cos(age*.53+.72*i)+.39*(active?1:0));
  if(!mobile)a*=.86;
  line('ln'+i,String(i+1).padStart(2,' '),left,y,f*.82,'#d5acbe',f*1.57,a*.67,1,false,'code');
  const x=left+f*2.24;
  const w=line('source'+i,str,x,y,f,'#ecdbe6',maxW-2.1*f,a,q,false,'code');
  if(active){
   ctx.fillStyle='#b4edff';ctx.globalAlpha=opacity*(.54+.37*cos(6.1*age));
   ctx.fillRect(left-f*.37,y-f*.57,max(.76,f*.119),f*1.16);
   ctx.fillRect(x+w*q,y-.52*f,max(.7,.09*f),f*1.02);
   ctx.globalAlpha=1
  }
 }
}
let memo='',bodyLines=[];
function wrapText(text){
 const rows=[];
 const blocks=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 for(const block of blocks){
  let str='',l=0;
  for(const ch of chunksFor(block)){
   const n=/^[\x00-\xff]+$/.test(ch)?.54:1;
   if(l+n>15&&!/^[，。！？、；」…,.!]/.test(ch)){rows.push(str);str='';l=0}
   str+=ch;l+=n
  }
  if(str)rows.push(str)
 }
 if(rows.length>10){
  let rest=rows.join('');rows.length=0;
  const a=chunksFor(rest);for(let j=0;j<a.length;j+=14)rows.push(a.slice(j,j+14).join(''))
 }
 return rows
}
function script(t,age,m,film){
 const key=JSON.stringify(message);
 if(memo!==key){
  for(let k of sheets.keys())if(k[0]==='@')sheets.delete(k);
  memo=key;bodyLines=wrapText(message[1])
 }
 const op=1-smooth(.01,.75,m),title=sat((t-10.93)/1.67);
 if(portrait){phoneScript(t,age,m,film);return}
 consoleSnow(t,age,op);
 if(!title||!op)return;
 if(!portrait){
  const x=C+U*.311,top=H*.5-U*.303;
  line('english','Merry Christmas',x-U*.023,top,U*.087,'#ffeccb',U*.55,op,title,false,'script');
  if(message[0]!==defaults[0])line('@to','To. '+message[0],x,top+.128*U,U*.042,'#ffedc5',U*.52,op,sat((t-12.54)*1.65));
  const n=bodyLines.length,L=min(U*.052,U*.401/max(1,n)),fs=min(.0322*U,L*.71);
  for(let j=0;j<n;j++){
   const p=sat((t-13.22)*n/5.48-j);
   line('@p'+j,bodyLines[j],x,top+.218*U+L*j,fs,'#ebf7ff',U*.528,op,p)
  }
  if(message[2])line('@from','—— '+message[2],x+U*.109,top+.239*U+L*n,.03*U,'#fff0c1',U*.381,op,sat((t-18.69)*1.39))
 }else{
  const tw=min(W*.148,H*.068);
  line('english','Merry Christmas',C,H*.112,tw,'#fff4d7',W*.88,op,title,true,'script');
  if(message[0]!==defaults[0])line('@to','To. '+message[0],C,H*.174,min(.058*W,.0275*H),'#ffedc5',.85*W,op,sat((t-12.51)*1.71),true);
  const l=min(2,bodyLines.length),n0=film?floor(max(0,t-13.32)/3.47)*2:0;
  for(let i=0;i<l;i++){
   let j=min(n0,max(0,bodyLines.length-2))+i;
   line('@p'+j,bodyLines[j],C,H*(.775+i*.031),min(.044*W,.0219*H),'#edf8ff',W*.93,op,sat((t-13.16-n0*1.735-i*1.14)/1.07),true)
  }
  if(film)if(message[2])line('@from','—— '+message[2],C,H*.884,H*.021,'#fff1cc',W*.65,op,sat(t-18.55),true)
 }
}
function render(t,angle,ht,film=false){
 age=t;let b=film===true?t*1.435:film===2?21.5:reduced?21.5:max(0,t-opening)*1.435;
 const e=film===true?ht:film===2||heartStart<0?-1:ht;
 phaseTime=e;const m=smooth(0,1.18,e);
 if(e>=0||b>1.4)prepareNight();
 shot=takeShot(e);
 const groundPan=e>=0?shot.pan:portrait&&!film&&!immersive?-.38*(1-smooth(2,5.2,b)):.62*(1-smooth(3.4,7.52,b));
 screenSpace();backdrop(t,b,groundPan);
 const rise=riseCam(b,e,angle,film);angle=rise.angle;
 treeSpace();
 let a=1-smooth(.018,.98,e);
 if(a>0){
 floorDust(t,(.34+.66*smooth(2.48,5.07,b))*a);reflection(t,angle,a*smooth(3.98,6.27,b));
 const offset=-PI/2+(angle-(film===true?1.02:.33)-min(arrival,b)/1.435*(film===true?.169:.155))*smooth(takeoff,takeoff+1.55,b);
 boughs(b,angle,t,a);ribbon(b,offset,t,a);if(e<0)leap(b,offset,a,t);
 }
 screenSpace();
 rise.restore();if(e>=0)moonShow(t,e,angle,film);
 screenSpace();
 if(e<.91)script(b,t,smooth(.01,.84,e),film);
 else if(portrait&&e<22.8)liveCode(b,t,1);
 burst(t)
}
// This small live editor is part of the drawing, so it survives the MP4 export.
function liveCode(t,age,m){
 const f=min(.0248*W,.0138*H),x=W*.035;
 const cursive=whiteTree?'#bfe4ff':'#ffb6cf';
 const top=H*(.207-.052*m),step=f*(1.59-.29*m);
 const seq=[
  [0,'// Christmas Eve'],[.45,whiteTree?'s = iceStar();':'let s = heart();'],[1.1,'s.jump();'],[2.18,'s.bounce();'],[3.16,'glow(ice);'],[3.85,'s.spiral();'],[5.09,'tree.grow();'],[6.86,'snow.fall();'],[8.19,'wrap(ribbon);'],[10.29,whiteTree?'ice.bloom();':'tip = heart();'],[11.17,'tree.glow();'],[12.54,'write("Noël");'],[14.28,'light(ice);'],[16.57,'send(wish);'],[18.45,'// Let it snow'],[20.21,'stars.twinkle();']
 ];
 if(phaseTime>=0){
  seq.push([22.65,'sky.scatter();'],[23.94,'follow(light);'],[25.51,'comet.fly();'],[27.49,'split(trail);'],[28.45,'snow.swirl();'],[30.05,'draw(sleigh);'],[31.4,'stardust.rise();'],[33.25,'herd.gallop();'],[35.31,'ride(wind);'],[37.64,'orbit.rise();'],[39.4,'leap();'],[41.21,'become(stars);'],[43.0,'write("Noël");']);
  t=22.6+phaseTime
 }else if(t>22.69){
  t=18.6+(t-18.6)%4.09
 }
 // The scroll follows the last typed line. Text fades near the crown.
 let k=0;for(let i=1;i<seq.length;i++)if(t>=seq[i][0])k=i;
 const start=max(0,k-7),shift=k<8?0:1-smooth(0,.32,t-seq[k][0]);
 const opacity=(1-smooth(20.86,22.74,phaseTime))*(.96-.55*m)*(.91+.09*cos(age*.89));
 line('mobileFile',whiteTree?'frost.js':'noel.js',x,top,f*1.1,cursive,W*.31,opacity*.67,1,false,'code');
 ctx.globalAlpha=.22*opacity;ctx.fillStyle=cursive;ctx.fillRect(x,top+.97*f,W*.288,.55);ctx.globalAlpha=1;
 for(let j=max(0,start-1);j<=k;j++){
  const [at,s]=seq[j],r=j-start+shift,y=top+f*2.51+r*step;
  if(r<-.98)continue;
  const active=k===j,p=active?sat((t-at)/.56):1;
  const a=(1-smooth(4.38,6.38,r)*m)*opacity*(.42+.13*sin(age*1.12-j*.63)+.048*cos(age*.42+j)+.24*active)*smooth(-.98,.05,r);
  line('id'+j,String(j+1).padStart(2,'0'),x,y,f*.76,cursive,1.19*f,a*.52,1,false,'code');
  const xx=x+1.68*f;
  const len=line('mc'+j,s,xx,y,f,cursive,W*(.326-.006*max(0,r)),a,p,false,'code');
  if(active&&m<.78){
   ctx.fillStyle=cursive;ctx.globalAlpha=(.5+.38*sin(age*6.1))*opacity;
   ctx.fillRect(xx+len*p,y-.53*f,max(.65,f*.11),f*1.05);ctx.globalAlpha=1
  }
 }
}
function phoneScript(t,age,m,film){
 liveCode(t,age,m);
 const card=film===2,clip=film===true;
 const light=whiteTree?'#e5f8ff':'#ffd6e6',paper=whiteTree?'#edf8ff':'#ffeff6';
 const title=sat((t-9.47)/2.55);
 const th=clip?.869:card?.091:immersive?.861:(H<635?.786:.806);
 const unit=min(.047*W,.025*H),visible=1-smooth(.02,.76,m);
 const scriptSize=min(W*.126,H*(clip?.068:H<635?.044:.052));
 line('english','Merry Christmas',C,H*th,scriptSize,light,W*.883,visible,title,true,'script');
 const toAlpha=(message[0]===defaults[0]?0:1)*(1-smooth(.01,.78,m))*smooth(10.83,12.38,t);
 const w=line('@to','To. '+message[0],C,H*(clip?.121:card?.15:.134),min(.05*W,.026*H),paper,W*.77,toAlpha,1,true);
 if(toAlpha>.002){
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=toAlpha*(.51+.29*cos(age*1.56));
  for(let side of [-1,1])draw(whiteTree?flash:diamond,C+(w*.5+unit*.74)*side,H*(clip?.121:card?.15:.134),unit*1.14);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 }
}
function reelTime(t){return t-10}
function movie(t){render(t,1.02+t*.169,reelTime(t),true)}

function sparkSnow(t,k){
 if(k<=0)return;
 ctx.globalCompositeOperation='lighter';
 const n=portrait?1400:low?1480:2600;
 for(let j=0;j<n;j++){
  const p=pollen[j],u=(p.y+p.v*t)%1,y=H*(u*1.08-.04),x=W*((p.x+1+.014*sin(1.18*t+p.ph)+.011*p.wind*t)%1);
  let alpha=(.06+.38*p.d)*(.63+.37*cos(p.ph+2.7*t))*k;
  if(!portrait&&abs(x-C)>U*.328&&u<.72)alpha*=.54;
  ctx.globalAlpha=alpha;
  const w=(portrait?scale*1.29:scale)*p.s;
  draw(pinPale,x,y,w);
  if(p.d>.6)draw(sugar,x,y,w*4.9)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
// One clock and one spiral for the ornament, its stream of sparks and the lasting garland.
const landings=[[-.73,-390,520],[.82,-214,433],[2.18,272,272],[3.13,-134,85],[3.76,-418,0]];
const takeoff=3.76,arrival=8.96;
function climb(t){
 const p=sat((t-takeoff)/(arrival-takeoff));
 return p*(.65+.35*p)
}
function lightPosition(t,offset){
 if(t<takeoff){
  let i=1;while(t>landings[i][0])i++;
  const [t0,x0,h]=landings[i-1],[t1,x1]=landings[i],k=sat((t-t0)/(t1-t0));
  return [x0+(x1-x0)*(i===4?k+.59*k*k*(1-k):k),1041-4*k*(1-k)*h,1,.278*sin(TAU*k),0]
 }
 const level=climb(t),theta=offset+level*TAU*4.57,rad=418*(1-level);
 const depth=cos(theta);
 return [sin(theta)*rad,1041-1116*level+rad*depth*.106,depth,(1-level)*depth*.4,level]
}
function leap(t,offset,alpha,time){
 if(alpha<.001)return;
 const gold=whiteTree,glow=gold?ice:rose,soft=gold?ice:sugar;
 const [x,y,z,q,u]=lightPosition(t,offset);
 const end=smooth(arrival-.04,arrival+.62,t);
 const sparkle=1+.046*sin(time*5.4);
 const hit=1041-y;
 let squash=0;
 ctx.globalCompositeOperation='lighter';
 if(t<takeoff+1.38){
  const shadow=(1-smooth(takeoff,takeoff+.95,t))*alpha;
  const weight=1-.84*sat(hit/475);
  ctx.globalAlpha=weight*shadow;draw(glow,x,1086,460,51);draw(soft,x,1086,180,14);
  ctx.globalAlpha=.62*weight*shadow;draw(ice,x,1087,310,61);
  for(let j=0;j<44;j++){
   let p=shards[j],v=p.u;
   ctx.globalAlpha=weight*shadow*(1-v)*(.37+.32*cos(time*7+p.ph));
   draw(pearl,x+p.x*152*(.26+v),1088+v*26,1+p.s*.57)
  }
  for(let i=1;i<landings.length;i++){
   const [start,cx]=landings[i],d=t-start;
   squash=max(squash,1-smooth(.002,.112,abs(d)));
   if(d<0||d>1.3)continue;
   const f=d/1.3,m=.76*alpha*(1-f)**2;pulseIce(cx,d,alpha);
   ctx.globalAlpha=m;
   draw(glow,cx,1083,565,87);draw(soft,cx,1082,338,24);
   for(let j=0;j<119;j++){
    let p=shards[120*i+j],l=f/(.35+.65*p.u);if(l>1)continue;
    const xx=cx+232*p.x*l,yy=1082-4*l*(1-l)*(20+138*p.q)+p.y*32*l;
    ctx.globalAlpha=alpha*(1-l)*(.55+.43*cos(l*12+p.ph));
    if(j%13===0)spangle(narrowGlint,xx,yy,14+p.s*1.6,l*1.5-.48);
    else draw(j%4?pinPale:soft,xx,yy,j%4?p.s:33)
   }
  }
 }
 if(t<arrival+1.35){
  // Sample backward along the exact trajectory, with a soft tail and separated glitter.
  const num=low?118:264;
  for(let i=num;i>0;i--){
   const l=i/num,when=t-.64*l;
   if(when>arrival||when<-.24)continue;
   const [xx,yy,zz]=lightPosition(when,offset),v=1-l;
   ctx.globalAlpha=alpha*v*v*(.115+.033*zz)*(low?1.92:1)*smooth(55,107,Math.hypot(xx-x,yy-y));
   draw(glow,xx,yy,18+v*19);draw(soft,xx,yy,4+v*5)
  }
  for(let j=0;j<(low?245:570);j++){
   const p=shards[j],f=(p.u+t*.91)%1,when=t-f*1.03;
   if(when>arrival||when<-.17)continue;
   const [xx,yy,zz]=lightPosition(when,offset),w=9+45*f*f;
   const xx1=xx+w*p.x,yy1=yy+w*p.y+34*f*f;
   const tw=.58+.42*cos(p.ph+t*8);
   ctx.globalAlpha=(1-f)*alpha*(.79+.2*zz)*tw*smooth(49,87,Math.hypot(xx1-x,yy1-y));
   if(j%35===0)spangle(narrowGlint,xx1,yy1,8+p.s*1.7,p.x+.48*sin(t*2+p.ph));
   else if(j%17===0)draw(gold?ice:rose,xx1,yy1,14+p.q*16);
   else draw(j%5?pinPale:soft,xx1,yy1,j%5?p.s:24+p.s)
  }
 }
 const s=(117-17*u+z*7*(1-u)+end*(gold?32:19))*sparkle;
 const a=alpha*(.91+.09*z*(1-u)+.09*u);
 ctx.globalAlpha=0.12*a;draw(glow,x,y,354+92*end);
 stardustShape(leader,x,y+6*squash,s,q+end*.06*sin(time*1.94)+(gold?.28*time:0),time,a,squash);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function floorDust(t,amount){
 const k=amount*smooth(5.45,7.65,t);if(k<.001)return;
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=k*.34; draw(ice,0,1092,565,143);
 ctx.globalAlpha=k*.34;draw(whiteTree?blueStar:rubyStar,0,1092,776,178);
 for(let j=0;j<1360;j+=low?2:1){
  const p=rings[j],r=p.r*.38,a=p.a+t*.082;
  ctx.globalAlpha=k*(.22+.21*cos(t*2.5+p.phase))*(1-r/330);
  draw(pinPale,sin(a)*r,1096+cos(a)*r*.133+p.h,p.sz)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function pulseIce(x,d,m){
 const glow=whiteTree?waterStar:rose;
 for(let i=0;i<3;i++){
  const k=(d-.092*i)/1.48;if(k<0||k>=1)continue;
  const r=17+(234-21*i)*sqrt(k),y=1089;
  ctx.globalAlpha=m*(1-k)**1.7*(i?.81:1);
  ctx.strokeStyle=i===0?'#ffffff':whiteTree?'#bdeaff':'#ffb1db';
  ctx.lineWidth=(i?3.2:6.7)*(1-.6*k);
  ctx.beginPath();ctx.ellipse(x,y,r,r*.214,0,0,TAU);ctx.stroke();
  for(let j=0;j<124;j++){
   const a=TAU*j/124;
   ctx.globalAlpha=m*(1-k)**2*(i?.13:.25);
   draw(glow,x+r*cos(a),y+r*.214*sin(a),23+19*(1-k),19)
  }
 }
}
function snowCrown(t,time,op){
 if(t<-.08||t>4.3)return;
 const x=0,y=-75,u=sat((t+.08)/4.36),s=1-(1-u)**3;
 const bright=smooth(-.07,.05,t)*(1-smooth(.12,.72,t));
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=bright*op;draw(whiteTree?waterStar:rose,x,y,568);draw(ice,x,y,255);draw(silk,x,y,1300,17);
 const count=low?1720:6250;
 for(let i=0;i<count;i++){
  const p=grove[i],k=2*p.j-1,r=s*(810+606*p.f)*(i%4?.89:1.1),rx=r*sqrt(1-k*k);
  const h=p.phi+u*.47,mag=1580/max(288,1580-rx*cos(h));
  const xx=rx*sin(h)*mag,yy=y+mag*(k*r*.93+188*u+1744*u*u);
  const blink=(.5+.5*sin(5.2*time+p.phi+7*p.f))**4;
  if(abs(xx)>795||yy>1240||yy<-680)continue;
  ctx.globalAlpha=op*(.28+.66*blink)*smooth(-.08,.064,t)*(1-smooth(.2,1,u));
  draw(i%5?pearl:winterTip,xx,yy,(1.48+p.k*2.46)*mag);
  if(i%9===0)draw(ice,xx,yy,mag*22)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function boughs(t,angle,time,energy){
 const v=t-arrival,open=climb(t);
 snowCrown(v,time,energy*.77);
 if(!open||energy<.003)return;
 const wave=open+.22*smooth(-.11,1.16,v);
 const light=whiteTree?ice:peonyMist,roseGlow=whiteTree?ice:shell;
 const sa=sin(angle),ca=cos(angle);
 ctx.globalCompositeOperation='lighter';
 const mask=u=>smooth(-.093,.125,wave-1+u);
 for(let j=0;j<44;j++){
  const u=(j+1)/44,power=mask(u)*energy;
  if(power<.002)continue;
  ctx.globalAlpha=power*(.114+.045*u);
  draw(roseGlow,0,-41+u*1041,123+1396*u,143+66*u)
 }
 if(ctx!==bitmap)ctx.dust(wave,angle,time,energy*(whiteTree?1.13:1.34));
 else {
  const count=low?12500:23100;
  for(let j=0;j<count;j++){
   const p=grove[j],u=sat((p.fy+44)/1072),g=mask(u);if(g<.01)continue;
   const x=p.fx*ca+p.fz*sa,z=p.fz*ca-p.fx*sa;
   const beat=.5+.5*sin(time*(1.43+2.56*p.f)+p.phi);
   ctx.globalAlpha=min(1,g*energy*(.51+.56*beat+1.45*beat**9)*(.68+.28*z/(p.r+18))*p.lum*(low?1.83:1.27)*p.fw);
   draw(j%4?pinPale:winterTip,x,p.fy+z*.103+3*sin(time*.97+p.phi),p.w*1.67+1);
  }
 }
 // Scattered larger grains and a soft penumbra at the snow line.
 for(let i=0;i<jewels.length;i+=low?3:1){
  const p=jewels[i],u=sat((p.fy+44)/1072),g=mask(u);if(g<.01)continue;
  const x=p.fx*ca+p.fz*sa,z=p.fz*ca-p.fx*sa,y=p.fy+z*.103+4.3*sin(time*.97+p.phi);
  const hot=(.5+.5*sin(time*(1.65+3.32*p.f)+p.phi))**8;
  const power=g*energy*(.11+.61*hot)*(.74+.29*z/(p.r+43));
  ctx.globalAlpha=power*.35;draw(light,x,y,17+29*hot);
  ctx.globalAlpha=power;draw(pearl,x,y,1.8+3.1*hot);
  if(i%11===0&&hot>.22)draw(narrowGlint,x,y,15+26*hot)
 }
 ctx.globalAlpha=energy*mask(1)*.29;draw(roseGlow,0,1059,1234,165);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function ribbon(t,angle,time,alpha){
 const extent=climb(t);if(!extent||alpha<.002)return;
 const v=t-arrival,wake=smooth(-.12,.96,v);
 ctx.globalCompositeOperation='lighter';
 const glow=whiteTree?ice:shell,hot=whiteTree?ice:sugar;
 const n=low?660:1320;
 const curve=(u,radius)=>{
  const phi=angle+u*TAU*4.57,c=cos(phi);
  const r=(418-wake*16)*(1-u)+radius;
  return [r*sin(phi),1041-u*1116+r*c*.106+wake*4.1*sin(17*u+time*.9),c]
 };
 for(let j=0;j<=n*extent;j++){
  let u=j/n,[x,y,c]=curve(u,0);
  const face=smooth(-.59,.39,c),f=(.14+.86*face)*(.36+.64*sqrt(1-u));
  const a=alpha*(.56+.44*wake)*f*(low?1.96:1)*(.13+.87*pow(abs(c),.86))*(1-.72*u**2);
  ctx.globalAlpha=a*(whiteTree?.051:.152);draw(glow,x,y,83-29*u);
  ctx.globalAlpha=a*(whiteTree?.109:.183);draw(hot,x,y,29-15*u);
  ctx.globalAlpha=a*(whiteTree?.73:.32);draw(pinPale,x,y,2.05+.84*sin(u*56+time))
 }
 for(let j=0;j<ties.length;j+=low?4:1){
  const p=ties[j],u=p.u;if(u>extent)continue;
  const [x,y,c]=curve(u,p.r*(whiteTree?.72:1.67));
  const z=.14+.86*smooth(-.8,.51,c),beat=.5+.5*sin(time*2.73+p.ph);
  const q=alpha*z*(.38+.55*wake)*(.45+.55*abs(c))*(.41+.59*beat**4)*(1-.52*u);
  ctx.globalAlpha=q;draw(j%4?pinPale:pearl,x,y+p.y*(whiteTree?.71:1.87),p.size*(whiteTree?.56:1.07));
  if(j%17===0){ctx.globalAlpha=q*.31;draw(glow,x,y,45)}
  if(j%155===0&&beat>.82){ctx.globalAlpha=q;draw(narrowGlint,x,y,32*beat)}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
let moonSeed=61783;
function noiseM(){moonSeed=(Math.imul(1664525,moonSeed)+1013904223)>>>0;return moonSeed/4294967296}
function varyM(){return noiseM()+noiseM()+noiseM()-1.5}
function mixM(a,b,t){return a+(b-a)*t}
const blueStar=halo('53,146,255',1),violetStar=halo('154,79,255',1),rubyStar=halo('255,31,125',1),waterStar=halo('86,241,255',1);
const pastel=sheet(24,24,g=>disc(g,12,12,11,'#ff76ae')),polarPin=sheet(24,24,g=>disc(g,12,12,11,'#70cbff')),peach=sheet(24,24,g=>disc(g,12,12,11,'#ffce82'));
const pearlPink=tinyGrains(petal);
extras.push(blueStar,violetStar,rubyStar,waterStar,pastel,polarPin,peach,pearlPink);
const winterRay=whiteTree?blueStar:rubyStar,winterTip=whiteTree?polarPin:pastel;
const cosmo=[],moonDust=[],novaCloud=[];
let cast=null,worldUnit=1,frameTall=1778,groundM=555;
function prepareNight(){
 if(cast)return;
 moonSeed=2293027916;cast=Array.from({length:19700},()=>({}));
 for(let j=0;j<cast.length;j++){
  const p=cast[j];
  noiseM();noiseM();noiseM();varyM();varyM();
  Object.assign(p,{v:noiseM(),a:TAU*noiseM(),b:noiseM(),c:noiseM(),d:noiseM(),r:varyM(),g:varyM(),w:varyM(),dz:varyM(),ph:TAU*noiseM()});
  varyM()
 }
 loveLetters();
 for(let k=0;k<1700;k++)cosmo.push({x:noiseM(),y:noiseM(),z:noiseM(),a:noiseM()*TAU,t:noiseM(),c:noiseM(),ph:noiseM()*TAU,r:varyM()});
 for(let k=0;k<4550;k++){
  let a=TAU*noiseM(),s=k%3?sqrt(noiseM()):.998+.012*varyM();
  moonDust.push({x:s*cos(a),y:s*sin(a),ph:a,r:noiseM(),u:noiseM(),f:noiseM(),z:varyM()})
 }
 for(let j=0;j<460;j++){
  const a=TAU*noiseM(),z=noiseM()*2-1,l=sqrt(1-z*z)*(.65+.35*sqrt(noiseM()));
  novaCloud.push({x:l*sin(a),y:l*cos(a),z,a,c:noiseM(),d:noiseM(),e:noiseM(),f:noiseM()})
 }
}
function cinemaSpace(){
 worldUnit=min(W/1000,H/1560);frameTall=H/worldUnit;
 const sy=ctx===bitmap?dh:D;
 const w=worldUnit;
 ctx.setTransform(D*w*shot.u,sy*w*shot.v,-D*w*shot.v,sy*w*shot.u,D*(C+w*shot.tx),sy*(H*.44+w*shot.ty))
}
function depthSky(e,t,pan){
 const tex=cache('galaxy',900,1460,g=>{
  let z=971;function u(){z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}
  const haze=(x,y,r,c,a)=>{let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)};
  g.globalCompositeOperation='lighter';
  haze(522,672,730,'#183e89',.41);haze(161,403,390,'#274da6',.26);haze(704,826,450,'#682e92',.32);
  for(let i=0;i<210;i++){
   let h=u(),x=h*980-50,y=h*611+274+sin(h*9)*65+(u()-.5)*148;
   haze(x,y,25+153*u(),['#a2458f','#3245b3','#4861a0','#6f3396','#4986ad'][i%5],u()*.091)
  }
  for(let i=0;i<12900;i++){
   let h=u(),x=h*1000-50,y=h*611+274+sin(h*9)*65+(u()+u()+u()-1.5)*176;
   g.fillStyle=i%5?'#bfdcff':'#ffb4e9';g.globalAlpha=.024+u()**3*.52;g.fillRect(x,y,.65+u()*.97,1.1)
  }
 });
 const width=max(W*1.34,H*.759),h=width*1.622;
 const a=smooth(.08,2.9,e)*(curtains?.35:.14)*(1-.34*smooth(7.72,9.3,e)-.54*smooth(15.9,18.33,e));
 printPic(tex,C-width*(.5+.059*sin(e*.36)+shot.truck*.00024),H*(.38+.039*pan)-h*.5,width,h,a);
 ctx.globalCompositeOperation='lighter';
 const speed=smooth(.1,3,e)*(1-smooth(5.6,8.3,e));
 for(let j=0;j<(low?480:1480);j++){
  const p=cosmo[j],z=(p.z+.061*t+.55*smooth(0,7,e))%1,k=.45+z*z*2.54;
  const x=C+(p.x-.5)*W*k-W*(.16*speed*z+.00053*shot.truck*(.4+z)),y=H*(.4+(p.y-.5)*.83*k+.045*pan-.00021*shot.y*z);
  if(y>shoreY||x<0||x>W||y<0)continue;
  const v=(.51+.45*sin(p.ph+1.85*t))*smooth(0,.21,z)*(1-smooth(.82,1,z));
  ctx.globalAlpha=v*.88;const sz=max(.55,(.7+2.15*p.t)*k*worldUnit);
  draw(j%4?pearl:winterTip,x,y,sz);
  if(j%13===0)draw(j%2?winterRay:ice,x,y,sz*11);
  if(j%42===0)draw(diamond,x,y,sz*18);
  if(speed&&j%3===0){ctx.globalAlpha=.16*v*speed;draw(silk,x,y,sz*31,sz*1.84)}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
// Sample the four characters using fonts on the viewer's device.
function loveLetters(){
 const grid=document.createElement('canvas');
 grid.width=1920; grid.height=504;
 const g=grid.getContext('2d');
 g.scale(2,2);
 g.font='bold 180px "Noto Serif CJK SC","Songti SC",SimSun,serif';
 g.textAlign='center';g.textBaseline='middle';
 Array.from('圣诞快乐').forEach((ch,i)=>g.fillText(ch,132+i*232,126,216));
 const pixels=g.getImageData(0,0,grid.width,grid.height).data;
 const ink=[];
 for(let i=3;i<pixels.length;i+=4)if(pixels[i]>128)ink.push(i>>2);
 let state=202612;
 function unit(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
 for(const p of cast){
  const index=ink[Math.floor(unit()*ink.length)]||0;
  p.slice=pow(p.v,1.65)*319;
  p.dx=(index%grid.width+unit())/2-480;
  p.dy=(Math.floor(index/grid.width)+unit())/2-126;
 }
}
function positions(){return null}
const rail=[
 [0,0,0,1,0,0,0,0,0],
 [.82,68,-123,1.27,-.086,.13,-.035,.46,42],
 [1.95,131,72,1.29,-.21,.237,.09,1.32,147],
 [2.92,-148,54,1.39,.056,-.1,.047,1.74,-93],
 [3.97,-176,-169,1.01,.20,-.41,-.19,1.61,-224],
 [4.94,-125,-148,1.19,.11,-.24,-.125,1.32,-90],
 [5.88,57,-74,1.49,-.051,.04,.03,1.53,56],
 [6.84,200,163,1.23,-.179,.24,.16,1.97,198],
 [7.83,22,77,.9,-.035,.104,.09,1.53,130],
 [8.96,-13,-7,.934,.048,-.027,.028,1.03,9],
 [10.15,-45,33,1.076,.021,-.045,0,.92,-37],
 [11.38,-6,18,1.031,-.013,0,0,1.08,8],
 [11.86,12,-5,1.065,-.015,.018,0,1.13,26],
 [12.75,68,-45,1.31,-.135,.14,-.015,1.73,113],
 [13.95,123,-145,1.61,-.34,.26,-.04,2.83,204],
 [15.18,124,-217,1.79,-.265,.163,-.08,3.43,161],
 [16.42,207,-314,2.32,.093,-.144,-.14,4.21,-40],
 [16.73,209,-348,2.35,.118,-.16,-.11,4.22,-62],
 [17.52,51,-104,1.21,.044,-.069,.02,1.83,-27],
 [18.37,-10,13,.956,-.023,0,0,.65,0],
 [19.74,20,-12,1.024,.017,0,0,1.24,32],
 [21.39,-9,8,.971,-.026,0,0,1.05,-19],
 [22.82,0,0,1,0,0,0,.93,0],
 [23.4,0,0,1,0,0,0,.95,0],
 [26,0,0,1,0,0,0,.95,0]
];
let shot=null;
function takeShot(time){
 const t=max(0,time),n=rail.length-1;
 let j=0;while(j<n-1&&rail[j+1][0]<t)j++;
 const a=rail[max(j-1,0)],b=rail[j],c=rail[j+1],d=rail[min(n,j+2)];
 const period=c[0]-b[0],k=sat((t-b[0])/period);
 function at(i){
  const da=(c[i]-a[i])/(c[0]-a[0]),db=(d[i]-b[i])/(d[0]-b[0]);
  const ma=(b[i]-a[i])*(c[i]-b[i])<=0?0:da,mb=(c[i]-b[i])*(d[i]-c[i])<=0?0:db;
  return mixM(b[i],c[i],k*k*(3-2*k))+period*k*(1-k)*((1-k)*ma-k*mb)
 }
 const x=at(1),y=at(2),zoom=at(3),bank=at(4),yaw=at(5),pitch=at(6),pan=at(7),truck=at(8);
 const u=zoom*cos(bank),v=zoom*sin(bank);
 return {x,y,zoom,bank,yaw,pitch,pan,truck,u,v,tx:-x*u+y*v,ty:-x*v-y*u,cy:cos(yaw),sy:sin(yaw),cp:cos(pitch),sp:sin(pitch)}
}
function riseCam(b,e,angle,film){
 const fade=(1-smooth(6.08,10.76,b))*(1-smooth(0,.65,e)),push=smooth(0,.75,e);
 const [x,y]=lightPosition(b,-PI/2),follow=1-smooth(3.74,5.33,b);
 const dolly=(.65-.45*smooth(2.3,5.53,b))*fade*(1-.81*smooth(3.7,6.1,b)),zoom=1+dolly+.14*push;
 const lead=x*(.06+.66*follow)*fade;
 const shift=ry*(663+255*smooth(.42,2.83,b)-388*smooth(4.39,8.86,b));
 const avoid=portrait&&!film&&!immersive?max(.10,min(.14,78/H))*(1-smooth(.65,4.7,b)):0;
 const down=H*(.044-.052*smooth(3.83,7.09,b)-avoid)*fade;
 const oy=Y,ox=C,orx=rx,ory=ry,os=scale;
 C-=lead*rx;Y+=down-dolly*shift-.14*push*ry*391;rx*=zoom;ry*=zoom;scale*=zoom;
 const drift=.43*(smooth(3.25,6.9,b)-smooth(6.9,10.7,b));
 return {angle:angle+drift,restore(){Y=oy;C=ox;rx=orx;ry=ory;scale=os}}
}
function slipStars(e,t){
 if(e<=.06||e>17.5)return;
 const enter=smooth(.14,1.57,e)*(1-smooth(3.08,4.69,e));
 const drift=smooth(3.45,4.8,e)*(1-smooth(6.38,8.54,e));
 const launch=smooth(11.81,13.29,e)*(1-smooth(15.89,17.46,e));
 const speed=enter+.38*drift+.87*launch;
 const amount=enter+.57*drift+.84*launch;
 if(amount<.004||reduced&&!locked)return;
 const z=1.16*smooth(.1,4.64,e)+.54*smooth(3.47,8.52,e)+1.33*smooth(11.57,17.5,e)+.026*e;
 const bank=.53*sin(z*2.96)+shot.bank*.65;
 const u=.086*sin(z*3.7),v=.050*cos(z*4.32);
 const x=C+W*(.306*shot.yaw+.028*launch),y=H*(.454+.19*shot.pitch-.146*launch);
 if(ctx!==bitmap)ctx.hyper(z,speed,amount,e,x,y,u,v,bank);
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=.235*amount;
 draw(whiteTree?blueStar:violetStar,x,y,S*.96);
 ctx.globalAlpha=.13*amount;draw(ice,x,y,S*.213);
 const n=ctx===bitmap?low?830:1630:840;
 for(let i=0;i<n;i++){
  const p=cosmo[i],q=(p.z+5-z)%1,depth=q+.036,tilt=p.a+bank;
  const r=.037+.6*p.t**1.6,l=S*.5/depth;
  const dx=(cos(tilt)*r+u*(.12+q*q))*l,dy=(sin(tilt)*r+v*(.12+q*q))*l;
  const px=x+dx,py=y+dy;
  if(px<-S*.34||px>W+S*.34||py<-S*.34||py>H+S*.34)continue;
  const mag=sqrt(dx*dx+dy*dy),dist=mag/S;
  const intensity=amount*(.09+.89*p.c*p.c)*(1-smooth(.58,.99,q))*smooth(.013,.128,dist);
  if(intensity<.011)continue;
  const size=max(.66,S*(.00062+.00179*p.x)*min(3.1,.332/depth));
  ctx.globalAlpha=intensity;
  draw(i%4?pearl:winterTip,px,py,size);
  ctx.globalAlpha=intensity*.37;
  draw(i%4?ice:winterRay,px,py,size*7.1);
  const len=mag*speed*(.016+.063*p.x)/(.16+depth);
  if(len>1){
   ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(dy,dx)+.018*sin(4*z));
   ctx.globalAlpha=.94*intensity;draw(silk,-.434*len,0,len,max(.86,size*.95));
   ctx.globalAlpha=.35*intensity;draw(i%3?blueStar:winterRay,-.4*len,0,len*1.6,size*4.85);ctx.restore()
  }
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}

// A winged messenger. Contours are sampled into separate, depth-bearing point clouds.
function cometRoute(e){
 const top=(Y-75*ry-H*.44)/worldUnit;
 const way=[[0,0,top,0],[.85,251,-343,47],[1.89,139,187,247],[2.8,-260,76,236],[3.86,-385,-321,-232],[4.62,-200,-226,-145],[5.67,54,-28,128],[6.63,304,162,250],[7.31,207,318,51],[8.05,-58,166,-121],[8.89,-102,59,-239]];
 const n=way.length-1;
 let j=0;while(j<n-1&&way[j+1][0]<e)j++;
 const a=way[max(0,j-1)],b=way[j],c=way[j+1],d=way[min(n,j+2)],k=sat((e-b[0])/(c[0]-b[0]));
 function f(i){return b[i]+.5*k*(c[i]-a[i]+k*(2*a[i]-5*b[i]+4*c[i]-d[i]+k*(3*b[i]-a[i]-3*c[i]+d[i])))}
 return [f(1),f(2),f(3)]
}
function streams(e){
 const trail=[],split=smooth(3.41,5.72,e)*(1-smooth(6.77,8.3,e));
 const long=1.68+.39*split;
 for(let j=0;j<320;j++){
  let u=j/319,[x,y,z]=cometRoute(e-long*u);
  const ox=x-shot.x,oy=y-shot.y,X=ox*shot.cy+z*shot.sy,Z=z*shot.cy-ox*shot.sy;
  const q=1180/(1180-Z*shot.cp-oy*shot.sp);
  x=shot.x+X*q;y=shot.y+(oy*shot.cp-Z*shot.sp)*q;
  if(split){
   // The curved trail stretches far past the upper rim of the frame.
   const v=smooth(.35,1,u)*split;
   x-=v*392;y-=v*262
  }
  let spin=6*u-2*e;
  const gap=split*(41+115*sin(PI*(u*.68+.15)));
  trail.push({x,y,u,q,spin,gap,otherX:x+gap*.53-134*split,otherY:y+gap*.85+100*split})
 }
 return trail
}
function fireball(e,track){
 const k=smooth(.04,.77,e)*(1-smooth(6.03,7.39,e)),part=smooth(3.77,5.46,e);
 for(let arm=1;arm>=0;arm--){
  const a=k*(arm?.64*part:1),clr=arm?(whiteTree?rubyStar:waterStar):winterRay;
  if(a<.001)continue;
  for(let i=319;i>=0;i--){
   const p=track[i],u=p.u,h=(1-u)*smooth(.01,.37,e-1.68*u)*(arm?1:smooth(42,103,Math.hypot(p.x-track[0].x,p.y-track[0].y)/track[0].q));if(!h)continue;
   const x=arm?p.otherX:p.x,y=arm?p.otherY:p.y,sz=(arm?.63:1)*p.q;
   ctx.globalAlpha=a*.117*h**1.6;
   draw(clr,x,y,(132+u*330)*sz);
   ctx.globalAlpha=.189*a*h;
   draw(clr,x,y,(43+u*114)*sz);
   ctx.globalAlpha=a*.63*h;
   draw(arm?pink:ice,x,y,(12+14*u)*sz);
   for(let j=1;j<4;j++){
    const s=(13+14*j)*u**.62*sz,az=3.9*u+j*2.09-e*.99;
    const xx=x+sin(az)*s*.76,yy=y-cos(az)*s;
    ctx.globalAlpha=h*a*.36;draw(j===2?ivory:clr,xx,yy,15*sz);
    ctx.globalAlpha=h*a*.65;draw(j===1?pearl:arm?pastel:winterTip,xx,yy,2.8*sz)
   }
  }
  const p=track[0],x=arm?p.otherX:p.x,y=arm?p.otherY:p.y,r=p.q*(arm?.51:1);
  if(arm){
   ctx.globalAlpha=a;draw(clr,x,y,433*r);draw(ice,x,y,127*r);draw(whiteFlash,x,y,165*r);draw(silk,x,y,690*r,10*r)
  }else{
   ctx.globalAlpha=a*.16;draw(clr,x,y,362*r);
   const scatter=smooth(5.83,7.35,e);
   stardustShape(leader,x,y,(144-43*smooth(0,.96,e))*r,.217*sin(e*3),age,1-scatter,0,scatter)
  }
 }
 ctx.globalAlpha=1
}
function starCast(e,o,angle){
 const trail=e<9.41?streams(e):null;
 const lift=smooth(.04,2.44,e),move=smooth(6.55,9.49,e),fade=smooth(13.21,16.91,e);
 const ca=cos(angle),sa=sin(angle),yaw=.16*sin((e-9.6)*1.44)+shot.yaw*.52,wing=.24*sin((e-8.3)*3.7);
 if(false){
  ctx.globalAlpha=.21*move*(1-fade);draw(winterRay,o.ax-72,o.ay,708*o.s);
  draw(ivory,o.ax-19,o.ay-75,270*o.s)
 }
 let count=cast.length;
 const anchored=cos(wing),raise=sin(wing);
 for(let j=0;j<count;j++){
  const p=cast[j],v=p.v,u=p.b;
  let x=0,y=0,w=0,lum=1,tx=pearl,gl=winterRay;
  const t=0;
  const alpha=.72+.28*sin(p.ph+e*(2.11+p.c*2.77));
  if(t<1){
   const l=smooth(p.d*.55,1.94+p.d*1.31,e);
   const f=p.slice;
   const m=trail[floor(f)],n=trail[min(319,floor(f)+1)],q=f%1;
   const arm=j%4===1&&e>3.55,split=arm?smooth(3.55,5.34,e):0;
   const rad=(12+107*v**2)*(j%6===0?1.96:1),phi=m.spin+e*p.c+p.ph,xx=sin(phi)*p.w*rad;
   x=mixM(m.x,n.x,q)+xx+split*(m.otherX-m.x);
   y=mixM(m.y,n.y,q)+p.r*rad+split*(m.otherY-m.y);
   const color=arm?(whiteTree?rubyStar:waterStar):winterRay;
   if(l<1){
    const twig=grove[j],x0=(twig.x*ca+twig.z*sa)*rx/worldUnit;
    const y0=(Y+(twig.h+.108*(twig.z*ca-twig.x*sa))*ry-H*.44)/worldUnit;
    const wave=sin(PI*l),dist=wave*(345+355*p.c);
    const z=wave*510*p.dz,zoom=1270/max(350,1270-z);
    x=(mixM(x0,x,l)+dist*sin(p.a+l*2.8)+p.w*72*wave)*zoom;
    y=(mixM(y0,y,l)+dist*cos(p.a+l*2.8)-145*wave)*zoom
   }
   lum=alpha*(1-.72*v)*(.42+.22*lift)*smooth(.01,.39,e)*(.003+.997*smooth(29,58,Math.hypot(x-trail[0].x,y-trail[0].y)/trail[0].q));
   w=(1.17+3.6*p.c)*m.q*(1+.85*sin(l*PI));
   tx=j%2?pearl:arm?(whiteTree?pastel:polarPin):winterTip;gl=color
  }
  lum*=1-smooth(5.68,7.49,e);if(abs(x-shot.x)>W*.95/worldUnit||abs(y-shot.y)>frameTall*.95)continue;
  ctx.globalAlpha=min(1,lum*(low?1.81:1));draw(tx,x,y,w*(low?1.24:1));
  if(j%5===0){ctx.globalAlpha=min(1,lum*(.4+t*.26));draw(gl,x,y,w*4.72)}
  if(j%143===0&&alpha>.67){ctx.globalAlpha=min(1,lum*.75);draw(whiteFlash,x,y,w*11)}
 }
 if(trail)fireball(e,trail);ctx.globalAlpha=1
}
const launches=[
 [17.23,-244,-204,-206,215,0],[17.76,288,205,-327,234,1],[18.39,-49,27,0,299,2],
 [18.84,-346,-335,56,158,3],[19.15,390,351,108,181,1],[19.37,167,78,-437,168,0],
 [20.06,-266,-357,-257,141,0],[20.13,294,350,-233,142,1],
 [20.93,15,0,-2,385,1],[21.69,-337,-394,353,98,0],[21.95,349,389,367,92,3],
 [22.26,-320,-373,-476,159,1],[22.57,320,376,-393,176,0],
 [23.77,363,365,44,116,1],[24.4,-369,-362,24,134,3],[24.71,-318,-353,-210,131,1],[24.98,321,365,-303,132,0]
];
function festival(e){
 if(e<17)return;
 const clock=e>28?23.58+((e-28)%4.42):e;
 const colors=[whiteTree?blueStar:violetStar,ivory,rubyStar,waterStar],tips=[whiteTree?polarPin:pastel,peach,pastel,polarPin];
 for(let k=0;k<launches.length;k++){
  if(k<6||k===8)continue;
  const [start,sx,x,y,r,cl]=launches[k],time=clock-start;
  const delay=.91+.28*((k*23%7)/7),dt=time-delay;
  if(time<0||dt>2.65||(e>28&&k<10))continue;
  const hue=colors[cl],tip=tips[cl],m=.39-.125*smooth(20.6,23.1,e);
  if(dt<.92){
   for(let i=0;i<(low?180:345);i++){
    const p=cast[i+800*k%10000],q=(time-p.v*.79)/delay;
    if(q<0||q>1)continue;
    const l=q*(1.55-.55*q);
    let xx=sx+(x-sx)*q+sin(q*PI)*26*(k%2?1:-1)+p.r*(2+18*p.v);
    let yy=groundM+l*(y-groundM)+23*p.v*p.g;
    ctx.globalAlpha=(1-p.v)**2*m;
    draw(i%3?pearl:tip,xx,yy,1.6+p.d*4);
    if(i%3===0)draw(hue,xx,yy,19);
    if(i%11===0)draw(hue,xx,groundM+16+p.g*47,73,5)
   }
   if(dt<0){
    const u=time/delay,px=sx+(x-sx)*u+26*sin(u*PI)*(k%2?1:-1),py=mixM(groundM,y,u*(1.55-.55*u));
    ctx.globalAlpha=m;draw(hue,px,py,96);draw(whiteFlash,px,py,51);draw(hue,sx,groundM,213,39)
   }
  }
  if(dt<0)continue;
  const glow=exp(-dt*5),fade=1-smooth(.78,2.6,dt);
  ctx.globalAlpha=glow*m;draw(hue,x,y,564);draw(flash,x,y,198);draw(silk,x,y,533,14);
  ctx.globalAlpha=fade*.48*m;draw(hue,x,groundM+32,396,62);
  for(let j=0;j<(low?145:365);j++){
   const p=novaCloud[(j+71*k)%460],z=1/(1-.18*p.z);
   const l=(1-exp(-dt*2.31))*r*z*(.83+.33*p.c)*(j%5===0?.53:1);
   const xx=x+p.x*l,yy=y+p.y*l+dt*dt*42;
   const a=fade*m*(.55+.45*abs(sin(p.a*4+dt*5)))*(1-smooth(1.3+p.d,2.13+.42*p.d,dt));
   ctx.globalAlpha=a;draw(j%3?tip:pearl,xx,yy,2.1+3.8*p.e);draw(hue,xx,yy,22+p.f*13);
   if(j%16===0)draw(diamond,xx,yy,30*p.d+19);
   for(let k1=1;k1<(j%4===0?(low?8:18):(low?3:6));k1++){
    const q=max(0,dt-.025*k1),back=l-(1-exp(-q*2.31))*r*z*(.83+.33*p.c)*(j%5===0?.53:1);
    const sx=xx-back*p.x,sy=yy-back*p.y+(q*q-dt*dt)*42;
    ctx.globalAlpha=a*(1-k1/(j%4===0?18:7))*.79;draw(hue,sx,sy,12-k1*.37);
    if(j%4===0)draw(tip,sx,sy,1.3+p.e*1.8)
   }
  }
 }
 ctx.globalAlpha=1
}
function finalLove(e){
 const letter=smooth(22.29,23.67,e);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';screenSpace();
 if(letter&&message[1]){
  const to=message[0]!==defaults[0]?message[0]:'',by=message[2];
  const header=(to?'致  '+to:'')+(by?(to?'     ·     ':'')+'来自 '+by:'');
  const lines=window.cardLines?window.cardLines(message[1]):wrapText(message[1]);
  const y=header?.724:.697;
  if(header)line('@cardTo',header,C,H*.675,W*.040,'#e4f0ff',W*.83,letter,1,true);
  for(let j=0;j<lines.length;j++)line('@card'+j,lines[j],C,H*(y+.036*j),W*.041,'#fff5e7',W*.88,smooth(22.62+j*.18,23.81+j*.18,e),1,true)
 }
}

// A joint is a 3D affine transform written in row-major order. Local Y points down.
const procession=(()=>{
let state=16472;
const r=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
const gauss=()=>r()+r()+r()-1.5;
const frost=[.48,.765,1],mist=[.29,.57,.98],cream=[1,.859,.622],bright=[.92,.974,1],rose=[1,.255,.295],gold=[1,.604,.244],pale=[1,.705,.61],violet=[.724,.597,1];
const lerp=(a,b,s)=>[a[0]+s*(b[0]-a[0]),a[1]+s*(b[1]-a[1]),a[2]+s*(b[2]-a[2])];
const mul=(u,z)=>[u[0]*z,u[1]*z,u[2]*z];
const add=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const mats=new Float32Array(84*12);
function pose(j,parent,x,y,z,theta=0,yaw=0,k=1,roll=0){
 const a=cos(theta),b=sin(theta),c=cos(yaw),s=sin(yaw),t=cos(roll),h=sin(roll);
 const m=[a*c*k,(a*s*h-b*t)*k,(a*s*t+b*h)*k,x,b*c*k,(b*s*h+a*t)*k,(b*s*t-a*h)*k,y,-s*k,c*h*k,c*t*k,z];
 if(parent<0){mats.set(m,12*j);return}
 for(let i=0;i<3;i++){
  const f=12*parent+4*i,l=12*j+4*i;
  for(let u=0;u<4;u++)mats[l+u]=mats[f]*m[u]+mats[f+1]*m[4+u]+mats[f+2]*m[8+u]+(u===3?mats[f+3]:0);
 }
}
function loc(j,x=0,y=0,z=0){
 let n=12*j;const f=i=>mats[n+i]*x+mats[n+i+1]*y+mats[n+i+2]*z+mats[n+i+3];
 return [f(0),f(4),f(8)]
}
function project(pt){const q=2200/(2200-pt[2]);return [pt[0]*q,pt[1]*q,q]}
const xy=(...args)=>project(loc(...args));
// Particle surfaces and the luminous strands between them.
let bone=0,cloud=[],offset=0;
function dot(P,N,C,L=1,S=1){
cloud[offset++]=P[0];cloud[offset++]=P[1];cloud[offset++]=P[2];cloud[offset++]=bone;cloud[offset++]=N[0];cloud[offset++]=N[1];cloud[offset++]=N[2];cloud[offset++]=S;cloud[offset++]=C[0];cloud[offset++]=C[1];cloud[offset++]=C[2];cloud[offset++]=L;cloud[offset++]=r();cloud[offset++]=r();cloud[offset++]=r();cloud[offset++]=r();cloud[offset++]=0;cloud[offset++]=0;cloud[offset++]=0;cloud[offset++]=0;
}
function ball(p,R,c,n,l=1,w=1,rot=0){
 const co=cos(rot),si=sin(rot);
 for(let i=0;i<n;i++){
  const z=2*r()-1,d=sqrt(1-z*z),phi=r()*TAU,x=d*cos(phi),y=d*sin(phi),f=1+.049*gauss()-(i%6===0?r()*.44:0);
  const X=x*R[0],Y=y*R[1];
  dot([p[0]+f*(X*co-Y*si),p[1]+f*(X*si+Y*co),p[2]+f*z*R[2]],unit([x*co-y*si,x*si+y*co,z]),c,l,w)
 }
}
function cat(pts,q){
 const k=q*(pts.length-1),i=min(pts.length-2,floor(k)),t=k-i,a=pts[max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[min(i+2,pts.length-1)];
 return b.map((p,j)=>p+t*.5*(c[j]-a[j]+t*(2*a[j]-5*p+4*c[j]-d[j]+t*(-a[j]+3*p-3*c[j]+d[j]))));
}
function tube(pts,c,n,l=1,w=1,soft=.1){
 for(let i=0;i<n;i++){
  const f=(i+r())/n,p=cat(pts,f),v=unit(add(cat(pts,min(1,f+.002)),mul(cat(pts,max(0,f-.002)),-1)));
  const u=unit(cross(v,abs(v[2])<.94?[0,0,1]:[0,1,0])),b=cross(v,u),phi=TAU*r();
  const N=add(mul(u,cos(phi)),mul(b,sin(phi))),R=(p[3]||1)*(1+soft*gauss()-(i%6===0?.67*r():0));
  dot(add(p,mul(N,R)),N,c,l,w)
 }
}
function vein(pts,c,n,l=1,w=1,radius=1){
 for(let i=0;i<n;i++){
  const f=(i+r())/n,a=cat(pts,f),k=radius*(i%6===0?3.4:1);
  dot([a[0]+gauss()*k,a[1]+gauss()*k,a[2]+gauss()*k],[0,0,1.25],c,l,w)
 }
}
function ring(p,X,Y,c,n,l,w,radius=1){
 for(let i=0;i<n;i++){
  const a=(i+r())/n*TAU;
  dot(add(add(p,add(mul(X,cos(a)),mul(Y,sin(a)))),[gauss()*radius,gauss()*radius,gauss()*radius]),[0,0,1.25],c,l,w)
 }
}
function stag(id){
 const j=16*id;bone=j;
 // deep brisket, lifted flank, hindquarters
 tube([[-104,-4,0,4],[-94,-10,0,28],[-69,-10,0,41],[-30,-10,0,35],[11,-6,0,38],[52,-5,0,48],[75,-9,0,38],[88,-19,0,10]],frost,5050,.57,.95);
 tube([[49,2,0,31],[72,-37,0,32],[83,-68,0,26],[94,-100,0,19],[108,-118,0,15]],frost,2270,.68,1);
 for(const s of [-1,1]){
  vein([[-99,-29,1*s],[-65,-53,0],[-31,-46,2*s],[15,-44,0],[50,-54,6*s],[77,-90,7*s],[93,-120,9*s]],bright,209,.81,.93,1.9);
  vein([[-85,16,s*23],[-49,2,s*35],[-6,-4,s*38],[36,-21,s*34],[72,-59,s*27]],cream,105,.94,.85,2);
  vein([[-63,-20,31*s],[-26,-29,30*s],[16,-23,33*s],[61,-37,s*29]],bright,68,.85,1,5);
  tube([[88,-91,14*s,6],[100,-57,13*s,12],[104,-24,7*s,6],[96,-8,7*s,1.7]],bright,495,.61,.89,.24);
  for(let h=0;h<8;h++)vein([[92,-88,s*11],[101+r()*11,-67,s*17],[107+r()*6,-37,s*10],[95+r()*11,-10+r()*23,s*8]],bright,21,.67,.79,2.1);
 }
 // double brass collar and bells
 for(const b of [0,8])ring([81,-70+b,0],[29,10,0],[0,0,28],b?gold:cream,262,.93,1.12,2.55);
 for(let i=0;i<7;i++){let a=TAU*i/7;ball([81+30*cos(a),-51+11*cos(a),30*sin(a)],[3.3,4.6,3.3],i%2?rose:gold,39,1,1.3)}
 ball([108,-33,4],[7,8,6],cream,93,1.16,1.18);
 bone=j+1;
 // tapered face and alert ears
 ball([1,1,0],[29,24,21],frost,1090,.67,.95,-.18);
 tube([[12,4,0,17],[30,8,0,13.7],[48,12,0,10],[61,10,0,6]],frost,723,.71);
 vein([[8,-19,3],[22,-13,0],[36,-3,0],[57,3,0]],bright,77,.77,.9);
 vein([[6,21,3],[36,24,5],[53,21,3],[60,16,2]],bright,94,.76,.93);
 ball([60,9,0],[6.6,5.4,7],id===3?rose:cream,112,1.1,1.25);
 for(const s of [-1,1]){
  tube([[-10,-7,12*s,5],[-26,-19,s*22,10],[-43,-25,s*26,7],[-58,-35,s*36,1]],frost,364,.81);
  vein([[-19,-14,s*18],[-37,-22,s*30],[-57,-35,s*36]],pale,57,.97,.83);
  vein([[-7,-10,s*21],[3,-14,s*22],[12,-11,s*20]],cream,42,.98,1);
  ball([5,-4,s*23],[2.8,2.5,2.6],gold,20,1.44,1.29);
  // A stag's crown branches in space. Each tine narrows to a single star.
  const mirror=pts=>pts.map(([x,y,z,h])=>[x-(s<0?.10*y:0),y*(s<0?.96:1),s*z,h]);
  const tine=(pts,n)=>tube(mirror(pts),s>0?cream:gold,n,.83,1.07,.26);
  tine([[-5,-15,9,5.9],[-17,-39,21,4.9],[-46,-55,39,4.3],[-72,-58,49,3.9],[-104,-76,57,3.3],[-124,-108,59,2.1],[-121,-131,62,.4]],512);
  tine([[-17,-39,21,3.5],[5,-46,28,3],[27,-66,29,2.3],[30,-91,33,.57]],232);
  tine([[6,-48,28,2.1],[5,-70,26,1.7],[-3,-81,23,.5]],103);
  tine([[-45,-55,38,3.6],[-41,-81,48,3],[-48,-108,56,1.9],[-42,-131,61,.45]],202);
  tine([[-43,-83,49,2.1],[-29,-93,54,1.7],[-21,-110,59,.35]],100);
  tine([[-77,-61,49,3.5],[-86,-83,57,2.7],[-81,-110,64,2.1],[-87,-142,66,.4]],223);
  tine([[-82,-109,64,2.2],[-69,-126,63,1.3],[-66,-142,65,.3]],80);
  tine([[-103,-76,57,2.3],[-128,-81,58,1.8],[-149,-103,56,.6]],103);
  for(const a of [[-87,-142,66],[-42,-131,61],[30,-91,33],[-149,-103,56]])ball(mirror([a])[0],[1.7,1.9,1.85],bright,11,1.15,1.7);
 }
 bone=j+2;
 tube([[0,0,0,9],[-16,-4,0,13],[-38,1,0,9],[-55,-4,0,1]],bright,374,.76,1,.41);
 for(let i=0;i<4;i++){
  const fore=i%2===1;
  bone=j+3+i*3;
  tube([[0,-14,0,8],[-3,0,0,fore?16:22],[1,19,0,fore?15:22],[0,43,0,10],[0,60,0,6]],frost,748,.63,1);
  vein([[-10,-4,3],[-16,16,2],[-8,44,1],[0,61,0]],bright,81,.77,1,1.6);
  bone++;
  tube([[0,-4,0,6],[0,4,0,7],[0,22,2,6],[1,42,0,4],[0,58,0,5]],frost,414,.9,1.07);
  bone++;
  tube([[0,-3,0,5.6],[-2,14,0,3.5],[0,36,0,3.4],[3,48,0,5]],bright,297,.89,1.1);
  ball([7,53,0],[10,6,6],cream,121,.88,1.11,.36);
  vein([[-2,55,3],[6,58,4],[18,58,3]],gold,27,1.2,1.19);
 }
}
function santa(){
 bone=64;
 // The curved cut of the sleigh, fluted sides, golden runners and an inlaid crystal.
 for(let s of [-1,1]){
  const path=(pts,c,n,l=1,w=1,rad=1.55)=>vein(pts.map(([x,y,z])=>[x,y,s*(z||61)]),c,n,l*(s<0?.57:1),w,rad);
  const upper=[[-186,-69,55],[-163,-73],[-132,-55],[-93,-19],[-47,-4],[42,-4],[89,-10],[145,-49],[168,-45],[171,-31],[161,-23],[151,-29]];
  const lower=[[-182,-65,55],[-160,-11],[-153,33],[-130,62],[-88,70],[13,73],[86,64],[126,44],[141,6],[147,-22],[152,-32],[158,-31]];
  path(upper,cream,995,.94,1.1,2.8);path(lower,gold,837,.91,1.15,2.3);
  for(let j=0;j<2450;j++){
   let u=r(),p=cat(upper,u*.758),q=cat(lower,u*.806),k=r();
   dot([mixM(p[0],q[0],k),mixM(p[1],q[1],k),s*(61+6*sin(k*PI)+gauss()*3)],[0,0,s],r()<.3?violet:frost,.36,1)
  }
  path([[-175,-53],[-127,29],[-68,50],[61,47],[103,30],[149,-32]],bright,441,.84,1.07);
  path([[-162,-51],[-117,9],[-46,12],[56,15],[121,-11],[148,-33]],gold,429,.89,.91);
  for(let i=0;i<2;i++){
   const z=i?1:-1;
   path([[29*z,32],[63*z,37],[91*z,24],[85*z,12],[76*z,15],[78*z,23]],cream,137,.94);
   path([[23*z,48],[47*z,54],[74*z,50],[91*z,39]],cream,107,.85);
  }
  path([[-205,95,52],[-177,111,53],[-70,113,54],[84,112,54],[150,98,55],[188,65,56],[190,40,57],[175,27,58],[159,35,58],[160,49,58],[171,48,58]],cream,1161,.94,1.18,2.6);
  path([[-196,90],[-155,102],[53,101],[138,91],[169,67],[173,58]],gold,559,.86,1);
  for(const x of [-98,69]){
   path([[x-54,106],[x-25,99],[x-7,67],[x+9,66],[x+26,93],[x+48,102]],gold,332,1,1,2.2);
   path([[x-31,104],[x+6,91],[x+10,79],[x+1,77],[x,85]],bright,128,.78,.97);
  }
  ring([0,32,s*70],[34,0,0],[0,34,0],cream,245,.93,1.05);
  for(let k=0;k<6;k++){
   const X=cos(k*PI/3),Y=sin(k*PI/3);
   path([[0,32,71],[X*32,32+Y*32,71]],bright,54,.98);
   for(let v of [-1,1])path([[X*16,32+Y*16,72],[X*24+v*8*Y,32+Y*24-v*8*X,72]],cream,21,.91)
  }
  ball([158,-34,s*57],[8,10,7],cream,104,1.12,1.35);
 }
 // pack, knotted drawstring and parcels
 ball([-113,-58,-12],[62,72,51],rose,2410,.51,1,-.34);
 tube([[-130,-103,-9,20],[-135,-130,-20,11],[-154,-153,-19,25]],rose,521,.75);
 ring([-140,-134,-19],[20,-4,0],[0,1,20],gold,130,1,1.1);
 for(let v of [-1,1])vein([[-135,-131,4],[-130+33*v,-138,7],[-128+24*v,-152,9],[-137,-132,7],[-151+17*v,-125,15],[-138+24*v,-91,19]],cream,156);
 for(const [x,y,s] of [[-118,-57,46],[-157,-81,32],[-92,-105,35]]){
  const f=(a,b)=>[x+a*s+b*s*.27,y+b*s-a*.27*s,47];
  vein([f(-.5,-.5),f(.5,-.5),f(.5,.5),f(-.5,.5),f(-.5,-.5)],frost,207,.84,1.06);
  for(let i of [-1,1])ring(f(.16*i,-.57),[s*.175,-s*.04,0],[0,s*.096,0],gold,44,.91,1);
  vein([f(0,-.57),f(0,.5)],cream,67,.98);
  vein([f(-.5,-.25),f(.5,-.25)],gold,81,.91,1);
 }
 bone=65;
 // Sitting pose. The fur edges carry a separate, finer population of light.
 ball([-4,4,0],[63,69,53],rose,3640,.82,1.1,.06);
 ball([50,36,-12],[53,26,35],rose,950,.65,1.14,-.28);
 ring([1,13,0],[65,-8,0],[0,0,54],gold,375,.83,1.03,3.4);
 vein([[43,-38,21],[53,-11,25],[60,-3,30],[56,27,24]],bright,264,.93,1.03,5.7);
 tube([[14,-30,-32,21],[52,-7,-36,16],[97,-33,-32,13]],rose,1174,.82,1.15);
 ball([89,-27,-32],[10,17,14],bright,275,.97,1,.65);
 ball([104,-38,-32],[14,11,12],rose,284,.84,1.18,-.61);
 bone=66;
 // Round cheeks, downy eyebrows and a beard combed into individual curls
 ball([0,-1,0],[39,36,39],pale,1357,.55,.97);
 ball([34,2,0],[12,10,10],rose,168,.99,1.1);
 for(const s of [-1,1]){
  vein([[12,-12,31*s],[21,-16,28*s],[34,-10,19*s]],bright,82,1.07,.88,2.3);
  vein([[19,-4,31*s],[26,-8,26*s],[31,-6,21*s]],gold,39,.93,.88);
  ring([26,0,24*s],[9,0,-7*s],[0,8,0],cream,51,1.05,.8);
  tube([[33,9,0,5],[32,11,13*s,7],[28,17,30*s,5],[13,9,40*s,1]],cream,225,.87,1);
  ball([-29,5,21*s],[20,23,19],bright,370,.71);
 }
 for(let i=0;i<96;i++){
  const u=r()*PI,dx=cos(u),dz=sin(u),b=gauss()*8;
  vein([[29*dx,12+b,36*dz],[35*dx+5,28+b,40*dz],[26*dx+13,47+b,29*dz],[13*dx+14,60+11*dx+b,18*dz],[9*dx+13,76+b,8*dz]],i%3?bright:cream,33,.81,1.04,3.8);
 }
 tube([[0,-22,0,38],[-10,-49,0,32],[-36,-72,-3,22],[-68,-67,-9,12],[-85,-48,-10,2]],rose,2107,.95,1.13);
 ring([-3,-21,0],[43,-5,0],[0,0,43],bright,1190,.96,1.06,10);
 ball([-87,-44,-10],[12,13,13],cream,371,.98,1.03);
 vein([[30,-34,7],[13,-61,10],[-14,-82,0],[-51,-84,-4],[-81,-60,-9]],pale,197,.93,1.07,1.94);
 bone=67;
 tube([[0,1,0,17],[-12,-30,8,19],[0,-65,9,15]],rose,1262,.79,1.1);
 ball([-2,-62,8],[19,10,18],bright,386,.9);
 ball([0,-84,8],[13,19,16],rose,333,.94,1.14);
 ball([12,-80,7],[6,9,5],pale,92,.85);
 vein([[-10,-97,16],[0,-103,15],[11,-91,14]],cream,53,.91,.91)
}
function generate(){
 cloud=new Float32Array(137036*20);offset=0;state=579563;
 for(let n=0;n<4;n++)stag(n);
 santa();
 // evenly scattered letters out of the existing individual grains
 const N=cloud.length/20;
 for(let i=0;i<N;i++){
  let j=i+floor((N-i)*r());
  for(let k=0;k<20;k++){const x=cloud[i*20+k];cloud[i*20+k]=cloud[j*20+k];cloud[j*20+k]=x}
  if(i<cast.length){
   const p=cast[i];cloud[20*i+16]=p.dx;cloud[20*i+17]=p.dy;cloud[20*i+18]=1
  }
 }
 if(offset!==cloud.length)throw Error('Particle count changed');
 const data=cloud;cloud=null;return data;
}
// A low tracking pass visits the crown, the team and the sleigh, then opens out into orbit.
const cinema=[
 [5.1,235,-71,1.48,.27],[7.3,362,-113,2.74,.62],[8.82,335,-138,4.06,.732],
 [9.74,340,-120,3.11,.58],[10.8,174,-101,2.04,.28],[11.85,-180,211,1.7,.28],
 [12.91,-312,302,2.13,.39],[13.66,-316,290,1.93,.34],
 [14.96,-50,95,.93,.004],[15.88,-27,80,.923,-.048],[16.61,-32,54,.936,-.066],[17.59,-95,-29,.941,-.062],
 [18.32,-81,-67,.937,-.028],[19.54,-33,-103,.931,.038],[21.86,0,0,.98,0]
];
function pathAt(t){
 let i=0;const last=cinema.length-1;
 while(i<last-1&&t>cinema[i+1][0])i++;
 const a=cinema[max(0,i-1)],b=cinema[i],c=cinema[i+1],d=cinema[min(last,i+2)],dt=c[0]-b[0],u=sat((t-b[0])/dt);
 return b.map((p,j)=>{
  const pre=(p-a[j])*(c[j]-p)>0?(c[j]-a[j])/(c[0]-a[0]):0,post=(d[j]-c[j])*(c[j]-p)>0?(d[j]-p)/(d[0]-b[0]):0;
  return mixM(p,c[j],u*u*(3-2*u))+dt*u*(1-u)*(pre*(1-u)-u*post)
 })
}
const railU=[-430,-155,47,244,442],sizes=[.865,.613,.589,.57,.563];
function formation(e){
 const t=min(e,19.4),[_,cx,cy,zoom,roll]=pathAt(t),orbit=-.662+.052*sin((t-14.46)*.81),rot=orbit+roll;
 const U=cos(rot),V=sin(rot),u0=cos(roll),v0=sin(roll),axisA=1130,axisB=623;
 const x=((-233-cx)*u0-(-243-cy)*v0-68*(-V))*zoom,y=((-233-cx)*v0+(-243-cy)*u0-68*U)*zoom+80;
 const orbitPt=(u,h=0)=>{
  const z=axisB*sqrt(max(.02,1-u*u/(axisA*axisA)))+h;
  return [x+zoom*(U*u-V*z),y+zoom*(V*u+U*z)]
 };
 const h=smooth(16.12,17.71,t),last=smooth(17.48,19.57,t),truck=86*h+61*last-25*cos((t-14)*1.28);
 const train=[];
 for(let n=0;n<5;n++){
  const i=n-1,j=n===0?64:i*16,sign=n%2?1:-1,at=t-.122*(4-n),flight=smooth(16.04,17.35,at),rise=smooth(16.04,16.73,at),pause=smooth(15.58,16.05,at)*(1-smooth(16.05,16.36,at));
  const leap=flight*(1-.18*last),beat=TAU*(1.015*(t-9)+.018*max(0,t-10)**2+.061*max(0,t-14)**2+.21*n)+.089*n*sin(t*1.41);
  const run=(1-rise);
  const k=sizes[n],angle=orbit+.03;
  const u=railU[n]+truck+9*sin(t*1.55+.95*n)+sign*7;
  const slope=Math.atan2(-axisB*u,axisA*axisA*sqrt(1-(u/axisA)**2));
  const pitch=rot+slope+.061+.053*sin(t*1.54+n)-.19*rise+.22*last+(n ? .17+.049*n:.18)*smooth(16.54,17.54,at);
  const z=n===0?26:sign*59+26*sin(t*.84+n);
  const height=-k*(n===0?115:145)+run*k*(n===0?5:14)*sin(beat)+k*26*pause-(218+5*n)*leap;
  const [x1,y1]=orbitPt(u,height);
  const yaw=-.175+.134*sin(t*1.07+i*.41)+.116*exp(-.69*(t-9.01)**2)-.075*exp(-.91*(t-12.99)**2);
  const q=zoom*k;
  const tilt=pitch+run*(n===0?.022:.056)*cos(beat+.2);
  pose(j,-1,x1,y1,z,tilt,yaw,q,-.075+.097*cos(.92*t+n));
  let feet=[];
  if(n===0){
   pose(65,64,-3,-51+3*run*sin(beat-.41),0,.105+.048*run*sin(beat)-.17*rise,.012);
   pose(66,65,-3,-97,1,.062+.092*sin(t*3.03)-.079*rise,-.203+.086*sin(t*2.3));
   pose(67,65,-40,-21,39,-.83+.32*sin(t*6.47)+.036*cos(beat)+.17*rise,-.12);
  }else{
   pose(j+1,j,104,-107+5.1*run*sin(beat-.7),0,.092+run*.084*sin(beat+.24)-.137*rise+.054*cos(1.53*t+n),-.007+.122*cos(1.84*t+n*1.69));
   pose(j+2,j,-92,-24,0,.035+.18*run*cos(beat)+.14*rise,.21*sin(t*3+n));
   for(let a=0;a<4;a++){
    const fore=a%2,side=a>1?1:-1,b=j+3+3*a;
    const p=beat+(side<0?1.15:0)+(fore?0:3.04),reach=cos(p),curl=max(0,sin(p));
    let A=fore?.022-.688*reach-.257*curl:-.39-.59*reach-.18*curl;
    let B=fore?.012-.68*reach+1.07*curl:.62-.57*reach+.84*curl;
    let F=fore?.024-.87*reach+.66*curl:.21-.88*reach-.29*curl;
    A=mixM(A,fore?-.62:-.63,.82*pause);B=mixM(B,fore?.92:1.15,.8*pause);F=mixM(F,.31,.7*pause);
    const fold=smooth(16.55,17.4,at),beat2=.13*cos(3*t+n+.7*side);
    A=mixM(A,fore?-.86+.22*side+beat2:.61-.24*side+beat2,rise);
    B=mixM(B,fore?mixM(.24,-.87+.45*side,fold):1.29+beat2-.12*side,rise);
    F=mixM(F,fore?mixM(.72,-1.12+.47*side,fold):1.03-.25*side+beat2,rise);
    pose(b,j,(fore?58:-73)+3*reach,fore?6:-5,(fore?23:21)*side,A,side*.011,side>0?1:.983,side*.016);
    pose(b+1,b,0,59,0,B-A);pose(b+2,b+1,0,56,0,F-B);
    feet.push(xy(b+2,7,53,0));
   }
  }
  train.push({j,q,n,u,k,feet,tilt,beat,yaw,leap,head:xy(n?j+1:66),center:xy(j)});
 }
 return {train,orbitPt,rot,x,y,zoom,orbit,axisA,axisB,mats}
}
return {generate,formation,xy};
})();

function windSnow(e,front){
 const k=smooth(5.25,6.6,e),run=smooth(7.8,10.51,e)*(1-smooth(16.61,19.88,e));
 if(!k)return;
 
 const road=(e<8?0:e<10?Math.pow(e-8,2)*.25:e<17?e-9:e<20?8+(e-17)-(e-17)**2/6:9.5)*250+21*e;
 const travel=smooth(5.48,7.2,e)*315+125*e+340*smooth(15.92,17.98,e);
 for(let i=front?0:133;i<(front?133:1150);i++){
  const p=cosmo[i],d=front?.71+1.16*p.z:.14+p.z*.6;
  const x=((p.x*1420+46*d*sin(e*.61+p.ph)+22720-road*d)%1420)-710;
  const y=((p.y*2150+travel*d+67*sin(p.a+e*.7)+4300)%2150)-960;
  if(Math.abs(x)>560||y<-862||y>1070)continue;
  const size=(1.9+3*p.c)*d;
  const op=k*(.48+.37*sin(e*(1.1+p.t)+p.a))*(front?.58:.77);
  ctx.globalAlpha=op;
  if(i%10===0||front&&i%4===0){
   const w=(front?13:10)*d*(.56+2.21*p.t);
   spangle(crystal,x,y,w,p.ph+e*(p.c-.51)*2.25);ctx.globalAlpha=op*.51;draw(ice,x,y,w*1.37)
  }else{
   draw(front&&i%3===0?ice:pearl,x,y,front&&i%3===0?size*4:size);
   if(run&&p.c>.35){ctx.save();ctx.translate(x,y);ctx.rotate(-.35-.23*sin(e*.81));ctx.globalAlpha=.39*run*op;draw(silk,11*d,0,65*d,size*.82);ctx.restore()}
  }
 }
}
function moonShow(t,e,angle,film){
 const pan=shot.pan;
 groundM=H*(.307+.083*pan)/min(W/1000,H/1560);
 worldUnit=min(W/1000,H/1560);frameTall=H/worldUnit;
 depthSky(e,t,pan);if(e<9)slipStars(e,t);cinemaSpace();ctx.globalCompositeOperation='lighter';
 if(e<7.51)starCast(e,positions(e),angle);
 const lead=e<7.18?streams(e)[0]:{x:0,y:0};
 const origin=[shot.u*lead.x-shot.v*lead.y+shot.tx,shot.v*lead.x+shot.u*lead.y+shot.ty];
 shot={...shot,u:1,v:0,tx:0,ty:0,zoom:1};cinemaSpace();ctx.globalCompositeOperation='lighter';
 windSnow(e,false);
 
 if(e>5.32)morphSnow(e,origin);
 windSnow(e,true);
 finalLove(e);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';screenSpace()
}
function pearlFlare(x,y,R,str,k=ivory){
 if(abs(x)>690||y< -938||y>1100||str<=.004)return;
 ctx.globalAlpha=str*.55;draw(k,x,y,R*2.88);
 ctx.globalAlpha=str*.84;draw(k,x,y,R*1.1);
 ctx.globalAlpha=str;draw(narrowGlint,x,y,R);draw(whiteFlash,x,y,R*.57);
}
function traces(e,f,power){
 const {xy}=procession;
 const zoom=f.zoom;
 const hoof=smooth(16.1,17.72,e);
 // Slack in the two upper reins and the two lower traces changes as each animal leaps.
 for(let l=0;l<2;l++){
  const first=xy(l===0?65:64,...(l===0?[101,-39,-30]:[152,-27,45]));
  let a=first;
  for(let i=1;i<5;i++){
   const d=f.train[i],k=d.j;
   const b=xy(k,76,-59,l?27:-25),bend=(l===0?16:46)-hoof*(l?36:13);
   const [x,y]=a,[u,v]=b,dx=u-x,dy=v-y,dist=max(1,Math.hypot(dx,dy)),step=min(391,Math.ceil(dist/1.31));
   for(let j=0;j<=step;j++){
    const p=j/step,s=4*p*(1-p)*(bend+3*sin(p*4.23-d.beat))*d.q;
    const X=x+p*dx-dy*s/dist,Y=y+p*dy+dx*s/dist;
    if(abs(X)>537)continue;
    const k=power*(.33+.58*abs(cos(.51*j+e*5))**8)*(.83+.17*cos(e*3-d.beat+j));
    ctx.globalAlpha=k*(l?.73:.94);
    draw(l?peach:pearl,X,Y,1.28+min(1.6,d.q));
    if(j%3===0){ctx.globalAlpha=k*.54;draw(l?ivory:ice,X,Y,11+.68*zoom)}
    if(j%11===0){ctx.globalAlpha=k;draw(whiteFlash,X,Y,6+4*d.q)}
   }
   a=b;
  }
 }
 // Lines of starlight brushed out under the runners.
 const pt=xy(64,-169,110,43),T=f.train[0],Q=T.q;
 ctx.globalAlpha=power*.24;draw(ivory,T.center[0],T.center[1],506*Q);
 ctx.globalAlpha=power*.19;draw(rubyStar,T.head[0],T.head[1]-37*Q,265*Q);
 for(let j=0;j<1570;j++){
  const p=cast[j],u=(p.v+e*.81)%1,a=T.tilt-.36*u+.04*p.g,k=Q*(u*700+14*p.r);
  const yoff=(u*94+8)*p.g+u*19*sin(u*18+e*7+p.b);
  const x=pt[0]-k*cos(a)+yoff*sin(a),y=pt[1]-k*sin(a)+yoff*cos(a);
  if(abs(x)>550)continue;
  ctx.globalAlpha=(1-u)*power*(.55+.4*sin(p.ph+e*3));draw(j%4?pearl:peach,x,y,1.35+2.06*p.c);
  if(j%5===0)draw(j%10?ivory:ice,x,y,10+p.c*9)
 }
 const lantern=xy(64,156,-33,53);pearlFlare(lantern[0],lantern[1],46*Q,.93*power);
 const star=xy(66,-88,-43,-10);pearlFlare(star[0],star[1],32*Q,.73*power);
 const chest=xy(64,0,32,71);pearlFlare(chest[0],chest[1],34*Q,.5*power,ice);
 for(let l=1;l<5;l++){
  let a=f.train[l],b=a.j,q=a.q,x=a.center[0],y=a.center[1];
  if(abs(x)>690+302*q)continue;
  ctx.globalAlpha=.19*power;draw(blueStar,x,y,524*q);
  ctx.globalAlpha=.134*power;draw(ice,x,y,282*q);
  const snout=xy(b+1,60,9,0),collar=xy(b,98,-41,19);
  pearlFlare(snout[0],snout[1],(l===4?31:19)*q,.91*power,l===4?rubyStar:ice);
  pearlFlare(collar[0],collar[1],46*q,power*.88);
  const eye=xy(b+1,5,-6,24);
  pearlFlare(eye[0],eye[1],14*q,.88*power);
  let k=0;
  for(let [tx,ty,tz] of [[-87,-142,66],[-42,-131,61],[30,-91,33],[-149,-103,56],[-80,-134,-66],[22,-82,-33]]){
   const v=xy(b+1,tx,ty,tz);k++;
   const lv=.32+.68*(.5+.5*sin(e*4+k*1.54+l*4.31))**7;
   pearlFlare(v[0],v[1],q*(20+24*lv),power*lv);
  }
  for(let m=0;m<4;m++){
   const [x0,y0]=a.feet[m];
   const amount=(.66+.33*cos(a.beat+m*2.05))*power;
   if(abs(x0)>690)continue;
   pearlFlare(x0,y0,31*q,amount*.83,ice);
   const angle=a.tilt-.19*a.leap,dx=cos(angle),dy=sin(angle);
   for(let i=0;i<139;i++){
    const p=cast[3521+i*4+m],u=(p.c+e*2.74)%1;
    const off=(p.g*31+5)*u*sqrt(q)+u*u*34*q,leg=(102+92*a.leap)*u*q+p.w*u*11;
    const X=x0-dx*leg-dy*off,Y=y0-dy*leg+dx*off;
    ctx.globalAlpha=(1-u)*amount*(.55+.45*p.d);draw(i%5?pearl:peach,X,Y,(1.1+p.b*2.4)*max(.91,sqrt(q)));
    if(i%5===0)draw(ice,X,Y,10+p.c*6)
   }
  }
 }
}
function silkRoad(e,f,op){
 const q=f.zoom;
 const ext=smooth(12.3,16.01,e);
 const start=smooth(7.37,9.42,e);
 const leave=smooth(16.1,17.57,e);
 const energy=op*start;
 const cx=f.x,cy=f.y;
 for(let j=0;j<8600;j++){
  const p=cast[j+5361],life=(p.a/TAU+.092*e+.059*e*p.b)%1,u=1092-2184*life;
  const band=sin(PI*life)*energy;
  const h=j%3?4*p.w+7*p.r:p.r*65;
  const [X,Y]=f.orbitPt(u,h);
  if(abs(X)>521||Y< -798||Y>1030)continue;
  const lv=(.55+.44*cos(3*e+p.ph))*band*min(1,1.03-.011*abs(h));
  if(lv<.026)continue;
  const size=1.37+1.97*p.d*p.d+.53*min(1,q);
  ctx.globalAlpha=lv*.59;draw(j%6<2?peach:j%6===2?polarPin:pearl,X,Y,size);
  if(j%5===0){ctx.globalAlpha=.35*lv;draw(j%3?ice:ivory,X,Y,14)}
  if(j%93===0)pearlFlare(X,Y,21+22*p.b,.75*lv)
 }
 // Two gently intertwined paths stretch away as the reindeer break orbit.
 for(let j=0;j<2;j++){
  const h=j?1:-1;
  for(let k=0;k<459;k++){
   const u=-922+1800*k/459,t=sat((u+330)/993);
   const trail=39*leave+145*smooth(16.1+.64*(1-t),17.52+.34*(1-t),e);
   const radius=14+14*leave,spn=(u*.006+e*2.8);
   const [X,Y]=f.orbitPt(u,h*radius*sin(spn)-trail);
   if(abs(X)>547||Y< -819||Y>1045)continue;
   const lv=.26*energy*(.51+.49*sin(3.6*spn+.27*h+e*3.11))*(1-.6*t);
   ctx.globalAlpha=lv;draw(j?blueStar:ivory,X,Y,(43+17*leave)*q);
   ctx.globalAlpha=lv*.62;draw(ice,X,Y,18*q);draw(pearl,X,Y,1.71*sqrt(q));
  }
 }
}
function dawn(e,f,op){
 const a=Math.atan2(-.4+.08*cos(e),.96)+f.rot;
 const R=f.zoom*383,x=f.x+cos(a)*R,y=f.y+sin(a)*R;
 const fall=1-smooth(18.86,21,e),power=smooth(16.33,18.21,e)*fall;
 const peak=exp(-((e-18.34)**2)*4.73),size=1+peak*.59;
 ctx.globalAlpha=.19*power;draw(peonyMist,x,y,1510);draw(ivory,x,y,1179);
 ctx.globalAlpha=.32*power;draw(ivory,x,y,812*size);
 ctx.globalAlpha=.65*power;draw(honey,x,y,256*size);
 ctx.globalAlpha=power;draw(ice,x,y,91*size);draw(flash,x,y,115*size);draw(silk,x,y,1142,7*size);
 for(let i=0;i<108;i++){
  const p=cosmo[i],theta=TAU*p.x+.061*e;
  const len=110+630*p.y;
  ctx.globalAlpha=power*(.083+.048*peak)*(.55+.45*sin(e*1.39+p.ph));
  ctx.save();ctx.translate(x,y);ctx.rotate(theta);
  draw(silk,len*.201,0,len,1.3+6*p.t);ctx.restore()
 }
 const shore=(shoreY-H*.44)/worldUnit;
 if(shore<1000){
  ctx.globalAlpha=.39*power;draw(ivory,x,shore,863,133);draw(ice,x,shore,515,31);
  for(let i=0;i<455;i++){
   const p=cast[i],z=p.v;
   const xs=x+p.r*(76+391*z),ys=shore+z*387;
   ctx.globalAlpha=power*(1-z)*(.21+.13*cos(3.7*e+p.ph));
   draw(i%4?ivory:ice,xs,ys,23+120*p.d,1.3+4.2*p.b)
  }
 }
}
function morphSnow(e,origin){
 const f=procession.formation(e);
 const op=smooth(9.11,13.16,e)*(1-smooth(18.92,21.53,e));
 const rise=smooth(7.48,8.92,e)*(1-smooth(17.93,19.12,e));
 const intro=smooth(5.5,6.83,e)*(1-smooth(7.76,9.58,e));
 const burst=smooth(17.86,19.32,e)*(1-smooth(20.54,22.54,e));
 const note=smooth(20.36,23.12,e),sweep=-575+1150*smooth(22.45,25.41,e);
 if(op)ctx.cosmic(e,f,op,smooth(16.38,17.9,e)*(1-smooth(18.1,19.78,e)));
 if(e>16.26&&e<21.12)dawn(e,f,op);
 if(e<20.2&&e>7.36)silkRoad(e,f,1-smooth(17.39,20.18,e));
 if(rise>0)traces(e,f,rise);
 if(intro){
  const x=mixM(origin[0],0,smooth(5.48,7.14,e)),y=mixM(origin[1],10,smooth(5.48,7.14,e));
  ctx.globalAlpha=.21*intro;draw(blueStar,x,y,1350);draw(ice,x,y,646);
 }
 if(note){ctx.globalAlpha=.14*note;draw(blueStar,0,10,1536,786);ctx.globalAlpha=.082*note;draw(ice,0,226,1220,394)}
 if(intro||burst){
  const opacity=intro+burst;
  for(let j=0;j<280;j++){
   const p=cast[j+344],theta=p.a+.68*e+p.d*.82;
   const r=(.47+p.b*.75)*(intro?251+236*max(0,e-5.23):234+287*(e-17.13));
   const v=1/(1-.23*p.dz);
   const h=smooth(5.37,6.81,e),k=smooth(18.,19.81,e);
   let x=(r*cos(theta)*.68+p.g*181)*v,y=(r*sin(theta)+p.w*240)*v;
   if(intro){x=x*h+origin[0]*(1-h);y=y*h+origin[1]*(1-h)}
   else {const item=f.train[j%5];x=mixM(item.center[0],x,k);y=mixM(item.center[1],y,k)}
   if(abs(x)>556||y<-846||y>1020)continue;
   const size=v*(12+35*p.d**2)*(.42+.58*opacity);
   ctx.globalAlpha=opacity*(.3+.41*abs(sin(theta+p.ph)));spangle(crystal,x,y,size,theta+p.c*e);ctx.globalAlpha*=.41;draw(ice,x,y,size*1.46)
  }
 }
 if(e>19)festival(e);
 if(e>19.43){
  const warm=smooth(19.69,22.64,e);
  ctx.globalAlpha=.10*warm;draw(blueStar,-2,-233,1041);
  ctx.globalAlpha=.25*warm;draw(ice,-10,-184,1194,1034);
  ctx.globalAlpha=.085*warm;draw(ice,-7,-463,838,500);
 }
 ctx.cluster(e,f,origin,sweep);
 if(note){
  const a=note*max(0,1-abs(sweep)/560);
  ctx.globalAlpha=.26*a;draw(ice,sweep,226,125,254);draw(silk,sweep,226,481,8);
  for(let i=0;i<11;i++){
   const current=(e-22.1)*.81+i*.094,t=current%1;if(current<0)continue;
   const p=cast[(floor(current)*431+i*1033+25277)%cast.length],b=sin(t*PI)**6;
   ctx.globalAlpha=b*note*.72;draw(ice,p.dx*.968,p.dy*.968+226,127);draw(whiteFlash,p.dx*.968,p.dy*.968+226,89);draw(silk,p.dx*.968,p.dy*.968+226,148,3);
  }
 }
}
// Each strand is sampled by arc length. A narrow thread of silver runs
// through a loose volume of snow; the centre of each curl stays transparent.
function portraitPoints(){
 let state=8351713;
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 const g=()=>rand()+rand()+rand()-1.5;
 const strokes=[];
 let length=0;
 function thread(width,strength,p,z=42,detail=0) {
  const n=(p.length>>1)-1,f=i=>p[max(0,min(n,i))*2],h=i=>p[max(0,min(n,i))*2+1];
  let last=[p[0],p[1]];
  const cat=(a,b,c,d,t)=>b+t*.5*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)));
  for(let j=0;j<n;j++){
   for(let k=1;k<=14;k++){
    let u=k/14,v=(j+u)/n;
    const point=[cat(f(j-1),f(j),f(j+1),f(j+2),u),cat(h(j-1),h(j),h(j+1),h(j+2),u)];
    const dx=point[0]-last[0],dy=point[1]-last[1],d=Math.hypot(dx,dy);
    if(d>.01){
     const taper=.44+.56*sin(PI*v)**.59;
     length+=d*strength*(.6+sqrt(width)*.36)*taper;
     strokes.push([length,last[0],last[1],dx,dy,width*taper,z,detail,strength]);
    }
    last=point
   }
  }
 }
 const t=thread;
 // Cap in a long trailing curve. The pompon swings freely above the hair.
 t(8,1.2,[-270,-60,-261,-115,-241,-173,-211,-253,-158,-311,-78,-340,16,-337,91,-312,159,-257,188,-192,185,-158],12);
 t(5,.85,[-254,-98,-222,-175,-181,-216,-148,-228,-90,-242,-43,-251],2);
 t(4,.83,[-197,-212,-160,-222,-137,-204,-125,-153],18);
 t(3,.58,[-259,-118,-219,-242,-181,-288,-134,-306,-73,-319],13);
 t(3.2,.46,[-158,-223,-102,-266,-40,-278,40,-274],4);
 t(4.1,.62,[85,-294,132,-259,159,-213,164,-178],60);
 t(2,.66,[39,-302,88,-280,127,-232],47);
 t(2,.42,[-241,-158,-209,-204,-168,-229,-144,-229],25);
 t(1.7,.42,[-86,-179,-46,-213,9,-232],37);
 t(2,.59,[-50,-206,-13,-219,39,-225,85,-219],55);
 t(2.8,.5,[-158,-287,-125,-292,-84,-287],29);
 // A cut snow crystal stitched into the cap.
 function snow(x,y,r,s,z){
  for(let i=0;i<6;i++){
   const a=i*PI/3+.27,dx=cos(a)*r,dy=sin(a)*r;
   t(1.6,s,[x,y,x+dx,y+dy],z,1);
   for(const q of [-1,1])t(1.5,s*.79,[x+.51*dx,y+.51*dy,x+.76*dx+q*dy*.22,y+.76*dy-q*dx*.22],z,1)
  }
 }
 snow(-90,-264,29,.79,47);snow(65,-249,16,.57,74);
 function curl(x,y,r,k){
  let p=[];
  for(let j=0;j<=78;j++){
   const a=TAU*j/78,d=r*(.933+.056*sin(13*a)+.038*cos(18*a));
   p.push(x+cos(a)*d,y+sin(a)*d)
  }
  t(r*.24,1.15,p,10,k)
 }
 curl(-266,-52,46,2);
 t(17,.94,[-287,-69,-256,-85,-240,-62,-250,-33,-276,-32,-283,-52,-268,-64,-253,-56,-268,-40],20,2);
 // Fur brim with luminous upper and lower rims.
 t(11,1.26,[-173,-59,-186,-80,-180,-116,-162,-135,-118,-152,-65,-175,-1,-185,63,-193,129,-186,180,-169,204,-151,212,-119,202,-92],68);
 t(9,1.29,[-176,-66,-151,-49,-121,-55,-75,-75,-17,-95,54,-108,110,-111,163,-104,200,-91],80);
 t(4,.71,[-161,-99,-131,-122,-53,-154,21,-169,86,-171,159,-161,194,-137],97);
 t(3,.71,[-157,-65,-106,-79,-42,-103,54,-124,136,-121,185,-107],111);
 for(let j=0;j<42;j++){
  const u=(j+rand())/42,x=-162+351*u,y=-90-60*sin(PI*u*.81);
  t(3+rand()*12,.20+rand()*.39,[x-6,y+21,x-11,y+6,x+2,y-17,x+7,y-27],74+40*sin(PI*u))
 }
 // Temples, cheeks and an upturned pair of bushy brows.
 t(6,1.06,[174,-100,185,-72,188,-43,207,-12,212,13,206,38,217,60,211,83],58);
 t(4,.8,[168,-103,173,-68,175,-42],71);
 t(5,1.04,[-128,-51,-111,-34,-116,-5,-106,22,-81,40],71);
 t(5,.8,[-136,-48,-146,-30,-138,-7,-136,11,-113,36],60);
 t(6,1.01,[-131,-4,-159,-19,-185,-8,-183,24,-157,46,-130,41,-118,31],61);
 t(3,.7,[-168,16,-171,1,-160,-5,-147,9,-152,22,-142,22],66);
 t(10,1.23,[-71,-25,-46,-54,-14,-65,13,-63,32,-48,21,-48,-2,-47,-28,-47,-57,-32],116);
 t(9,1.17,[107,-60,122,-75,143,-77,166,-58,149,-61,125,-62,110,-53],104);
 // Happy eyes and creases.
 t(5.1,1.46,[-36,-4,-21,-18,1,-25,20,-21,35,-9],135,1);
 t(3,.82,[-32,-7,-47,-11,-56,-17],133);
 t(3,.7,[-51,2,-44,0,-31,0],134);
 t(5,1.34,[114,-21,126,-37,142,-39,152,-35,164,-26],120,1);
 t(3,.85,[156,-30,169,-35],116);
 t(2.6,.76,[-98,20,-84,9,-67,10],86);
 t(2.6,.76,[-84,30,-77,21,-66,19],92);
 // Tiny wire spectacles below the eyes.
 function ring(x,y,a,b,slant,z){
  let p=[];
  for(let i=0;i<=36;i++){
   let v=i*TAU/36;p.push(x+a*cos(v),y+b*sin(v)+slant*cos(v))
  }
  t(2.65,1.1,p,z,1)
 }
 ring(1,23,45,30,0,142);ring(155,7,30,24,-3,114);
 t(2.6,.88,[-43,19,-91,6,-130,-3],110,1);
 t(2.6,.78,[184,1,199,-5],89);
 t(2.7,.84,[-35,18,-29,11,-18,7],144,1);
 t(2.5,.73,[162,-11,172,-8,176,-1],115);
 // Plump nose. Keep the centre open to the starlight.
 t(3.5,.9,[56,-25,55,-10,48,5],141);
 t(5,1.25,[45,7,63,-1,97,-1,119,8,126,22,121,36,101,47,78,51,56,47,39,33,36,20,45,7],155);
 t(3,.84,[53,20,60,12,78,9],163,1);
 t(2.2,.69,[115,28,105,39,88,42],147);
 // Sweeping moustache curls, an open smile and the lip below it.
 t(6,1.14,[51,45,23,39,-10,51,-40,70,-71,79,-105,72,-120,57,-112,80,-87,97,-43,110,1,106,42,89,73,57,81,51],128);
 t(4,.83,[60,50,27,56,-14,82,-54,90,-83,86],127);
 t(3,.68,[52,70,13,91,-14,95],123);
 t(7,1.18,[109,45,139,35,170,42,192,54,222,53,238,38,237,58,217,79,188,92,155,95,124,85,93,53],100);
 t(4,.76,[110,48,138,53,166,66,194,72,222,64],116);
 t(3,.7,[116,65,150,81,172,82],109);
 t(4.4,1.09,[32,98,50,118,78,128,105,120,128,92],96);
 t(2.8,.88,[49,94,80,99,109,89],104);
 t(3,.62,[63,111,75,107,89,110],106);
 // A flowing beard, tipped with little pinwheels and fading wisps.
 t(6,1.2,[-173,-57,-204,-36,-209,-3,-206,17,-225,53,-221,80,-209,101,-211,124,-228,129,-235,110,-222,147,-195,161,-163,149],19);
 t(3,.91,[-194,5,-194,35,-207,62,-202,80,-191,98,-194,118,-204,129],31);
 t(6,1.11,[-177,37,-172,64,-134,103,-141,137,-156,150,-177,147,-183,125,-167,117,-156,128],43);
 t(3.6,.69,[-158,60,-128,89,-124,118,-136,145],48);
 t(5.8,1.2,[-200,160,-185,178,-147,190,-126,184,-104,219,-73,234,-46,237,-13,271,28,281,70,267,104,245,147,230,175,195,183,158,203,145,216,117,211,87],29);
 t(5,.91,[-125,165,-110,198,-78,213,-46,213,-6,233,24,244,53,235],49);
 t(6,.97,[-91,108,-77,137,-42,153,-13,148,-7,127,-20,119,-34,127],69);
 t(3,.69,[-105,115,-84,157,-48,171,-30,187,-25,204],70);
 t(4,.84,[-23,162,6,191,36,197,59,185,60,165,45,160,37,172],82);
 t(5.6,1,[8,108,13,134,35,143,71,143,88,156,95,179,84,203,64,218,26,221,-2,215],74);
 t(3,.68,[-86,176,-60,184,-41,202],69);
 t(4.3,.92,[114,111,103,132,112,153,137,163,161,149,157,129,143,129],70);
 t(3,.81,[182,99,188,123,177,151,154,170,123,189,105,218,85,233],61);
 t(4.4,.78,[-38,245,-9,275,26,296,58,293,79,274,67,262,58,269],33);
 t(3,.64,[112,230,151,207,164,188],37);
 t(3,.79,[191,100,195,114,194,133],44);
 const n=42500,start=19700,data=new Float32Array((start+n)*8);
 let idx=0,j=start*8;
 for(let i=0;i<n;i++){
  const d=(i+rand())*length/n;
  while(strokes[idx][0]<d&&idx+1<strokes.length)idx++;
  const [,x,y,dx,dy,w,z,part,power]=strokes[idx];
  const dust=i%7===0,spread=(dust?3*w+7:(i%3===0?.38:1)*w);
  const u=rand(),X=x+dx*u+spread*g(),Y=y+dy*u+spread*g();
  data[j++]=X+29;data[j++]=Y+15;
  data[j++]=z+g()*(w*1.44+11)+6*sin(x*.079+y*.03);
  data[j++]=part;
  let cool=rand()*.76+(dust?.23:0);
  data[j++]=.965-.52*cool;data[j++]=.992-.23*cool;data[j++]=1;
  data[j++]=(dust?.49:1)*(.58+.75*rand())*(part===1?1.28:1)*(.8+.35*power);
 }
 return data;
}

// Preserve the same particle choreography in the GPU and the Canvas 2D renderer.
// The GPU receives compact instance records. A premultiplied output with alpha
// zero lets additive stars and opaque ornaments share one ordered sprite batch.
let gpu=null;
function makeGPU(){
 const surface=document.createElement('canvas');
 surface.className="universe";const gl=surface.getContext('webgl2',{alpha:false,depth:false,stencil:false,antialias:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:false,powerPreference:'high-performance'});
 if(!gl)return null;
 const limit=min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
 if(limit<4096)return null;
 function shader(type,body){
  let id=gl.createShader(type);gl.shaderSource(id,'#version 300 es\n'+body);
  gl.compileShader(id);
  if(!gl.getShaderParameter(id,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(id));
  return id
 }
 const program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,`
 precision highp float;
 layout(location=0) in vec4 pos;
 layout(location=1) in vec4 axis;
 layout(location=2) in vec4 box;
 layout(location=3) in vec4 tint;
 uniform vec2 inv;
 out highp vec2 uv;
 out lowp vec4 color;
 void main(){
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
  vec2 pixel=pos.xy+axis.xy*q.x+axis.zw*q.y;
  gl_Position=vec4(pixel*inv+vec2(-1.,1.),0.,1.);
  uv=box.xy+q*box.zw;
  color=vec4(tint.rgb*pos.z,tint.a*pos.w);
 }`));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform sampler2D tex;
 in highp vec2 uv;
 in lowp vec4 color;
 out vec4 frag;
 void main(){frag=texture(tex,uv)*color;}`));
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const inv=gl.getUniformLocation(program,'inv');
 const capacity=24576,batch=new Float32Array(capacity*16);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,batch.byteLength,gl.STREAM_DRAW);
 for(let i=0;i<4;i++){
  gl.enableVertexAttribArray(i);
  gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,16*i);
  gl.vertexAttribDivisor(i,1)
 }
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 function texture(src,existing=null){
  const handle=existing||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,handle);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  return handle
 }
 const white=sheet(8,8,c=>{c.fillStyle='white';c.fillRect(0,0,8,8)});
 const ray=sheet(32,16,c=>{c.fillStyle=stops(c.createLinearGradient(0,0,0,16),['#ffffff00',[.32,'white'],[.68,'white'],'#ffffff00']);c.fillRect(0,0,32,16)});
 const meteor=sheet(384,16,c=>{
  c.fillStyle=stops(c.createLinearGradient(0,0,384,0),['#fff7e5','#ffadaa86','#fff6d700']);
  c.beginPath();c.moveTo(0,0);c.lineTo(384,8);c.lineTo(0,16);c.fill()
 });
 const trunk=sheet(342,520,c=>{c.fillStyle='#360e28';c.scale(.6,.56);c.beginPath();c.moveTo(285,0);c.lineTo(0,887);c.quadraticCurveTo(285,958,570,887);c.fill()});
 const side=2048,tiles=document.createElement('canvas');tiles.width=2048;tiles.height=side;
 const g=tiles.getContext('2d');
 const sources=[...needles,topper,...baubles,crystal,heartGem,flash,whiteFlash,pinkFlash,pink,blush,honey,ivory,ice,pearl,nightSilk,heartShade,...stardust,...extras,white,ray,meteor,trunk];
 let tx=2,ty=2,lh=0;
 for(const src of sources.sort((a,b)=>b.height-a.height)){
  if(tx+src.width+2>2048){tx=2;ty+=lh+4;lh=0}
  if(ty+src.height>side)throw new Error('atlas full');
  g.drawImage(src,tx,ty);
  src.region=[tx/2048,ty/side,src.width/2048,src.height/side];
  tx+=src.width+4;lh=max(lh,src.height)
 }
 const atlas=texture(tiles),whiteUV=white.region;
 whiteUV[0]+=2/2048;whiteUV[1]+=2/side;whiteUV[2]*=.5;whiteUV[3]*=.5;
 tiles.width=tiles.height=1;
 let used=0,active=atlas,bg=null,key='',inkTex=null,inkSource=null,labels='',sub=[],glyph=[];
 const full=[0,0,1,1],plain=[1,1,1,1],colors=Object.create(null);
 function tint(s){
  if(colors[s])return colors[s];
  const a=s.length>7?parseInt(s.slice(7,9),16)/255:1;
  return colors[s]=[parseInt(s.slice(1,3),16)/255*a,parseInt(s.slice(3,5),16)/255*a,parseInt(s.slice(5,7),16)/255*a,a]
 }
 function flush(){
  if(!used)return;
  gl.bindTexture(gl.TEXTURE_2D,active);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,batch,0,used);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,used>>4);used=0
 }
 function quad(reg,x,y,a,b,c,d,alpha,add,co=plain){
  if(alpha<.002)return;
  if(used===batch.length)flush();
  let k=used;
  batch[k]=x;batch[k+1]=y;batch[k+2]=alpha;batch[k+3]=add?0:alpha;
  batch[k+4]=a;batch[k+5]=b;batch[k+6]=c;batch[k+7]=d;
  batch[k+8]=reg[0];batch[k+9]=reg[1];batch[k+10]=reg[2];batch[k+11]=reg[3];
  batch[k+12]=co[0];batch[k+13]=co[1];batch[k+14]=co[2];batch[k+15]=co[3];
  used=k+16
 }
 function flat(tex,x,y,w,h,opacity=1){
  flush();active=tex;
  quad(full,x,y,w,0,0,h,opacity,false);flush();active=atlas
 }
 let ax=1,ay=0,bx=0,by=1,tx0=0,ty0=0,add=false;
 const stack=[],line=new Float32Array(8192);
 let count=0,trail=false;
 // Static 3D vertex buffers for the entire crown. Only the clock and projection change.
 const dustProgram=gl.createProgram();
 gl.attachShader(dustProgram,shader(gl.VERTEX_SHADER,`
 precision highp float;
 layout(location=0) in vec4 xyz;
 layout(location=1) in vec4 param;
 layout(location=2) in vec4 noise;
 uniform vec4 clock;
 uniform vec4 world;
 uniform vec2 px;
 out lowp vec4 hue;
 void main(){
  float travel=clock.x,rot=clock.y,time=clock.z;
  float level=clamp((xyz.z+44.)/1072.,0.,1.);
  float reveal=smoothstep(-.085,.121,travel-1.+level+.063*(noise.y-.5));
  float tw=.5+.5*sin(time*(1.43+2.56*noise.y)+noise.z);
  float hot=pow(tw,9.);
  float rise=1.-reveal;
  float angle=rot+.34*rise+.033*sin(4.4*level+time*.69);
  float sn=sin(angle),cs=cos(angle);
  float cloud=sin(time*.97+noise.z);
  vec3 pos=vec3(xyz.x*cs+xyz.y*sn,xyz.z,xyz.y*cs-xyz.x*sn);
  pos.xz*=1.+.28*rise+.012*cloud;
  pos.y+=38.*rise+4.3*cloud;
  vec2 xy=pos.xy+vec2(0.,pos.z*.103);
  float facing=.77+.32*pos.z/(xyz.w+27.);
  float focus=.65+.52*level;
  float sparkle=(.39+.54*tw+1.31*hot)*param.x;
  float shine=sparkle*reveal*facing*focus*noise.w;
  float sz=(param.y*(1.065+.21*tw)+.46)*px.x;
  vec3 col=mix(vec3(.43,.70,1.),vec3(.94,.99,1.),param.z);
  gl_Position=vec4(world.xy+xy*world.zw,0.,1.);
  gl_PointSize=max(1.5,sz*3.26);
  hue=vec4(col*shine*clock.w*px.y,0.);
 }
`));
 gl.attachShader(dustProgram,shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 in lowp vec4 hue;
 out vec4 frag;
 void main(){
  vec2 q=gl_PointCoord-vec2(.5);
  float d=dot(q,q);
  frag=hue*(.79*exp(-d*48.)+.145*exp(-d*13.));
 }`));
 gl.linkProgram(dustProgram);
 if(!gl.getProgramParameter(dustProgram,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(dustProgram));
 const dustVA=gl.createVertexArray();gl.bindVertexArray(dustVA);
 const data=new Float32Array(grove.length*12);
 for(let j=0;j<grove.length;j++){
  let p=grove[j];data.set([p.fx,p.fz,p.fy,p.r,p.lum,p.w,p.seed0,p.k,p.j,p.f,p.phi,p.fw],j*12)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 for(let j=0;j<3;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,4,gl.FLOAT,false,48,16*j)}
 const tickUniform=gl.getUniformLocation(dustProgram,'clock'),mapUniform=gl.getUniformLocation(dustProgram,'world'),pxUniform=gl.getUniformLocation(dustProgram,'px');
 gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 function dust(t,angle,time,weight){
  flush();gl.useProgram(dustProgram);gl.bindVertexArray(dustVA);
  gl.uniform4f(tickUniform,t,angle,time,weight);
  gl.uniform4f(mapUniform,C*2/W-1,1-Y*2/H,rx*2/W,-ry*2/H);
  gl.uniform2f(pxUniform,scale*sqrt(D*dh),low?1.58:1);
  gl.drawArrays(gl.POINTS,0,low?47300:grove.length);
  gl.bindVertexArray(null);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 }
 const shelf=Object.create(null);
 function label(pic,x,y,w,h,opacity,portion){
  let entry=shelf[pic.code];
  if(!entry||entry.pic!==pic){entry=shelf[pic.code]={pic,tex:texture(pic,entry?entry.tex:null)}}
  flush();active=entry.tex;
  quad([0,0,portion,1],x*D,y*D,w*D*portion,0,0,h*D,opacity,false);flush();active=atlas
 }

 // Perspective-project a cylinder of stars. A second sample on the camera rail
 // gives each moving grain its own shutter vector and angular velocity.
 const tunnel=gl.createProgram();
 gl.attachShader(tunnel,shader(gl.VERTEX_SHADER,`
 precision highp float;
 layout(location=1) in vec4 param;
 layout(location=2) in vec4 rv;
 uniform vec4 ride;
 uniform vec4 lens;
 uniform vec4 steer;
 out lowp vec3 colour;
 out highp vec2 uv;
 void main(){
  float depth=fract(rv.x-ride.x),a=rv.z+steer.z;
  float r=.033+.68*pow(rv.y,1.7);
  float twist=sin(2.*rv.z+6.*param.w+2.*param.z+ride.x*2.2);
  if((gl_InstanceID%3)==0){
   a=3.141593*float(gl_InstanceID%2)+param.w*1.74+2.31*r+steer.z+3.43*rv.x+rv.z*.09;
   r=.056+.51*rv.y;
  }
  vec2 point=r*vec2(cos(a),sin(a));
  float z=.033+depth,near=.48/z;
  vec2 drift=steer.xy*(.12+depth*depth);
  vec2 xy=(point+drift)*near;
  float lengthZ=ride.y*(.002+.037*param.z*param.z);
  vec2 prev=(point+drift+lengthZ*vec2(-.12*point.y,.12*point.x))*(.48/(z+lengthZ));
  vec2 delta=xy-prev;
  float ext=length(delta),g=clamp(near*.63,.43,2.94);
  vec2 normal=delta/max(.0000001,ext);
  if(ext<.000001)normal=vec2(1.,0.);
  float w=max(lens.z,(.00044+.00161*param.w*param.w)*g);
  vec2 pixel=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
  uv=pixel;
  vec2 pos=xy+vec2(-normal.y,normal.x)*w*(pixel.y-.5)+normal*(w*(pixel.x-.5)-ext*(1.-pixel.x));
  gl_Position=vec4(lens.xy+pos*vec2(lens.w,-steer.w),0.,1.);
  float power=(.045+.57*pow(param.w,4.))*(.25+.75*smoothstep(0.,.64,g))*(1.-smoothstep(.66,.995,depth));
  float peak=.75+.25*sin(ride.w*3.2+rv.z)*sin(ride.w*1.56+rv.z);
  float fade=smoothstep(.018,.107,length(xy));
  vec3 cyan=vec3(.18,.61,1.);
  vec3 lilac=vec3(.52,.35,1.);
  vec3 shade=mix(cyan,lilac,.45+.45*twist);
  shade=mix(shade,vec3(.87,.94,1.),pow(param.z,3.));
  colour=shade*ride.z*power*peak*fade;
 }`));
 gl.attachShader(tunnel,shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 in lowp vec3 colour;
 in highp vec2 uv;
 out vec4 frag;
 void main(){
  float k=abs(uv.y*2.-1.);
  frag=vec4(colour*(.18+.82*uv.x)*(1.-k*k)*(1.-smoothstep(.86,1.,uv.x)),0.);
 }`));
 gl.linkProgram(tunnel);
 if(!gl.getProgramParameter(tunnel,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(tunnel));
 const driveU=gl.getUniformLocation(tunnel,'ride'),axisU=gl.getUniformLocation(tunnel,'lens'),centerU=gl.getUniformLocation(tunnel,'steer');
 const starsVA=gl.createVertexArray();
 gl.bindVertexArray(dustVA);
 const starData=gl.getVertexAttrib(1,gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
 gl.bindVertexArray(starsVA);gl.bindBuffer(gl.ARRAY_BUFFER,starData);
 for(let j=1;j<3;j++){
  gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,4,gl.FLOAT,false,48,j*16);gl.vertexAttribDivisor(j,1)
 }
 gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 function hyper(z,speed,brightness,e,x,y,u,v,bank){
  flush();gl.useProgram(tunnel);gl.bindVertexArray(starsVA);
  gl.uniform4f(driveU,z,speed,brightness*(low?1.44:1),e);
  gl.uniform4f(axisU,2*x/W-1,1-2*y/H,1.26/(D*S),2*S/W);
  gl.uniform4f(centerU,u,v,bank,2*S/H);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,low?9200:25120);
  gl.bindVertexArray(null);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 }

 function pass(vertex,fragment){
 const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p
}
function leavePass(){gl.bindVertexArray(null);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buf)}
const cloudProgram=pass(`
 precision highp float;
 layout(location=0) in vec4 pos;
 layout(location=1) in vec4 norm;
 layout(location=2) in vec4 light;
 layout(location=3) in vec4 rng;
 layout(location=4) in vec4 glyph;
 layout(location=5) in vec4 head;
 layout(location=6) in vec4 tinsel;
 uniform vec4 joint[204];
 uniform vec4 clock;
 uniform vec4 first;
 out highp vec3 rgb;
 out mediump vec2 sparkle;
 const float tau=6.283185307;
 void main(){
  float t=clock.x;
  int j=int(pos.w)*3;
  vec4 a=joint[j],b=joint[j+1],c=joint[j+2];
  vec3 p=vec3(dot(a,vec4(pos.xyz,1.)),dot(b,vec4(pos.xyz,1.)),dot(c,vec4(pos.xyz,1.)));
  float q=2200./(2200.-p.z),sc=length(a.xyz)*q;
  vec2 xy=p.xy*q;
  float hot=.5+.5*cos(t*(1.68+4.8*rng.y)+rng.x*tau),blink=pow(hot,14.);
  float front=dot(c.xyz,norm.xyz)*q/sc;
  float rim=pow(max(0.,1.-abs(front)),3.);
  float glow=(.43+.58*hot+.46*blink)*light.a*(.63+.64*rim+.28*max(front,0.))*(.45+.55*smoothstep(-.36,.11,front));
  float flare=step(.987,rng.z)*blink;
  vec3 color=mix(light.rgb,vec3(.96,.97,1.),.42*blink+.18*rim);
  float sz=norm.w*sc*(3.46+3.27*rng.w*rng.w+.6*blink);
  if(pos.w>=64.){glow*=.91;sz*=.988;}else {glow*=1.16;sz*=1.035;}
  float start=smoothstep(5.37+.79*rng.y,6.31+.79*rng.w,t);
  float join=smoothstep(6.09+.63*rng.z,7.62+1.48*rng.x,t);
  float release=max(0.,t-17.86-.95*rng.y+.00041*xy.x);
  float explode=smoothstep(.0,1.34,release);
  float destination=smoothstep(19.41+.81*rng.x,21.46+1.22*rng.y+.00017*glyph.x,t);
  if(t<9.12){
   float bloom=smoothstep(5.52,7.21,t);
   float angle=rng.z*tau+1.45*(t-5.)+rng.w*1.83+1.72*join;
   float r=(132.+sqrt(rng.y)*686.)*bloom/(1.-.21*cos(angle*2.+rng.w));
   vec2 origin=mix(first.xy,vec2(-50.,62.),bloom);
   vec2 snow=origin+vec2(cos(angle)*r+227.*(rng.x-.5)*bloom,sin(angle)*r+530.*bloom*(rng.w-.5));
   xy=mix(snow,xy,join);
   glow*=mix(.0,1.,smoothstep(.68,1.,join));
   glow+=start*(.12+.49*hot)*(.138+.91*glyph.z)*(1.-smoothstep(.84,1.,join));
   color=mix(vec3(.62,.81,1.),color,smoothstep(.61,1.,join));
   sz=mix(4.2+3.9*rng.w,sz,join);
  }
  if(release>0.){
   float angle=rng.z*tau+.49*release+1.3*destination;
   vec2 arrow=vec2(cos(angle),sin(angle));
   xy+=explode*(arrow*(48.+750.*sqrt(rng.w))+vec2(89.,-105.+119.*release));
   float swell=sin(3.14159265*destination);
   bool portrait=gl_VertexID>=19700 && gl_VertexID<62200;
   bool sign=gl_VertexID<62200;
   float glint=pow(max(0.,1.-abs(first.z-xy.x)/95.),3.)*destination;
   float glitter=sin(t*2.54+rng.w*6.);
   vec2 end=glyph.xy*.968+vec2(1.23*glitter,226.+cos(t*2.36+rng.z*6.));
   float tail=(.6+.36*rng.w)*(.69+.44*hot+.55*blink)+.66*glint;
   float targetSize=4.26+5.4*rng.y*rng.y+1.45*glint;
   vec3 ink=rng.z<.16?vec3(.53,.78,1.):rng.z>.74?vec3(.80,.89,1.):vec3(.96,.99,1.);
   if(portrait){
    vec3 u=head.xyz;
    float yaw=.075*sin(1.39*(t-22.65))+.31*(1.-destination);
    float nod=.042*cos((t-22.7)*1.76)+.063*exp(-pow(abs(t-24.95)*3.,2.));
    if(head.w>1.)u.xy+=vec2(6.8*sin(t*3.3),8.4*cos(t*3.6));
    if(u.y>140.)u.x+=.034*(u.y-140.)*sin(t*2.96+u.y*.012);
    vec3 d=vec3(cos(yaw)*u.x+sin(yaw)*(u.z-48.),u.y,-sin(yaw)*u.x+cos(yaw)*(u.z-48.));
    vec2 sh=vec2(d.x,cos(nod)*d.y-sin(nod)*d.z);
    float turn=-.033+.062*cos(t*1.54);
    float zoom=.988*(1.+.021*sin(t*1.86))*(1870./(1870.-d.z));
    end=vec2(-4.,-238.+8.5*sin(1.9*t)) + zoom*mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*sh;
    end+=vec2(glitter,cos(t*1.74+rng.x*6.))*.71;
    glint=pow(max(0.,1.-abs(first.z-end.x-.24*end.y)/80.),3.)*destination;
    float spark=step(.991,rng.y)*pow(hot,19.)*smoothstep(115.,176.,length(u.xy));
    ink=mix(tinsel.rgb,vec3(.93,.98,1.),.64*spark);
    tail=tinsel.a*(.28+.28*hot+.34*blink+.13*glint+spark*1.2);
    targetSize=4.05+3.33*rng.y*rng.y+.57*glint+spark*5.;
    flare=mix(flare,spark*.65,destination);
   }
   if(sign)xy=mix(xy,end,destination)+swell*(rng.xy-.5)*190.;
   float burst=smoothstep(0.,.46,release)*(1.-smoothstep(.41,1.64,release));
   color=mix(color,vec3(.69,.82,1.),smoothstep(0.,.56,release));
   color=mix(color,ink,smoothstep(.45,.98,destination));
   float arrival=sign?smoothstep(.74,1.,destination):0.;
   float fog=(.17+.46*hot)*(.25+.24*glyph.z)+.168*burst;
   glow=mix(glow,mix(fog,tail,arrival),smoothstep(0.,.45,release));
   if(!sign)glow*=1.-smoothstep(1.2,3.75,release);
   sz=mix(sz,mix(4.+4.*rng.x,targetSize,arrival),smoothstep(.0,1.15,release));
   flare+=glint*step(.987,rng.x)*(portrait?0.:1.);
  }

  if(abs(xy.x)>564.||xy.y< -869.||xy.y>1102.||glow<.002){
   gl_Position=vec4(-4.,-4.,0.,1.);gl_PointSize=1.;rgb=vec3(0.);sparkle=vec2(0.);return;
  }
  float halo=max(flare,.063*pow(hot,8.)*step(.975,rng.w));
  float magn=1.+4.*sqrt(halo);
  float pixels=max(3.,clock.y*sz);
  gl_PointSize=pixels*magn;
  rgb=color*glow*min(1.,sz*sz*clock.y*clock.y/(pixels*pixels))*(1.+.53*flare);
  sparkle=vec2(magn,halo);
  gl_Position=vec4(xy.x*.002,.12-xy.y*2./clock.z,0.,1.);
 }
`,`
 precision highp float;
 in highp vec3 rgb;
 in mediump vec2 sparkle;
 out vec4 frag;
 void main(){
  vec2 v=gl_PointCoord-.5;
  float r=dot(v,v)*sparkle.x*sparkle.x;
  float power=exp(-68.*r)+.123*exp(-15.*r);
  if(sparkle.x>1.05){
   vec2 z=abs(v);power+=sparkle.y*exp(-min(z.x,z.y)*72.-9.*max(z.x,z.y))*.9;
   power+=.18*sparkle.y*exp(-29.*dot(v,v));
  }
  frag=vec4(rgb*power,0.);
 }`);
let cloudVA=null,cloudN=0,uniformBones=gl.getUniformLocation(cloudProgram,'joint[0]');
function cluster(e,f,origin,sweep){
 flush();gl.useProgram(cloudProgram);
 if(!cloudVA){
  cloudVA=gl.createVertexArray();gl.bindVertexArray(cloudVA);
  const arr=procession.generate();cloudN=arr.length/20;
  const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
  for(let i=0;i<5;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,80,16*i)}
  const v2=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,v2);
  gl.bufferData(gl.ARRAY_BUFFER,137036*32,gl.STATIC_DRAW);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,portraitPoints());
  for(let i=0;i<2;i++){gl.enableVertexAttribArray(5+i);gl.vertexAttribPointer(5+i,4,gl.FLOAT,false,32,16*i)}
 }else gl.bindVertexArray(cloudVA);
 gl.uniform4fv(uniformBones,f.mats,0,204*4);
 gl.uniform4f(gl.getUniformLocation(cloudProgram,'clock'),e,D*worldUnit,frameTall,0);
 gl.uniform4f(gl.getUniformLocation(cloudProgram,'first'),origin[0],origin[1],sweep,0);
 gl.drawArrays(gl.POINTS,0,e>=22.88?62200:cloudN);leavePass();
}
// The orbit is evaluated in the same frame as the hoof contacts. A z-tested
// annulus passes behind a shaded globe on the far side of the camera.
const world=pass(`
 precision highp float;
 out highp vec2 uv;
 void main(){
  vec2 xy=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
  gl_Position=vec4(xy*2.-1.,0.,1.);
  uv=xy;
 }`,`
 precision highp float;
 in highp vec2 uv;
 out vec4 result;
 uniform sampler2D slab;
 uniform vec4 axis;
 uniform vec4 timing;
 uniform vec4 orbit;
 float noise2(vec2 q){return textureLod(slab,q/512.,0.).r;}
 float fbm(vec2 q){
  mat2 m=mat2(1.72,1.39,-1.39,1.72);
  return .51*noise2(q)+.26*noise2(m*q)+.14*noise2(m*m*q)+.064*noise2(m*m*m*q)+.036*noise2(m*m*m*m*q);
 }
 void main(){
  vec2 p=vec2((uv.x-.5)*1000.,(.56-uv.y)*timing.w);
  float t=timing.x,level=timing.y,edge=timing.z;
  vec2 delta=(p-axis.xy)/axis.z;
  float co=cos(axis.w),si=sin(axis.w);
  vec2 q=vec2(co*delta.x+si*delta.y,-si*delta.x+co*delta.y);
  vec2 u=q/383.;
  float d=length(u),outD=max(0.,d-1.);
  float eclipse=orbit.x;
  vec2 incident=normalize(vec2(.96,-.4+.08*cos(t)));
  vec2 radius=abs(q/orbit.yz);
  float f=length(radius);
  float shade=1.-smoothstep(.95,1.42,d);
  float cutoff=1.-smoothstep(edge-26.,edge+18.,p.y);
  float belt=abs(f-1.);
  float arc=clamp(dot(u,incident)/max(.12,d),0.,1.);
  vec3 ice=vec3(.27,.57,1.);
  vec3 morning=mix(ice,vec3(1.,.643,.476),pow(arc,8.)*eclipse);
  float opacity=0.;
  vec3 col=vec3(0.);
  if(d<1.7){
   col+=ice*(.207*exp(-outD*8.1)+.31*exp(-outD*59.))*(.39+.67*arc);
   col+=morning*(.23+.84*arc)*exp(-outD*314.);
   col+=vec3(.23,.16,.51)*.089*exp(-outD*6.);
   if(d<1.){
    float N=sqrt(max(.0,1.-d*d));
    vec3 normal=vec3(u,N);
    float light=max(0.,dot(normal,normalize(vec3(incident,-.34))));
    vec2 a=vec2(atan(normal.x,normal.z)+t*.013,asin(clamp(normal.y,-1.,1.)));
    float flow=fbm(a*5.)-.5;
    float swirl=fbm(a*17.+7.6*flow+vec2(0.,8.*sin(a.x*2.8+a.y*3.)))-.5;
    float layers=a.y+.21*flow+.071*swirl;
    float rock=fbm(vec2(a.x*19.+t*.112,layers*110.));
    float haze=fbm(vec2(38.*a.x+swirl*16.,layers*31.+flow*19.));
    float icecaps=smoothstep(.33,.73,haze+.24*swirl);
    float hollow=1.-smoothstep(.51,.57,rock);
    vec3 vapor=mix(vec3(.029,.095,.22),vec3(.63,.86,1.),icecaps*.61+.32*rock);
    vapor+=vec3(.26,.15,.2)*smoothstep(.51,.79,haze)*hollow;
    float night=.057+.071*(1.-N)+.074*haze+.177*arc*(1.-.8*N);
    float day=.77*pow(light,1.25);
    float rim=pow(1.-N,3.);
    vec3 shell=vec3(.001,.004,.022)+ice*(.038*rim+.027*arc)+vapor*(night+day)*(.95+.32*swirl+.16*flow);
    shell+=ice*(.15+.57*arc)*rim;
    shell+=morning*(.41+.67*arc)*exp(-max(0.,1.-d)*211.);
    shell+=vec3(.05,.12,.28)*smoothstep(.59,.84,haze+.25*flow)*exp(-4.*N);
    opacity=1.-smoothstep(.994,1.,d);col=mix(col,shell,opacity);
   }
  }
  if(belt<.49&&(q.y>0.||d>1.)){
   float a=atan(q.y*1.99,q.x);
   float v=f*1800.;
   float narrow=noise2(vec2(v*.95,5.));
   float mid=noise2(vec2(v*.15,10.));
   float field=noise2(vec2(v*.036,20.));
   float threads=.21+.29*narrow+.35*mid+.29*field;
   float lanes=exp(-abs(f-.947)*32.)*.21+.35*exp(-abs(f-1.012)*37.)+.13*exp(-abs(f-1.11)*23.);
   lanes*=1.-.92*exp(-abs(f-1.066)*270.);
   float glint=fbm(vec2(v*.078,a*27.+t*1.74));
   float stars=pow(noise2(vec2(v*1.45,a*2742.+234.*t)),9.);
   float falloff=(.36+.48*smoothstep(.17,1.2,abs(q.y)/orbit.z))*(.6+.78*glint);
   float band=(lanes+(.51*exp(-belt*171.)+.4*exp(-belt*762.))+.115*exp(-abs(f-1.113)*203.)+.097*exp(-abs(f-.888)*252.))*threads;
   band+=.051*exp(-belt*8.)+.095*exp(-belt*13.)*glint;
   vec3 tint=mix(vec3(.27,.5,1.),vec3(1.,.827,.67),.82*exp(-abs(f-.999)*30.)+.11*mid);
   col+=tint*falloff*band*1.21*(.81+.18*field+1.7*stars)+vec3(.24,.08,.18)*lanes;
  }
  if(eclipse>.0){
   vec2 dist=(u-incident);
   float h=length(dist);
   float power=eclipse*(.108*exp(-h*2.8)+.55*exp(-h*9.5)+1.2*exp(-h*45.)+1.4*exp(-h*164.));
   float shaft=exp(-abs(dist.y+.48*dist.x)*177.)*exp(-h*1.34);
   col+=vec3(1.,.605,.398)*power+vec3(.88,.73,.68)*shaft*.28*eclipse;
  }
  result=vec4(col,opacity)*level*cutoff;
 }`);
let pattern=null;
function cosmic(e,f,level,flare){
 flush();gl.useProgram(world);
 if(!pattern){
  pattern=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,pattern);
  const data=new Uint8Array(512*512);let rng=71023;
  for(let i=0;i<data.length;i++){rng=(Math.imul(1664525,rng)+1013904223)>>>0;data[i]=rng>>>24}
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,512,512,0,gl.RED,gl.UNSIGNED_BYTE,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 }else gl.bindTexture(gl.TEXTURE_2D,pattern);
 gl.uniform4f(gl.getUniformLocation(world,'axis'),f.x,f.y,f.zoom,f.rot);
 gl.uniform4f(gl.getUniformLocation(world,'timing'),e,level,(shoreY-H*.44)/worldUnit,frameTall);
 gl.uniform4f(gl.getUniformLocation(world,'orbit'),flare,f.axisA,f.axisB,0);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 leavePass();
}

 const R={
  cosmic,cluster,label,dust,hyper,
  surface,gl,globalAlpha:1,fillStyle:'#ffffff',strokeStyle:'#ffffff',lineWidth:1,
  set globalCompositeOperation(op){add=op==='lighter'},
  setTransform(a,b,c,d,e,f){ax=a;ay=b;bx=c;by=d;tx0=e;ty0=f},
  save(){stack.push([ax,ay,bx,by,tx0,ty0,add,this.globalAlpha])},
  restore(){const q=stack.pop();ax=q[0];ay=q[1];bx=q[2];by=q[3];tx0=q[4];ty0=q[5];add=q[6];this.globalAlpha=q[7]},
  translate(x,y){tx0+=x*ax+y*bx;ty0+=x*ay+y*by},
  rotate(t){const s=sin(t),c=cos(t),a=ax,b=ay;ax=a*c+bx*s;ay=b*c+by*s;bx=bx*c-a*s;by=by*c-b*s},
  drawImage(src,x,y,w,h){
   if(src===letterInk){
    if(inkSource!==src){flush();inkTex=texture(src,inkTex);inkSource=src}
    flat(inkTex,tx0+ax*x,ty0+by*y,w*ax,h*by,this.globalAlpha);return
   }
   quad(src.region,tx0+ax*x+bx*y,ty0+ay*x+by*y,w*ax,w*ay,h*bx,h*by,this.globalAlpha,add)
  },
  fillRect(x,y,w,h){
   const u=w*ax,v=h*by;
   quad(whiteUV,tx0+ax*x,ty0+by*y,max(1,u),0,0,max(1,v),this.globalAlpha*min(u,1)*min(v,1),add,tint(this.fillStyle))
  },
  beginPath(){count=0;trail=false},
  moveTo(x,y){line[count++]=x;line[count++]=y;line[count++]=0},
  lineTo(x,y){line[count++]=x;line[count++]=y;line[count++]=1},
  quadraticCurveTo(){trail=true},
  closePath(){},
  fill(){
   if(trail)this.drawImage(trunk,-285,29,570,929);
   else this.drawImage(meteor,0,-.8,line[3],1.6)
  },
  createLinearGradient(){return {addColorStop(){}}},
  ellipse(x,y,w,h){for(let i=0;i<=160;i++){let a=i*TAU/160;this.lineTo(x+w*cos(a),y+h*sin(a))}},
  stroke(){
   let grad=typeof this.strokeStyle!=='string',co=grad?tint('#ffcd9f8b'):tint(this.strokeStyle);
   const width=this.lineWidth*(ax+by)*.5,th=max(width*1.44,1.36);
   const alpha=this.globalAlpha*min(1,width/1.0);
   if(alpha<.003)return;
   for(let j=3;j<count;j+=3){
    if(!line[j+2])continue;
    const x=line[j-3]*ax+tx0,y=line[j-2]*by+ty0;
    const dx=(line[j]-line[j-3])*ax,dy=(line[j+1]-line[j-2])*by;
    const len=sqrt(dx*dx+dy*dy);if(len<.0001)continue;
    const a=-dy*th/len,b=dx*th/len;
    quad(ray.region,x-a*.5,y-b*.5,dx,dy,a,b,alpha*(grad?sin(PI*j/count):1),add,co)
   }
  },
  begin(){
   let sw=canvas.width,sh=canvas.height;
   if(sw>limit||sh>limit)throw new Error('texture too large');
   if(surface.width!==sw||surface.height!==sh){
    surface.width=sw;surface.height=sh;
    if(gl.drawingBufferWidth!==sw||gl.drawingBufferHeight!==sh)throw Error('resolution')
   }
   gl.viewport(0,0,sw,sh);gl.uniform2f(inv,2/(W*D),-2/(H*D));
   this.globalAlpha=1;add=false;
   gl.clearColor(.006,.014,.019,1);gl.clear(gl.COLOR_BUFFER_BIT)
  },flush
 };
 if(gl.getError()!==gl.NO_ERROR)throw new Error('initialization failed');
 surface.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 surface.setAttribute('aria-hidden','true');
 surface.addEventListener('webglcontextlost',()=>{if(gpu===R)disableGPU()});
 canvas.after(surface);return R
}
const defaults=['圣诞快乐','星光落在雪上，心意落在你身旁。',''];
let message=defaults;
const immersive=true;
function personalize(v){
 message=[v.to||defaults[0],v.note,v.by];
 for(const key of Array.from(sheets.keys()))if(key.startsWith('@'))sheets.delete(key);
}
function disableGPU(){
 if(gpu)gpu.surface.remove();
 gpu=null;window.dispatchEvent(new Event('lostsky'))
}
function paint(t,width){
 if(!gpu||gpu.gl.isContextLost())throw Error('WebGL2 unavailable');
 if(canvas.width!==width||W!==405)resize(405,720,width/405);
 ctx=gpu;gpu.begin();
 render(t,1.02+t*.169,t-10,true);gpu.flush();
 return gpu.surface
}
window.Starlight={paint,personalize,ready:(async()=>{
 const wait=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
 locked=true;titleReady=true;
 if(document.fonts)await Promise.race([document.fonts.load('48px Vibes').catch(()=>{}),wait(2000)]);

 prepareNight();
 gpu=makeGPU();
 if(!gpu)throw Error('WebGL2 unavailable');
 resize(405,720,1);
 ctx=gpu;gpu.begin();worldUnit=.405;frameTall=1777.77778;
 const f=procession.formation(15.79);gpu.cluster(15.79,f,[0,0],-555);gpu.flush();
 if(gpu.gl.getError()!==gpu.gl.NO_ERROR)throw Error('Shader setup');
 await wait(0);
 paint(6.46,405);await wait(0);
 paint(25.79,405);await wait(0);
 return gpu.surface;
})()};
window.Starlight.ready.catch(()=>{});
})();
