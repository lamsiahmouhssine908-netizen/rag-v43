// All dimensions in local scene units. Exported GLBs and the live viewer share these meshes.
function model20(T,id){
 const root=new T.Group(),groups=[],pi=Math.PI;
 const white=0xf6f5ef,black=0x101521,teal=0x00cde1,orange=0xff6316,metal=0x96aac0;
 function group(x=0,y=0,z=0){
 const o=new T.Group();root.add(o);groups.push(o);o.position.set(x,y,z);return o
 }
 const paint=new Map();
 function mesh(g,geo,color,x,y,z){
 if(!paint.has(color))paint.set(color,new T.MeshStandardMaterial({color,roughness:color===black?.21:.29,metalness:color===metal?.63:color===white?.08:.29,emissive:color===teal?0x00566d:color===orange?0x642100:0}));
 const o=new T.Mesh(geo,paint.get(color));g.add(o);o.position.set(x,y,z);return o
 }
 function round(g,w,h,d,r,c,x,y,z){
 const s=new T.Shape(),a=w/2-r,b=h/2-r;
 for(let j=0;j<4;j++)s.absarc([a,-a,-a,a][j],[b,b,-b,-b][j],r,j*pi/2,(j+1)*pi/2,false);
 s.closePath();const k=Math.min(d*.22,r*.45,.052);
 return mesh(g,new T.ExtrudeGeometry(s,{depth:d-2*k,bevelThickness:k,bevelSize:k,bevelSegments:3,curveSegments:7}).center(),c,x,y,z)
 }
 function ball(g,r,c,x,y,z){return mesh(g,new T.SphereGeometry(r,28,18),c,x,y,z)}
 function drum(g,r,h,c,x,y,z){return mesh(g,new T.CylinderGeometry(r,r,h,56),c,x,y,z)}
 function tube(g,pts,r,c){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),pts.length>2?40:2,r,9,false),c,0,0,0)}
 if(id===0){
 const shell=group(),glass=group(0,0,.55);
 round(shell,2.34,1.86,1.28,.78,white,0,0,0);
 round(glass,2.14,1.57,.34,.69,orange,0,0,0);round(glass,2.04,1.47,.32,.65,black,0,0,.074);
 for(const i of [-1,1]){
 const g=group(1.18*i,.04,0);
 for(const [j,c] of [black,teal,metal,teal].entries())drum(g,.48-j*.065,.14,c,i*j*.074,0,0).rotation.z=pi/2;
 ball(glass,.135,0xfff2c5,i*.43,.03,.249).scale.set(1,1.85,.4)
 }
 const band=group(0,.15,0);tube(band,Array.from({length:19},(_,j)=>[1.22*Math.cos(j*pi/18),1.07*Math.sin(j*pi/18),0]),.074,metal);
 tube(band,[[-.56,.96,0],[0,1.08,0],[.56,.96,0]],.122,orange)
 }else if(id===1){
 for(let i=-1;i<=1;i++){
 const g=group(0,i*.67,0);
 for(const [y,r,h,c] of [[0,1.01,.48,black],[0,1.025,.36,teal],[.26,1.058,.102,metal],[-.26,1.058,.096,metal],[.318,1,.025,white]])drum(g,r,h,c,0,y,0);
 for(let j=0;j<18;j++){let a=j*pi/9;ball(g,.038,j<3?orange:black,Math.sin(a)*1.02,0,Math.cos(a)*1.02)}
 drum(g,.62,.037,metal,0,.34,0);drum(g,.5,.046,black,0,.344,0);drum(g,.39,.058,teal,0,.35,0)
 }
 }else if(id===2){
 const pts=Array.from({length:26},(_,i)=>{const y=1-2*(i+.5)/26,r=Math.sqrt(1-y*y);return [Math.sin(i*2.39996)*r*1.25,y*1.25,Math.cos(i*2.39996)*r*1.25]});
 const g=group();pts.forEach((p,i)=>{ball(g,.117,i%5?teal:orange,...p);pts.slice(i+1).forEach(q=>{if(Math.hypot(...q.map((v,k)=>v-p[k]))<1.09)tube(g,[p,q],.014,metal)})});
 ball(g,.31,orange,0,0,0)
 }else if(id===3){
 const base=group(0,-.72,0),lid=group(0,-.675,-.75);lid.rotation.x=-.22;
 round(base,2.54,1.59,.115,.096,metal,0,0,0).rotation.x=-pi/2;
 for(let j=0;j<5;j++)for(let i=0;i<12;i++)round(base,.148,.119,.02,.018,i===11&&j===3?orange:black,(i-5.5)*.188,.067,-.59+j*.16).rotation.x=-pi/2;
 round(base,.89,.395,.018,.038,white,0,.061,.465).rotation.x=-pi/2;
 round(lid,2.53,1.58,.102,.09,metal,0,.795,0);round(lid,2.44,1.5,.04,.069,black,0,.802,.052);
 for(let j=0;j<3;j++){round(lid,1.36-j*.2,.083,.022,.036,j===1?orange:teal,-.27+j*.13,1.15-.29*j,.086)}
 ball(lid,.214,teal,.78,.84,.094).scale.z=.12
 }else{
 for(let i=-1;i<=1;i++){
 const g=group(i*.18,-i*.13,i*.22);g.rotation.z=-i*.1;
 round(g,1.63,2.02,.07,.083,i===1?white:i?teal:orange,0,0,0);
 for(let j=0;j<6;j++)round(g,j%3===0?.91:1.24,.071,.023,.024,j===2?orange:black,j%3===0?-.165:0,.49-j*.194,.049)
 }
 }
 groups.forEach((g,i)=>{g.name='Layer '+(i+1);g.userData.home=g.position.clone()});
 return {root,groups}
}
if(typeof module!=='undefined')module.exports=model20;

let rate20=1,live20=null,raf20=0,engine20=null,shot20=null,previous20=null,noise20=null,low20=innerWidth<800||(navigator.deviceMemory||8)<=4;
const dialog20=make(document.body,'dialog','desk20');
const labels20=['Assistant','Base vectorielle','Réseau','Ordinateur','Documents'];
function destroy20(){
 cancelAnimationFrame(raf20);
 if(live20){live20.root.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});live20=null}
 dialog20.replaceChildren()
}
function close20(){destroy20();dialog20.close();wake()}
dialog20.oncancel=e=>{e.preventDefault();close20()};
function tool20(title){
 stopPreview();destroy20();dialog20.innerHTML='<header><b>'+title+'</b><button aria-label="Fermer">×</button></header>';
 dialog20.querySelector('button').onclick=close20;
 if(!dialog20.open)dialog20.showModal()
}
function mesh20(id){
 tool20('Studio 3D');
 const area=make(dialog20,'div','model20'),bar=make(dialog20,'div','tabs20');
 labels20.forEach((s,j)=>{const b=make(bar,'button');b.textContent=s;b.classList.toggle('picked',j===id);b.onclick=()=>mesh20(j)});
 const ctrl=make(dialog20,'div','range20');
 ctrl.innerHTML='<span>Glisser pour tourner</span><label>'+['Assemblage','Espacement','Échelle','Ouverture','Découpage'][id]+' <input aria-label="Réglage du modèle" type="range" min="0" max="100" value="'+[0,22,50,100,14][id]+'"></label><button>Vue initiale</button>';
 const slider=ctrl.querySelector('input'),m=live20=model20(THREE,id);
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(33,1,.1,80);
 scene.add(m.root,new THREE.HemisphereLight(0xf8ffff,0xb5cedd,1.45));
 for(const [x,y,z,color,power] of [[4,6,4,0xffefe2,2.3],[-4,2,3,0x92eeff,1.6],[2,4,-4,0xff9a45,3]]){
 const light=new THREE.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light)
 }
 try{
 engine20??=new THREE.WebGLRenderer({alpha:true,antialias:!low20,powerPreference:'low-power'});
 }catch{engine20=null}
 const canvas=engine20?.domElement||make(area,'canvas');area.append(canvas);
 const res=low20?480:850;
 if(engine20)engine20.setSize(res,res,false);else canvas.width=canvas.height=low20?384:640;
 let yaw=.47,angle=.28,drag,phase=1;
 const draw=()=>{
 if(live20!==m)return;
 const t=+slider.value/100,u=phase;
 m.groups.forEach((g,j)=>{
 g.position.copy(g.userData.home);
 if(id===0){if(j===1)g.position.z+=t;if(j===2||j===3)g.position.x*=1+t*.38;if(j===4)g.position.y+=t*.51}
 if(id===1)g.position.y*=1+t*.79;
 if(id===3&&j===1)g.rotation.x=1.54-t*1.76*u;
 if(id===4){g.position.x*=(1+t*3.1);g.position.y*=1+t*1.6;g.position.z*=1+t*2}
 });
 m.root.scale.setScalar(id===2?.64+.68*t:1);
 const dist=(id===0?6.6:6.2)+1.5*(1-u);
 const az=yaw+1.03*(1-u);
 cam.fov=33-4*(1-u);cam.updateProjectionMatrix();cam.position.set(Math.sin(az)*Math.cos(angle)*dist,Math.sin(angle)*dist,Math.cos(az)*Math.cos(angle)*dist);cam.lookAt(0,0,0);
 if(engine20)engine20.render(scene,cam);else cpu20(canvas,scene,cam)
 };
 const request=()=>{cancelAnimationFrame(raf20);phase=1;raf20=requestAnimationFrame(draw)};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,angle]};
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.013;angle=Math.max(-1.49,Math.min(1.49,drag[3]+(e.clientY-drag[1])*.012));request()};
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 slider.oninput=request;
 ctrl.querySelector('button').onclick=()=>{yaw=.47;angle=.28;slider.value=slider.defaultValue;request()};
 const start=performance.now();
 function tick(t){if(live20!==m)return;phase=glide4(Math.min(1,Math.max(0,t-start)*rate20/810));draw();if(phase<1)raf20=requestAnimationFrame(tick)}
 if(!reduce.matches&&engine20)raf20=requestAnimationFrame(tick);else draw()
}
// Limited software fallback on machines without WebGL. On-demand depth buffer.
function cpu20(canvas,scene,cam){
 const N=canvas.width,c=canvas.getContext('2d'),frame=c.createImageData(N,N),d=frame.data,z=new Float32Array(N*N).fill(Infinity);
 cam.updateMatrixWorld();scene.updateMatrixWorld();
 const vp=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),pos=new THREE.Vector3(),nor=new THREE.Vector3(),sun=new THREE.Vector3(.4,.65,1).normalize();
 scene.traverse(o=>{
 if(!o.isMesh)return;
 const m=new THREE.Matrix4().multiplyMatrices(vp,o.matrixWorld),r=new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
 const g=o.geometry,p=g.attributes.position,h=g.attributes.normal,ii=g.index?.array,b=o.material.color.clone().convertLinearToSRGB(),pts=new Float32Array(4*p.count);
 for(let j=0;j<p.count;j++){
 pos.fromBufferAttribute(p,j).applyMatrix4(m);nor.fromBufferAttribute(h,j).applyMatrix3(r).normalize();
 pts[j*4]=(1+pos.x)*N/2;pts[j*4+1]=(1-pos.y)*N/2;pts[j*4+2]=pos.z;pts[j*4+3]=.36+.69*Math.max(0,nor.dot(sun))+.2*Math.max(0,nor.y)
 }
 for(let j=0;j<(ii?ii.length:p.count);j+=3){
 const a=(ii?ii[j]:j)*4,l=(ii?ii[j+1]:j+1)*4,f=(ii?ii[j+2]:j+2)*4;
 const x=pts[a],y=pts[a+1],ux=pts[l]-x,uy=pts[l+1]-y,vx=pts[f]-x,vy=pts[f+1]-y,den=ux*vy-uy*vx;
 if(den>=-.001)continue;
 const left=Math.max(0,Math.ceil(x+Math.min(0,ux,vx))),right=Math.min(N-1,x+Math.max(0,ux,vx)),bot=Math.min(N-1,y+Math.max(0,uy,vy));
 for(let Y=Math.max(0,Math.ceil(y+Math.min(0,uy,vy)));Y<=bot;Y++)for(let X=left;X<=right;X++){
 const u=((X-x)*vy-(Y-y)*vx)/den,v=(ux*(Y-y)-uy*(X-x))/den,w=1-u-v;
 if(u<0||v<0||w<0)continue;
 const depth=w*pts[a+2]+u*pts[l+2]+v*pts[f+2],k=Y*N+X;if(depth>=z[k])continue;
 z[k]=depth;const s=255*(w*pts[a+3]+u*pts[l+3]+v*pts[f+3]);d[k*4]=b.r*s;d[k*4+1]=b.g*s;d[k*4+2]=b.b*s;d[k*4+3]=255
 }
 }
 });c.putImageData(frame,0,0)
}

