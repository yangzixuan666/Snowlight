(function(){
 'use strict';
 const $=k=>document.getElementById(k),body=document.body,paper=$('paper'),form=$('writer'),post=$('post'),poster=$('print'),player=window.xmas;
 const who=$('who'),sign=$('by'),note=$('note'),clip=$('manual'),sender=$('sendOptions');
 const defaultNote='星光落在雪上，心意落在你身旁。';
 const empty=()=>({to:'',by:'',note:defaultNote});
 let card=empty(),shared=false,received=false,address='',resume=false,prevFocus=null,mode='',loaded='',invalid=false;
 const guestMode=()=>shared&&received;
 function text(s,n){
  let trimmed=String(s).replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
  return trimmed.replace(/[\ud800-\udbff]$/,'')
 }
 function data(v){
  return {to:text(v[0],12),by:text(v[1],12),note:text(v[2],28)}
 }
 function encode(c){
  const x=JSON.stringify([c.to,c.by,c.note]);
  return btoa(unescape(encodeURIComponent(x))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
 }
 function decode(x){
  if(!/^[a-zA-Z0-9_-]{1,660}$/.test(x))throw Error();
  const arr=JSON.parse(decodeURIComponent(escape(atob(x.replace(/-/g,'+').replace(/_/g,'/')))));
  if(!Array.isArray(arr)||arr.length!==3||arr.some(t=>typeof t!=='string')||!text(arr[2],28))throw Error();
  return data(arr)
 }
 function lines(txt){
  const a=Array.from(txt);
  if(a.length<=15)return [txt];
  let cost=Infinity,cut=Math.ceil(a.length/2);
  for(let i=1;i<a.length;i++){
   if('，。？！、；：…,.!?'.includes(a[i]))continue;
   if(i>17||a.length-i>17)continue;
   const score=Math.abs(a.length-2*i)-('，。？！、；：…,.!? '.includes(a[i-1])?7:0);
   if(score<cost){cost=score;cut=i}
  }
  return [a.slice(0,cut).join('').trim(),a.slice(cut).join('').trim()]
 }
 const payload=new URLSearchParams(location.hash.slice(1)).get('c');
 function url(c){
  const u=new URL('index.html',location.href);
  if(c)u.hash='c='+encode(c);
  return u.href
 }
 if(payload)try{card=decode(payload);shared=received=true}catch(e){invalid=true}
 function apply(){
  const guest=guestMode();
  body.classList.toggle('personal',shared);body.classList.toggle('guest',guest);
  const title=card.to?'致 '+card.to:'雪光来信';
  document.querySelector('.title h1').textContent=title;
  body.classList.toggle('long',title.length>9);
  $('penLabel').textContent=guest?'读贺卡':shared?'分享贺卡':'写贺卡';
  $('composeText').textContent=shared?'分享贺卡':'制作专属贺卡';
  $('letter').setAttribute('aria-label',$('penLabel').textContent);
  if(!body.classList.contains('play')&&!player.running()){
   $('caption').textContent=guest?'拆开贺卡':'点亮星光';$('stage').setAttribute('aria-label',$('caption').textContent)
  }
  document.title=card.to?'送给'+card.to+'的圣诞贺卡':'雪光来信 · 圣诞快乐';
  address=url(card);
  window.cardData=card;window.cardLines=lines;
  if(window.Starlight)Starlight.personalize(card);
  player.refresh()
 }
 function open(page){
  if(paper.hidden){
   prevFocus=document.activeElement;resume=player.running();
   if(resume)player.stop();
   $('notice').hidden=true;
   $('stage').setAttribute('tabindex','-1');
   document.querySelectorAll('main > :not(#paper)').forEach(el=>{if('inert' in el)el.inert=true});
  }
  mode=page;paper.hidden=false;
  form.hidden=page!=='write';post.hidden=page!=='read';poster.hidden=page!=='print';
  paper.scrollTop=0;$('dismiss').focus({preventScroll:true})
 }
 function close(restart=true){
  paper.hidden=true;
  document.querySelectorAll('main > :not(#paper)').forEach(el=>{if('inert' in el)el.inert=false});
  $('stage').removeAttribute('tabindex');mode='';
  if(prevFocus&&prevFocus.focus)prevFocus.focus({preventScroll:true});
  if(restart&&resume)player.resume();
  resume=false
 }
 function edit(fresh=false){
  const c=fresh?empty():card;
  who.value=c.to;sign.value=c.by;note.value=c.note;count();open('write')
 }
 function count(){note.setCustomValidity('');$('counter').textContent=note.value.length+' / 28'}
 note.oninput=count;
 function show(){
  $('letterTitle').textContent=guestMode()?'圣诞快乐':'你的贺卡已写好';
  $('dear').textContent=card.to?'致 '+card.to:'';
  $('words').textContent=card.note;
  $('signature').textContent=card.by?'来自 '+card.by:'';
  $('sendOptions').hidden=guestMode();$('newCard').hidden=!guestMode();
  $('copyCard').textContent='复制微信分享链接';$('copyState').textContent='复制后，粘贴到微信聊天里发送。';
  clip.hidden=true;clip.value=address;
  open('read')
 }
 function compose(){if(shared)show();else edit()}
 function save(){
  const candidate=data([who.value,sign.value,note.value]);
  if(!candidate.note){note.setCustomValidity('请写一句祝福');note.reportValidity();return false}
  card=candidate;shared=true;received=false;
  apply();
  try{history.replaceState(null,'',address)}catch(e){}
  return true
 }
 function start(t){if(!paper.hidden)close(false);player.jump(t)}
 $('letter').onclick=compose;
 $('compose').onclick=compose;
 $('jump').onclick=()=>start(28.35);
 $('seeEnd').onclick=()=>start(28.35);
 $('again').onclick=()=>start(0);
 $('dismiss').onclick=()=>close();
 $('tryIt').onclick=()=>{if(save())start(28.35)};
 $('newCard').onclick=()=>edit(true);$('change').onclick=()=>edit();
 form.onsubmit=e=>{e.preventDefault();if(save())show()};
 paper.onclick=e=>{if(e.target===paper)close()};
 document.addEventListener('keydown',e=>{
  if(paper.hidden)return;
  if(e.key==='Escape'){e.preventDefault();close()}
  if(e.key==='Tab'){
   const items=Array.from(paper.querySelectorAll('button,input,textarea')).filter(el=>el.getClientRects().length);
   if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items[items.length-1].focus()}
   else if(!e.shiftKey&&document.activeElement===items[items.length-1]){e.preventDefault();items[0].focus()}
  }
 });
 $('copyCard').onclick=async()=>{
  let ok=false;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(address);ok=true}}catch(err){}
  if(!ok){
   clip.hidden=false;clip.focus();clip.select();clip.setSelectionRange(0,clip.value.length);
   try{ok=document.execCommand('copy')}catch(err){}
  }
  clip.hidden=ok;
  $('copyCard').textContent=ok?'链接已复制':'重新复制';
  $('copyState').textContent=ok?'去微信聊天里粘贴发送，对方点开即可播放。':'请长按下方链接全选复制，或转发二维码海报。'
 };
 function drawPoster(img,link){
  const c=document.createElement('canvas');c.width=1080;c.height=1920;
  const g=c.getContext('2d');g.fillStyle='#030b1b';g.fillRect(0,0,1080,1920);
  g.drawImage(img,0,-74,1080,1920);
  const grad=g.createLinearGradient(0,1100,0,1520);grad.addColorStop(0,'#030b1b00');grad.addColorStop(1,'#030b1b');
  g.fillStyle=grad;g.fillRect(0,1100,1080,820);
  const snow=qrcode(0,'M');snow.addData(link);snow.make();
  const n=snow.getModuleCount(),px=Math.floor(392/(n+8)),dim=px*(n+8),left=1016-dim,top=1844-dim;
  g.fillStyle='#fff';g.fillRect(left,top,dim,dim);g.fillStyle='#050e21';
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(snow.isDark(j,i))g.fillRect(left+(i+4)*px,top+(j+4)*px,px,px);
  g.fillStyle='#fff7e1';g.font='68px STSong, serif';g.fillText('雪 光 来 信',67,1588,490);
  g.font='46px STSong, serif';g.fillStyle='#edf6ff';g.fillText(card.to?'致 '+card.to:'愿你圣诞快乐',69,1682,488);
  g.fillStyle='#b0cee9';g.font='33px sans-serif';g.fillText('长按识别二维码 · 拆开贺卡',70,1822,499);
  return c.toDataURL('image/png')
 }
 $('goBack').onclick=show;
 $('makePoster').onclick=async()=>{
  open('print');
  if(loaded===address)return;
  const current=address,img=new Image(),status=$('printInfo');
  $('picture').removeAttribute('src');status.textContent='正在绘制海报…';
  try{
   if(!window.qrcode)await new Promise((ok,no)=>{const js=document.createElement('script');js.onload=ok;js.onerror=no;js.src='qr.js';document.head.appendChild(js)});
   await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src='sky.jpg'});
   if(current!==address)return;
   $('picture').src=drawPoster(img,current);loaded=current;
   status.textContent='长按海报保存或转发，识别二维码即可打开贺卡。'
  }catch(e){status.textContent='海报暂时无法生成，请返回贺卡复制链接。'}
 };
 // Scene links are for the public gallery. Shared cards always start at the cover.
 function openLink(){
  if(invalid){$('notice').textContent='链接不完整，暂时为你展示通用贺卡。';$('notice').hidden=false;return}
  if(shared)return;
  const scene=new URLSearchParams(location.search).get('scene');
  if(scene==='write'){edit();return}
  const cues=new Map([['tree',5.6],['sleigh',24.1],['finale',32.2]]);
  if(cues.has(scene))start(cues.get(scene))
 }
 apply();
 openLink();
 // Opening another card in the same tab may change only the fragment.
 window.addEventListener('hashchange',()=>location.reload());
})();
