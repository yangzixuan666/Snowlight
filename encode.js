window.writeMaster=async function(opt){
 const fps=240,frames=9120,us=i=>Math.round(i*1000000/fps);
 const stream=await opt.handle.createWritable();
 const config={codec:'avc1.42003e',width:2160,height:3840,bitrate:47000000,framerate:fps,latencyMode:'realtime',avc:{format:'avc'}};
 let encoder,err=null,count=0,pending=Promise.resolve();
 const loop=()=>new Promise(resolve=>setTimeout(resolve,2));
 function check(){if(opt.aborted())throw new DOMException('取消','AbortError');if(err)throw err}
 try{
  const target=new Mp4Muxer.StreamTarget({chunked:true,chunkSize:2**21,onData:(data,position)=>{
   const bytes=data.slice();pending=pending.then(()=>stream.write({type:'write',position,data:bytes})).catch(e=>{err=e});
  }});
  const muxer=new Mp4Muxer.Muxer({target,video:{codec:'avc',width:2160,height:3840,frameRate:fps},fastStart:{expectedVideoChunks:frames}});
  encoder=new VideoEncoder({output:(pkt,meta)=>{try{muxer.addVideoChunk(pkt,meta);count++}catch(e){err=e}},error:e=>{err=e}});
  encoder.configure(config);
  for(let i=0;i<frames;i++){
   check();
   while(encoder.encodeQueueSize>4){check();await loop()}
   const s=opt.paint(i/fps,2160);
   const image=new VideoFrame(s,{timestamp:us(i),duration:us(i+1)-us(i),alpha:'discard'});
   try{encoder.encode(image,{keyFrame:i%480===0})}finally{image.close()}
   if(i%12===0){opt.progress(i);await pending;await loop()}
  }
  await encoder.flush();check();
  if(count!==frames)throw Error('编码缺帧');
  muxer.finalize();await pending;check();
  await stream.close();opt.progress(frames)
 }catch(e){try{await stream.abort()}catch(ignore){}throw e}
 finally{if(encoder&&encoder.state!=='closed')encoder.close()}
};