// Shared objects are measured in stage units before the camera starts.
// Use one sprite for both sides of a match cut, including on reverse navigation.
const silk='cubic-bezier(.16,1,.3,1)',drift='cubic-bezier(.59,.02,.17,1)';
function pin(el){
 const b=stage.getBoundingClientRect(),r=el.getBoundingClientRect();
 return [(r.left-b.left+r.width/2)/zoom,(r.top-b.top+r.height/2)/zoom,el.offsetWidth?Math.min(r.width,r.height)/zoom:0]
}
function carry(a,b,d){
 const old=[...a.querySelectorAll('[data-p]')].filter(x=>!x.closest('[inert]')&&x.offsetWidth);
 for(const img of b.querySelectorAll('[data-p]')){
 const source=old.find(e=>e.dataset.p===img.dataset.p);
 if(!source||img.closest('[inert]'))continue;
 const [x,y,w]=pin(source),[u,v,size]=pin(img);
 if(w<30||size<30||x<0||x>1920||y<0||y>1080)continue;
 const ghost=make(stage,'img','fly32');ghost.src=img.src;ghost.alt='';ghost.style.width=ghost.style.height='320px';ghost.style.objectFit='contain';
 source.style.visibility=img.style.visibility='hidden';
 const move=anim(ghost,sample4(t=>{
 const q=t*t*(3-2*t),h=Math.sin(q*Math.PI);
 return {transform:T(x+(u-x)*q-160,y+(v-y)*q-160-98*h,(w+(size-w)*q)/320+.18*h)+' perspective(1300px) rotateY('+36*h*d+'deg) rotate('+h*d*12+'deg)'}
 }),795,0,'linear');
 const restore=()=>{ghost.remove();img.style.visibility=source.style.visibility=''};
 ghost.restore=restore;move.oncancel=move.onfinish=restore;return img
 }
}
function makeCloud(root){
 if(!root)return;
 const small=!!root.closest('.track'),n=low20?32:72;
 for(let j=0;j<n;j++){
 const a=2.4*j,r=(small?152:245)+(small?83:105)*((j*29%n)/n),node=make(root,'i');
 const sx=r*(small?1.32:1),sy=r*(small?.84:.92),s=.38+((j*7)%13)/12;
 node.style.transform=T(Math.sin(a)*sx,Math.cos(a)*sy,s);if(j%4===0)node.style.background='#c3aaff'
 }
}
function entrance(root,wait,shared,d){
 if(root.classList.contains('query'))return typeQuery(root,wait);
 if(root.matches('.cover'))return open33(root);
 const items=root.querySelectorAll('header:not([inert]),.feature>.line,.world>.line,article,tr,.plan .feature>.line');
 items.forEach((e,j)=>{
 const pill=!!e.closest('.stack');
 const from=pill?T(0,98*d,.86)+' perspective(1200px) rotateX(-30deg)':T(0,50*d,.97);
 anim(e,[{opacity:0,transform:from},{opacity:1,transform:T(0,-5*d,1.006),offset:.76},{opacity:1,transform:T()}],590,wait+Math.min(j,7)*62,ease)
 });
 root.querySelectorAll('.tile').forEach((tile,i)=>{
 const center=tile.matches('.launch .tile')?4:0,z=Math.abs(i-center);
 const entry=center?T((1-i%3)*170,(1-Math.floor(i/3))*155,.38):T(0,48,.72);
 anim(tile,[{transform:entry+' perspective(1200px) rotateY('+d*34+'deg)',opacity:0},{transform:T(0,-6,1.06),opacity:1,offset:.71},{transform:T(),opacity:1}],610,wait+z*53,ease);
 });
 root.querySelectorAll('article img').forEach((pic,j)=>{
 if(pic!==shared)anim(pic,[{opacity:0,transform:T(0,47,.5)+' rotate(-17deg)'},{opacity:1,transform:T(0,-5,1.08)},{opacity:1,transform:T()}],548,wait+120+j*54,ease)
 });
 for(const [j,p] of [...root.querySelectorAll('.cloud i')].entries())anim(p,[{opacity:0,transform:T(0,0,.02)},{opacity:1,transform:p.style.transform}],760,wait+j*4,silk)
}
function typeQuery(el,wait,joined=false){
 const bar=el.querySelector('.chat');
 if(joined)anim(bar,[{opacity:0},{opacity:1}],137,653);else anim(bar,[{transform:T(30,0,.14)+' rotate(12deg)',opacity:0},{transform:T(0,8,1.02)+' rotate(-1deg)',opacity:1,offset:.73},{transform:T()}],740,wait,ease);
 anim(el.querySelector('header'),[{opacity:0,transform:T(0,44)},{opacity:1,transform:T(),offset:.19},{opacity:0,transform:T(0,-30),offset:.33},{opacity:0,transform:T(0,-30),offset:.91},{opacity:1,transform:T()}],2850,wait+176,'ease-in-out');
 compose37(el,wait)
}
function transition32(old,cur,i,d){
 const n=+old.dataset.scene;
 if((old.matches('.idea39')||cur.matches('.idea39'))&&Math.abs(i-Number(old.dataset.position))===1){
  if(i===14||Number(old.dataset.position)===14)return lattice37(old,cur,d,14);
  if(cur.matches('.idea39')&&old.matches('.idea39'))return exchange39(old,cur,d);
  return carousel37(old,cur,d)
 }
 i=original39(i);
 const key=Math.max(n,i),adjacent=Math.abs(i-n)===1;
 if(!step)print37(cur,adjacent&&[12,14,18,20].includes(key)?530:324);
 if(adjacent&&key===23&&match38(old,cur,d))return;
 if(adjacent&&key===31)return dispatch37(old,cur,d);
 if(adjacent&&[12,14,18,20].includes(key))return lattice37(old,cur,d,key);
 if(adjacent&&[5,6,8,23,28,32].includes(key)){
 if(cur.matches('.case33'))attach33(cur);
 return aperture37(old,cur,d)
 }
 if(adjacent&&[3,4,7,10,13,16,17,19,21,22,24,25,27,33].includes(key))return carousel37(old,cur,d);
 if(Math.abs(i-n)===1&&Math.max(i,n)===30&&ask34(old,cur,d<0))return;
 if((n===0&&i===1)||(n===1&&i===0))return door34(old,cur,d<0);
 if(Math.abs(n-i)===1 && Math.max(n,i)===2 && bot34(old,cur,d))return;
 if(Math.abs(n-i)===1 && [11,15,26].includes(Math.max(n,i)))return rail34(old,cur,d);
 if((n===28&&i===29)||(n===29&&i===28))return displayCut33(old,cur,d<0);
 if(cur.matches('.case33'))attach33(cur);
 if((n===8&&i===9)||(n===9&&i===8))papers33(old,cur,d);
 if(Math.abs(n-i)===1)stream33(old,cur,d,Math.max(n,i));
 const shared=carry(old,cur,d);old.inert=true;
 const anchor=d>0?cur:old;
 const mode=anchor.matches('.query,.plan,.chapter,.benefits')?'dive':anchor.matches('.journey,.pipeline,.quad')?'stack':anchor.matches('.formula,.table,.last')?'lift':'swipe';
 const end=mode==='stack'?T(0,-1080*d):mode==='swipe'?T(-1920*d):T(0,0,d>0?1.27:.79);
 const start=mode==='stack'?T(0,1079*d):mode==='swipe'?T(1919*d):T(0,0,d>0?.81:1.26);
 const slide=mode==='stack'||mode==='swipe';
 const speed=slide?704:780,curve=slide?'cubic-bezier(.72,.02,.23,1)':drift;
 const f=anim(old,[{transform:T()},{transform:end}],speed,0,curve,{fill:'forwards'});
 f.onfinish=()=>old.remove();
 anim(cur,[{transform:start,opacity:slide?1:0},{transform:T(),opacity:1}],speed,0,curve);
 if(!slide){
 anim(old.firstChild,[{opacity:1},{opacity:0}],235,0,'ease-in',{fill:'forwards'});
 anim(cur.firstChild,[{opacity:0},{opacity:1}],370,266);
 }else if(!low20&&mode==='swipe'&&!shared){
 const stripe=make(stage,'div','curtain');stripe.style.background=cur.matches('.mint')?'#54e9be':'#8459fb';stripe.style.width='42px';stripe.style.left='939px';
 const a=anim(stripe,[{transform:T(960*d)},{transform:T(-960*d)}],speed,0,curve);a.onfinish=()=>stripe.remove()
 }
 if(!step)entrance(cur,slide?261:275,shared,d)
}

