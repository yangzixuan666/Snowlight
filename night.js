// All terrain, starlight and reflections are drawn locally from a fixed seed.
function iceLandscape() {
  const c = document.createElement('canvas');
  const w = c.width = 1080, h = c.height = 1920, shore = 1486;
  const g = c.getContext('2d');
  let seed = 218308;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const sky = g.createLinearGradient(0, 0, 0, h);
  [[0, '#02061a'], [.4, '#0a1231'], [.62, '#172852'], [.735, '#507998'],
    [.774, '#9abbda'], [.78, '#406289'], [.88, '#1c3355'], [1, '#091834']]
    .forEach(([s, color]) => sky.addColorStop(s, color));
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  function glow(x,y,r,color) {
    const a = g.createRadialGradient(x,y,0,x,y,r);
    a.addColorStop(0, color); a.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = a; g.fillRect(x-r,y-r,r*2,r*2);
  }
  g.globalCompositeOperation = 'lighter';
  for(let i=0;i<1450;i++){
    const x=rand()*1520-220, y=290+.52*x+(rand()+rand()+rand()-1.5)*330;
    glow(x,y,9+rand()**3*220,i%3?'rgba(42,61,144,0.027)':'rgba(119,53,154,0.028)');
  }
  for(let i=0;i<4700;i++){
    const x=rand()*w, y=rand()*shore, r=.5+rand()**12*2;
    if(r>2.2)glow(x,y,5*r,'rgba(127,165,255,.26)');
    g.fillStyle='rgba(209,231,255,'+(.12+rand()*.71)+')';
    g.fillRect(x,y,r,r);
  }
  g.globalCompositeOperation='source-over';
  // A sequence of ridges with a narrow valley at the centre.
  function ridge(base,amp,rock,ice) {
    const line = new Float32Array(w+1);
    function split(a,b,scale) {
      if(b-a<2)return;
      const m=(a+b)>>1;
      line[m]=(line[a]+line[b])*.5+(rand()-.5)*scale;
      split(a,m,scale*.62);split(m,b,scale*.62);
    }
    for(let x=0;x<=w;x+=90)line[x]=base-(rand()*.62+.38)*amp*(.29+Math.abs(2*x/w-1));
    for(let x=0;x<w;x+=90)split(x,x+90,amp*.28);
    for(let x=0;x<w;x++){
      const y=Math.round(line[x]);
      g.fillStyle=rock;g.fillRect(x,y,1,shore-y);
      g.fillStyle=ice;g.fillRect(x,y,1,Math.max(1,Math.min((shore-y)*.41,
        (line[Math.max(x-19,0)]-line[x])*1.4+rand()*6)));
    }
  }
  ridge(1464,207,'#476589','#b0cce0');
  ridge(1479,145,'#223856','#829ebc');
  ridge(1487,82,'#112543','#577299');
  g.globalCompositeOperation='lighter';
  glow(570,shore,350,'rgba(92,143,202,.51)');
  for(let i=0;i<7600;i++){
    const u=rand()**2, x=rand()*w;
    g.fillStyle='rgba(166,211,255,'+(.015+rand()**4*.21)+')';
    g.fillRect(x,shore+(h-shore)*u,(2+rand()**3*53)*(.4+u),.4+u*.96);
  }
  return c;
}
