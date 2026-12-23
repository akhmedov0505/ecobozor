/* Сцена three.js: свет, отражения, тени, перетаскивание, рендер только на экране */
window.Stage=function(box,o){o=o||{};if(!window.THREE)return null;var T=THREE,r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
var R=matchMedia('(prefers-reduced-motion:reduce)').matches,S={T:T,R:R,r:r};box.classList.add('live');
r.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.75:2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure||1;
var el=r.domElement;box.appendChild(el);el.setAttribute('role','img');el.setAttribute('aria-label',o.label||'Объёмная модель');S.el=el;
var s=S.scene=new T.Scene(),cam=S.cam=new T.PerspectiveCamera(o.fov||30,1,.1,o.far||120);
/* студия для отражений: белая комната с тремя светлыми окнами */
(function(){var e=new T.Scene(),g=new T.BoxGeometry(1,1,1);function b(x,y,z,w,h,d,c,i){var m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.material.color.multiplyScalar(i);m.position.set(x,y,z);m.scale.set(w,h,d);e.add(m)}
b(0,0,0,20,12,20,o.room||'#b9b6b0',.62);b(0,5.8,0,9,.1,6,'#fff',7);b(-9.6,1.5,2,.1,6,7,'#fff',5);b(9.6,2,-3,.1,4,5,o.kick||'#dfe8ff',3);b(0,-5.9,0,18,.1,18,o.ground||'#8a857c',.5);
var p=new T.PMREMGenerator(r);s.environment=p.fromScene(e,.035).texture;p.dispose()})();
var k=S.key=new T.DirectionalLight(o.keyColor||0xfff3e2,o.key==null?2.4:o.key);k.position.set.apply(k.position,o.keyPos||[-4,8,5]);k.castShadow=true;var q=o.span||5;k.shadow.mapSize.set(2048,2048);k.shadow.camera.left=k.shadow.camera.bottom=-q;k.shadow.camera.right=k.shadow.camera.top=q;k.shadow.camera.far=60;k.shadow.radius=o.soft||6;k.shadow.bias=-.0005;k.shadow.normalBias=.025;s.add(k);s.add(k.target);
S.floor=function(op){var f=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({opacity:op||.25}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);return f};
/* брусок со скруглёнными рёбрами */
S.rb=function(w,h,d,b,n){b=Math.min(b||.02,w/2.01,h/2.01,d/2.01);var W=w/2-b,H=h/2-b,p=new T.Shape();p.moveTo(-W,-H);p.lineTo(W,-H);p.lineTo(W,H);p.lineTo(-W,H);p.closePath();var g=new T.ExtrudeGeometry(p,{depth:Math.max(.0005,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:n||3,curveSegments:4});g.translate(0,0,-(d-2*b)/2);return g};
S.tex=function(w,h,f,rx,ry,data){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=8;if(!data)t.colorSpace=T.SRGBColorSpace;return t};
S.mat=function(c,ro,x){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:ro==null?.7:ro},x||{}))};
S.mesh=function(g,m,x,y,z,par){var a=new T.Mesh(g,m);a.position.set(x||0,y||0,z||0);a.castShadow=a.receiveShadow=true;(par||s).add(a);return a};
/* экранные координаты точки для подписей */
var v3=new T.Vector3();S.pin=function(p){v3.copy(p).project(cam);return{x:(v3.x*.5+.5)*S.w,y:(-v3.y*.5+.5)*S.h,z:v3.z}};
S.free=function(g){g.traverse(function(x){if(x.geometry)x.geometry.dispose()});if(g.parent)g.parent.remove(g)};
S.fit=function(){};function size(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;S.w=w;S.h=h;r.setSize(w,h,false);cam.aspect=w/h;S.fit(w,h);cam.updateProjectionMatrix();S.dirty=true}
S.drag=function(f,end){var d=null;el.style.cursor='grab';el.addEventListener('pointerdown',function(e){d=[e.clientX,e.clientY];S.held=true;el.style.cursor='grabbing';el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',function(e){if(!d)return;f(e.clientX-d[0],e.clientY-d[1],e);d=[e.clientX,e.clientY]});function u(e){if(!d)return;d=null;S.held=false;el.style.cursor='grab';if(end)end(e)}el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u)};
S.run=function(f){new ResizeObserver(size).observe(box);size();var on=false,t0=0;new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting}).observe(box);
(function k(){requestAnimationFrame(k);if(!on||document.hidden)return;var n=performance.now(),dt=Math.min(.25,(n-t0)/1000||.016);t0=n;f(n/1000,dt);r.render(s,cam)})()};
S.ease=function(u){u=Math.min(1,Math.max(0,u));return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};S.out=function(u){u=Math.min(1,Math.max(0,u));return 1-Math.pow(1-u,4)};S.cl=function(u){return Math.min(1,Math.max(0,u))};
return S};