;// The bundled GLB is a fixed-layout, unindexed, Y-up triangle mesh.
let est33,frame33,angle33=.43,credits33=false,grab33;
function init33(){
 const T=THREE,c=document.createElement('canvas');
 const gl=c.getContext('webgl2',{alpha:true,antialias:true})||c.getContext('webgl',{alpha:true,antialias:true});
 if(!gl)return baked33();
 const renderer=new T.WebGLRenderer({context:gl,canvas:c,alpha:true,antialias:true});
 renderer.setSize(low20?840:1400,low20?672:1120,false);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1.25,.05,135),parts={};
 const raw=Uint8Array.from(atob(estBinary),v=>v.charCodeAt(0)),length=new DataView(raw.buffer).getUint32(12,true),meta=JSON.parse(new TextDecoder().decode(raw.subarray(20,20+length)));
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.78});
 meta.nodes.forEach(({mesh,name})=>{
 const geo=new T.BufferGeometry(),attr=meta.meshes[mesh].primitives[0].attributes;
 for(const [a,b] of [['position','POSITION'],['color','COLOR_0']]){
 const view=meta.bufferViews[meta.accessors[attr[b]].bufferView];
 geo.setAttribute(a,new T.BufferAttribute(new Float32Array(raw.buffer,28+length+view.byteOffset,view.byteLength/4),3))
 }
 geo.computeVertexNormals();parts[name]=new T.Mesh(geo,mat);sc.add(parts[name])
 });
 const light=new T.DirectionalLight(0xfff3dc,2.45);light.position.set(-6,10,7);
 const edge=new T.DirectionalLight(0xffca88,1.1);edge.position.set(6,4,-7);sc.add(edge);
 const rim=new T.DirectionalLight(0xb7efff,.68);rim.position.set(-8,2,-3);sc.add(rim);
 sc.add(light,new T.HemisphereLight(0xfffaff,0xc4c5ef,2.27));
 const flag=parts.flag.geometry.attributes.position,base=flag.array.slice();
 c.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame33);if(c.parentElement)c.parentElement.style.background='';c.remove();est33=baked33()});
 return {c,draw(a,depth=0,t=1,air=1){
 const r=35.3-20.9*depth;
 cam.position.set(Math.sin(a)*r,11-5.87*depth,Math.cos(a)*r);cam.lookAt(0,2.48-.42*depth,1.9*depth);
 const opening=0;
 parts.doorsL.position.x=-1.54*opening;parts.doorsR.position.x=1.54*opening;
 for(let j=2;j<base.length;j+=3)flag.array[j]=base[j]+.076*base[j-2]*Math.sin(base[j-2]*4+t*9);
 flag.needsUpdate=true;
 const p=parts.plane;p.position.set(-12+17*air,6.98+air+1.65*Math.sin(air*Math.PI),8.2-8.2*air);p.rotation.set(.06,-1.1+air*.68,.31*Math.sin(air*6));p.visible=depth<.56;
 renderer.render(sc,cam)
 }}
}
function run33(ms,fn){
 cancelAnimationFrame(frame33);let start;
 const run=stamp=>{start??=stamp;const k=Math.min(1,(stamp-start)/ms);fn(k);if(k<1)frame33=requestAnimationFrame(run)};
 frame33=requestAnimationFrame(run)
}
function attach33(root,orbit=true){
 const view=root.querySelector('.view');if(!view)return;
 try{est33??=init33()}catch{est33=baked33()}
 angle33=root.matches('.case33')?-.42:.43;
 if(!est33)return;
 const {c,draw}=est33;
 if(c.parentElement)c.parentElement.style.background='';
 view.append(c);if(c.tagName==='CANVAS'||c.naturalWidth)view.style.background='none';
 draw(angle33);
 if(orbit&&!reduce.matches)run33(2110,k=>draw(angle33-1.33*(1-k)**2*(1+.64*k),(c.tagName==="CANVAS"?.085:0)*Math.sin(Math.PI*k)**2,k*2,1-(1-k)**2))
}
function open33(el){
 const hero=el.querySelector('.island');
 attach33(el);
 anim(hero,[{opacity:0,transform:T(-295,45,.51)},{opacity:1,transform:T(-96,0,1.05),offset:.59},{opacity:1,transform:T()}],1480,0,silk);
 el.querySelectorAll('.title,.sub,.tile').forEach((obj,i)=>anim(obj,[{opacity:0,transform:T(0,69,i>1?.33:.95)+' perspective(1200px) rotateY(-18deg)'},{opacity:1,transform:T(0,-3,i>1?1.055:1),offset:.78},{opacity:1,transform:T()}],664,390+i*115,silk))
}
function end33(){
 clean();credits33=true;const end=make(scene,'div','credits33');end.innerHTML='<div class="island"><div class="view"></div></div>';
 attach33(end,false);if(reduce.matches)return;
 anim(end,[{opacity:0,transform:T(0,0,1.4)},{opacity:1,transform:T()}],700,0,drift);
 if(est33)run33(2310,k=>{let u=1-(1-k)**3;est33.draw(.43*u,.97*(1-u),k*3,u)})
}
function stream33(old,cur,d,number){
 const path=number===12||number===18||number===20||number===22||number===25||number===26;
 if(!path||low20)return;
 const b=stage.getBoundingClientRect();
 const locate=(root,f)=>{const a=[...root.querySelectorAll('article,.cloud,.tile')].filter(x=>!x.closest('[inert]'));if(!a.length)return f;return a.map(x=>{let r=x.getBoundingClientRect();return [(r.left+r.width/2-b.left)/zoom,(r.top+r.height/2-b.top)/zoom]})};
 const A=locate(old,[[960,540]]),B=locate(cur,[[960,540]]);
 for(let j=0;j<32;j++){
 const [x,y]=A[j%A.length],[u,v]=B[(j*7)%B.length],n=make(stage,'i','grain33');
 n.style.background=['#8353ff','#00c1ac','#62edda','#ff994c'][j%4];
 const a=anim(n,sample4(t=>{const h=Math.sin(t*Math.PI),f=t*t*(3-2*t);return {transform:T(x+(u-x)*f+Math.cos(j*2.4)*h*238,y+(v-y)*f+Math.sin(j*2.4)*h*235,h*(.65+j%4*.38)),opacity:h*.94}},16),585,j*5,'linear');
 a.onfinish=()=>n.remove()
 }
}
// Low-power path uses the same Blender camera positions, not a flat skew.
function baked33(){
 const c=new Image();c.alt='';c.draggable=false;c.className='turn33';
 let last=-1;
 c.onload=()=>{if(c.parentElement)c.parentElement.style.background='none'};
 return {c,draw(a,depth=0){
 const index=depth>.015625?47+Math.round(32*depth):(Math.round(a*24/Math.PI)%48+48)%48;
 if(last===index||!turns33[index])return;
 last=index;c.src=turns33[index]
 }}
}
function papers33(old,cur,d){
 const from=d>0?old:cur,to=d>0?cur:old;
 const [sx,sy]=pin(from.querySelector('[data-p="3"]'));
 const list=[...to.querySelectorAll('article')];
 list.forEach((e,i)=>{
 if(e.inert)return;
 const [x,y]=pin(e),paper=make(stage,'div','sheet33');
 const f=[{transform:T(sx-90,sy-60,.4)+' rotate(-18deg)',opacity:0},{transform:T(sx-90,sy-146,1)+' rotate(-6deg)',opacity:1,offset:.21},{transform:T(x-90,y-60,1.2)+' rotate(5deg)',opacity:1,offset:.74},{transform:T(x-90,y-60,.6),opacity:0}];
 if(d<0){f.reverse();f[1].offset=.26;f[2].offset=.79}
 const a=anim(paper,f,660,i*57,drift);a.onfinish=()=>paper.remove()
 })
}
// Grow the comparison directly out of the laptop display.
function displayCut33(old,cur,reverse){
 const desktop=reverse?old:cur,host=reverse?cur:old;
 if(reverse)attach33(host,false);
 const icon=host.querySelector('.tile'),[x,y]=pin(icon);
 old.inert=true;desktop.style.zIndex='2';desktop.classList.add('bezel33');
 const tilt=' perspective(2300px) rotateY(-27deg) rotateX(9deg) rotateZ(-7deg)';
 const frames=[{transform:T(x-965,y-571,.061)+tilt,opacity:0},
 {transform:T((x-960)*.87,(y-540)*.86,.16)+tilt,opacity:1,offset:.2},
 {transform:T(0,0,.92)+' perspective(2300px) rotateY(4deg) rotateX(0deg) rotateZ(0deg)',opacity:1,offset:.71},
 {transform:T(),opacity:1}];
 if(reverse){frames.reverse();frames[1].offset=.29;frames[2].offset=.8}
 const a=anim(desktop,frames,841,0,'cubic-bezier(.5,.02,.2,1)');
 const k=[{transform:T(),opacity:1},{transform:T(-102,-51,1.2),opacity:0}];
 anim(host.firstChild,reverse?k.reverse():k,600,reverse?178:132,drift,{fill:'both'});
 a.onfinish=()=>{desktop.classList.remove('bezel33');old.remove()};
 if(!reverse&&!step)entrance(cur,131,null,1)
}

const films34=["assets/videos/entrance.mp4", "assets/videos/exit.mp4"],still34="assets/images/104.webp";function addLab35(root,index){
 const assets=modules35[index];if(!assets)return;
 root.classList.add('lab35','lab'+index);
 const icon=root.querySelector('.tile'),slot=icon.closest('.cloud')||icon;
 const frame=document.createElement('div');frame.className='specimen35';
 frame.style.backgroundImage='url('+assets[0]+')';
 slot.replaceWith(frame);
 frame.append(icon);
 frame.setAttribute('role','button');frame.tabIndex=0;
 frame.ariaLabel='Rejouer la séquence 3D';
 frame.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();startLab35(root,0)}}
}
function startLab35(root,delay){
 const frame=root.querySelector('.specimen35');if(!frame||reduce.matches)return;
 stopLab35(root);
 const v=make(frame,'video');v.muted=true;v.playsInline=true;v.preload='auto';v.setAttribute('playsinline','');
 v.src=modules35[Number(root.dataset.scene)+1][1];
 const start=()=>{if(!root.isConnected||root!==scene||!v.isConnected)return;
 v.play().then(()=>{if(v.isConnected)anim(v,[{opacity:0},{opacity:1}],124)}).catch(()=>v.remove())};
 if(delay){
 frame.job=setTimeout(start,delay);
 anim(frame,[{transform:T(0,74,.82)+' perspective(1400px) rotateX(-11deg) rotateY(26deg)',opacity:0},{transform:T(0,-5,1.022),opacity:1,offset:.77},{transform:T(),opacity:1}],682,delay-180,silk)
 }else start()
}
function stopLab35(root){
 const f=root?.querySelector('.specimen35');if(!f)return;
 clearTimeout(f.job);const v=f.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}
}

