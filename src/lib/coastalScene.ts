// Column-major camera and object transforms sampled from Blender at 12 Hz.
// Interpolation runs at the display rate, independently of the keyframe rate.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 model, camera;
uniform bool depthPass;
uniform bool sky;
out vec3 p,n;
void main(){
  if(sky){
    vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
    p=mat3(camera)*vec3(v*vec2(.66667,.44444),-1.);
    gl_Position=vec4(v,.99999,1.);
    return;
  }
  p=(model*vec4(position,1.)).xyz;
  n=transpose(inverse(mat3(model)))*normal;
  vec3 v=transpose(mat3(camera))*(p-camera[3].xyz);
  float lens=depthPass?22.:27.;
  gl_Position=vec4(v.xy*lens/vec2(18.,12.),-1.005*v.z-.10025,-v.z);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 p,n;
uniform bool sky;
uniform sampler2D weave,viewImage,underlay,emptyLight,dayLight,duskLight;
uniform highp sampler2D visibility;
uniform mat4 capture;
uniform bool depthPass,isFurniture;
uniform float reveal,finish,comparison,compareAmount,arrival;
uniform vec4 paint[4];
uniform vec4 material;
uniform float night,furn;
uniform vec3 roller;
out vec4 result;
float hash(vec2 v){
  vec3 q=fract(v.xyx*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float bell(vec3 d){ return exp(-dot(d,d)); }
float shade(vec3 mid,vec3 size){
  vec3 d=max(abs(p-mid)-size,0.);
  return exp(-length(d)*5.);
}
void main(){
  if(depthPass){result=vec4(0.);return;}
  if(sky){
    vec2 uv=vec2(.5+.42*(atan(p.y,-p.x)-.95),.46-p.z/length(p.xy));
    vec3 skyCol=texture(viewImage,clamp(uv,.001,.999)).rgb;
    result=vec4(skyCol*mix(vec3(1.13,1.08,1.),vec3(.12,.25,.42),night),1.);
    return;
  }
  vec3 N=normalize(n),c=material.rgb;
  float id=material.a;
  float wall=abs(p.y);
  float l=p.x+2.35;
  float cap=2.76-p.z;
  float grain=hash(floor((p.xy+p.z*vec2(.54,.86))*525.))-.5;
  // Reproject the Cycles captures onto the same meshes. Test visibility
  // from the capture lens so a chair cannot stain the wall behind it.
  vec3 d=p-roller;
  d.x=max(abs(d.x)-.21,0.);
  vec3 unoccupied=vec3(0.),lit=vec3(0.);
  float bareWeight=0.,litWeight=0.;
  if(id!=7.){
    vec3 eye=transpose(mat3(capture))*(p-capture[3].xyz);
    vec2 plane=eye.xy/(-eye.z*vec2(36.,24.));
    vec2 uv=.5+plane*22.;
    vec2 bare=.5+plane*18.;
    unoccupied=texture(emptyLight,vec2(bare.x,1.-bare.y)).rgb;
    float inside=smoothstep(.0,.015,.5-max(abs(bare.x-.5),abs(bare.y-.5)));
    bool primer=abs(c.r-.68)<.001 && abs(c.g-.57)<.001;
    if(primer){
      vec3 original=wall<.001?dot(unoccupied,vec3(.32,.55,.13))*vec3(1.135,1.055,.957)
                              :unoccupied*vec3(.76,.72,.68);
      unoccupied=mix(original,unoccupied,arrival);
    }
    unoccupied*=1.-.39*exp(-78.*dot(d,d));
    float depth=1.0025+.050125/eye.z;
    float stored=texture(visibility,uv).r;
    float visible=(1.-smoothstep(.000025,.000115,abs(depth-stored)))*
      smoothstep(.0,.014,.5-max(abs(uv.x-.5),abs(uv.y-.5)));
    vec2 photo=vec2(uv.x,1.-uv.y);
    lit=mix(texture(dayLight,photo).rgb,texture(duskLight,photo).rgb,night);
    bareWeight=isFurniture?0.:inside*(1.-night);
    litWeight=visible*(isFurniture?1.:furn);
  }
  // Cycles already supplies all lighting on fully covered pixels. Only
  // compute analytic shadows for the roller, disocclusions and partial blends.
  vec3 rgb=vec3(0.);
  if(bareWeight<1. && litWeight<1.){
    float wood=p.y*470.+5.*sin(p.x*2.2+p.y*45.)+12.*sin(p.y*13.);
    if(id==1.||id==5.||id==6.) c*=.95+.082*sin(wood)+.055*sin(2.64*wood)+.09*grain;
    if(id==2.||id==3.) c*=1.+grain*.28+.045*sin(p.x*710.);
    float ao=1.-.27*exp(-12.*(max(0.,wall-.008)+abs(p.z)));
    ao*=1.-.34*exp(-9.*(abs(cap)+wall));
    ao*=1.-.23*exp(-14.*abs(l));
    if(id!=3. && id!=7.){
      ao*=1.-furn*.82*shade(vec3(0,-.63,.28),vec3(1.58,.54,.28));
      ao*=1.-furn*.76*shade(vec3(-1,-1.4,.21),vec3(.55,.42,.21));
    } else if(id==3.) {
      ao*=.69+.31*smoothstep(.36,.92,p.z);
      ao*=1.-.19*exp(-16.*abs(p.y+.61));
    }
    if(p.z<.04){
      ao*=1.-furn*.88*bell((p-vec3(.47,-2,0))*vec3(1.55,1.78,1.));
      ao*=1.-furn*.84*bell((p-vec3(-1.94,-.74,0))*vec3(2.9,3.,1.));
    }
    if(id==3.){
      float seam=abs(mod(p.x+.455,.91)-.455);
      ao*=1.-.23*smoothstep(.398,.455,seam)*smoothstep(.39,.55,p.z);
      ao*=1.-.32*exp(-25.*abs(p.z-.47));
    }
    if(id==2. || id==1.){
      ao*=1.-.86*furn*shade(vec3(0,-.68,0),vec3(1.53,.39,.02));
      ao*=1.-.91*furn*shade(vec3(-1,-1.38,0),vec3(.44,.31,.02));
    }
    if(wall<.012 && p.x>2.08 && p.z<2.5)
      ao*=1.-.48*exp(-17.*length(max(vec2(2.26-p.x,p.z-2.25),0.)));
    if(id!=7.)ao*=1.-.55*exp(-78.*dot(d,d));
    vec3 sun=normalize(vec3(-1,-.56,.31));
    float h=p.z+l*.31;
    float stripe=abs(mod(p.y-l*.56+.6,1.2)-.6);
    float edge=.02+.014*l;
    float beam=(1.-smoothstep(2.66-edge,2.72+edge,h))*smoothstep(.015,.06+edge,stripe);
    if(p.z<.03) beam*=1.-furn*shade(vec3(.65,-.64,0),vec3(1.74,.49,.08));
    vec3 day=vec3(1,.92,.81)*(.45+.32*max(0.,N.z)+.44*max(0.,-N.x)+.29*exp(-l*.64));
    day+=vec3(1,.79,.5)*beam*max(0.,dot(N,sun))*1.68;
    vec3 delta=vec3(-1.97,-.74,.92)-p;
    float lamp=1.4*max(.08,dot(N,normalize(delta)))/(.23+dot(delta,delta));
    float spot=0.;
    for(int i=0;i<2;i++){
      vec3 q=vec3(i==0?-1.3:1.65,-1.37,2.72)-p;
      float r=length(q.xy+vec2(0,.5*q.z));
      spot+=exp(-r*r/(.085+.47*q.z*q.z))/(.33+.29*q.z*q.z);
    }
    vec3 dusk=vec3(.055,.068,.098)+vec3(1,.49,.18)*(.13+lamp+.78*spot);
    dusk+=vec3(.18,.15,.12)*max(0.,N.z);
    dusk*=.76+.44*max(0.,dot(N,normalize(vec3(-.35,-.55,1))));
    rgb=c*mix(day,dusk,night)*ao;
    if(id==4.||id==8.) rgb+=vec3(1,.61,.27)*(.35+night*2.6);
    rgb=pow(rgb/(.82+rgb*.62),vec3(.4545));
  }
  rgb=mix(mix(rgb,unoccupied,bareWeight),lit,litWeight);
  // Surface IDs derive from the architectural planes, excluding props and hardware.
  if(!isFurniture && id==0.){
    int surface=-1;
    if(cap<.006 && abs(N.z)>.95) surface=1;
    else if(wall<.006 || p.x>3.77) surface=0;
    else if(c.r>.81 && c.g>.75) surface=(p.x>2.33 && p.x<3.27 && p.z<2.175)?2:3;
    if(surface>=0){
      bool primer=abs(c.r-.68)<.001 && abs(c.g-.57)<.001;
      vec4 swatch=paint[surface];
      float l=dot(rgb,vec3(.3,.59,.11));
      vec3 illumination=mix(vec3(l),rgb,night*.8);
      vec3 tinted=illumination*swatch.rgb*(surface==0?1.44:1.16);
      tinted+=finish*.042*exp(-pow(abs(p.x+1.)*.74,2.))*l;
      rgb=mix(rgb,tinted,swatch.a*(primer?arrival:1.)*(gl_FragCoord.x<comparison?1.-compareAmount:1.));
    }
  }
  if(id==2.||id==3.){
    // Preserve linen threads at close range after offline denoising.
    vec3 weight=pow(abs(N),vec3(4.));
    weight/=max(dot(weight,vec3(1.)),.0001);
    vec3 q=p*(id==2.?.39:.57);
    vec2 relief=texture(weave,q.yz).rg*weight.x+
      texture(weave,q.xz).rg*weight.y+texture(weave,q.xy).rg*weight.z-.5;
    rgb*=1.+dot(relief,vec2(-.42,.32));
  }
  if(reveal<1.) rgb=mix(texelFetch(underlay,ivec2(gl_FragCoord.xy),0).rgb,rgb,reveal);
  result=vec4(rgb+.013*grain,1.);
}`;

import {assets} from "./room-assets";

async function loadMesh(signal:AbortSignal){
  if(typeof DecompressionStream==="function"){
    try{
      const response=await fetch(assets["coast.bin"],{signal});
      if(!response.ok) throw Error("Model unavailable");
      const bytes=await response.arrayBuffer();
      if(new DataView(bytes).getUint16(0)===0x1f8b){
        const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        return await new Response(stream).arrayBuffer();
      }
      if(response.headers.has("Content-Encoding")) return bytes;
    }catch{signal.throwIfAborted();}
  }
  const response=await fetch("/coast.bin",{signal});
  if(!response.ok) throw Error("Model unavailable");
  return response.arrayBuffer();
}

export async function coastalScene(canvas:HTMLCanvasElement, signal:AbortSignal){
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,preserveDrawingBuffer:false});
  if(!gl) throw Error("WebGL unavailable");
  const image=new Image();
  image.src=assets["img/coast-view.webp"];
  const captures=["empty","day","dusk","weave"].map(name=>{
    const img=new Image();
    img.src=assets[name==="weave"?"img/weave.webp":"img/cycles-"+name+".jpg"];
    return img;
  });
  const [bytes]=await Promise.all([loadMesh(signal),image.decode(),...captures.map(img=>img.decode())]);
  signal.throwIfAborted();
  const program=gl.createProgram()!;
  const buffers:WebGLBuffer[]=[], arrays:WebGLVertexArrayObject[]=[];
  const texture=gl.createTexture(),underlay=gl.createTexture();
  const maps=captures.map(()=>gl.createTexture());
  const depth=gl.createTexture(),framebuffer=gl.createFramebuffer();
  signal.addEventListener("abort",()=>{
    buffers.forEach(b=>gl.deleteBuffer(b));
    arrays.forEach(a=>gl.deleteVertexArray(a));
    maps.forEach(map=>gl.deleteTexture(map));
    gl.deleteTexture(depth);
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
    gl.deleteTexture(underlay);
    gl.deleteProgram(program);
  },{once:true});
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,source);
    gl.compileShader(shader);

    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  const parallel=gl.getExtension("KHR_parallel_shader_compile");
  gl.linkProgram(program);
  async function yieldFrame(){
    await new Promise<void>(resolve=>setTimeout(resolve,8));
    signal.throwIfAborted();
  }
  do { await yieldFrame(); }
  while(parallel && !gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR));
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error("Shader link");
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);
  gl.generateMipmap(gl.TEXTURE_2D);
  const reveal=gl.getUniformLocation(program,"reveal");
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D,underlay);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,canvas.width,canvas.height,0,gl.RGB,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.uniform1i(gl.getUniformLocation(program,"underlay"),1);
  const data=new Float32Array(bytes);
  let index=0;
  function read(n:number){index+=n;return data.subarray(index-n,index);}
  const count=read(1)[0], camera=read(288*16);
  const meshes: Array<{vao:WebGLVertexArrayObject;keys:Float32Array;length:number;r:number;g:number;b:number;id:number;start:number}>=[];
  let slice=performance.now();
  for(let mesh=0;mesh<count;mesh++){
    if(performance.now()-slice>4){
      await yieldFrame();
      slice=performance.now();
    }
    const [vertices,length,r,g,b,id,start,end]=read(8);
    const keys=read((end-start+1)*16);
    const vao=gl.createVertexArray()!;
    arrays.push(vao);
    gl.bindVertexArray(vao);
    for(const target of [gl.ARRAY_BUFFER,gl.ELEMENT_ARRAY_BUFFER]){
      const buffer=gl.createBuffer()!;
      buffers.push(buffer);
      gl.bindBuffer(target,buffer);
      gl.bufferData(target,read(target===gl.ARRAY_BUFFER?vertices*6:length),gl.STATIC_DRAW);
    }
    for(const i of [0,1]){
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
    }
    meshes.push({vao,keys,length,r,g,b,id,start});
  }
  // Render architecture first to keep the depth test during the furnishing dissolve.
  meshes.sort((a,b)=>a.start-b.start);
  const fadeEnd=Math.max(...meshes.map(item=>item.start+14));
  const sleeve=meshes.find(m=>m.id===7 && m.r>.6)!;
  const loc=(n:string)=>gl.getUniformLocation(program,n);
  const cam=loc("camera"),model=loc("model"),sky=loc("sky"),material=loc("material"),roller=loc("roller"),night=loc("night"),furn=loc("furn");
  const matrix=new Float32Array(16);
  function sample(keys:Float32Array,f:number){
    const k=Math.max(0,Math.min(keys.length/16-1,f));
    const i=Math.floor(k)*16,j=Math.min(i+16,keys.length-16);
    for(let a=0;a<16;a++)matrix[a]=keys[i+a]+(keys[j+a]-keys[i+a])*(k%1);
    return matrix;
  }
  const depthPass=loc("depthPass"),isFurniture=loc("isFurniture");
  const pose=sample(camera,234);
  gl.uniformMatrix4fv(loc("capture"),false,pose);
  gl.uniformMatrix4fv(cam,false,pose);
  for(const [i,img] of captures.entries()){
    await yieldFrame();
    const unit=i===3?6:2+i;
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(gl.TEXTURE_2D,maps[i]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,i===3?gl.REPEAT:gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,i===3?gl.REPEAT:gl.CLAMP_TO_EDGE);
    gl.uniform1i(loc(["emptyLight","dayLight","duskLight","weave"][i]),unit);
  }
  await yieldFrame();
  // A single depth pass at load time resolves occlusions for both light states.
  gl.activeTexture(gl.TEXTURE5);
  gl.bindTexture(gl.TEXTURE_2D,depth);
  const w=captures[1].width,h=captures[1].height;
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error("Depth capture unavailable");
  gl.viewport(0,0,w,h);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.uniform1i(depthPass,1);
  for(const item of meshes){
    gl.uniformMatrix4fv(model,false,sample(item.keys,234-item.start));
    gl.bindVertexArray(item.vao);
    gl.drawElements(gl.TRIANGLES,item.length,gl.UNSIGNED_INT,0);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,canvas.width,canvas.height);
  gl.uniform1i(depthPass,0);
  gl.uniform1i(loc("visibility"),5);
  gl.activeTexture(gl.TEXTURE1);
  const compareAmount=loc("compareAmount");
  const paint=loc("paint[0]"),comparison=loc("comparison"),finish=loc("finish"),arrival=loc("arrival");
  return (seconds:number,view:{inset:number;compare:number;entry:number;studio:number;evening:number;paints:Float32Array;split:number;sheen:number;angle:number})=>{
    const f=seconds*12;
    if(view.inset){
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(view.inset,0,canvas.width-2*view.inset,canvas.height);
    }else gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const opening=1-view.entry;
    const assembled=Math.max(f,203+33*opening);
    const frame=f+(234-f)*opening+(view.angle*2.8-52)*view.studio;
    gl.uniformMatrix4fv(cam,false,sample(camera,frame));
    gl.uniform4fv(paint,view.paints);
    gl.uniform1f(arrival,opening);
    gl.uniform1f(comparison,canvas.width*view.split*.01);
    gl.uniform1f(compareAmount,view.compare);
    gl.uniform1f(finish,view.sheen);
    gl.uniform1i(sky,1);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.uniform1i(sky,0);
    const smooth=(n:number)=>{const x=Math.min(1,Math.max(0,n));return x*x*(3-2*x);};
    gl.uniform1f(night,smooth((f-234)/49)*(1-view.studio)+view.evening*(opening+view.studio));
    gl.uniform1f(furn,smooth((assembled-208)/19));
    gl.uniform3fv(roller,sample(sleeve.keys,opening>.02?202:f-sleeve.start).subarray(12,15));
    gl.uniform1f(reveal,1);
    let copied=false,previousAmount=1;
    gl.uniform1i(isFurniture,0);
    for(const item of meshes){
      if(item.id===7 && opening>.02)continue;
      const furniture=item.start>=203;

      if(furniture){
        const amount=smooth((assembled-item.start)/14);
        if(amount===0)break;
        if(!copied)gl.uniform1i(isFurniture,1);
        if(!copied){
          if(assembled<fadeEnd){
            // The scissor discards both margins, including on the furniture pass.
            const x=view.inset;
            gl.copyTexSubImage2D(gl.TEXTURE_2D,0,x,0,x,0,canvas.width-2*x,canvas.height);
          }
          copied=true;
        }
        if(previousAmount!==amount)gl.uniform1f(reveal,amount);
        previousAmount=amount;
      }
      gl.uniformMatrix4fv(model,false,item.keys.length===16?item.keys:sample(item.keys,furniture?288:f-item.start));
      gl.uniform4f(material,item.r,item.g,item.b,item.id);
      gl.bindVertexArray(item.vao);
      gl.drawElements(gl.TRIANGLES,item.length,gl.UNSIGNED_INT,0);
    }
  };
}
