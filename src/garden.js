import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { loadStudy, shade } from './collection.js';

// The garden occupies the XZ plane. The shore intersects the mirror at y=0.
// Fixed seeds keep the print, the live scene and the two poster crops aligned.
export function createWabiGarden(host,refresh,renderer) {
  const root = new T.Group();
  const island = new T.Group();
  root.add(island);
  let seed=341;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function place(parent,geo,mat,x,y,z) {
    const mesh=new T.Mesh(geo,mat);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  const flat = color=>new T.MeshBasicMaterial({color,side:T.DoubleSide,toneMapped:false});
  const matte = color=>new T.MeshStandardMaterial({color,roughness:.93});
  const canvas=document.createElement('canvas');
  canvas.width=32;canvas.height=512;
  const ctx=canvas.getContext('2d'),sky=ctx.createLinearGradient(0,0,0,512);
  for (const [at,color] of [[0,'#c8c9bc'],[.43,'#e2dac8'],[.64,'#f8e5c5'],[1,'#c3c5b2']]) sky.addColorStop(at,color);
  ctx.fillStyle=sky;ctx.fillRect(0,0,32,512);
  const skyMap = new T.CanvasTexture(canvas);
  skyMap.colorSpace=T.SRGBColorSpace;
  const skyMat=flat(0xffffff);skyMat.map=skyMap;
  place(root,new T.PlaneGeometry(74,34),skyMat,0,2,-19);
  const sun=place(root,new T.CircleGeometry(1.34,80),flat('#ffedc7'),0,3.53,-12);
  for(let k=0;k<4;k++){
    const ridge=new T.Shape();
    ridge.moveTo(-34,-3);
    for(let j=0;j<=480;j++) {
      const x=j/480*68-34;
      const v=1.45+.84*Math.sin(.58*x+2*k)+.41*Math.sin(1.27*x+k)+.18*Math.sin(2.8*x+1.9*k)+random()*.13;
      ridge.lineTo(x,Math.max(.1,(1-k*.19)*v+.55-k*.19));
    }
    ridge.lineTo(34,-3);
    place(root,new T.ShapeGeometry(ridge),flat(['#d7cdb7','#c1bda8','#abae9c','#939e90'][k]),0,0,-11+k*1.38);
  }

  const waterShader={...Reflector.ReflectorShader,
    uniforms:{...Reflector.ReflectorShader.uniforms,clock:{value:0}},
    fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float clock;
      varying vec4 vUv;
      void main(){
        vec2 uv=vUv.xy/vUv.w;
        float line=sin(uv.y*377.+sin(uv.x*36.+clock)*1.38+clock*.79);
        float wave=sin(uv.y*163.+sin(uv.x*23.-clock*.31)+clock*.52);
        float glint=line*.48+wave*.52;
        vec2 uv2=uv+vec2(wave*.0013,glint*.006);
        vec3 scene=texture2D(tDiffuse,uv2).rgb;
        vec3 jade=vec3(.099,.156,.135);
        gl_FragColor=vec4(mix(jade,scene,.59)+glint*.016,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`};
  const canReflect=renderer.extensions.has('EXT_color_buffer_float');
  const waterGeo=new T.PlaneGeometry(70,45);
  const water=canReflect ? new Reflector(waterGeo,{
    clipBias:.002,textureWidth:innerWidth<700?448:896,textureHeight:innerWidth<700?256:512,
    multisample:0,shader:waterShader
  }) : new T.Mesh(waterGeo,matte('#63796e'));
  water.rotation.x=-Math.PI/2;
  root.add(water);
  let last=-1;
  const renderMirror=water.onBeforeRender;
  const skipMirror=()=>{};
  const loader=new T.TextureLoader();
  const texture=loader.load(import.meta.env.BASE_URL+'assets/collection/moss.webp',refresh);
  texture.colorSpace=T.SRGBColorSpace;
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  function stone(color) {
    return new T.MeshStandardMaterial({color,map:texture,bumpMap:texture,bumpScale:.026,roughness:.92});
  }
  // Draw concentric lines on a continuous surface so that the rake marks
  // follow the contour instead of relying on transparent floating rings.
  const rake=document.createElement('canvas');rake.width=rake.height=768;
  const pen=rake.getContext('2d');
  pen.fillStyle='#c9bd9c';pen.fillRect(0,0,768,768);
  for(let r=14;r<642;r+=10){
    pen.beginPath();pen.ellipse(372,368,r,r*.95,-.25,0,Math.PI*2);
    pen.lineWidth=3.3;pen.strokeStyle='#776749';pen.stroke();
    pen.lineWidth=.9;pen.strokeStyle='#fff4d6';pen.stroke();
  }
  for(let i=0;i<47000;i++){
    pen.fillStyle=random()>.5?'#786f5d45':'#ffefd946';
    pen.fillRect(random()*768,random()*768,1.55,1.55);
  }
  const sandMap=new T.CanvasTexture(rake);sandMap.colorSpace=T.SRGBColorSpace;
  sandMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const sand=new T.MeshStandardMaterial({color:0xb7ad98,map:sandMap,bumpMap:sandMap,bumpScale:.021,roughness:.95});
  const shore=new T.CylinderGeometry(1,1.09,.44,112);
  const pos=shore.attributes.position;
  for(let i=0;i<pos.count;i++){
    const a=Math.atan2(pos.getZ(i),pos.getX(i));
    const offset=1+.045*Math.sin(a*3)+.071*Math.sin(a*5+.4)+.024*Math.sin(a*9);
    pos.setXYZ(i,pos.getX(i)*offset*3.35,pos.getY(i),pos.getZ(i)*offset*1.59);
  }
  shore.computeVertexNormals();
  place(island,shore,[stone('#615a46'),sand,matte('#423f32')],0,.024,0);
  const rocks = [stone('#909083'),stone('#60655a'),stone('#afa28b')];
  function rock(x,y,z,w,h,d,k) {
    const geo=new T.IcosahedronGeometry(1,3),p=geo.attributes.position;
    for(let i=0;i<p.count;i++) {
      const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
      const noise=1+.118*Math.sin(4*a+3*b+x)*Math.cos(5*c+2*b)+.052*Math.sin(9*c+7*a);
      p.setXYZ(i,(a+.21*b)*noise,(Math.min(.83,b)+.1*a)*noise,c*noise);
    }
    geo.computeVertexNormals();
    const m=place(island,geo,rocks[k],x,y,z);m.scale.set(w,h,d);
    const contact=shade(w*2.78,d*2.76);
    contact.position.set(x,.247,z);island.add(contact);
  }
  rock(.09,.54,.02,.89,1.17,.67,1);
  rock(.95,.49,-.22,.74,.82,.71,0);
  rock(-.64,.33,.49,.59,.44,.49,2);
  rock(1.62,.35,.36,.58,.46,.45,1);
  rock(-2.59,.3,-.24,.44,.39,.46,0);
  const dummy=new T.Object3D();
  const tufts=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),matte('#ffffff'),96);
  for(let i=0;i<96;i++){
    const a=i*2.4,r=.66+random()*.34;
    dummy.position.set(.32+1.78*r*Math.cos(a),.247,.1+1.03*r*Math.sin(a));
    dummy.scale.set(.12+random()*.21,.04+random()*.119,.12+random()*.16);
    dummy.updateMatrix();tufts.setMatrixAt(i,dummy.matrix);
    tufts.setColorAt(i,new T.Color(['#4d5736','#778047','#5a673c'][i%3]));
  }
  island.add(tufts);
  const wood=matte('#3e3021');
  const limbs=[
    [[.7,.3,-.43],[.58,1.19,-.45],[1.13,1.84,-.43],[.92,2.36,-.34],[1.35,3.06,-.22]],
    [[.91,1.55,-.43],[1.58,1.64,-.38],[2.14,2.11,-.42],[2.68,2.14,-.35]],
    [[1.06,1.95,-.42],[.19,2.05,-.34],[-.54,2.55,-.31]],
    [[.98,2.49,-.3],[1.61,2.58,-.41],[2.05,2.95,-.41]],
    [[1.24,2.94,-.22],[.69,3.13,-.26],[.48,3.39,-.22]]
  ];
  for(const [k,line] of limbs.entries()){
    const path=new T.CatmullRomCurve3(line.map(p=>new T.Vector3(...p)));
    const geo=new T.TubeGeometry(path,18,1,7,false);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const t=Math.floor(i/8)/18,center=path.getPointAt(t);
      const v=new T.Vector3().fromBufferAttribute(p,i).sub(center).multiplyScalar(.024+(1-t)*(k?.043:.135)).add(center);
      p.setXYZ(i,v.x,v.y,v.z);
    }
    place(island,geo,wood,0,0,0);
  }
  const pads=[[.51,3.43,.91],[1.31,3.12,.83],[2.02,2.98,.64],[-.54,2.57,.86],
    [.21,2.24,.62],[1.07,2.46,.62],[2.56,2.18,.88],[1.74,1.86,.7]];
  const needles=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),matte('#ffffff'),pads.length*111);
  let n=0;
  for(const [x,y,w] of pads)for(let j=0;j<111;j++) {
    const a=j*2.4,r=Math.sqrt(random()),h=(1-r*r)*.23;
    dummy.position.set(x+w*r*Math.cos(a),y+h+random()*.095,-.35+r*Math.sin(a)*.47);
    dummy.scale.set(.1+random()*.14,.044+random()*.077,.14);
    dummy.rotation.set(0,a*.47,(random()-.5)*.57);dummy.updateMatrix();
    needles.setMatrixAt(n,dummy.matrix);
    needles.setColorAt(n++,new T.Color(['#243c2d','#445432','#617048','#364b35'][j%4]));
  }
  island.add(needles);
  loadStudy('wabi').then(model=>{
    const lantern=new T.Group(),bridge=new T.Group();
    for(const part of [...model.children]){
      if(part.name.startsWith('stone_')) {
        // BOB exports solids without UVs. Project each stone face along its
        // dominant normal before applying the grain (including horizontal caps).
        const geo=part.geometry, {position:p,normal:n}=geo.attributes;
        const uv = new T.BufferAttribute(new Float32Array(2*p.count),2);
        for(let i=0;i<p.count;i++) {
          const top=Math.abs(n.getY(i))>.65;
          const side=Math.abs(n.getX(i))>Math.abs(n.getZ(i));
          uv.setXY(i,top||!side?p.getX(i):p.getZ(i),top?p.getZ(i):p.getY(i));
        }
        geo.setAttribute('uv',uv);
        part.material.map=texture;
        part.material.bumpMap=texture;part.material.bumpScale=.017;
      }
      if(part.name==='paper'){
        part.material.emissive.set('#ffad49');part.material.emissiveIntensity=2.4;
      }
      (['posts','sleepers','planks','pins','caps','end_grain'].includes(part.name)?bridge:lantern).add(part);
    }
    lantern.position.set(-1.76,.244,-.1);lantern.rotation.y=.32;
    const contact=shade(1.77,1.56);contact.position.set(-1.76,.247,-.1);
    bridge.position.set(.92,-.34,.19);bridge.rotation.y=-.65;
    island.add(lantern,contact,bridge);
    host.dataset.wabi='ready';refresh();
  }).catch(()=>{host.dataset.wabi='landscape';});
  return {root,dispose(){water.dispose?.();},update({time,ry},camera,compact) {
    const aspect=camera.aspect;
    camera.position.set(0,3.03,compact?Math.max(10.55,15/aspect):Math.max(13.18,23.1/aspect));
    camera.lookAt(0,compact?1.23:1.22,0);
    island.position.x=compact?-.27:Math.min(2.28,aspect*1.31);
    sun.position.x=compact?-3.66:island.position.x*1.85-3.38;
    island.rotation.y=Math.sin(time*.12)*.017+ry*.083;
    needles.position.x=Math.sin(time*.61)*.011;
    if(canReflect) {
      water.material.uniforms.clock.value=time;
      water.onBeforeRender=(last<0||Math.abs(time-last)>.036||last===time)?renderMirror:skipMirror;
      if(water.onBeforeRender===renderMirror)last=time;
    }
  }};
}