// Camera cue sheet. The room pass is baked by Blender, all slide content remains live.
const deskPlayers=films34.map(src=>{
 const v=document.createElement('video');v.muted=v.defaultMuted=v.playsInline=true;
 v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.preload='auto';v.src=src;v.load();return v
});
function grid34(plan,back){
 const panel=plan.querySelector('.launch'),text=plan.querySelector('.feature'),b=stage.getBoundingClientRect(),r=panel.getBoundingClientRect();
 const dx=960-(r.left+r.width*.5-b.left)/zoom,dy=540-(r.top+r.height*.5-b.top)/zoom;
 const align=T(dx,dy,1.43),wide=T(dx-23,dy,1.54)+' perspective(1800px) rotateY(-8deg)',rest=T();
 const grid=[{transform:align},{transform:wide,offset:.23},{transform:rest}];
 if(back){grid.reverse();grid[1].offset=.77}
 anim(panel,grid,710,0,back?cut:drift,{fill:'both'});
 panel.querySelectorAll('.tile').forEach((tile,i)=>{
 const k=Math.abs(i-4);
 const f=[{transform:T()},{transform:T(0,-15,.86)+' perspective(870px) rotateY('+(i%3-1)*24+'deg)'},{transform:T()}];
 anim(tile,back?f.reverse():f,501,back?60+k*16:105+k*21,drift)
 });
 text.querySelectorAll('header,.line:not(header .line)').forEach((item,j)=>{
 const k=[{opacity:0,transform:T(-84,23,.98)},{opacity:1,transform:T()}];
 anim(item,back?k.reverse():k,back?286:502,back?j*29:320+j*59,silk,{fill:'both'})
 })
}
// The first movie frame is the same door as the end of the campus move.
// Let the media clock release the live slide only after the last frame.
function film36(back,delay,covered,done){
 const layer=make(stage,'div','deskPass'),v=deskPlayers[+back];
 layer.style.backgroundImage='url('+(back?screen36:arch35)+')';
 let cancelled=false,settled=false,substitute=false;
 const timers=[];
 const later=(f,d)=>timers.push(setTimeout(()=>{if(!cancelled&&layer.isConnected)f()},d));
 layer.append(v);v.style.opacity='0';
 layer.restore=()=>{
  cancelled=true;timers.forEach(clearTimeout);
  if(v.parentElement===layer){v.onplaying=v.onended=v.onerror=null;v.pause();v.remove()}
  layer.remove()
 };
 function release(){
  if(cancelled||settled||!layer.isConnected)return;
  settled=true;done();
  const fade=anim(layer,[{opacity:1},{opacity:0}],168,0,'linear',{fill:'forwards'});
  fade.onfinish=layer.restore;later(layer.restore,280)
 }
 function fallback(){
  if(cancelled||settled||substitute||v.parentElement!==layer)return;substitute=true;v.pause();
  v.style.opacity='0';
  const sequence=back?[screen36,still34,arcade36,arch35]:[arch35,arcade36,still34,screen36];
  sequence.forEach((url,i)=>later(()=>{
   const still=make(layer,'div','still36');still.style.backgroundImage='url('+url+')';
   anim(still,[{opacity:0,transform:T(0,0,back?1.11:1)},{opacity:1,transform:T(0,0,back?1:1.11)}],640)
  },i*690));
  later(release,2830)
 }
 const f=anim(layer,[{opacity:0},{opacity:1}],back?154:115,delay,'linear');
 later(()=>{
  covered();
  v.onplaying=()=>v.style.opacity='1';
  v.onended=release;v.onerror=fallback;
  v.currentTime=0;
  v.play().catch(fallback);
  later(()=>{if(v.currentTime===0&&!v.ended)fallback()},1300);
  later(release,10300)
 },delay+(back?140:106));
 return layer
}
function approach36(root,reverse,ms=1100){
 const hero=root.querySelector('.island'),x=960-hero.offsetLeft-hero.offsetWidth/2,y=540-hero.offsetTop-hero.offsetHeight/2;
 const pose=p=>{
 const q=Math.min(1,p*1.39);const u=q*q*(3-2*q);
 const z=p*p*(3-2*p);
 return {transform:T(x*u,y*u,1+(1920/hero.offsetWidth-1)*z)}
 };
 anim(hero,sample4(k=>pose(reverse?1-k:k),48),ms,0,'linear',{fill:'both'});
 const a=Math.atan2(Math.sin(angle33),Math.cos(angle33));
 if(est33&&hero.contains(est33.c)){
  const move=k=>{
   const p=reverse?1-k:k,t=Math.max(0,(p-.33)/.67);
   est33.draw(a*(1-Math.min(1,p/.33)**2*(3-2*Math.min(1,p/.33))),t*t*(2.55-1.55*t),p*1.83)
  };
  move(0);run33(ms,move)
 }
 for(const obj of root.querySelectorAll('header,.tile')){
  const f=[{opacity:1,transform:T()},{opacity:0,transform:T(-45,0,.94)}];
  anim(obj,reverse?f.reverse():f,300,reverse?ms-310:0,'ease',{fill:'both'})
 }
}
function door34(old,cur,back){
 old.inert=true;
 // Cancelled animations expose the destination immediately, even on a fast double tap.
 const hidden=anim(cur,[{opacity:0},{opacity:0}],20000,0,'linear',{fill:'both'});
 if(back){
  attach33(cur,false);grid34(old,true);
  film36(true,583,()=>{old.remove()},()=>{hidden.cancel();approach36(cur,true)})
 }else{
  approach36(old,false);
  film36(false,1000,()=>{old.remove()},()=>{hidden.cancel();grid34(cur,false)})
 }
}
function deskEnd34(){
 if(reduce.matches){end33();return}
 clean();credits33=true;
 const holder=make(scene,'div','credits33');
 holder.innerHTML='<div class="island"><div class="view"></div></div>';
 holder.style.opacity=0;attach33(holder,false);
 film36(true,0,()=>{},()=>{holder.style.opacity=1;approach36(holder,true,1950)})
}
// Card by card lateral hand-off. Account for the presenter's current zoom.
function rail34(old,cur,d){
 old.inert=true;
 const out=old.querySelectorAll('article:not([inert])'),inside=cur.querySelectorAll('article:not([inert])');
 const a=anim(old,[{opacity:1},{opacity:0}],358,315,'linear',{fill:'forwards'});a.onfinish=()=>old.remove();
 anim(cur,[{opacity:0},{opacity:1}],326,247,'linear');
 for(const [root,list,incoming] of [[old,out,false],[cur,inside,true]]){
 const label=root.querySelector('header:not([inert])');
 if(label){const f=[{opacity:0,transform:T(0,-62)},{opacity:1,transform:T()}];anim(label,incoming?f:f.reverse(),320,incoming?361:0,silk,{fill:'both'})}
 list.forEach((e,j)=>{
 const i=d>0?j:list.length-1-j;
 const u=d*(incoming?1:-1);
 const far=T(978*u,74,.69)+' perspective(1720px) rotateY('+(-42*u)+'deg) rotateZ('+(4*u)+'deg)';
 const near=T()+' perspective(1720px) rotateY(0deg) rotateZ(0deg)';
 const f=[{opacity:0,transform:far},{opacity:1,transform:near}];
 anim(e,incoming?f:f.reverse(),incoming?580:433,(incoming?221:0)+i*61,incoming?silk:'cubic-bezier(.61,.03,.88,.42)',{fill:'both'})
 })
 }
}
function bot34(old,cur,d){
 const entry=d===1,plan=entry?old:cur,chapter=entry?cur:old;
 const robot=plan.querySelector('[data-p="4"]'),target=chapter.querySelector('[data-p="4"]');
 if(!robot||!target)return false;
 carry(old,cur,d);old.inert=true;
 plan.querySelectorAll('.tile').forEach((tile,j)=>{
 const f=[{transform:T(),opacity:1},{transform:T((j%3-2)*230,(Math.floor(j/3)-1)*236,.65),opacity:0}];
 anim(tile,entry?f:f.reverse(),414,(entry?0:247)+Math.abs(j-5)*38,drift,{fill:'both'})
 });
 const opacity=[{opacity:1},{opacity:0}];
 anim(plan.querySelector('.feature'),entry?opacity:[...opacity].reverse(),315,entry?0:382,'ease',{fill:'both'});
 const f=[{opacity:0,transform:T(0,0,.93)},{opacity:1,transform:T()}];
 anim(chapter.querySelector('.feature'),entry?f:[...f].reverse(),480,entry?315:0,silk,{fill:'both'});
 const t=[{opacity:0,transform:T(0,0,.24)+' rotate(-23deg)'},{opacity:1,transform:T()}];
 anim(chapter.querySelector('.tile'),entry?t:t.reverse(),517,entry?265:0,drift,{fill:'both'});
 const a=anim(cur,[{opacity:0},{opacity:1}],385,180,'ease-in-out');
 a.onfinish=()=>old.remove();return true
}
// Line up the outgoing AI card with the incoming query field.
function ask34(old,cur,back){
 const chatScene=back?old:cur,list=back?cur:old,bar=chatScene.querySelector('.chat');
 const card=[...list.querySelectorAll('article:not([inert])')].pop();
 if(!card)return false;
 const [x,y]=pin(card),[u,v]=pin(bar),a=card.getBoundingClientRect(),b=bar.getBoundingClientRect();
 old.inert=true;
 const ghost=make(stage,'div','shape34');ghost.style.width=bar.offsetWidth+'px';ghost.style.height=bar.offsetHeight+'px';
 const begin=T(x-bar.offsetWidth/2,y-bar.offsetHeight/2)+' scale('+a.width/b.width+','+a.height/b.height+')';
 const end=T(u-bar.offsetWidth/2,v-bar.offsetHeight/2);
 const arc=[{transform:begin,opacity:0},{transform:begin,opacity:1,offset:.2},{transform:T(126,438,.79)+' perspective(1400px) rotateY(24deg) rotateZ(11deg)',opacity:1,offset:.53},{transform:end,opacity:1,offset:.84},{transform:end,opacity:0}];
 if(back){arc.reverse();arc[1].offset=.16;arc[2].offset=.47;arc[3].offset=.8}
 ghost.style.opacity='0';const m=anim(ghost,arc,830,0,'cubic-bezier(.42,.02,.18,1)');m.onfinish=()=>ghost.remove();
 const f=anim(old,[{opacity:1},{opacity:0}],286,119,'ease-in',{fill:'forwards'});f.onfinish=()=>old.remove();
 anim(cur,[{opacity:0},{opacity:1}],335,229,'ease-out');
 if(!back)typeQuery(cur,245,true);
 else if(!step)entrance(cur,339,null,-1);
 return true
}

// Each cue runs on a finite compositor timeline. Auxiliary layers belong to the stage.
const smooth37=t=>t*t*(3-2*t),mix37=(a,b,t)=>a+(b-a)*t;
function layer37(css=''){
 const l=make(stage,'div');
 l.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:33;overflow:hidden;'+css;
 return l
}
function expire37(l,end){
 const done=()=>l.remove();
 const a=anim(l,[{opacity:1},{opacity:1}],end,0,'linear');
 a.onfinish=done;setTimeout(done,end+280)
}
function disc37(root,size,color){
 const p=make(root,'i');p.style.cssText='position:absolute;border-radius:50%;width:'+size+'px;height:'+size+'px;top:'+(-size/2)+'px;left:'+(-size/2)+'px;background:'+color;return p
}
function ink37(root){
 return root.matches('.mint')?'#42e7bc':'#936cff'
}
// Mask the title as a single block without changing word spacing or wrapping.
function print37(root,delay){
 const title=root.querySelector('.title');if(!title||root.matches('.cover,.plan,.query')||step)return;
 const words=[],walk=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
 for(let n; n=walk.nextNode();)for(const m of n.data.matchAll(/\S+/gu)){
 const r=new Range();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
 const b=r.getBoundingClientRect();words.push([b.top,b.bottom])
 }
 // Use text masks only after layout, before the camera transform.
 const rect=title.getBoundingClientRect(),lines=[];
 for(const [top,bottom] of words){
 const y=((top+bottom)/2-rect.top)/zoom;
 if(!lines.length||y-lines.at(-1)>22)lines.push(y)
 }
 if(!lines.length||lines.length>6)return;
 const h=title.offsetHeight,wrap=make(title,'span');
 wrap.style.cssText='display:block;overflow:hidden;margin:-7px 0;padding:7px 0';
 while(title.firstChild!==wrap)wrap.append(title.firstChild);
 const inside=make(wrap,'span');inside.style.display='block';inside.style.textWrap='balance';
 while(wrap.firstChild!==inside)inside.append(wrap.firstChild);
 anim(inside,[{transform:T(0,Math.min(h+15,142)),opacity:0},{transform:T(0,-3),opacity:1,offset:.81},{transform:T(),opacity:1}],525,delay,silk);
 const em=title.querySelector('em');
 if(em){
 const mark=make(em,'span');mark.style.cssText='position:absolute;left:0;right:0;bottom:4%;height:.071em;background:currentColor;transform-origin:0 50%;border-radius:18px;opacity:0';
 em.style.position='relative';
 if(em.getClientRects().length===1)anim(mark,[{transform:'scaleX(0)',opacity:0},{transform:'scaleX(1)',opacity:.9,offset:.55},{transform:'translateX(100%) scaleX(0)',opacity:0}],640,delay+190,'ease-in-out')
 }
}
// A solid colour grows from the last object. The new composition opens from its centre.
function aperture37(old,cur,d){
 const from=old.querySelector('article:not([inert]) img,.tile img,em')||old;
 const [x,y]=pin(from),l=layer37(),col=ink37(d>0?cur:old);
 const px=Math.min(1780,Math.max(140,x)),py=Math.min(940,Math.max(140,y));
 for(const [j,c] of [col,cur.matches('.dark')?'#101018':'#fafafd'].entries()){
 const p=disc37(l,240,c);
 anim(p,[{transform:T(px,py,0)},{transform:T(960,540,10),offset:.51},{transform:T(960-1410*d,540,2.9)}],703,65*j,'cubic-bezier(.66,0,.28,1)',{fill:'both'})
 }
 anim(l,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],759,0,'linear');
 expire37(l,766);
 anim(cur,[{opacity:0},{opacity:1}],68,335);
 anim(old.firstChild,[{opacity:1,transform:old.firstChild.style.transform||T()},{opacity:0,transform:T(-90*d,0,.87)}],319,0,'ease-in',{fill:'forwards'});
 if(!step)entrance(cur,427,null,d);
}
// Vector dots travel from real card centres into a rotating 3D lattice, then resolve to the destination.
function lattice37(old,cur,d,key){
 const l=layer37(),count=low20?27:64,side=low20?3:4;
 const anchors=root=>[...root.querySelectorAll('article:not([inert]),.specimen35,.tile,tr:not([inert])')].map(pin).filter(([x,y])=>x>0&&x<1920&&y>0&&y<1080);
 const a=anchors(old),b=anchors(cur);if(!a.length)a.push([960,540]);if(!b.length)b.push([960,540]);
 const points=[];
 for(let j=0;j<count;j++){
 let u=j%side-(side-1)/2,v=Math.floor(j/side)%side-(side-1)/2,w=Math.floor(j/(side*side))-(side-1)/2;
 // Embedding sphere, coordinates, storage tiers and nearest-neighbour spiral.
 if(key===12){
   const a=j*2.39996323,h=(j+.5)*2/count-1,r=Math.sqrt(1-h*h);
   u=2.12*r*Math.cos(a);w=2.12*r*Math.sin(a);v=h*2.12
 }else if(key===18){
   const a=j*2*Math.PI/(side*side);u=1.97*Math.cos(a);w=1.97*Math.sin(a);v=(Math.floor(j/(side*side))-(side-1)/2)*1.04
 }else if(key===20){
   const a=j*5.7*Math.PI/count;u=2.05*Math.cos(a);v=(j/count-.5)*3.92;w=2.05*Math.sin(a)
 }
 const c=[ink37(cur),'#8252ff','#ff9c54','#31d5bc'][(j+Math.floor(j/side))%4];
 const p=disc37(l,40,'radial-gradient(circle at 30% 22%,#fff,'+c+' 31%,'+c+' 52%,#24224a 108%)');
 p.style.opacity='0';const A=a[j%a.length],B=b[(j*7)%b.length];
 const frames=sample4(t=>{
 const q=d>0?t:1-t,angle=q*2.7+.3,tilt=.49-.76*q;
 const x=u*Math.cos(angle)+w*Math.sin(angle),z=w*Math.cos(angle)-u*Math.sin(angle);
 const y=v*Math.cos(tilt)-z*Math.sin(tilt),depth=z*Math.cos(tilt)+v*Math.sin(tilt);
 const f=1/(1-depth*.145),span=low20?179:134;
 const enter=smooth37(Math.min(1,t/.41)),leave=smooth37(Math.max(0,(t-.55)/.45));
 const px=mix37(mix37(A[0],960+span*x*f,enter),B[0],leave);
 const py=mix37(mix37(A[1],540+span*y*f,enter),B[1],leave);
 return {transform:T(px,py,f*(.83+.21*Math.cos(j))*(enter-leave)),opacity:Math.min(1,(enter-leave)*1.45)}
 },24);
 points.push([p,frames,j])
 }
 points.forEach(([p,frames,j])=>anim(p,frames,786,(j%5)*13,'linear'));
 expire37(l,855);
 anim(old.firstChild,[{opacity:1},{opacity:0}],281,0,'ease-in',{fill:'forwards'});
 anim(cur,[{opacity:0},{opacity:1}],340,0,'ease-in');
 anim(cur.firstChild,[{opacity:0},{opacity:1}],312,502);
 if(!step)entrance(cur,495,null,d)
}
// Product shot. Every face has its own depth, yaw, pivot and time of arrival.
function carousel37(old,cur,d){
 const shared=carry(old,cur,d);
 for(const [root,enter] of [[old,false],[cur,true]]){
 const cards=[...root.querySelectorAll('article:not([inert]),.feature:not([inert]),.world>header:not([inert]),.world>.line:not([inert]),.world>.tile:not([inert])')];
 if(!cards.length)cards.push(root.firstChild);
 cards.forEach((e,j)=>{
 const [x,y]=pin(e),sign=enter?d:-d;
 const shift=sign*(1180+Math.abs(960-x)*.42),angle=-sign*(38+j%3*7);
 const distance=315+(j%3)*115;
 const frames=sample4(t=>{
 const u=enter?1-t:t;
 const k=smooth37(Math.min(1,u*1.07));
 const h=Math.sin(Math.PI*u);
 return {transform:'perspective(1760px) translate3d('+(shift*k)+'px,'+((540-y)*k*.46-58*h)+'px,'+(-distance*k+92*h)+'px) rotateY('+(angle*k)+'deg) rotateX('+(h*6)+'deg) rotateZ('+(sign*3*h)+'deg)',opacity:1-smooth37(Math.max(0,(u-.45)/.55))}
 },18);
 anim(e,frames,enter?595:460,(enter?198:0)+Math.min(j,4)*28,'linear',{fill:enter?'backwards':'forwards'});
 const icon=e.querySelector('img');
 if(icon&&icon!==shared)anim(icon,[{transform:T()},{transform:'perspective(900px) translate3d('+(-sign*68)+'px,-33px,90px) rotateY('+(-sign*22)+'deg)'},{transform:T()}],enter?610:430,enter?239:0,drift)
 })
 }
 anim(cur,[{opacity:0},{opacity:1}],239,159,'linear')
}
// Send button becomes an orbit, then four separate response rows.
function dispatch37(old,cur,d){
 const q=d>0?old:cur,stack=d>0?cur:old;
 const [x,y]=pin(q.querySelector('.send')),rows=[...stack.querySelectorAll('article')];
 const l=layer37(),list=rows.map(pin);
 if(d>0)trace37(l,list);
 const timing=frames=>d>0?frames:frames.slice().reverse();
 for(let j=0;j<12;j++){
 const p=disc37(l,22,j%3===0?'#fff':'#55efc4'),[u,v]=list[j%4];p.style.opacity='0';
 const frames=sample4(t=>{
 const a=j*Math.PI/6+t*6.1,r=67*Math.sin(Math.PI*t),s=smooth37(Math.min(1,t/.39)),e=smooth37(Math.max(0,(t-.5)/.5));
 return {transform:T(mix37(mix37(x,960,s),u-600,e)+r*Math.cos(a),mix37(mix37(y,540,s),v,e)+r*Math.sin(a),Math.sin(t*Math.PI)*(.48+(j%6)*.13)),opacity:Math.min(1,t*7,(1-t)*6)}
 });
 anim(p,timing(frames),811,0,'linear',{fill:'both'})
 }
 expire37(l,d>0?2020:830);
 anim(cur,[{opacity:0},{opacity:1}],219,132);
 anim(q.firstChild,timing(sample4(t=>({transform:T(-478*t,-104*t,1+.16*t),opacity:1-t}))),350,d>0?0:472,'ease-in-out',{fill:'both'});
 rows.forEach((row,j)=>{
 const f=[{transform:T(0,80,.73)+' perspective(1400px) rotateX(-42deg)',opacity:0},{transform:T(0,-5,1.012),opacity:1},{transform:T(),opacity:1}];
 anim(row,timing(f),481,d>0?439+j*64:(3-j)*51,d>0?silk:'ease-in',{fill:'both'})
 })
}
// The camera moves out along a shallow arc before it tracks into the next paragraph.
function track37(before,dest,target,dir){
 const decode=s=>{const m=new DOMMatrix(s);return [m.m41,m.m42,m.a]};
 const [ax,ay,az]=decode(before),[bx,by,bz]=decode(dest);
 const distance=Math.hypot(ax-bx,ay-by);
 const travel=sample4(t=>{
 const q=smooth37(t),wave=Math.sin(q*Math.PI);
 const z=mix37(az,bz,q)-wave*Math.min(.20,distance/5600);
 const x=mix37((960-ax)/az,(960-bx)/bz,q),y=mix37((540-ay)/az,(540-by)/bz,q);
 return {transform:T(960-x*z,540-y*z-35*wave,z)+' translate(960px,540px) perspective(2500px) rotateY('+(dir*wave*3.6)+'deg) rotateX('+(-wave*1.8)+'deg) translate(-960px,-540px)'}
 },30);
 anim(world,travel,704,0,'linear');
 const icon=target?.querySelector('img');
 if(icon)anim(icon,[{transform:'perspective(900px) translateZ(-65px) rotateY(-35deg)'},{transform:'perspective(900px) translateZ(68px) rotateY(9deg)',offset:.54},{transform:T()}],522,305,silk);
 if(!target)return;
 if(target.matches('tr'))target.querySelectorAll('td.hot').forEach((cell,j)=>anim(cell,[{transform:T(0,0,.82),opacity:.5},{transform:T(0,-3,1.04),opacity:1},{transform:T()}],490,355+66*j,silk));
 const lines=target.querySelectorAll('.line');
 lines.forEach((line,j)=>anim(line,[{opacity:0,transform:T(0,21)},{opacity:1,transform:T()}],388,259+Math.min(j,5)*50,silk));
}
// Follow the typed line, land on the send affordance, and restore a readable wide shot.
function compose37(root,wait){
 const bar=root.querySelector('.chat'),arrow=bar.querySelector('.send'),line=bar.querySelector('.line'),pointer=root.querySelector('.pointer');
 const w=root.firstChild;
 const offset=e=>{let x=0,y=0;while(e&&e!==w){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return [x,y]};
 const [ax,ay]=offset(arrow),sx=ax+59,sy=ay+59;
 const t=line.textContent;line.replaceChildren();
 const nodes=Array.from(t,c=>{const s=make(line,'span');s.textContent=c;s.style.display='inline-block';return s});
 const delay=wait+498;
 const offsets=nodes.map(n=>n.offsetLeft-nodes[0].offsetLeft);
 const cursor=make(bar,'i');cursor.style.cssText='position:absolute;top:50%;left:55px;margin-top:-28px;height:56px;width:4px;background:#60efca;opacity:0';
 anim(cursor,offsets.map((x,i)=>({transform:T(x),opacity:i===offsets.length-1?0:1})),1080,delay,'linear');
 nodes.forEach((s,i)=>anim(s,[{opacity:0,transform:T(0,7)},{opacity:1,transform:T()}],72,delay+1060*i/nodes.length,'linear'));
 const cam=(x,y,k)=>T(960-k*x,540-k*y,k);
 anim(w,[{transform:T()},{transform:cam(658,sy,1.44),offset:.21},{transform:cam(1270,sy,1.43),offset:.55},{transform:cam(sx-63,sy,2.16),offset:.69},{transform:cam(sx-63,sy,2.16),offset:.81},{transform:T()}],2260,delay-40,'ease-in-out');
 pointer.style.left=sx+'px';pointer.style.top=sy+'px';pointer.style.background='#56f0c7';
 anim(pointer,[{opacity:0,transform:T(107,125,.56)},{opacity:1,transform:T(3,10,.68),offset:.48},{opacity:1,transform:T(1,4,.5),offset:.64},{opacity:0,transform:T(45,61,.74)}],678,delay+1280,'ease-in-out');
 anim(arrow,[{transform:T()},{transform:T(0,0,.81)},{transform:T(0,0,1.045)},{transform:T()}],300,delay+1585);
 const ring=disc37(bar,110,'transparent');ring.style.cssText+=';left:'+arrow.offsetLeft+'px;top:'+arrow.offsetTop+'px;border:3px solid #60efca;opacity:0;pointer-events:none';
 anim(ring,[{transform:T(0,0,.8),opacity:1},{transform:T(0,0,1.86),opacity:0}],430,delay+1690)
}
// A short optional motion reel, using only existing course scenes.
function reel37(){
 stopPreview();show(4,0,true);
 const shots=[[5,2260],[6,2600],[8,3250],[9,1490],[11,1460],[12,3210],[13,3620],[14,6500],[15,3900],[16,3700],[17,3650],...[ [15,1550],[16,1450],[17,1330],[18,3100],[19,1460],[20,3100],[21,1610],[22,3310],[23,2190],[24,1780],[27,3280],[28,1950],[29,1560],[30,3970],[31,2350],[32,1650],[33,2300]].map(([n,t])=>[n+3,t])];
 const tick=()=>{if(!shots.length){stopPreview();return}const [i,hold]=shots.shift();show(i);const film=scene.querySelector(".specimen35 video");const resume=()=>{if(film&&film.isConnected&&!film.ended&&!film.error&&!film.paused&&performance.now()-start<hold+1800){auto=setTimeout(resume,100);return}tick()};const start=performance.now();auto=setTimeout(resume,hold)};
 play.classList.add('on');auto=setTimeout(tick,920)
}
// A drawn path in the left gutter shows the order in which the four responses arrive.
function trace37(layer,rows){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 1920 1080');layer.append(svg);
 const line=document.createElementNS(ns,'path');
 let path='M105 '+rows[0][1];
 for(let i=1;i<rows.length;i++){
 const a=rows[i-1][1],b=rows[i][1],h=(a+b)/2,x=i%2?150:105;
 path+=' C'+(i%2?105:150)+' '+h+' '+x+' '+h+' '+x+' '+b
 }
 line.setAttribute('d',path);line.setAttribute('fill','none');line.setAttribute('stroke','#65ebc5');
 line.setAttribute('stroke-width','5');line.setAttribute('stroke-linecap','round');
 const length=1200;line.style.strokeDasharray=length;svg.append(line);
 anim(line,[{strokeDashoffset:length+''},{strokeDashoffset:'0'}],1090,679,'linear',{fill:'both'});
 rows.forEach(([,y],i)=>{
 const p=disc37(layer,25,'#66f4d0');p.style.boxShadow='0 0 0 8px #65ebc532';
 const x=i%2?150:105;
 anim(p,[{transform:T(x,y,0)},{transform:T(x,y,1.35)},{transform:T(x,y,1)}],277,641+178*i,silk,{fill:'both'})
 });
 anim(layer,[{opacity:1},{opacity:0}],317,1610,'ease-out',{fill:'forwards'})
}

// Data strips and a path derived from the actual centre of each pipeline stage.
function prepare38(root){
 if(root.matches('.benefits'))make(make(root.firstChild,'div','campus38'),'div');
 if(root.matches('.table'))for(const td of root.querySelectorAll('td:not(:first-child)')){
  const value=Number(td.textContent);if(!Number.isFinite(value))continue;
  const bar=make(td,'i','meter38');bar.style.width=value*78+'%';bar.setAttribute('aria-hidden','true')
 }
}
function route38(root){
 if(!root.matches('.flow38'))return;
 const grid=root.querySelector('.grid'),cards=[...grid.children],ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','trace38');svg.setAttribute('viewBox','0 0 65 '+grid.offsetHeight);svg.setAttribute('aria-hidden','true');
 const ys=cards.map(c=>c.offsetTop+c.offsetHeight/2),xs=[17,46,17,46];
 let d='M17 '+ys[0];
 for(let i=1;i<ys.length;i++){
  const y=(ys[i-1]+ys[i])/2;d+=' C'+xs[i-1]+' '+y+' '+xs[i]+' '+y+' '+xs[i]+' '+ys[i]
 }
 const path=document.createElementNS(ns,'path');path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke','var(--accent)');path.setAttribute('stroke-width','4');path.setAttribute('pathLength','1');path.style.strokeDasharray='1';svg.append(path);
 ys.forEach((y,i)=>{const dot=document.createElementNS(ns,'circle');dot.setAttribute('cx',xs[i]);dot.setAttribute('cy',y);dot.setAttribute('r',11);dot.setAttribute('fill','var(--accent)');dot.style.transformBox='fill-box';dot.style.transformOrigin='center';svg.append(dot)});
 grid.append(svg)
}
function reveal38(root){
 if(step||reduce.matches)return;
 if(root.matches('.benefits')){
  const quote=root.querySelector('.quote'),label=quote.querySelector('b');
  if(label)anim(label,[{opacity:0},{opacity:1}],410,590);
 }
 const route=root.querySelector('.trace38');
 if(route){
  anim(route.querySelector('path'),[{strokeDashoffset:'1'},{strokeDashoffset:'0'}],926,516,'linear');
  route.querySelectorAll('circle').forEach((dot,i)=>anim(dot,[{transform:'scale(0)'},{transform:'scale(1.42)'},{transform:'scale(1)'}],374,455+292*i,silk))
 }
 const campus=root.querySelector('.campus38 div');
 if(campus)anim(campus,[{transform:T(-33,0,1.33)},{transform:T(0,0,1)}],2760,195,silk);
 root.querySelectorAll('.meter38').forEach((bar,i)=>anim(bar,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],630,712+Math.floor(i/4)*82+i%4*47,silk));
 if(root.matches('.query'))[820,1210,1630,2340].forEach((t,i)=>cue38(i===3?'send':'tick',t));
 if(root.matches('.lab28'))cue38('send',1920);
 if(root.matches('.cover,.case33'))root.querySelectorAll('.tile').forEach((tile,j)=>anim(tile.firstChild,[{transform:T()},{transform:T(0,-8,1.015)+' rotate(2deg)'},{transform:T()}],3120+j*326,1450+j*155,'ease-in-out',{iterations:2}))
}
// Short, bounded envelopes. Cancel scheduled cues on manual navigation.
let wash38,voices38=new Set();
function silence38(){
 for(const s of voices38){try{s.stop()}catch{}}
 voices38.clear()
}
function cue38(kind,delay=0,dir=1){
 if(muted||!ctx||document.hidden||ctx.state!=='running')return;
 const when=ctx.currentTime+delay/1000,air=kind==='travel'||kind==='door';
 const len=air?(kind==='door'?1.03:.49):kind==='send'?.21:.086;
 const g=ctx.createGain(),p=ctx.createStereoPanner?.(),source=air?ctx.createBufferSource():ctx.createOscillator();
 if(air){
  if(!wash38){
   wash38=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*1.2),ctx.sampleRate);
   const v=wash38.getChannelData(0);let a=0;
   for(let i=0;i<v.length;i++){a=.93*a+.07*(Math.random()*2-1);v[i]=a}
  }
  source.buffer=wash38;
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(410,when);filter.frequency.exponentialRampToValueAtTime(2150,when+len*.46);filter.frequency.exponentialRampToValueAtTime(380,when+len);
  source.connect(filter).connect(g)
 }else{
  const f=kind==='send'?540:kind==='tick'?1020:402;
  source.frequency.setValueAtTime(f,when);source.frequency.exponentialRampToValueAtTime(kind==='send'?821:f*.62,when+len);source.connect(g)
 }
 g.gain.setValueAtTime(.00001,when);g.gain.exponentialRampToValueAtTime(air?.096:kind==='tick'?.009:.022,when+len*(air?.43:.09));g.gain.exponentialRampToValueAtTime(.00001,when+len);
 if(p){p.pan.setValueAtTime(air?-.42*dir:0,when);p.pan.linearRampToValueAtTime(air?.42*dir:0,when+len);g.connect(p).connect(ctx.destination)}else g.connect(ctx.destination);
 source.onended=()=>{voices38.delete(source);source.disconnect();g.disconnect();p?.disconnect()};
 voices38.add(source);source.start(when);source.stop(when+len+.005)
}
// Cinematic handoff from angular proximity to the cosine expression.
function match38(old,cur,d){
 const lab=d>0?old:cur,math=d>0?cur:old;
 const lens=lab.querySelector('.feature').inert?lab.querySelector('article:not([inert]) img'):lab.querySelector('.specimen35');
 const term=math.querySelector('em');
 if(!lens||!term||term.closest('[inert]'))return false;
 const [x,y,w]=pin(lens),[u,v]=pin(term),l=layer37();
 const halo=disc37(l,380,'transparent');
 halo.style.border='8px solid #66edbe';halo.style.boxShadow='inset 0 0 0 8px #191427,0 0 0 2px #171624';halo.style.opacity='0';
 const frames=sample4(t=>{
  const s=d>0?t:1-t,k=smooth37(s),h=Math.sin(Math.PI*k);
  return {opacity:Math.min(1,h*3),transform:T(mix37(x,u,k),mix37(y,v,k)-174*h,mix37(w/380,.51,k)+h*.52)+' perspective(950px) rotateY('+(h*58)+'deg)'}
 });
 anim(halo,frames,814,0,'linear');expire37(l,844);
 anim(cur,[{opacity:0},{opacity:1}],321,184);
 anim(old.firstChild,[{opacity:1},{opacity:0}],310,0,'ease-in',{fill:'forwards'});
 if(!step)entrance(cur,365,null,d);
 return true
}
function exchange39(old,cur,d){
 const dir=(cur.matches('.reverse39')?-1:1);
 anim(cur,[{opacity:0},{opacity:1}],270,176,'linear');
 for(const root of [old,cur]){
 const incoming=root===cur,k=incoming?1:-1;
 const tile=root.querySelector('.tile'),text=root.querySelector('.feature');
 const face=[{transform:T(293*dir*k,45,.64)+' perspective(1200px) rotateY('+(-61*d*k)+'deg)',opacity:0},{transform:T(0,-6,1.024),opacity:1,offset:incoming?.77:.23},{transform:T(),opacity:1}];
 anim(tile,incoming?face:face.reverse(),incoming?584:340,incoming?212:0,incoming?silk:'ease-in',{fill:'both'});
 anim(text,incoming?[{opacity:0,transform:T(-118*dir,0)},{opacity:1,transform:T()}]:[{opacity:1},{opacity:0}],incoming?519:192,incoming?258:0,silk,{fill:'both'})
 }
}

function make(p,tag='div',cl=''){const e=document.createElement(tag);e.className=cl;p.append(e);return e}
const stage=document.querySelector('main'),nav=document.querySelector('nav'),progress=document.querySelector('progress'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),idx=make(document.body,'dialog');idx.id='index';
const glide4=x=>1-(1-x)**3,sample4=(fn,n=32)=>Array.from({length:n+1},(_,i)=>fn(i/n)),T=(x=0,y=0,k=1)=>'translate3d('+x+'px,'+y+'px,0) scale('+k+')',ease='cubic-bezier(.2,.85,.23,1)',cut='cubic-bezier(.76,0,.24,1)';
function anim(el,frames,ms,delay=0,easing=ease,opts={}){return el.animate(frames,{duration:reduce.matches?1:ms/rate20,delay:reduce.matches?0:delay/rate20,easing,fill:'backwards',...opts})}
let current=-1,step=0,scene,world,targets=[],timer,auto=0,muted=true,ctx,notes,zoom=1,firstTime=0;
const keyPages=pages.map(([n],i)=>i===0||pages[i-1][0]!==n?i:-1).filter(i=>i>=0);
function fit(){zoom=Math.min((window.visualViewport?.width||innerWidth)/1920,(window.visualViewport?.height||innerHeight)/1080);stage.style.transform='scale('+zoom+') translate(-50%,-50%)'}
onresize=fit;window.visualViewport?.addEventListener("resize",fit);fit();
// V38 art direction and lab identifiers remain stable when the embedding chapter expands.
function original39(i){return i<15?i:i<18?13:i-3}
function render(i){
 const source=original39(i);
 const [,kind,markup]=pages[i],el=document.createElement('section');el.className=kind;el.dataset.scene=source;el.dataset.position=i;
 const body=make(el,'div','world');body.innerHTML=markup;if(!modules35[source+1])makeCloud(body.querySelector('.cloud'));
 body.querySelectorAll('[data-p]').forEach(e=>e.src=assets[+e.dataset.p]);
 body.querySelectorAll('td').forEach(e=>{if(+e.textContent>=.9)e.classList.add('hot')});
 addLab35(el,source+1);prepare38(el);return el
}
function layout(el){
 const w=el.firstChild;if(el.classList.contains('cover'))return;
 for(let k=0;k<18;k++){
 const nodes=[...w.querySelectorAll('.line,article,.tile,article img')].filter(e=>e.offsetHeight);
 if(nodes.every(e=>{const r=e.getBoundingClientRect(),b=w.getBoundingClientRect();return r.top>=b.top+44*zoom&&r.bottom<=b.bottom-55*zoom&&(!e.matches('.line')||e.scrollWidth<=e.clientWidth+1)}))break;
 const lines=[...w.querySelectorAll('.line')];const sizes=lines.map(x=>parseFloat(getComputedStyle(x).fontSize));lines.forEach((x,j)=>x.style.fontSize=Math.max(32,sizes[j]*.964)+'px')
 }
 route38(el)
}
function wake(){clearTimeout(timer);nav.classList.remove('hidden');timer=setTimeout(()=>nav.classList.add('hidden'),2400)}
function sound(){if(muted)silence38();else cue38('tick')}
function clean(){
 silence38();stage.getAnimations().forEach(a=>a.cancel());
 stopLab35(scene);cancelAnimationFrame(frame33);
 if(credits33){scene.querySelector('.credits33')?.remove();credits33=false}
 for(const e of [...stage.children])if(e!==scene){e.restore?.();e.getAnimations({subtree:true}).forEach(a=>a.cancel());e.remove()}
 if(scene){scene.getAnimations({subtree:true}).forEach(a=>a.cancel());if(scene.matches('.cover,.case33')&&est33&&scene.contains(est33.c))est33.draw(angle33);scene.style.transform='';scene.style.zIndex='';scene.classList.remove('bezel33');scene.style.opacity=''}
}
function show(i,at=0,now=false){
 if(i<0||i>=pages.length)return;
 clean();const old=scene,d=i>=current?1:-1;
 current=i;scene=render(i);stage.append(scene);world=scene.firstChild;layout(scene);if(i===0)addNames42(scene.querySelector("header"));
 targets=[...world.querySelectorAll('.focus')];step=0;
 if(at&&!(i===14&&at<0))focus(at<0?targets.length:at,true);
 if(now||reduce.matches){old?.remove();if(!now)attach33(scene,false)}
 else if(old){
 const outgoing=old,ms=(i===1&&old.matches('.cover'))||(i===0&&old.matches('.plan'))?1440:935;
 transition32(old,scene,i,d);if(!step)startLab35(scene,505);
 // Resolve only the entrance cues captured at this cut if the compositor stalls.
 if(ms===935){
   const incoming=scene, cues=incoming.getAnimations({subtree:true});
   setTimeout(()=>{
     if(scene!==incoming||!cues.some(a=>a.playState==='running'&&a.currentTime<60&&a.effect?.getComputedTiming().endTime<=1200))return;
     for(const a of cues)if(a.playState==='running'&&a.effect?.getComputedTiming().endTime<=1200)a.finish();
   },1030);
 }
 // Bound lifetime even when animation completion events are throttled.
 setTimeout(()=>{if(outgoing!==scene&&outgoing.isConnected)outgoing.remove()},ms);
 }
 else entrance(scene,0,null,d);
 if(!now){
 reveal38(scene);
 if(old){
 const door=(i===0&&old.matches('.plan'))||(i===1&&old.matches('.cover'));
 cue38(door?'door':'travel',0,d);
 if(door&&!reduce.matches){cue38('tick',1080);cue38('door',3300,d);cue38('send',7440)}
 }
 }
 update()
}
function focus(k,now=false){
 const before=!now&&world.getAnimations().length?getComputedStyle(world).transform:world.style.transform||T(),dir=k>step?1:-1;
 if(!now)clean();step=k;
 world.style.transform=T();const target=targets[k-1];
 let dest=T();
 if(target){
 const r=target.getBoundingClientRect(),b=stage.getBoundingClientRect();
 const z=Math.min(1.82,1650*zoom/r.width,(target.querySelector('img')?720:825)*zoom/r.height);
 dest=T(960-(r.left-b.left+r.width/2)*z/zoom,((target.querySelector('img')?600:540))-(r.top-b.top+r.height/2)*z/zoom,z);
 }
 world.style.transform=dest;
 for(const e of world.querySelectorAll('article,tr,header,.world>.tile,.feature,.world>.line,.trace38')){
 const v=target&&target!==e&&!e.contains(target)?(scene.classList.contains('table')?.32:0):1,from=Number(e.style.opacity||1);
 e.style.opacity=v;e.inert=!v;
 if(!now&&from!==v)anim(e,[{opacity:from},{opacity:v}],v?325:174,v?295:0)
 }
 if(!now){cue38('focus',125,dir);if(!reduce.matches)track37(before==='none'?T():before,dest,target,dir)}
 update()
}
function move(d){if(finale){if(d<0)finale.close();return}
 if(idx.open||dialog20.open)return;
 if(credits33){clean();if(d>0)show(0);else focus(0);return}
 if(current===14&&!step)return show(current+d);
 if(d>0&&step<targets.length)focus(step+1);
 else if(d<0&&step>0)focus(step-1);
 else if(current+d>=0&&current+d<pages.length)show(current+d,d<0?-1:0);
 else if(d>0){stopPreview();runFinal()}
}
function update(){
 const n=pages[current][0];counter.textContent=String(current+1).padStart(2,'0')+' / '+pages.length;
 progress.value=(current+(step+1)/(targets.length+1))/pages.length;
 if(notes&&!notes.closed){
 const doc=notes.document;doc.body.replaceChildren();
 const clock=make(doc.body,'div');clock.id='clock';clock.style.color='#40d8ff';
 const text=make(doc.body,'div');text.style.whiteSpace='pre-wrap';text.textContent=[...(targets[step-1]||world).querySelectorAll('[data-id]')].map(e=>e.textContent).join('\n\n');
 for(const d of [-1,1]){const b=make(doc.body,'button');b.textContent=d<0?'←':'→';b.style.cssText='font-size:24px;margin:20px;padding:10px 28px';b.onclick=()=>move(d)}
 doc.body.prepend(clock);notes.scrollTo(0,0)
 }
}
let noteTimer;
function present(){
 notes=window.open('','ragScript','width=650,height=780');if(!notes)return;
 notes.document.body.style.cssText='margin:35px;background:#15191d;color:white;font:22px/1.48 system-ui';firstTime=Date.now();update();
 clearInterval(noteTimer);noteTimer=setInterval(()=>{if(notes.closed)return clearInterval(noteTimer);let s=Math.floor((Date.now()-firstTime)/1000);notes.document.getElementById('clock').textContent=[Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')},500)
}
function overview(grid){
 stopPreview();if(idx.open)return idx.close();idx.replaceChildren();const box=make(idx,'div');idx.showModal();
 for(let i=0;i<pages.length;i++){
 const b=make(box,'button');b.classList.toggle('on',i===current);b.onclick=()=>{
  const rect=b.getBoundingClientRect(),view=stage.getBoundingClientRect();
  idx.close();show(i);
  if(grid&&!reduce.matches){
   const x=(rect.left+rect.width/2-view.left)/zoom-960,y=(rect.top+rect.height/2-view.top)/zoom-540;
   anim(stage,[{transform:'scale('+zoom+') translate(-50%,-50%) '+T(x,y,rect.width/view.width)},{transform:'scale('+zoom+') translate(-50%,-50%) '+T()}],651,0,silk)
  }
 };
 if(grid){const mini=render(i);b.ariaLabel=mini.querySelector('[data-id]').textContent;stage.append(mini);layout(mini);mini.inert=true;b.classList.add('mini');b.append(mini);const ro=new ResizeObserver(()=>{mini.style.transform='scale('+b.clientWidth/1920+')'});ro.observe(b);b.ro=ro}
 else b.textContent=render(i).querySelector('[data-id]').textContent
 }
 idx.querySelector('.on').scrollIntoView({block:'center'});anim(idx,[{opacity:0,transform:'scale(1.3)'},{opacity:1,transform:'scale(1)'}],400)
}
idx.onclose=()=>{idx.querySelectorAll('button').forEach(b=>b.ro?.disconnect());idx.replaceChildren()};idx.onclick=e=>{if(e.target===idx)idx.close()};
function stopPreview(){clearTimeout(auto);auto=0;play?.classList.remove('on')}
function playAuto(){if(finale)return finale.toggle();
 if(auto)return stopPreview();play.classList.add('on');
 function tick(){if(current===pages.length-1&&step===targets.length){stopPreview();return runFinal()};move(1);if(auto)auto=setTimeout(tick,current===1?14100:current===14?9000:4600)}
 auto=setTimeout(tick,3500)
}
function button(symbol,label,fn){const b=make(nav,'button');b.textContent=symbol;b.title=label;b.ariaLabel=label;b.onclick=()=>{b.blur();fn();wake()};return b}
function next(d){stopPreview();move(d)}
const play=button('▶','Lecture (P)',playAuto);button('←','Précédent',()=>next(-1));const counter=make(nav,'span');button('→','Suivant',()=>next(1));
button('⊞','Vue d’ensemble (Z)',()=>overview(true));button('☰','Sommaire (G)',()=>overview(false));
function audio(){if(finale)return finale.sound();try{ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();muted=!muted;music.classList.toggle('on',!muted);sound()}catch{}}
const music=button('♫','Son (M)',audio);
function full(){const el=document.documentElement;if(document.fullscreenElement)document.exitFullscreen();else if(el.requestFullscreen)el.requestFullscreen().catch(()=>{});else el.webkitRequestFullscreen?.()}
button('⛶','Plein écran (F)',full);button('◫','Notes (V)',present);
function mesh(k){mesh20([3,2,1,4,0,2,0,2,4][k])}
document.onkeydown=e=>{
 if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||dialog20.open||idx.open)return;
 const k=e.key.toLowerCase(),n=pages[current][0];
 const fn={arrowright:()=>next(1),' ':()=>next(1),enter:()=>next(1),arrowleft:()=>next(-1),arrowdown:()=>current===pages.length-1?runFinal():show(current+1),arrowup:()=>show(current-1),j:reel37,home:()=>show(0),end:()=>show(pages.length-1),p:playAuto,z:()=>overview(true),g:()=>overview(false),f:full,v:present,m:audio,d:()=>mesh(+(world.querySelector('img')?.dataset.p??4)),r:()=>show(current),s:clean,escape:()=>focus(0)}[k];
 if(fn){e.preventDefault();if(k!=='p')stopPreview();fn();wake()}
};
let down;
stage.onpointerdown=e=>{if(est33&&e.target===est33.c){cancelAnimationFrame(frame33);grab33=[e.clientX,angle33];stage.setPointerCapture(e.pointerId)}down=e.isPrimary?[e.clientX,e.clientY]:null};
stage.onpointercancel=()=>{down=grab33=null};
stage.onpointerup=e=>{
 if(grab33){grab33=null;if(down&&Math.abs(e.clientX-down[0])>9){down=null;return}}
 if(!down||!e.isPrimary)return;
 const x=e.clientX-down[0],y=e.clientY-down[1];down=null;
 if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.6)return next(x<0?1:-1);
 if(Math.hypot(x,y)>18)return;
 stopPreview();if(e.target.matches('[data-p]'))return mesh(+e.target.dataset.p);
 if(e.target.closest('.specimen35')){cue38('tick');return startLab35(scene,0)}
 const item=targets.indexOf(e.target.closest('.focus'));
 const plan=+e.target.closest('.plan .feature>.line')?.dataset.id;
 if(plan>=3&&plan<=8)return show(keyPages[[2,5,8,12,15,17][plan-3]-1]);
 if(item>=0&&item!==step-1)focus(item+1);else move(1)
};
onpointermove=e=>{wake();if(grab33){angle33=grab33[1]+(grab33[0]-e.clientX)*.007/zoom;est33.draw(angle33);return}if(!scene||reduce.matches||e.pointerType!=='mouse'||step)return;
 const tile=scene.querySelector('.chapter .tile img,.cover .tile img');
 if(tile&&!tile.getAnimations().length)tile.style.transform='perspective(1200px) rotateY('+((e.clientX/innerWidth-.5)*13)+'deg) rotateX('+((.5-e.clientY/innerHeight)*11)+'deg)'
};onpointerdown=wake;document.onvisibilitychange=()=>{if(document.hidden){stopPreview();silence38()}};
Promise.all([document.fonts.load('400 38px Course'),document.fonts.load('700 90px Course'),document.fonts.load('400 38px Math')]).then(()=>{if(location.hash==='#motion')reel37();else if(location.hash==='#embeddings')show(13);else launchIntro();wake()})

let finale=null;
function exit43(){
 if(finale)return finale.replay();
 stopPreview();clean();
 const root=scene;
 const holder=make(stage,'div','credits33');holder.style.zIndex='40';
 holder.innerHTML='<div class="island"><div class="view"></div></div>';
 holder.style.opacity='0';holder.style.pointerEvents='none';
 document.body.classList.add('exit42');
 let timer=0,closed=false;
 const gate=make(stage,'div','exitGuard');
 gate.style.cssText='position:absolute;inset:0;z-index:90';
 for(const k of ['pointerup','pointerdown'])gate.addEventListener(k,e=>{e.stopPropagation();down=null});
 gate.restore=()=>{
  if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(frame33);
  holder.remove();gate.remove();document.body.classList.remove('exit42');finale=null;
 };
 const close=()=>{gate.restore();clean();if(root.matches('.cover,.case33'))attach33(root,false);wake()};
 const replay=()=>{close();runFinal()};
 const guard={close,replay,toggle:()=>{},sound:()=>{}};
 finale=guard;
 const arrive=()=>{
  if(closed||!gate.isConnected||scene!==root)return;
  holder.style.opacity='1';
  if(!reduce.matches)approach36(holder,true,1950);
  timer=setTimeout(()=>{
   if(closed||!gate.isConnected||scene!==root)return;
   gate.style.pointerEvents='none';
   document.body.classList.remove('exit42');
   guard.toggle=replay;
  },reduce.matches?450:2190);
 };
 attach33(holder,false);
 film36(true,0,()=>{},arrive);
 cue38('travel',0,-1);cue38('door',3140,-1);cue38('door',5850,-1)
}
function runFinal(){
 if(finale)return finale.replay();
 stopPreview();clean();
 const layer=make(stage,'div','deskPass'),v=make(layer,'video');
 layer.style.pointerEvents='auto';layer.style.backgroundColor='#fff';
 v.controls=true;v.playsInline=true;v.muted=false;v.src=finalSource;v.setAttribute('aria-label','Récapitulatif final du RAG');
 const poster=make(layer,'img');poster.src=finalHold;poster.alt='RAG';poster.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:none;cursor:pointer';
 const fallback=make(layer,'button','play42');fallback.hidden=true;fallback.textContent='▶   Lire le récapitulatif';
 const playNow=()=>v.play().catch(()=>{if(layer.isConnected){v.controls=true;fallback.hidden=false}});
 fallback.onclick=playNow;v.onplaying=()=>{fallback.hidden=true};
 if(!reduce.matches)layer.animate([{opacity:0,transform:T(0,15,.97)},{opacity:1,transform:T()}],370);
 const replay=()=>{poster.style.display='none';v.controls=true;v.currentTime=0;playNow()};
 const hold=()=>{
  if(!layer.isConnected)return;
  layer.restore();
  exit43();
  const bridge=make(stage,'img');
  bridge.src=finalHold;bridge.alt='';bridge.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:48';
  const fade=bridge.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'});
  fade.onfinish=()=>bridge.remove();setTimeout(()=>bridge.remove(),420);
 };
 const sound=()=>{v.muted=!v.muted;music.classList.toggle('on',!v.muted)};
 const toggle=()=>poster.style.display==='block'?replay():v.paused?playNow():v.pause();
 layer.restore=()=>{v.onended=v.onplaying=null;v.pause();v.removeAttribute('src');v.load();layer.remove();finale=null;music.classList.toggle('on',!muted)};
 finale={replay,hold,sound,toggle,close:layer.restore};
 music.classList.add('on');poster.onclick=replay;v.onended=hold;
 for(const type of ['pointerup','pointerdown'])layer.addEventListener(type,e=>{e.stopPropagation();down=null});
 playNow()
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||idx.open||dialog20.open)return;
 const k=e.key.toLowerCase();
 if(!finale&&k!=='c')return;
 if(k==='f')return;
 e.stopImmediatePropagation();e.preventDefault();if(e.repeat)return;
 if(k==='c')return runFinal();
 if(['escape','arrowleft','arrowup'].includes(k))finale.close();
 else if(k==='m')finale.sound();
 else if([' ','enter','p'].includes(k))finale.toggle();
 else if(k==='r')finale.replay();
},true)

const finalSource="assets/videos/recap.mp4";
const finalHold="assets/images/105.webp";
const end40="assets/images/106.png";
function addNames42(parent){
 const strip=make(parent,'div','team42');
 strip.innerHTML='<span><b>IKLANE</b> Ikram</span><i></i><span><b>TAIFI</b> Hind</span><i></i><span><b>SAAT</b> Marwa</span>';
 return strip
}
function revealNames42(strip,delay=0){
 if(!strip||reduce.matches)return;
 [...strip.children].forEach((part,i)=>part.animate([{opacity:0,transform:'translate3d(0,20px,0)'},{opacity:1,transform:'none'}],{duration:620,delay:delay+92*i,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))
}
let opening40=null;
function launchIntro(){
 if(opening40)return;
 stopPreview();show(0,0,true);
 document.body.classList.add('cinema40');
 const host=make(stage,'div','intro40'),v=make(host,'video'),play=make(host,'button','go40'),skip=make(host,'button','skip40');
 v.playsInline=true;v.setAttribute('playsinline','');v.preload='metadata';v.poster='assets/images/107.jpeg';v.setAttribute('aria-label','Introduction au RAG');
 const startNames=addNames42(host);revealNames42(startNames);play.textContent='▶   Lancer la présentation';skip.textContent='Passer  →';
 for(const k of ['pointerdown','pointerup','pointercancel','pointermove','wheel'])host.addEventListener(k,e=>e.stopPropagation());
 let closing=false;
 function toggle(){
  if(closing)return;
  if(v.error)return finish(false);
  if(!v.paused)return v.pause();
  v.play().catch(()=>{if(!closing){play.hidden=false;play.textContent='▶   Réessayer'}});
 }
 function finish(done){
  if(closing)return;
  closing=true;v.pause();skip.hidden=play.hidden=true;
  const cover=scene,em=cover.querySelector('em');
  function clear(){
   if(!host.isConnected)return;
   host.remove();v.removeAttribute('src');v.load();opening40=null;
   document.body.classList.remove('cinema40');wake();
  }
  attach33(cover,true);revealNames42(cover.querySelector(".team42"),done?1020:0);
  if(!done||reduce.matches||!em){clear();return}
  const r=em.getBoundingClientRect(),b=stage.getBoundingClientRect(),unit=b.width/1920;
  const dx=(r.left+r.width/2-b.left)/unit-960,dy=(r.top+r.height/2-b.top)/unit-540;
  const fly='cubic-bezier(.65,.01,.16,1)';
  const move40=(el,frames,duration,delay=0,easing=fly)=>el.animate(frames,{duration,delay,easing,fill:'backwards'});
  host.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'});
  move40(em,[{transform:T(-dx,-dy,.14),opacity:0},{transform:T(-dx*.84,-dy*.84,.85),opacity:1,offset:.38},{transform:T(),opacity:1}],1010,190);
  move40(cover.querySelector('header'),[{opacity:0},{opacity:1}],265,0,'linear');
  const title40=cover.querySelector('.title');move40(title40,[{color:'transparent'},{color:getComputedStyle(title40).color}],320,860,'linear');
  for(const [i,el] of [...cover.querySelectorAll('.island,.tile,.sub')].entries()){
   move40(el,[{opacity:0,transform:T(el.matches('.sub')?0:195,68,.73)},{opacity:1,transform:T()}],810,460+i*75,'cubic-bezier(.16,1,.3,1)');
  }
  host.style.background='transparent';v.style.opacity='0';
  const freeze=make(host,'div','freeze40');
  freeze.style.background='url('+end40+') center / cover';
  move40(freeze,[{transform:T()},{transform:T(0,0,.27)+' rotate(-14deg)'}],410);
  setTimeout(clear,1240);
 }
 v.onended=()=>finish(true);skip.onclick=()=>finish(false);v.onclick=play.onclick=toggle;
 v.onplaying=()=>{play.hidden=true;startNames.remove()};
 v.onpause=()=>{if(!closing&&!v.ended){play.hidden=false;play.textContent='▶   Continuer'}};
 v.onerror=()=>{if(!closing){play.hidden=false;play.textContent='Aller à la première diapositive  →'}};
 opening40={toggle,skip:skip.onclick,mute:()=>v.muted=!v.muted};
 v.src='assets/videos/intro.mp4';
}
window.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(!opening40){
  if(k==='i'&&current===0&&!finale&&!document.querySelector('dialog[open]')){e.preventDefault();e.stopImmediatePropagation();launchIntro()}
  return;
 }
 if(k==='tab')return;
 e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 if(k==='f')full();else if(k==='m')opening40.mute();
 else if(['arrowright','escape','s'].includes(k)||((k==='enter'||k===' ')&&document.activeElement?.matches('.skip40')))opening40.skip();
 else if(['enter',' ','p'].includes(k))opening40.toggle();
},true);
