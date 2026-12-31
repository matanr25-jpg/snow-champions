document.title="Snow Ski Simulator";document.body.insertAdjacentHTML("afterbegin","<canvas id=\"gl\" aria-label=\"Rennansicht\"></canvas>\n\n<div id=\"title\"><select class=\"lang\" aria-label=\"Sprache\"></select>\n <span class=\"purse\" id=\"tPurse\"></span>\n <h1><span>Snow Ski</span><span>Simulator</span></h1>\n <p>Schneemobil-Rennen auf fünf Strecken</p>\n <nav><button class=\"go\" id=\"enter\">SPIELEN</button><button class=\"alt2\" id=\"tFriends\">Freunde</button><button class=\"alt2\" id=\"tShop\">Shop</button></nav>\n</div>\n\n<div id=\"shop\" hidden>\n <header><h2>Shop</h2><span class=\"purse\" id=\"sPurse\"></span></header>\n <main><div class=\"seg\" id=\"sTabs\"></div><div id=\"sGrid\"></div><p id=\"sTip\"></p></main>\n <div id=\"sFoot\"><button class=\"go\" id=\"sBuy\" hidden></button><button class=\"go alt\" id=\"sBack\" style=\"font-size:26px;min-height:48px\">Zurück zum Menü</button></div>\n</div>\n\n<div id=\"menu\" hidden>\n <header><h1>Snow Ski Simulator</h1><p>Schneemobil-Rennen auf fünf Strecken</p><button class=\"purse\" id=\"bShop\"></button></header>\n <main>\n  <div class=\"row\"><div class=\"seg\" id=\"mode\"></div></div>\n  <div class=\"row\"><div id=\"tracks\"></div><div id=\"tinfo\"></div></div>\n  <div class=\"row\" id=\"friends\" hidden>\n   <label>Dein Name <input id=\"nick\" maxlength=\"12\" autocomplete=\"off\" placeholder=\"Name im Rennen\"></label>\n   <div class=\"fbox\"><b>Online-Rennen mit Freunden</b><p id=\"fMsg\" role=\"status\"></p>\n    <div id=\"fJoin\" hidden><button class=\"mini\" id=\"fOpen\">Raum öffnen</button><input id=\"fCode\" inputmode=\"numeric\" maxlength=\"6\" autocomplete=\"off\" placeholder=\"Code\" aria-label=\"Raumcode\"><button class=\"mini\" id=\"fGo\">Beitreten</button></div>\n    <div id=\"fRoom\" hidden><span id=\"fNum\"></span><ul id=\"fList\"></ul><button class=\"mini\" id=\"fLink\">Einladungslink kopieren</button><p class=\"note\">Die Geräte verbinden sich direkt. Gib den Code nur Leuten, die du kennst.</p><button class=\"mini\" id=\"fLeave\">Raum verlassen</button></div></div>\n   <div class=\"fbox\"><b>Freund herausfordern</b><p>Drücke nach einem Rennen \"Freund herausfordern\" und schick den Code. Dein Freund fügt ihn hier ein und fährt gegen deine Aufnahme.</p>\n    <textarea id=\"fText\" rows=\"2\" autocomplete=\"off\" placeholder=\"Nachricht von einem Freund einfügen\" aria-label=\"Herausforderungscode\"></textarea><p id=\"fErr\" role=\"status\"></p><button class=\"mini\" id=\"fRace\">Gegen die Aufnahme fahren</button></div>\n   <button class=\"mini\" id=\"fSame\">Zwei Spieler an diesem Computer, geteilter Bildschirm</button>\n  </div>\n  <div class=\"row\" id=\"playersRow\"><div class=\"seg\" id=\"players\"></div></div>\n  <div class=\"row\"><b id=\"s1\">Dein Schlitten</b><div class=\"sleds\" id=\"sled0\"></div><div class=\"stats\" id=\"stats\"></div></div>\n  <div class=\"row\" id=\"row2\" hidden><b>Schlitten von Spieler 2</b><div class=\"sleds\" id=\"sled1\"></div></div>\n  <div class=\"row\" id=\"lanesRow\"><b>Fahrer am Start</b><div class=\"seg\" id=\"lanes\"></div></div>\n  <div class=\"row\" id=\"levelRow\"><b>Stärke der Gegner</b><div class=\"seg\" id=\"level\"></div></div>\n  <div class=\"row\"><b>Sprache</b><select class=\"lang\" aria-label=\"Sprache\"></select></div>\n  <div class=\"row\"><b>Grafik</b><div class=\"seg\" id=\"gfx\"></div></div>\n  <button class=\"go\" id=\"start\">ZUM START</button>\n  <p id=\"keys\"></p>\n </main>\n</div>\n\n<div id=\"huds\"></div>\n<div id=\"bar\" hidden><button id=\"bPause\">Pause</button><button id=\"bMute\">Ton an</button></div>\n<div id=\"touch\" hidden>\n <button data-k=\"left\" style=\"left:16px;bottom:24px\" aria-label=\"Links\"><svg viewBox=\"0 0 24 24\"><path d=\"M17 3v18L4 12z\"/></svg></button>\n <button data-k=\"right\" style=\"left:108px;bottom:24px\" aria-label=\"Rechts\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 3v18l13-9z\"/></svg></button>\n <button data-k=\"brake\" style=\"right:16px;bottom:112px\">Bremse</button>\n <button data-k=\"turbo\" style=\"right:16px;bottom:24px;background:#ffd21f;color:#14171c\">Turbo</button>\n</div>\n<div id=\"hint\" hidden></div>\n<div class=\"sheet\" id=\"sheet\" hidden><section id=\"card\"></section></div>\n\n");
const CG=(()=>{let sdk=null,on=false;const go=f=>{try{f&&f(sdk)?.catch?.(()=>{})}catch{}};const c={muted:false,onmute(){},
 get store(){return c.data||localStorage},data:null,
 play(v){if(!sdk||v===on)return;on=v;go(x=>v?x.game.gameplayStart():x.game.gameplayStop())},happy(){if(sdk)go(x=>x.game.happytime())},loaded(){if(sdk)go(x=>x.game.loadingStop())}};
 const init=(async()=>{const x=window.CrazyGames?.SDK;if(!x)return;await x.init();if(x.environment==='disabled')return;sdk=x;go(q=>q.game.loadingStart());
  const set=v=>{c.muted=!!v?.muteAudio;c.onmute()};try{set(x.game.settings);x.game.addSettingsChangeListener(set)}catch{}
  try{x.data.getItem('snow.opt');c.data=x.data}catch{}})().catch(()=>{});
 c.ready=Promise.race([init,new Promise(f=>setTimeout(f,4000))]);return c})();
const place=n=>"Platz {n}".replace("{n}",n),placeC=n=>"Platz {n} in der Meisterschaft".replace("{n}",n);
/* ---------- rooms: players find each other by a code, then talk directly, everyone to everyone ---------- */
const Rooms=(()=>{
 const PRE='snow-ski-sim-r1-',MAX=8,wait=(p,ms)=>Promise.race([p,new Promise((_,f)=>setTimeout(()=>f({code:'timeout'}),ms))]);
 let lib;const load=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>ok(window.Peer);s.onerror=()=>{lib=null;s.remove();no({code:'offline'})};document.head.append(s)});
 const open=(P,id)=>wait(new Promise((ok,no)=>{const p=new P(id,{debug:0,...window.SNOW_PEER});p.once('open',()=>ok(p));p.once('error',e=>{p.destroy();no({code:e.type==='unavailable-id'?'taken':'offline'})})}),12000);
 async function join(code,create){
  const P=await load(),me=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const links=new Map(),subs=[];let peer,hub=null,claiming=false,mine={},seq=0,gone=false;
  const all=()=>[{peer:me,sameTab:true,kind:'viewer',presence:mine},...[...links].filter(([,l])=>l.p).map(([id,l])=>({peer:id,kind:'viewer',presence:l.p}))];
  const fire=()=>{if(!gone)subs.forEach(f=>f({peers:all()}))},msg=()=>({q:++seq,p:mine,k:[...links.keys()],h:hub?1:0});
  const cast=()=>{const m=msg();for(const l of links.values())if(l.c.open&&(l.c.dataChannel?.bufferedAmount??0)<65536)try{l.c.send(m)}catch{}};
  const drop=(id,c)=>{const l=links.get(id);if(l&&(!c||l.c===c)){links.delete(id);try{l.c.close()}catch{}fire()}};
  const link=c=>new Promise(ok=>{const id=c.peer;
   if(gone||id===me||!/^[0-9a-f]{24}$/.test(id)||links.size>=MAX-1&&!links.has(id)){c.on('open',()=>c.close());return ok(false)}
   c.on('open',()=>{const old=links.get(id);if(old&&old.c!==c&&old.c.open){ // both called each other at once: keep the call from the lower id
      if((c.metadata?.from===me)===(me<id)){old.c.close()}else{c.close();return ok(true)}}
    links.set(id,{c,p:old?.p??null,q:old?.q??0,t:performance.now()});try{c.send(msg())}catch{}ok(true)});
   c.on('data',m=>{const l=links.get(id);if(!l||l.c!==c||!m||typeof m!=='object'||!(m.q>l.q)||!m.p||typeof m.p!=='object'||Array.isArray(m.p)||JSON.stringify(m.p).length>4096)return;
    l.q=m.q;l.p=m.p;l.h=m.h===1;l.t=performance.now();if(Array.isArray(m.k))for(const o of m.k.slice(0,MAX))if(typeof o==='string'&&o>me&&!links.has(o)&&links.size<MAX-1&&!calls.has(o))call(o);fire()});
   c.on('close',()=>{drop(id,c);ok(false)});c.on('error',()=>{drop(id,c);ok(false)})});
  const calls=new Set(),call=id=>{calls.add(id);setTimeout(()=>calls.delete(id),9000);return link(peer.connect(id,{reliable:false,serialization:'json',metadata:{from:me}}))};
  const claim=async()=>{claiming=true;try{const h=await open(P,PRE+code);if(gone)return h.destroy();hub=h;h.on('connection',c=>c.on('open',()=>{try{c.send({list:[me,...links.keys()]})}catch{}setTimeout(()=>c.close(),2500)}));h.on('disconnected',()=>{if(!gone&&!h.destroyed)setTimeout(()=>{if(!gone&&h.disconnected&&!h.destroyed)h.reconnect()},2000)});h.on('error',()=>{});h.on('close',()=>{if(hub===h)hub=null})}finally{claiming=false}};
  try{
   peer=await open(P,me);let unavailable;peer.on('error',e=>{if(e.type==='peer-unavailable')unavailable?.()});peer.on('connection',link);
   peer.on('disconnected',()=>{if(!gone&&!peer.destroyed)setTimeout(()=>{if(!gone&&peer.disconnected&&!peer.destroyed)peer.reconnect()},2000)});
   if(create)await claim();
   else{
    const list=await wait(new Promise((ok,no)=>{unavailable=()=>no({code:'no_room'});const c=peer.connect(PRE+code,{reliable:true,serialization:'json'});c.on('data',m=>{ok(Array.isArray(m?.list)?m.list.filter(i=>/^[0-9a-f]{24}$/.test(i)):[]);setTimeout(()=>c.close(),200)});c.on('error',()=>no({code:'failed'}))}),15000);unavailable=null;
    if(list.length>=MAX)throw {code:'full'};if(!list.length)throw {code:'no_room'};
    const got=await wait(new Promise(ok=>{let n=list.length;for(const id of list)call(id).then(v=>{if(v)ok(true);else if(!--n)ok(false)})}),15000);if(!got)throw {code:'failed'};
   }
  }catch(e){gone=true;peer?.destroy();hub?.destroy();throw e}
  const beat=setInterval(()=>{const now=performance.now();for(const [id,l] of links)if(now-l.t>12000)drop(id);cast();
   if(!hub&&!claiming&&![...links.values()].some(l=>l.h)&&[me,...links.keys()].sort()[0]===me)claim().catch(()=>{})},1000);
  return {presence:async x=>{mine={...mine,...x};cast();fire()},peers:all,onPeers(f){subs.push(f);queueMicrotask(fire)},leave:async()=>{if(gone)return;gone=true;clearInterval(beat);for(const l of links.values())try{l.c.close()}catch{}setTimeout(()=>{peer.destroy();hub?.destroy()},60)}};
 }
 return {join};
})();
Promise.all([CG.ready,SNOW.css]).then(()=>{
/* ---------- helpers ---------- */
const $=id=>document.getElementById(id), V3=THREE.Vector3;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sstep=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const angle=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const fmt=t=>{if(t==null)return '–';const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2)};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches, coarse=matchMedia('(pointer: coarse)').matches;
const store={get(k,d){try{return JSON.parse(CG.store.getItem('snow.'+k))??d}catch{return d}},set(k,v){try{CG.store.setItem('snow.'+k,JSON.stringify(v))}catch{}}};

/* ---------- data ---------- */
const TRACKS=[
 {id:'forest',name:'Kiefernwald',info:'Breit und schnell zwischen Kiefern. Gut für den Anfang.',card:'#2c7d5b',laps:3,hw:12,wall:8,amp:5,grip:5,
  pts:[[0,0],[0,120],[30,220],[120,270],[220,240],[260,150],[220,60],[240,-40],[200,-130],[90,-160],[10,-110]],
  ramps:[.36,.7],men:[.2,.52,.83],ha:16,hb:0,hs:50,far:46,
  top:'#2a7fd4',hor:'#d3ecfb',sun:'#ffe3b4',sunI:.72,sky:'#dcefff',gnd:'#9db8d8',amb:.62,dir:[.66,.4,.42],snow:'#ffffff',steep:'#b9d2e8',track:'#eef6fc',dye:'#1f66d0',fog:[110,620],flakes:.35,prop:'pine',n:900},
 {id:'lake',name:'Gefrorener See',info:'Glattes Eis im Abendlicht. Früh einlenken und rutschen lassen.',card:'#e0673f',laps:3,hw:14,wall:9,amp:0,grip:2.7,
  pts:[[0,0],[-20,130],[60,230],[190,230],[240,150],[195,85],[210,15],[290,-10],[380,60],[470,20],[470,-110],[360,-180],[200,-160],[70,-130]],
  ramps:[.31,.78],men:[.13,.47,.62],ha:5,hb:0,hs:60,far:60,
  top:'#4a45a0',hor:'#ffb79e',sun:'#ffd2a6',sunI:.7,sky:'#e8c3d8',gnd:'#8f7fb8',amb:.66,dir:[-.75,.3,.45],snow:'#ffffff',steep:'#b9a9d2',track:'#a9dbe6',dye:'#d61f3a',fog:[110,640],flakes:.12,prop:'shard',n:420},
 {id:'aurora',name:'Polarlicht-Nacht',info:'Ein Nachtrennen unter dem Polarlicht.',card:'#1d3a6e',laps:3,hw:11,wall:7,amp:7,grip:4.7,
  pts:[[0,0],[0,110],[-70,190],[-60,290],[50,330],[130,270],[115,175],[180,100],[280,140],[360,90],[340,-20],[240,-60],[200,-150],[90,-170],[20,-100]],
  ramps:[.17,.5,.74],men:[.3,.62,.88],ha:18,hb:2,hs:45,far:60,
  top:'#050a22',hor:'#1b5a72',sun:'#a9d4ff',sunI:.5,sky:'#5f8fd0',gnd:'#26406e',amb:.72,dir:[-.45,.5,-.5],snow:'#cfe2ff',steep:'#5d7db4',track:'#bcd6f7',dye:'#ff5a4a',fog:[70,480],flakes:.2,prop:'pine',n:800,night:1},
 {id:'storm',name:'Sturmpass',info:'Schneesturm, schlechte Sicht, steile Anstiege. Folge den Fahnen.',card:'#6d7f92',laps:3,hw:11,wall:6,amp:12,grip:4.2,
  pts:[[0,0],[20,140],[120,190],[130,300],[240,350],[340,290],[310,180],[390,100],[370,-20],[270,-50],[230,-150],[110,-190],[10,-120]],
  ramps:[.24,.57,.81],men:[.12,.4,.69],ha:26,hb:4,hs:35,far:50,
  top:'#8ba0b4',hor:'#c6d3dd',sun:'#ffffff',sunI:.3,sky:'#eef4f8',gnd:'#8d9cad',amb:.75,dir:[.3,.8,.2],snow:'#f2f6f9',steep:'#7d8a98',track:'#e4ecf2',dye:'#e8501e',fog:[18,210],flakes:1,prop:'rock',n:420},
 {id:'canyon',name:'Eisschlucht',info:'Enge Kurven zwischen Eiswänden, mit vier Sprüngen. Für Profis.',card:'#0f8f9c',laps:3,hw:9.5,wall:2.6,amp:8,grip:4.4,
  pts:[[0,0],[-10,110],[55,185],[35,280],[110,355],[215,330],[235,235],[165,150],[210,65],[310,85],[380,175],[480,150],[500,30],[420,-70],[290,-60],[190,-140],[70,-130]],
  ramps:[.13,.34,.6,.86],men:[.22,.48,.74],ha:15,hb:15,hs:13,far:30,
  top:'#1273b8',hor:'#c9fbf3',sun:'#fff6e0',sunI:.7,sky:'#d6fbff',gnd:'#5fb0c4',amb:.62,dir:[.5,.5,-.45],snow:'#f7ffff',steep:'#4fc0d2',track:'#dff6fb',dye:'#d6263a',fog:[90,560],flakes:.25,prop:'shard',n:420}
];
const SLEDS=[
 {name:'Blitz',c:'#e01f2d',c2:'#ffffff',v:39.4,a:13.5,g:.97,w:[95,60,65]},
 {name:'Wolf',c:'#1c62d1',c2:'#ffd21f',v:38.4,a:15.2,g:1.02,w:[80,78,80]},
 {name:'Sturm',c:'#ff8a00',c2:'#14171c',v:37.7,a:18.5,g:1,w:[65,98,72]},
 {name:'Bär',c:'#1f9d57',c2:'#ffffff',v:37.9,a:15,g:1.12,w:[68,75,98]}
];
const RIVALS=[['Nova','#8e3bd1','#ffd21f'],['Blaze','#14171c','#ff5a4a'],['Maya','#ff5fa2','#ffffff'],['Rex','#00a7b8','#ffffff'],['Kai','#ffd21f','#14171c'],['Finn','#f2f4f6','#e01f2d'],['Luna','#7a4a25','#ffcf8a'],['Zoe','#5dbb2f','#14171c']];
const PTS=[10,8,6,5,4,3,2,1], LEVELS=[['Leicht',.865],['Normal',.94],['Schwer',.995]];
const fresh=!store.get('opt',null),RTL=document.documentElement.dir==='rtl';
const opt=Object.assign({mode:'champ',track:0,players:1,sled:[0,1],lanes:6,level:1,mute:false,gfx:coarse?1:2},store.get('opt',{}));
if(coarse)opt.players=1;
const best=store.get('best',{});

/* ---------- renderer ---------- */
let R;
try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:opt.gfx===0,powerPreference:'high-performance'})}
catch(e){$('tinfo').textContent='Dieser Browser kann keine 3D-Grafik anzeigen (WebGL).';throw e}
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.autoClear=false;
let ratio=1;
const scene=new THREE.Scene(), cams=[0,1].map(()=>new THREE.PerspectiveCamera(62,1,.3,2600));
const sun=new THREE.DirectionalLight();
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;
Object.assign(sun.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:260});
scene.add(sun,sun.target);
const time={value:0};

/* ---------- graphics: shared shader parts ----------
 Colours are written as sRGB and turned linear inside the shaders. The scene is drawn in HDR to a texture; post() then adds
 ambient occlusion, volumetric fog and bloom, and finishes with ACES tone mapping. Quality 0 skips post() and tone maps in the materials. */
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
// e exposure, sun and env light, vol [density, height falloff, sun shafts], ca caustics on ice walls, ponds how many melt ponds
const GX={forest:{e:.7,sun:3.5,env:.6,vol:[.0055,.17,.36],ca:0,ponds:2,cloud:.9},lake:{e:.86,sun:2.6,env:1,vol:[.010,.22,.8],ca:.5,ponds:2,cloud:1},
 aurora:{e:1.3,sun:.85,env:.85,vol:[.010,.24,.6],ca:0,ponds:2,cloud:0},storm:{e:.72,sun:.6,env:.95,vol:[.02,.07,.12],ca:0,ponds:0,cloud:.4},canyon:{e:.64,sun:3.2,env:.62,vol:[.008,.2,.34],ca:1,ponds:2,cloud:.8}};
const NOISE=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float crack(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float d=length(g+vec2(h21(i+g),h21(i+g+31.7))-f);if(d<a){b=a;a=d;}else b=min(b,d);}return b-a;}
float caust(vec2 uv,float t){vec2 p=mod(uv*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}
c=1.17-pow(c/4.,1.4);return min(pow(abs(c),8.),3.);}
`;
// tiling surface detail made from noise. RG normal, B roughness, A cavity occlusion
const detail=(()=>{
 const n=256,H=new Float32Array(n*n),D=new Uint8Array(n*n*4);let sd=9;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(const [c,a] of [[6,1],[13,.6],[29,.34],[61,.2],[119,.12]]){const g=Array.from({length:c*c},r);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*c,v=y/n*c,i=Math.floor(u),j=Math.floor(v),s=t=>t*t*(3-2*t),f=s(u-i),q=s(v-j),i2=(i+1)%c,j2=(j+1)%c;
   H[y*n+x]+=a*lerp(lerp(g[j*c+i],g[j*c+i2],f),lerp(g[j2*c+i],g[j2*c+i2],f),q)}}
 const at=(x,y)=>H[((y+n)%n)*n+(x+n)%n];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,h=at(x,y),m=(at(x-5,y)+at(x+5,y)+at(x,y-5)+at(x,y+5))/4;
  D[i]=clamp(.5-(at(x+1,y)-at(x-1,y))*1.7)*255;D[i+1]=clamp(.5-(at(x,y+1)-at(x,y-1))*1.7)*255;D[i+2]=clamp(h/2.26*1.7-.35)*255;D[i+3]=clamp(1-Math.max(0,m-h)*2.4)*255}
 const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})();
const U={uT:time,uNM:{value:detail},uSunD:{value:new V3(0,1,0)},uSunC:{value:new THREE.Color()},uSky:{value:new THREE.Color()},uHaze:{value:new THREE.Color()},uCa:{value:0},uMH:{value:.0007},
 uRefl:{value:null},uReflM:{value:new THREE.Matrix4()},uReflOn:{value:0},uReflY:{value:0},HW:{value:12},WIDE:{value:30},uFog:{value:new THREE.Vector2(100,600)}};
const UHEAD=`varying vec3 vWP;uniform float uMH,uT,uCa,uReflOn,uReflY,HW,WIDE;uniform sampler2D uNM,uRefl;uniform vec3 uSunD,uSunC,uSky,uHaze;uniform mat4 uReflM;uniform vec2 uFog;`+NOISE;

/* soft shadows: look for the blocker first, then blur by its distance, so contact stays crisp and tall trees go soft */
{const C=THREE.ShaderChunk,a='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',i=C.shadowmap_pars_fragment.indexOf(a),j=C.shadowmap_pars_fragment.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);
 C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.slice(0,i)+a+`
 vec2 tx=1./shadowMapSize;float an=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),b=0.,n=0.;
 for(int i=0;i<6;i++){float f=float(i),r=sqrt((f+.5)/6.)*7.,q=f*2.39996+an;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(q),sin(q))*r*tx));if(d<shadowCoord.z-.0004){b+=d;n+=1.;}}
 if(n>.5){float pen=clamp((shadowCoord.z-b/n)*260.,1.3,8.);shadow=0.;shadowCoord.z-=.0001+pen*.0001;for(int i=0;i<12;i++){float f=float(i),r=sqrt((f+.5)/12.)*pen,q=f*2.39996+an;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(q),sin(q))*r*tx,shadowCoord.z);}shadow/=12.;}
`+C.shadowmap_pars_fragment.slice(j)}

/* fx() turns a three.js material linear and adds the surface work for its kind:
 snow, track (groomed snow with a painted map), ice (track over a frozen lake), obj (props and sleds), peak, plain */
const SURF={
 snow:{color:`float mac=fbm(vWP.xz*.035);diffuseColor.rgb*=mix(vec3(.80,.87,.97),vec3(1.),smoothstep(.3,.62,mac))*(.95+.05*vn(vWP.xz*.7));`},
 track:{color:`float mac=fbm(vWP.xz*.05);diffuseColor.rgb*=mix(vec3(.84,.9,.98),vec3(1.),smoothstep(.3,.62,mac));`},
 ice:{color:`float lat=abs(vUv.x-.5)*WIDE,mac=fbm(vWP.xz*.05);
 vec3 Vr=normalize(vWP-cameraPosition);vec2 slope=Vr.xz/max(-Vr.y,.22);
 float dye=smoothstep(.12,.3,max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)-.42);
 float iceK=smoothstep(HW+.05,HW-.25,lat)*(1.-dye),dust=smoothstep(.6,.82,fbm(vWP.xz*vec2(.11,.16)+4.)+.12*vn(vWP.xz*3.))*.65;
 vec2 p1=vWP.xz+slope*.35,p2=vWP.xz+slope*1.3;
 vec2 wob=vec2(vn(vWP.xz*.5),vn(vWP.xz*.5+17.))*.9;float fw=length(fwidth(vWP.xz))*.12,
 cr=smoothstep(.022+fw,0.,crack((vWP.xz+wob)*.115))+.5*smoothstep(.07+fw,0.,crack((p1+wob)*.115))+.3*smoothstep(.05+fw,0.,crack((p2+wob)*.31+5.))*smoothstep(.4,.6,vn(p2*.12));
 vec3 deep=mix(vec3(.012,.075,.13),vec3(.05,.27,.34),smoothstep(.25,.7,fbm(p2*.09)));
 deep+=vec3(.25,.75,.8)*caust(p2*.1,uT*.4)*.2*uSunC*.4;
 deep+=vec3(.5,.74,.82)*min(cr,1.)*.6;
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(deep,vec3(.72,.8,.88),dust),iceK);`},
 obj:{color:`
#ifdef LIV
float mw=fwidth(vM.x)*.8+.0008,mk=fwidth(vM.y)*.8+.0008;diffuseColor.rgb=mix(diffuseColor.rgb,pow(vB,vec3(2.2)),smoothstep(-mw,mw,vM.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.008,.01),smoothstep(-mk,mk,vM.y));
#endif
float snowy=smoothstep(.62,.9,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b));diffuseColor.rgb*=.9+.2*vn((vWP.xz+vWP.y)*5.);`},
 peak:{color:`{float hi=smoothstep(10.,150.,vWP.y),st=fbm(vec2((vWP.x+vWP.z)*.05+vWP.y*.02,vWP.y*.018)),br=fbm(vWP.xz*.045+vWP.y*.03);
 vec3 fn=normalize(cross(dFdx(vWP),dFdy(vWP)));float li=clamp(dot(normalize(fn+vec3(st-.5,0.,br-.5)*1.5),uSunD),0.,1.);
 float rock=smoothstep(.46,.6,st*.6+br*.5-hi*.05);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(mix(1.12,.62,rock)*(.82+.4*li)),hi);diffuseColor.rgb+=uSunC*uHaze*.03*li*hi;}`}
};
const BUMP=`vec3 Nw=inverseTransformDirection(normal,viewMatrix),Vw=normalize(cameraPosition-vWP);float fd=length(cameraPosition-vWP);`;
SURF.leaf={color:`diffuseColor.rgb*=.8+.4*vn(vWP.xz*.21);float sn=smoothstep(.56,.74,vn(vWP.xz*2.3+vWP.y*2.9)*.6+(1.-abs(vUv.x-.5)*2.)*.42+vUv.y*.12-.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),sn*.9);float snowy=smoothstep(.3,.6,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b));`};
SURF.mount={color:`vec3 Ng=normalize(cross(dFdx(vWP),dFdy(vWP)));float hz=0.;`};
SURF.rock={color:`float snowy=0.;`};
const NORM={
 rock:BUMP+`vec4 d1=mix(texture2D(uNM,vWP.xz*.17),texture2D(uNM,vec2(vWP.x+vWP.z,vWP.y*1.3)*.17),smoothstep(.75,.45,abs(Nw.y))),d2=texture2D(uNM,(vWP.xz+vWP.y*.7)*.55);
 vec2 dn=(d1.xy-.5)*1.9+(d2.xy-.5)*.9;float top=Nw.y;Nw=normalize(Nw+vec3(dn.x,dn.y*.6,dn.y));snowy=smoothstep(.42,.6,top+(d1.b-.5)*.5);if(snowy>.5)Nw=normalize(Nw+vec3(0.,.8,0.));
 normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);diffuseColor.rgb=mix(mix(vec3(.05,.055,.065),vec3(.19,.19,.2),d1.b)*d2.a,vec3(.84,.89,.95),snowy);roughnessFactor=.95;float cav=1.;`,
 leaf:BUMP+`if(!gl_FrontFacing){Nw=inverseTransformDirection(-normal,viewMatrix);normal=-normal;}float cav=1.;`,
 mount:BUMP+`vec2 uvm=vWP.xz*.011;vec4 d1=texture2D(uNM,uvm),d2=texture2D(uNM,vec2(vWP.x+vWP.z,vWP.y*2.2)*.0085),d3=texture2D(uNM,vWP.xz*.0031+.3);
 vec2 dn=(d1.xy-.5)*.9+(d2.xy-.5)*.7+(d3.xy-.5)*.8;Nw=normalize(Nw+vec3(dn.x,0.,dn.y));normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);
 float rk=smoothstep(.64,.5,Nw.y+(d2.b-.5)*.34+(d3.b-.5)*.2);vec3 roc=mix(vec3(.055,.06,.075),vec3(.20,.19,.19),d2.b);diffuseColor.rgb=mix(vec3(.86,.9,.96),roc,rk);float cav=mix(1.,d2.a*d1.a,.8);`,
 snow:BUMP+`float side=smoothstep(.86,.6,Nw.y);vec4 d1=mix(texture2D(uNM,vWP.xz*vec2(.045,.09)),texture2D(uNM,vec2(vWP.x+vWP.z,vWP.y*1.5)*.06),side),d2=texture2D(uNM,vWP.xz*.42+.37);
 vec2 dn=(d1.xy-.5)*1.15+(texture2D(uNM,vWP.zx*vec2(.019,-.013)).xy-.5)*.7+(d2.xy-.5)*.55*smoothstep(45.,5.,fd);Nw=normalize(Nw+vec3(dn.x,0.,dn.y));roughnessFactor=mix(.55,.98,d1.b);float cav=mix(1.,d1.a*mix(1.,d2.a,.6),.7);normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);`,
 track:BUMP+`vec4 d1=texture2D(uNM,vWP.xz*.07),d2=texture2D(uNM,vWP.xz*.5+.37);vec2 dn=(d1.xy-.5)*.9+(d2.xy-.5)*.7*smoothstep(50.,6.,fd);
 float lat=(vUv.x-.5)*WIDE,cw=fwidth(lat)*2.6,on=smoothstep(HW,HW-.6,abs(lat))*smoothstep(.95,.25,cw),h=.0085*sin(lat*22.)*on;
 vec3 sx=dFdx(vWP),sy=dFdy(vWP),ga=cross(sy,Nw),gb=cross(Nw,sx);float det=dot(sx,ga);Nw=normalize(abs(det)*Nw-sign(det)*(dFdx(h)*ga+dFdy(h)*gb));
 Nw=normalize(Nw+vec3(dn.x,0.,dn.y));roughnessFactor=mix(.42,.95,d1.b);float cav=mix(1.,d1.a*d2.a,.6)*(1.+h*9.);normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);`,
 ice:BUMP+`vec4 d1=texture2D(uNM,vWP.xz*.05),d2=texture2D(uNM,vWP.xz*.5+.37);float soft=max(1.-iceK,dust);
 vec2 dn=(d1.xy-.5)*mix(.09,1.,soft)+(d2.xy-.5)*mix(.035,.8,soft)*smoothstep(50.,6.,fd);Nw=normalize(Nw+vec3(dn.x,0.,dn.y));
 roughnessFactor=mix(mix(.07,.2,d1.b),.9,soft);float cav=1.;normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);`,
 obj:BUMP+`vec4 d1=texture2D(uNM,(vWP.xz+vWP.y)*.9);roughnessFactor=mix(roughnessFactor,.9,snowy*SNOWY)*mix(.8,1.2,d1.b);float cav=1.;`
};
// subsurface scattering, ambient occlusion, sparkle, caustics, planar reflection and the Fresnel rim
const LIT={
 snow:`{float sh=clamp(dot(directLight.color,vec3(1.))/max(dot(uSunC,vec3(1.)),.001),0.,1.),nl=dot(Nw,uSunD),wrap=clamp((nl+.55)/1.55,0.,1.)-clamp(nl,0.,1.);
 reflectedLight.indirectDiffuse*=cav;reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(vec3(.30,.52,.86)*wrap*(.25+.75*sh)+vec3(.35,.6,.9)*pow(clamp(dot(-Vw,uSunD),0.,1.),5.)*.22*sh);
 vec2 g=vWP.xz*17.,gi=floor(g);float ga=h21(gi),gb=h21(gi+7.7),tw=fract(ga*19.+dot(Vw.xz,vec2(7.,11.))*(.5+gb));
 reflectedLight.directSpecular+=uSunC*smoothstep(.93,1.,tw)*step(.8,gb)*smoothstep(.32,.05,length(fract(g)-.5))*smoothstep(26.,5.,fd)*2.6*sh*GLINT;
 #ifdef WALLS
 if(uCa>0.)reflectedLight.directDiffuse+=vec3(.25,.8,.85)*uSunC*caust(vec2(vWP.x+vWP.z,vWP.y*1.3)*.07,uT*.5)*side*smoothstep(12.,0.,vWP.y)*.32*uCa;
 #endif
 reflectedLight.indirectSpecular+=uSky*pow(1.-clamp(dot(Nw,Vw),0.,1.),4.)*.12;}`,
 ice:`{float nv=clamp(dot(Nw,Vw),0.,1.),fr=.05+.95*pow(1.-nv,4.),k=iceK*(1.-dust);vec4 q=uReflM*vec4(vWP.x,uReflY,vWP.z,1.);vec2 ruv=q.xy/q.w+dn*vec2(.22,.3);
 vec3 rf=uReflOn>.5?texture2D(uRefl,clamp(ruv,.002,.998)).rgb:uHaze*.9;reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,rf*fr,k);reflectedLight.directDiffuse*=1.-fr*k;reflectedLight.indirectDiffuse*=1.-fr*k;}`,
 obj:`{float rim=pow(1.-clamp(dot(Nw,Vw),0.,1.),3.);float sh=clamp(dot(directLight.color,vec3(1.))/max(dot(uSunC,vec3(1.)),.001),0.,1.);
 reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*vec3(.3,.5,.85)*snowy*(clamp((dot(Nw,uSunD)+.55)/1.55,0.,1.)-clamp(dot(Nw,uSunD),0.,1.))*.7;
 reflectedLight.indirectSpecular+=rim*(uSky*.5+uSunC*.35*clamp(dot(-Vw,uSunD)*.6+.4,0.,1.)*(.4+.6*sh))*RIM*(.55+.45*Nw.y);}`
};
LIT.track=LIT.snow;
LIT.rock=LIT.obj;
LIT.leaf=`{float sh=clamp(dot(directLight.color,vec3(1.))/max(dot(uSunC,vec3(1.)),.001),0.,1.);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(.16+.55*pow(clamp(dot(-Vw,uSunD),0.,1.),3.))*sh*mix(vec3(.9,1.1,.4),vec3(.5,.7,1.),snowy);
 reflectedLight.indirectSpecular=uSky*pow(1.-clamp(abs(dot(Nw,Vw)),0.,1.),3.)*.10;reflectedLight.directSpecular*=.4;}`;
LIT.mount=`{reflectedLight.indirectDiffuse*=cav;reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*vec3(.25,.45,.8)*(1.-rk)*.12;reflectedLight.indirectSpecular*=.2;reflectedLight.directSpecular*=.3;
 float hzz=1.-exp(-max(fd-250.,0.)*uMH);hzz=max(hzz,smoothstep(70.,-10.,vWP.y)*.85);hz=clamp(hzz,0.,1.);}`;
function fx(m,kind='plain',o={}){
 const hdr=o.hdr||1,def=`\n#define SNOWY ${(o.snowy??1).toFixed(2)}\n#define RIM ${(o.rim??.5).toFixed(2)}\n#define GLINT ${(o.glint??1).toFixed(2)}\n${o.walls?'#define WALLS\n':''}${o.liv?'#define LIV\nvarying vec2 vM;varying vec3 vB;\n':''}`;
 m.extensions={derivatives:true};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='varying vec3 vWP;\n'+(o.liv?'attribute vec2 mask;attribute vec3 color2;varying vec2 vM;varying vec3 vB;\n':'')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.liv?'vM=mask;vB=color2;':'')).replace('#include <fog_vertex>',`#include <fog_vertex>
  {vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;
  #endif
  vWP=(modelMatrix*wq).xyz;}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>'+def+UHEAD)
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=pow(max(diffuseColor.rgb,0.),vec3(2.2))*'+hdr.toFixed(2)+';\n'+(SURF[kind]?.color||''))
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(NORM[kind]||''))
   .replace('#include <tonemapping_fragment>',(kind==='mount'?'gl_FragColor.rgb=mix(gl_FragColor.rgb,uHaze,hz);\n':'')+'#include <tonemapping_fragment>').replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(LIT[kind]||''))};
 m.customProgramCacheKey=()=>kind+def+hdr;return m;
}
const std=o=>new THREE.MeshStandardMaterial({roughness:.9,metalness:0,...o});

/* ---------- graphics: quality and post-processing ---------- */
let gfx=2,Q,P=null,tierT=0;
const TIER=[{px:1.1e6},{px:1.25e6,steps:8,ao:6,bloom:4,refl:.35,msaa:4},{px:2.9e6,steps:14,ao:10,bloom:5,refl:.6,msaa:4}];
const hdrOK=(()=>{if(!R.capabilities.isWebGL2)return false;const g=R.getContext();g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_color_buffer_half_float');
 const t=g.createTexture(),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,4,4,0,g.RGBA,g.HALF_FLOAT,null);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);
 const ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE,s=g.getInternalformatParameter(g.RENDERBUFFER,g.RGBA16F,g.SAMPLES);g.bindFramebuffer(g.FRAMEBUFFER,null);g.deleteFramebuffer(f);g.deleteTexture(t);R.state.reset?.();return ok?{msaa:!!(s&&s.length&&s[0]>1)}:false})();
const fitRatio=()=>Math.max(.5,Math.min(devicePixelRatio||1,2,Math.sqrt(Q.px/(innerWidth*innerHeight))));
function setGfx(n){
 gfx=hdrOK?n:0;Q=TIER[gfx];ratio=fitRatio();
 R.toneMapping=gfx?THREE.NoToneMapping:THREE.ACESFilmicToneMapping;R.outputEncoding=gfx?THREE.LinearEncoding:THREE.sRGBEncoding;
 R.shadowMap.type=gfx?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;const s=gfx>1?2048:gfx?1536:1024;
 if(sun.shadow.mapSize.x!==s){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}
 fogTone();slow=0;tierT=performance.now();dropTargets();scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});
}
// three.js mixes fog in after tone mapping, so without post() it needs the display colour
function fogTone(){if(!W||!scene.fog)return;scene.fog.color.set(W.def.hor);if(gfx)scene.fog.color.convertSRGBToLinear()}
function dropTargets(){if(!P)return;P.scene.depthTexture.dispose();for(const t of [P.scene,P.refl,P.air,P.air2,...P.bloom])t.dispose();U.uRefl.value=null;P=null}
function targets(w,h){
 w=Math.max(2,Math.round(w));h=Math.max(2,Math.round(h));if(P&&P.w===w&&P.h===h)return;dropTargets();
 const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,stencilBuffer:false,depthBuffer:false},mk=(a,b,x={})=>new THREE.WebGLRenderTarget(Math.max(1,Math.round(a)),Math.max(1,Math.round(b)),{...o,...x});
 const ms=hdrOK.msaa&&Q.msaa,s=ms?new THREE.WebGLMultisampleRenderTarget(w,h,{...o,depthBuffer:true}):mk(w,h,{depthBuffer:true});if(ms)s.samples=Q.msaa;
 s.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
 P={w,h,scene:s,refl:mk(w*Q.refl,h*Q.refl,{depthBuffer:true}),air:mk(w/2,h/2),air2:mk(w/2,h/2),bloom:Array.from({length:Q.bloom},(_,i)=>mk(w/2**(i+1),h/2**(i+1)))};
 U.uRefl.value=P.refl.texture;
}
const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quadScene=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;quadScene.add(quad);
const pass=(fragmentShader,uniforms,x={})=>new THREE.ShaderMaterial({uniforms,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;\n'+fragmentShader,depthTest:false,depthWrite:false,toneMapped:false,...x});
const val=v=>({value:v}),V2=THREE.Vector2;
const DEPTH=`uniform highp sampler2D tD;uniform mat4 iP;vec3 vpos(vec2 u){vec4 c=iP*vec4(u*2.-1.,texture2D(tD,u).x*2.-1.,1.);return c.xyz/c.w;}`;
// one half-size pass holds four things: R occlusion, G sun shafts, B fog transmittance, A distance
const airPass=[8,14].map((n,i)=>pass(`#include <packing>
${DEPTH}${NOISE}
uniform sampler2D tS;uniform mat4 cW,sM;uniform vec3 cP,sD;uniform vec2 px;uniform vec4 vol;uniform float fy,t;
void main(){vec3 p=vpos(v);float dist=length(p),ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
vec3 a=vpos(v+vec2(px.x,0.))-p,b=p-vpos(v-vec2(px.x,0.)),c=vpos(v+vec2(0.,px.y))-p,d=p-vpos(v-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float ao=0.;
if(-p.z<140.){float rad=clamp(1.1/-p.z*.8,.004,.16);for(int i=0;i<${[6,10][i]};i++){float f=(float(i)+.5)/${[6,10][i]}.,q=float(i)*2.39996+ign*6.2832;vec2 u=v+vec2(cos(q),sin(q)*px.y/px.x)*f*rad;vec3 e=vpos(u)-p;float l=dot(e,e);ao+=max(dot(e,n)-.012*-p.z*.12-.03,0.)/(l+.12)*step(l,5.);}
ao=clamp(1.-ao*1.55/${[6,10][i]}.*1.6,0.,1.);ao=mix(ao,1.,smoothstep(70.,140.,-p.z));}else ao=1.;
vec3 w=(cW*vec4(p,1.)).xyz,dir=normalize(w-cP);float L=min(dist,95.),st=L/${n}.,T=1.,S=0.,cs=dot(dir,sD),ph=.35+1.6*pow(clamp(cs*.5+.5,0.,1.),7.);
for(int i=0;i<${n};i++){vec3 q=cP+dir*(float(i)+ign)*st;float nz=vn(q.xz*.06+vec2(t*.35,q.y*.1))*.7+.3*vn(q.xz*.21-t*.3+q.y*.3);
float de=vol.x*exp(-max(q.y-fy+1.,0.)*vol.y)*(.25+1.5*nz)*smoothstep(1.,7.,(float(i)+ign)*st);
vec4 s=sM*vec4(q,1.);float li=1.;if(all(greaterThan(s.xy,vec2(0.)))&&all(lessThan(s.xy,vec2(1.)))&&s.z<1.)li=step(s.z-.002,unpackRGBAToDepth(texture2D(tS,s.xy)));
float e=exp(-de*st);S+=T*(1.-e)*li;T*=e;}
gl_FragColor=vec4(ao,S*ph*vol.z,T,min(dist,2500.));}`,{tD:val(null),iP:val(new THREE.Matrix4()),tS:val(null),cW:val(new THREE.Matrix4()),sM:val(new THREE.Matrix4()),cP:val(new V3()),sD:U.uSunD,px:val(new V2()),vol:val(new THREE.Vector4()),fy:val(0),t:time}));
const airBlur=pass(`uniform sampler2D tA;uniform vec2 px;void main(){vec4 c=texture2D(tA,v);vec3 s=c.rgb;float w=1.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){if(x==0&&y==0)continue;vec4 q=texture2D(tA,v+vec2(x,y)*px*1.5);float k=exp(-abs(q.a-c.a)*9./(1.+c.a*.25));s+=q.rgb*k;w+=k;}gl_FragColor=vec4(s/w,c.a);}`,{tA:val(null),px:val(new V2())});
const bright=pass(`uniform sampler2D tC;uniform vec2 px;uniform float th;vec3 g(vec2 o){vec3 c=min(texture2D(tC,v+o*px).rgb,vec3(14.));float b=max(c.r,max(c.g,c.b));return c*max(b-th,0.)/max(b,.001)/(1.+b*.12);}
void main(){gl_FragColor=vec4((g(vec2(-.7,-.7))+g(vec2(.7,-.7))+g(vec2(-.7,.7))+g(vec2(.7,.7)))*.25,1.);}`,{tC:val(null),px:val(new V2()),th:val(1)});
const down=pass(`uniform sampler2D tC;uniform vec2 px;void main(){vec3 c=texture2D(tC,v).rgb*4.;c+=texture2D(tC,v+px).rgb+texture2D(tC,v-px).rgb+texture2D(tC,v+vec2(px.x,-px.y)).rgb+texture2D(tC,v-vec2(px.x,-px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`,{tC:val(null),px:val(new V2())});
const up=pass(`uniform sampler2D tC;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture2D(tC,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(c/16.,1.);}`,{tC:val(null),px:val(new V2())},{transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});
const final=pass(`uniform sampler2D tC,tA,tB;${DEPTH}uniform vec2 px;uniform vec3 haze,sunC;uniform float ex,bl;
vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=min(length(vpos(v)),2500.),w=.0001;vec3 a=vec3(0.);
for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec4 q=texture2D(tA,v+o*px*.5);float k=exp(-abs(q.a-d)*6./(1.+d*.2))+.0001;a+=q.rgb*k;w+=k;}a/=w;
c*=mix(vec3(1.),mix(vec3(.10,.16,.27),vec3(1.),a.r),.85);c=c*a.b+haze*(1.-a.b)+sunC*a.g;
c+=texture2D(tB,v).rgb*bl;c=aces(c*ex/.6);c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.3),0.);c=min(c,1.);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c=mix(c,c*c*(3.-2.*c),.38);
vec2 q=v-.5;c*=1.-dot(q,q)*.32;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
 {tC:val(null),tA:val(null),tB:val(null),tD:val(null),iP:val(new THREE.Matrix4()),px:val(new V2()),haze:U.uHaze,sunC:U.uSunC,ex:val(1),bl:val(.1)});
const run=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(quadScene,quadCam)};
const texel=(u,t)=>u.value.set(1/t.width,1/t.height);
function post(cam,f,vp){
 const A=airPass[gfx-1],u=A.uniforms,x=final.uniforms,g=W.gx;
 u.tD.value=x.tD.value=P.scene.depthTexture;u.iP.value.copy(cam.projectionMatrixInverse);x.iP.value.copy(cam.projectionMatrixInverse);
 u.tS.value=sun.shadow.map.texture;u.sM.value.copy(sun.shadow.matrix);u.cW.value.copy(cam.matrixWorld);u.cP.value.copy(cam.position);texel(u.px,P.air);u.vol.value.set(...g.vol,0);u.fy.value=f.y;
 R.shadowMap.autoUpdate=false;run(A,P.air);airBlur.uniforms.tA.value=P.air.texture;texel(airBlur.uniforms.px,P.air);run(airBlur,P.air2);
 const B=P.bloom;bright.uniforms.tC.value=P.scene.texture;texel(bright.uniforms.px,P.scene);bright.uniforms.th.value=2/g.e;run(bright,B[0]);
 for(let i=1;i<B.length;i++){down.uniforms.tC.value=B[i-1].texture;texel(down.uniforms.px,B[i-1]);run(down,B[i])}
 for(let i=B.length-1;i>0;i--){up.uniforms.tC.value=B[i].texture;texel(up.uniforms.px,B[i]);run(up,B[i-1])}
 x.tC.value=P.scene.texture;x.tA.value=P.air2.texture;x.tB.value=B[0].texture;texel(x.px,P.air);x.ex.value=g.e;x.bl.value=.16;
 quad.material=final;R.setRenderTarget(null);R.setViewport(...vp);R.setScissor(...vp);R.render(quadScene,quadCam);
}

/* planar reflection: draw the scene once more from below the water or ice */
const vcam=new THREE.PerspectiveCamera(),_v=new V3(),_t=new V3(),_n=new V3(0,1,0),_p=new THREE.Plane(),_c=new THREE.Vector4(),_q=new THREE.Vector4(),_m=new THREE.Matrix4(),_fr=new THREE.Frustum(),_sp=new THREE.Sphere();
function mirror(cam){
 cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();_fr.setFromProjectionMatrix(_m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 let y=null,m=1e9;for(const p of W.ponds){const d=Math.hypot(p.x-cam.position.x,p.z-cam.position.z);_sp.set(_v.set(p.x,p.y,p.z),p.R);if(d<m&&d<260&&_fr.intersectsSphere(_sp)){m=d;y=p.y}}
 if(W.ice)y=.04;U.uReflOn.value=0;if(y==null||!P)return;
 for(const o of W.wet)o.visible=false;
 vcam.position.set(cam.position.x,2*y-cam.position.y,cam.position.z);_v.set(0,0,-1).transformDirection(cam.matrixWorld);_t.copy(vcam.position).add(_v.set(_v.x,-_v.y,_v.z));
 vcam.up.set(0,1,0).transformDirection(cam.matrixWorld).reflect(_n);vcam.lookAt(_t);vcam.near=cam.near;vcam.far=cam.far;vcam.updateMatrixWorld();vcam.matrixWorldInverse.copy(vcam.matrixWorld).invert();vcam.projectionMatrix.copy(cam.projectionMatrix);
 U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse);U.uReflY.value=y;
 _p.setFromNormalAndCoplanarPoint(_n,_v.set(0,y,0)).applyMatrix4(vcam.matrixWorldInverse);_c.set(_p.normal.x,_p.normal.y,_p.normal.z,_p.constant);
 const e=vcam.projectionMatrix.elements;_q.set((Math.sign(_c.x)+e[8])/e[0],(Math.sign(_c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);_c.multiplyScalar(2/_c.dot(_q));e[2]=_c.x;e[6]=_c.y;e[10]=_c.z+1-.003;e[14]=_c.w;
 W.sky.position.copy(vcam.position);const vv=view.value;view.value*=Q.refl;U.uRefl.value=null;R.setRenderTarget(P.refl);R.clear();R.render(scene,vcam);view.value=vv;
 U.uRefl.value=P.refl.texture;U.uReflOn.value=1;W.sky.position.copy(cam.position);for(const o of W.wet)o.visible=true;
}

/* melt pond: refracted bed with moving caustics, depth tint, planar reflection and sun glitter */
const WATER_F=UHEAD+`uniform vec3 pc;uniform float pr;
void main(){vec3 V=normalize(vWP-cameraPosition);float dist=length(vWP-cameraPosition),r=length(vWP.xz-pc.xz)/pr;
vec2 a=texture2D(uNM,vWP.xz*.05+uT*vec2(.012,.008)).xy-.5,b=texture2D(uNM,vWP.xz*.13-uT*vec2(.017,-.011)).xy-.5,k=(a+b*.6)*.42/(1.+dist*.02);vec3 n=normalize(vec3(k.x,1.,k.y));
float nv=clamp(dot(n,-V),0.,1.),F=.02+.72*pow(1.-nv,5.),d=max(.05,2.4*(1.-r*r))+.1;vec3 t=refract(V,n,.752);vec2 bed=vWP.xz+t.xz/max(-t.y,.3)*d;
float pb=fbm(bed*.9),ca=caust(bed*.085,uT*.7);vec3 c=mix(vec3(.20,.22,.20),vec3(.55,.52,.42),smoothstep(.3,.7,pb))*(uSunC*(.22+ca*.9)+uHaze*.35);
c=c*exp(-d*vec3(1.1,.26,.17))+vec3(.004,.10,.12)*(uSunC*.35+uHaze*.6)*(1.-exp(-d*.7));
vec3 rf=uHaze;if(uReflOn>.5&&abs(vWP.y-uReflY)<.3){vec4 q=uReflM*vec4(vWP.x,uReflY,vWP.z,1.);rf=texture2D(uRefl,clamp(q.xy/q.w+k*vec2(.22,.3),.002,.998)).rgb;}
c=mix(c,rf,F);c+=uSunC*pow(max(dot(reflect(V,n),uSunD),0.),500.)*14.;
float rim=smoothstep(.6,.72,fbm(vWP.xz*.5)*.5+r*.62-.2);c=mix(c,vec3(.72,.85,.95)*(uSunC*.42+uHaze*.5),rim*.85);
c=mix(c,uHaze,smoothstep(uFog.x,uFog.y,dist));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`;
const water=(x,y,z,R)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(R*1.02,48).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:{...U,pc:val(new V3(x,y,z)),pr:val(R*1.12)},vertexShader:'varying vec3 vWP;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:WATER_F}));m.position.set(x,y,z);return m};
// a smooth snow bank that hides where the terrain grid meets the water
function bank(p,color){
 const n=72,prof=[[.95,-.5],[.985,.02],[1.02,.24],[1.07,.36],[1.13,.2],[1.18,-.6]],v=[],ix=[],m=prof.length;
 for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,w=1+.018*Math.sin(a*5+p.s)+.012*Math.sin(a*11);prof.forEach(([r,y],j)=>{v.push(p.x+Math.cos(a)*p.R*r*w,p.y+y,p.z+Math.sin(a)*p.R*r*w);if(i<n&&j<m-1){const k=i*m+j;ix.push(k,k+1,k+m,k+1,k+m+1,k+m)}})}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
 const o=new THREE.Mesh(g,fx(std({color,side:THREE.DoubleSide}),'snow'));o.receiveShadow=true;return o}


/* geometry kit: merge coloured parts into one flat-shaded mesh */
const M4=new THREE.Matrix4(), COL=new THREE.Color();
function part(geo,color,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){
 const g=geo.index?geo.toNonIndexed():geo.clone();
 g.applyMatrix4(M4.compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),Array.isArray(s)?new V3(...s):new V3(s,s,s)));
 return [g,color];
}
function merge(parts,smooth=true){ // a colour can also be a function of the triangle's centre, or null when the part brings its own
 let mk=null,bb=null,n=0;for(const [g] of parts)n+=g.attributes.position.count;
 const p=new Float32Array(n*3),c=new Float32Array(n*3),nn=new Float32Array(n*3);let o=0;
 for(const [g,col] of parts){
  if(!smooth)g.computeVertexNormals();
  p.set(g.attributes.position.array,o*3);nn.set(g.attributes.normal.array,o*3);if(col&&col.a){mk=mk||new Float32Array(n*2).fill(-1);bb=bb||new Float32Array(n*3);mk.set(g.attributes.mask.array,o*2);COL.set(col.b||'#000');for(let i=0;i<g.attributes.position.count;i++)bb.set([COL.r,COL.g,COL.b],(o+i)*3);COL.set(col.a)}else if(col===null)c.set(g.attributes.color.array,o*3);else if(typeof col!=='function')COL.set(col);
  const q=g.attributes.position.array;if(col!==null)for(let i=0;i<g.attributes.position.count;i++){if(typeof col==='function'&&i%3===0){const t=i*3;COL.set(col((q[t]+q[t+3]+q[t+6])/3,(q[t+1]+q[t+4]+q[t+7])/3,(q[t+2]+q[t+5]+q[t+8])/3))}c.set([COL.r,COL.g,COL.b],(o+i)*3)}
  o+=g.attributes.position.count;g.dispose();
 }
 if(mk===null){mk=new Float32Array(n*2).fill(-1);bb=new Float32Array(n*3)}const g=new THREE.BufferGeometry();g.setAttribute('mask',new THREE.BufferAttribute(mk,2));g.setAttribute('color2',new THREE.BufferAttribute(bb,3));
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));
 return g;
}
const box=(x,y,z)=>new THREE.BoxGeometry(x,y,z), cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n), cone=(r,h,n=7)=>new THREE.ConeGeometry(r,h,n), ball=(r,a=12,b=9)=>new THREE.SphereGeometry(r,a,b);
function limb(a,b,r0,r1,color){
 const A=new V3(...a),B=new V3(...b),d=B.clone().sub(A),g=cyl(r1,r0,d.length(),7).toNonIndexed();
 g.applyMatrix4(M4.compose(A.clone().add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1)));
 return [g,color];
}
function slab(pts,w,color,x=0,bevel=.04){ // side profile (z,y) extruded across x
 const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));
 const g=new THREE.ExtrudeGeometry(sh,{depth:w-2*bevel,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1});
 g.translate(0,0,-(w-2*bevel)/2);g.rotateY(-Math.PI/2);g.translate(x,0,0);
 return [g.index?g.toNonIndexed():g,color];
}
const paint=fx(std({vertexColors:true}),'obj'), gloss=fx(std({vertexColors:true,roughness:.3,metalness:.08,envMapIntensity:1.5}),'obj',{snowy:0,rim:.9}), cloth=fx(std({vertexColors:true,roughness:.62}),'obj',{snowy:0,rim:1.1,liv:1});
const glass=fx(std({color:0x26384a,transparent:true,opacity:.6,roughness:.06,metalness:.3,envMapIntensity:2,side:THREE.DoubleSide,depthWrite:false}),'obj',{snowy:0,rim:1.6});
const lampMat=fx(new THREE.MeshBasicMaterial({color:0xfff6cf}),'plain',{hdr:6}), tailMat=fx(new THREE.MeshBasicMaterial({color:0xff0c08}),'plain',{hdr:2.4});

/* ---------- world ---------- */
let W=null;
const canvasTex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t};
const curveOf=t=>new THREE.CatmullRomCurve3(t.pts.map(p=>new V3(p[0],0,p[1])),true,'centripetal');

function sampleTrack(def){
 const cv=curveOf(def);cv.arcLengthDivisions=1200;
 const L=cv.getLength(),n=Math.round(L/2),ds=L/n,P=cv.getSpacedPoints(n),sh=10;
 const T={n,ds,L,x:[],z:[],tx:[],tz:[],k:[],o:new Float32Array(n)};
 for(let i=0;i<n;i++){const p=P[(i+sh)%n];T.x.push(p.x);T.z.push(p.z)}
 for(let i=0;i<n;i++){const a=(i+n-1)%n,b=(i+1)%n,dx=T.x[b]-T.x[a],dz=T.z[b]-T.z[a],l=Math.hypot(dx,dz);T.tx.push(dx/l);T.tz.push(dz/l)}
 for(let i=0;i<n;i++){const a=(i+n-4)%n,b=(i+4)%n;T.k.push(angle(Math.atan2(T.tx[b],T.tz[b])-Math.atan2(T.tx[a],T.tz[a]))/(8*ds))}
 // racing line: pull each point toward the chord of its neighbours, inside the track
 const lim=def.hw-2.6,K=9;
 for(let it=0;it<220;it++)for(let i=0;i<n;i++){
  const a=(i+n-K)%n,b=(i+K)%n;
  const mx=(T.x[a]+T.tz[a]*T.o[a]+T.x[b]+T.tz[b]*T.o[b])/2,mz=(T.z[a]-T.tx[a]*T.o[a]+T.z[b]-T.tx[b]*T.o[b])/2;
  T.o[i]=clamp(lerp(T.o[i],(mx-T.x[i])*T.tz[i]-(mz-T.z[i])*T.tx[i],.5),-lim,lim)}
 return T;
}
const wave=(x,z)=>(Math.sin(x*.043+1.3*Math.sin(z*.029))+Math.cos(z*.047+Math.sin(x*.027)))*.25+.5+.12*Math.sin(x*.13+z*.09);
const F=(x,z)=>W.def.amp*(Math.sin(x/88+.6)*Math.cos(z/104)+.45*Math.sin((x+z)/62));
const rampAt=s=>{for(const r of W.ramps){let d=s-r;if(d<-W.T.L/2)d+=W.T.L;if(d>W.T.L/2)d-=W.T.L;if(d>0&&d<13.5)return d<12?2.3*Math.pow(d/12,1.5):2.3*(1-(d-12)/1.5)}return 0};
const hill=(x,z,off)=>{const d=W.def,n=wave(x,z);const dw=Math.sin(x*.21+z*.13+2*Math.sin(z*.05))*.5+.5;let h=sstep(3,d.hs,off)*(n*d.ha+d.hb)+sstep(70,260,off)*d.far*(.4+n)+sstep(5,18,off)*(1-sstep(120,200,off))*dw*dw*1.1;
 for(const p of W.ponds){const r=Math.hypot(x-p.x,z-p.z)/p.R;if(r<2.3)h=lerp(h,p.y-F(x,z)+(r<1?-1-1.6*(1-r*r):-1+1.3*sstep(1,1.13,r)),sstep(2.3,1.3,r)*sstep(d.wall+.5,d.wall+4,off))}
 return h};
const berm=off=>.5*Math.max(0,1-Math.abs(off-1));
const ground=(x,z,s,lat)=>{const off=Math.abs(lat)-W.def.hw;return F(x,z)+(off<0?rampAt(s):berm(off)+(off>3?hill(x,z,off):0))};
function at(s,lat,out={}){
 const T=W.T;let f=((s%T.L)+T.L)%T.L/T.ds,i=Math.floor(f)%T.n,j=(i+1)%T.n;f-=Math.floor(f);
 const tx=lerp(T.tx[i],T.tx[j],f),tz=lerp(T.tz[i],T.tz[j],f);
 out.x=lerp(T.x[i],T.x[j],f)+tz*lat;out.z=lerp(T.z[i],T.z[j],f)-tx*lat;out.h=Math.atan2(tx,tz);return out;
}
function strip(s0,s1,step,lats,yf,vs,mat){ // surface that follows the track; lats run left to right
 const n=Math.max(1,Math.round((s1-s0)/step)),m=lats.length,p=[],uv=[],ix=[],q={};
 for(let i=0;i<=n;i++){const s=lerp(s0,s1,i/n);
  lats.forEach((l,j)=>{at(s,l,q);p.push(q.x,F(q.x,q.z)+yf(s,l,j),q.z);uv.push(j/(m-1),vs?(s-s0)/vs:i/n);
   if(i<n&&j<m-1){const a=i*m+j;ix.push(a,a+1,a+m,a+1,a+m+1,a+m)}})}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const me=new THREE.Mesh(g,mat);me.receiveShadow=true;return me;
}
const SKY_V='varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const SKY_F=NOISE+`varying vec3 d;uniform float cloud;uniform vec3 top,hor,sunC,sunD,gnd;uniform float t,night,env;
float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(hor,top,pow(h,.55));float s=max(dot(n,sunD),0.);
c+=sunC*(pow(s,10.)*.22+pow(s,60.)*.25);
if(cloud>0.){vec2 q=n.xz/(h+.16)*1.25+vec2(t*.004,0.);float f=fbm(q+fbm(q*1.7+3.)*.9),d1=smoothstep(.46,.78,f)*smoothstep(.02,.2,h)*cloud,g=fbm(q+sunD.xz*.16+fbm(q*1.7+3.)*.9);vec3 cl=mix(mix(hor,top,.45)*.82,vec3(1.)*mix(vec3(1.),sunC,.55),clamp(.62+(f-g)*4.+pow(s,4.)*.4,0.,1.));c=mix(c,cl,d1*.92);}
if(night>0.){vec3 g=floor(n*170.);c+=vec3(step(.9975,h3(g)))*smoothstep(.05,.3,h)*.8;float x=atan(n.x,n.z);
for(int i=0;i<3;i++){float f=float(i),b=.16+.13*f+.06*sin(x*2.+t*.12+f*2.)+.035*sin(x*5.-t*.17+f),y=n.y-b;
float a=smoothstep(0.,.03,y)*exp(-y*8.)*(.55+.45*sin(x*47.+3.*sin(x*11.+t*.4)));
c+=a*mix(vec3(.1,.95,.55),vec3(.55,.2,.9),clamp(y*4.,0.,1.))*(.75-.18*f);}}
c=pow(max(c,0.),vec3(2.2));c*=1.+night*smoothstep(.35,.9,c.g)*1.6;
if(env>0.)c=mix(c*env,gnd,smoothstep(.02,-.12,n.y));else c+=pow(sunC,vec3(2.2))*(pow(s,900.)*3.+smoothstep(.9988,.9993,s)*26.);
gl_FragColor=vec4(env>0.?c:c*-env,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`;

/* ---------- models ---------- */
// loft: a smooth skin over rings along z. ring = [z, half width, centre y, height up, height down, squareness]
function loft(rings,color,o={}){
 const seg=o.seg||24,sub=o.sub||4,R=[],cr=(a,b,c,d,t)=>.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),n=rings.length;
 for(let i=0;i<n-1;i++)for(let k=0;k<sub;k++){const a=rings[Math.max(0,i-1)],b=rings[i],c=rings[i+1],d=rings[Math.min(n-1,i+2)];R.push([0,1,2,3,4,5].map(j=>cr(a[j]??2.5,b[j]??2.5,c[j]??2.5,d[j]??2.5,k/sub)))}
 R.push([0,1,2,3,4,5].map(j=>rings[n-1][j]??2.5));
 {const a=R[0],b=R[R.length-1];R.unshift([a[0],0,a[2],0,0,a[5]]);R.push([b[0],0,b[2],0,0,b[5]])} // close the ends
 const v=[],ix=[];for(const [z,w,y,u,l,p] of R)for(let j=0;j<seg;j++){const a=j/seg*Math.PI*2,c=Math.cos(a),s=Math.sin(a),e=2/Math.max(p,1.2);v.push(Math.max(w,.0004)*Math.sign(c)*Math.abs(c)**e,y+Math.max(s>0?u:l,.0004)*Math.sign(s)*Math.abs(s)**e,z)}
 for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const a=i*seg+j,b=i*seg+(j+1)%seg,up=rings[n-1][0]>rings[0][0];up?ix.push(a,b,a+seg,b,b+seg,a+seg):ix.push(a,a+seg,b,b,a+seg,b+seg)}
 let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();g=g.toNonIndexed();
 if(typeof color==='object'&&color){const P=g.attributes.position,n=P.count,m=new Float32Array(n*2);for(let i=0;i<n;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)];m[i*2]=color.d?color.d(...q):-1;m[i*2+1]=color.k?color.k(...q):-1}g.setAttribute('mask',new THREE.BufferAttribute(m,2))}
 if(o.r)g.applyMatrix4(M4.makeRotationFromEuler(new THREE.Euler(...o.r)));if(o.at)g.translate(...o.at);
 return [g,color];
}
const cap=(a,b,r0,r1,c)=>[limb(a,b,r0,r1,c),part(ball(r0,14,10),c,...a),part(ball(r1,14,10),c,...b)];
const both=f=>[-1,1].flatMap(f);
const lathe=(p,n=20)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),n);
const shell=fx(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.38,metalness:.15,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.5}),'obj',{snowy:0,rim:.9,liv:1});
const matte=fx(std({vertexColors:true,roughness:.7,metalness:.25}),'obj',{snowy:0,rim:.6});
/* ---------- wallet and shop goods ---------- */
SLEDS.push({name:'Tiger',c:'#f2a900',c2:'#14171c',v:39,a:16.5,g:1.04,w:[90,88,84],cost:900},{name:'Drache',c:'#5b1fb8',c2:'#3dffb0',v:39.9,a:14.6,g:1.06,w:[99,73,88],cost:1400});
const FLAKE='<svg class="flake" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1v22M2.5 6.5l19 11M21.5 6.5l-19 11M12 5l-3-2.4M12 5l3-2.4M12 19l-3 2.4M12 19l3 2.4M5.7 8.4L2 9.4M5.7 8.4l-1-3.7M18.3 15.6l3.7-1M18.3 15.6l1 3.7M18.3 8.4l3.7 1M18.3 8.4l1-3.7M5.7 15.6l-3.7-1M5.7 15.6l-1 3.7"/></svg>';
const GOODS={
 paint:{title:'Lack',items:[{id:'',name:'Original',cost:0},
  {id:'ice',name:'Eisblau',cost:150,c:'#6fd3f2',c2:'#ffffff'},{id:'lime',name:'Limette',cost:150,c:'#a5e01c',c2:'#14171c'},{id:'rose',name:'Rosa',cost:200,c:'#ff4f9a',c2:'#ffe6f1'},
  {id:'royal',name:'Royal',cost:200,c:'#6a22c9',c2:'#ffcf2e'},{id:'night',name:'Mitternacht',cost:300,c:'#16181f',c2:'#19d3c5'},
  {id:'chrome',name:'Chrom',cost:700,c:'#d5dce3',c2:'#e01f2d',fin:'metal'},{id:'neon',name:'Neon',cost:800,c:'#2bff88',c2:'#0b1a12',fin:'neon'},
  {id:'gold',name:'Gold',cost:1000,c:'#ffa51c',c2:'#ffffff',fin:'metal'},{id:'aurora',name:'Polarlicht',cost:1500,c:'#ffffff',c2:'#14171c',hud:'#b04bff',fin:'rain'}]},
 hat:{title:'Helm',items:[{id:'',name:'Schlicht',cost:0},{id:'pom',name:'Bommel',cost:200},{id:'bunny',name:'Hasenohren',cost:300},{id:'deer',name:'Geweih',cost:450},{id:'horn',name:'Einhorn',cost:600},{id:'crown',name:'Krone',cost:1000}]},
 snow:{title:'Spur',items:[{id:'',name:'Schnee',cost:0},{id:'pink',name:'Rosa',cost:200,col:['#ff6fb5','#ffc1e0'],hdr:1.5},{id:'blue',name:'Blaues Leuchten',cost:300,col:['#2f8bff','#5fe0ff'],hdr:2},{id:'gold',name:'Goldstaub',cost:500,col:['#ffc62e','#ff9d00'],hdr:2.2},{id:'rain',name:'Regenbogen',cost:900,rain:1,hdr:2}]},
 fire:{title:'Turbo',items:[{id:'',name:'Standard',cost:0},{id:'blue',name:'Blau',cost:200,col:['#38a8ff','#2050ff']},{id:'green',name:'Grün',cost:250,col:['#7dff4a','#12c95a']},{id:'purple',name:'Lila',cost:300,col:['#d06bff','#7a1fff']},{id:'rain',name:'Regenbogen',cost:700,rain:1}]},
 sled:{title:'Schlitten',items:SLEDS.map((s,i)=>({id:String(i),name:s.name,cost:s.cost||0,c:s.c,c2:s.c2}))}
};
const good=(k,id)=>GOODS[k].items.find(o=>o.id===id)||GOODS[k].items[0];
const wallet=(()=>{const w=store.get('wallet',{})||{};return {n:Math.max(0,Math.floor(+w.n)||0),own:w.own&&typeof w.own==='object'?w.own:{},wear:Object.assign({paint:'',hat:'',snow:'',fire:''},w.wear)}})();
const owns=(k,id)=>{const g=good(k,id);return g.id===id&&(!g.cost||!!wallet.own[k+':'+id])};
for(const k of ['paint','hat','snow','fire'])if(!owns(k,wallet.wear[k]))wallet.wear[k]='';
opt.sled=[0,1].map(k=>owns('sled',String(opt.sled[k]))?opt.sled[k]:k);
const bank$=()=>store.set('wallet',wallet);
// d gets the look: colours for the map and the table, goods for the model and its particles
function dress(d,w){const p=good('paint',w.paint);if(p.c){d.c=p.hud||p.c;d.c2=p.c2}d.wear=w;return d}
const pickCol=(g,x)=>g.rain?`hsl(${Math.floor(time.value*220+x*60)%360},95%,60%)`:g.col[x<.5?0:1];
const snowCol=r=>{const g=r.d.wear&&good('snow',r.d.wear.snow);return g&&g.id?[pickCol(g,Math.random()),g.hdr/W.gx.e]:[W.def.snow]};
const fireCol=r=>{const g=r.d.wear&&good('fire',r.d.wear.fire);return [g&&g.id?pickCol(g,Math.random()):Math.random()<.5?'#ffb01f':'#ff5a1a',3.4/W.gx.e]};
// special finishes; each keeps its material for as long as the page is open
const FIN={};
function finish(p){
 if(!p.fin)return null;if(FIN[p.id])return FIN[p.id];
 const o={metal:{roughness:.24,metalness:.72,envMapIntensity:1.9},neon:{roughness:.4,metalness:.1,emissive:lin(p.c),emissiveIntensity:.75},rain:{roughness:.22,metalness:.55,envMapIntensity:1.8}}[p.fin];
 const m=fx(new THREE.MeshPhysicalMaterial({vertexColors:true,clearcoat:1,clearcoatRoughness:.06,...o}),'obj',{snowy:0,rim:.9,liv:1});m.keep=true;return FIN[p.id]=m;
}
const goldM=()=>finish(good('paint','gold'));
function hatMesh(id){
 const y=1.08,z=.19,G='#ffa51c';let P=null,m=matte;
 if(id==='pom')P=[part(lathe([[.205,-.09],[.212,-.05],[.212,.0],[.2,.02],[.185,.09],[.12,.19],[.04,.235],[0,.24]],22),'#e01f2d',0,y-.03,z-.01,-.12),part(lathe([[.2,-.1],[.225,-.09],[.23,-.03],[.222,.02],[.2,.03]],22),'#ffffff',0,y-.03,z-.01,-.12),part(ball(.085,14,10),'#ffffff',0,y+.25,z-.05)];
 if(id==='bunny')P=both(s=>[part(ball(.1,14,12),'#ffffff',.085*s,y+.19,z-.04,-.12,0,-.16*s,[.62,2.3,.38]),part(ball(.1,14,12),'#ff9fc4',.088*s,y+.19,z-.012,-.12,0,-.16*s,[.36,1.85,.24])]);
 if(id==='deer'){const b='#8a5a30';P=both(s=>[...cap([.08*s,y-.03,z-.03],[.2*s,y+.16,z-.06],.03,.026,b),...cap([.2*s,y+.16,z-.06],[.23*s,y+.4,z-.1],.026,.016,b),...cap([.2*s,y+.16,z-.06],[.35*s,y+.25,z-.02],.022,.014,b),...cap([.22*s,y+.28,z-.08],[.34*s,y+.4,z-.06],.02,.012,b)])}
 if(id==='horn'){m=goldM();P=[part(cone(.055,.42,18),G,0,y+.17,z+.12,.42),...[0,1,2,3].map(i=>part(new THREE.TorusGeometry(.047-.011*i,.008,6,16),'#fff3cf',0,y+.02+.085*i,z+.052+.038*i,Math.PI/2+.42))]}
 if(id==='crown'){m=goldM();P=[part(new THREE.CylinderGeometry(.165,.15,.09,24,1,true),G,0,y+.015,z-.01),part(new THREE.TorusGeometry(.152,.014,8,24),G,0,y-.03,z-.01,Math.PI/2),...[...Array(8)].flatMap((_,i)=>{const a=i/8*Math.PI*2,x=Math.sin(a)*.16,q=Math.cos(a)*.16;return [part(cone(.045,.13,6),G,x,y+.12,z-.01+q),part(ball(.02,8,6),i%2?'#e01f2d':'#38a8ff',x,y+.19,z-.01+q)]})]}
 if(!P)return null;const k=new THREE.Mesh(merge(P),m);k.castShadow=true;return k;
}
// the two shop sleds carry extra bodywork
function extras(i,c,c2){
 if(i===4)return [part(box(1.02,.035,.26),c,0,1.12,-1.6,.12),part(box(1.02,.05,.03),c2,0,1.15,-1.73,.12),...both(s=>[part(box(.03,.4,.2),c2,.36*s,.95,-1.56,.25),part(box(.03,.16,.34),c,.52*s,1.13,-1.6)])];
 if(i===5)return [...[0,1,2,3].map(k=>part(cone(.055-.006*k,.24-.03*k,6),c2,0,1.02-.075*k,.5+.23*k,-.75)),...both(s=>[0,1].map(k=>part(cone(.05,.3,6),c2,.3*s,.78+.02*k,-.95-.35*k,-1.1,0,-.5*s))),...both(s=>[part(cone(.045,.34,8),c2,.3*s,.78,1.12,.9,0,.5*s)])];
 return [];
}
// a name over the sled of a friend
function makeTag(name,c){
 const t=canvasTex(512,128,(x,w,h)=>{x.font='700 76px Rubik,Arial,sans-serif';x.direction=RTL?'rtl':'ltr';x.textAlign='center';x.textBaseline='middle';const k=Math.min(w-20,x.measureText(name).width+64);x.fillStyle='#14171c';x.fillRect((w-k)/2,14,k,92);x.fillStyle=c;x.fillRect((w-k)/2,96,k,14);x.fillStyle='#fff';x.fillText(name,w/2,58,w-60)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.65),fx(new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}),'plain'));m.renderOrder=3;return m;
}
// what a finished race pays
function payout(r,p,x={}){
 const L=[],lv=[1,1.25,1.5][opt.level]||1,base=x.duel?(p===1?90:45):[100,75,60,45][p-1]||30;
 L.push([x.duel?(p===1?'Herausforderung gewonnen':'Herausforderung beendet'):place(p),Math.round(base*(x.net||x.duel?1.2:lv))]);
 if(r.coins)L.push(['Flocken der Strecke',r.coins*2]);
 const dr=Math.min(25,Math.floor((r.driftT||0)*2));if(dr)L.push(['Drifts',dr]);
 const j=Math.min(20,(r.jumps||0)*3);if(j)L.push(['Sprünge',j]);
 if(x.rec)L.push(['Rundenrekord',25]);
 return pay(L);
}
function pay(L){const s=L.reduce((a,l)=>a+l[1],0);wallet.n+=s;bank$();return `<div class="pay"><b>${FLAKE}<span>+${s}</span></b><p>${L.map(l=>l[0]+': '+l[1]).join(' · ')}<br>Guthaben: ${wallet.n}</p></div>`}

function makeSled(d){
 const pt=good('paint',d.wear?.paint),c=pt.c||d.c,c2=pt.c?pt.c2:d.c2,fin=finish(pt),shell$=fin||shell,cloth$=pt.fin==='rain'?fin:cloth,g=new THREE.Group(),dark='#15181d',steel='#8b949e',rub='#0c0e11';
 const band=(v,m,w)=>w-Math.abs(v-m); // over 0 inside the stripe
 const hood={a:c,b:c2,d:(x,y,z)=>Math.max(Math.min(band(Math.abs(x),.12,.035),y-.66),Math.min(band(y,.64+(z-.7)*.16,.045+(z<.9?.02:0)),Math.abs(x)-.26)),k:(x,y,z)=>.5+.05*Math.sin(z*3)-y};
 const add=(m,parts)=>{const k=new THREE.Mesh(merge(parts),m);k.castShadow=k.receiveShadow=true;g.add(k);return k};
 add(shell$,[...extras(SLEDS.indexOf(d.spec),c,c2),
  loft([[1.6,.03,.46,.02,.02],[1.54,.2,.47,.06,.06],[1.36,.37,.5,.14,.13],[1.1,.46,.53,.25,.19],[.8,.49,.55,.37,.22,2.8],[.52,.47,.57,.47,.23,2.8],[.28,.4,.59,.46,.2],[.08,.29,.61,.3,.14],[-.1,.17,.62,.1,.08]],hood,{seg:36,sub:5}),
  ...both(s=>[loft([[1.22,.02,.4,.03,.03],[1.05,.1,.4,.12,.1],[.7,.14,.42,.17,.13],[.3,.13,.44,.15,.12],[-.15,.08,.45,.08,.07],[-.4,.02,.45,.02,.02]],{a:c,b:c2,d:(x,y,z)=>.43-y,k:(x,y)=>.335-y},{at:[.42*s,0,0]})]),
  loft([[.25,.25,.52,.1,.1,6],[0,.26,.52,.11,.12,6],[-1.0,.26,.53,.1,.12,6],[-1.5,.25,.56,.08,.09,6],[-1.62,.22,.57,.05,.05,6],[-1.66,.02,.57,.01,.01,4]],{a:c,b:c2,d:(x,y,z)=>Math.min(band(z+(y-.5)*.8,-.85,.3),.03-Math.abs(y-.52))})
 ]);
 // belt with lugs around two sprockets
 const belt=[],path=[],zf=.32,zr=-1.28,r=.24,yc=.27;for(let i=0;i<=12;i++){const a=-Math.PI/2+i/12*Math.PI;path.push([zf+Math.cos(a)*r,yc+Math.sin(a)*r,a])}for(let i=0;i<=12;i++){const a=Math.PI/2+i/12*Math.PI;path.push([zr+Math.cos(a)*r,yc+Math.sin(a)*r,a])}
 belt.push(slab(path.map(p=>[p[0],p[1]]),.44,rub,0,.015));
 const lug=(z,y,a)=>belt.push(part(box(.44,.03,.055),'#23272d',0,y,z,-a));for(let z=zr;z<=zf;z+=.115){lug(z,yc-r-.02,-Math.PI/2);lug(z,yc+r+.01,Math.PI/2)}for(const p of path)lug(p[0]+Math.cos(p[2])*.02,p[1]+Math.sin(p[2])*.02,p[2]);
 add(matte,[...belt,
  ...both(s=>[-1.27,-.92,-.6,-.28,.05].flatMap((z,i)=>{const R0=i?.11:.17;return [part(cyl(R0,R0,.05,20),rub,.235*s,i?.16:.25,z,0,0,Math.PI/2),part(cyl(R0*.62,R0*.62,.06,16),steel,.238*s,i?.16:.25,z,0,0,Math.PI/2)]})),
  ...both(s=>[limb([.25*s,.2,-1.1],[.25*s,.2,.2],.022,.022,steel),limb([.25*s,.2,-.7],[.25*s,.48,-.35],.02,.02,steel)]),
  loft([[.22,.1,.72,.1,.06],[.08,.17,.74,.16,.1,3],[-.25,.2,.74,.12,.12,3],[-.7,.19,.74,.13,.12,3],[-1.05,.18,.76,.2,.12,3],[-1.38,.15,.78,.2,.1,3],[-1.5,.08,.8,.1,.06]],(x,y,z)=>Math.abs(x)>.15&&y>.76&&z<-.3?'#30353c':dark),
  ...both(s=>[part(box(.26,.025,1.15),dark,.39*s,.36,-.32),limb([.52*s,.37,-.9],[.52*s,.37,.28],.022,.022,steel)]),
  part(box(.42,.22,.015),rub,0,.42,-1.7,.3),
  limb([-.4,1.24,.1],[-.12,1.2,.2],.02,.02,steel),limb([.4,1.24,.1],[.12,1.2,.2],.02,.02,steel),limb([-.12,1.2,.2],[.12,1.2,.2],.02,.02,steel),limb([0,.95,.36],[0,1.2,.2],.035,.03,dark),
  ...both(s=>[limb([.28*s,1.225,.14],[.46*s,1.245,.08],.034,.034,rub),limb([.3*s,1.23,.18],[.42*s,1.24,.2],.01,.01,steel)]),part(box(.26,.14,.03),dark,0,1.06,.42,-.7),
  // bumpers
  limb([-.26,.42,1.52],[.26,.42,1.52],.025,.025,steel),...both(s=>[limb([.26*s,.42,1.52],[.34*s,.4,1.25],.025,.025,steel),limb([.2*s,.66,-1.5],[.2*s,.74,-1.78],.022,.022,steel)]),limb([-.2,.74,-1.78],[.2,.74,-1.78],.022,.022,steel),
  // vents
  ...both(s=>[0,1,2].map(i=>part(box(.012,.035,.2),rub,.472*s,.72-i*.055,.62-i*.05,0,.02*s,.12*s)))
 ]);
 const ws=new THREE.Mesh(new THREE.CylinderGeometry(.27,.4,.42,28,4,true,-1.2,2.4),glass);ws.position.set(0,1.18,.3);ws.rotation.x=-.52;g.add(ws);
 const lamp=new THREE.Mesh(merge(both(s=>[part(ball(.09,16,10),'#ffffff',.2*s,.655,1.27,-.5,.25*s,-.25*s,[1.5,.55,.5])])),lampMat);g.add(lamp);
 const tail=new THREE.Mesh(merge([part(box(.3,.045,.04),'#ffffff',0,.86,-1.5)]),tailMat);g.add(tail);
 const skis=[-1,1].map(s=>{
  const k=new THREE.Group();k.position.set(.52*s,0,.95);
  const m=new THREE.Mesh(merge([
   loft([[-.62,.05,.06,.015,.015,4],[-.5,.1,.045,.02,.02,4],[.2,.11,.045,.022,.022,4],[.5,.1,.08,.02,.02,4],[.72,.08,.18,.018,.018,4],[.84,.04,.29,.015,.015,3]],{a:c2,k:(x,y)=>.03-Math.abs(x)}),
   limb([0,.06,-.4],[0,.17,.1],.018,.018,dark),limb([0,.17,.1],[0,.16,.62],.018,.018,dark),limb([0,.0,-.45],[0,.0,.3],.012,.012,steel),
   ...cap([0,.08,0],[-.1*s,.42,-.06],.035,.035,steel),limb([-.06*s,.22,0],[-.36*s,.4,-.12],.022,.022,steel),limb([-.06*s,.22,0],[-.36*s,.4,.16],.022,.022,steel),limb([-.1*s,.4,-.03],[-.36*s,.52,-.1],.02,.02,steel),
   limb([-.08*s,.26,.03],[-.3*s,.66,-.1],.042,.042,c2),...[0,1,2,3,4].map(i=>part(new THREE.TorusGeometry(.047,.011,6,14),dark,-.1*s-.035*s*i,.3+.064*i,.02-.022*i,Math.PI/2-.3,-.5*s))
  ]),shell$);m.castShadow=m.receiveShadow=true;k.add(m);g.add(k);return k});
 // rider
 const rider=new THREE.Group();rider.position.set(0,.8,-.35);
 const L=both(s=>[
  ...cap([.12*s,.1,.05],[.33*s,.13,.42],.112,.098,dark),...cap([.33*s,.13,.42],[.37*s,-.26,.22],.1,.08,dark),part(ball(.1,14,10),c2,.335*s,.15,.45,0,0,0,[.8,1,.7]),
  loft([[-.13,.05,-.37,.05,.05],[-.06,.075,-.36,.11,.075,3],[.06,.078,-.38,.09,.06,3],[.2,.07,-.4,.05,.04,3],[.27,.03,-.4,.02,.02]],{a:c2,k:(x,y)=>-.42-y},{at:[.375*s,.01,.2]}),
  ...cap([.22*s,.6,.18],[.43*s,.4,.28],.095,.078,c),...cap([.43*s,.4,.28],[.37*s,.43,.46],.078,.058,c),limb([.33*s,.5,.23],[.37*s,.455,.26],.099,.097,c2),
  limb([.4*s,.415,.38],[.375*s,.43,.45],.072,.075,dark),part(ball(.075,14,10),dark,.365*s,.44,.49,0,0,0,[1.1,.85,1.1])]);
 const cl=new THREE.Mesh(merge([...L,
  loft([[-.08,.12,0,.1,.1],[0,.19,0,.14,.14],[.14,.19,.0,.14,.14],[.32,.205,.0,.15,.16],[.5,.235,0,.15,.17],[.62,.2,0,.12,.14],[.7,.1,0,.08,.09],[.74,.04,0,.04,.04]],{a:c,b:c2,d:(x,y,z)=>Math.max(band(z-Math.abs(x)*.35,.4,.055),Math.min(Math.abs(x)-.15,.34-z)),k:(x,y,z)=>band(z,.14,.022)},{seg:28,r:[-1.24,0,0],at:[0,.02,-.02]}),
  part(cyl(.1,.135,.14,18),c,0,.715,.2,.2),loft([[-.17,.03,.08,.04,.04],[-.13,.17,.08,.1,.09],[.02,.21,.07,.13,.1],[.16,.17,.07,.1,.09],[.2,.03,.07,.03,.03]],dark)]),cloth$);
 const he=new THREE.Mesh(merge([
  loft([[-.215,.02,.02,.02,.02],[-.19,.1,.02,.09,.08],[-.11,.165,.02,.155,.13],[0,.185,.02,.185,.15],[.1,.172,.01,.165,.16],[.17,.145,-.02,.12,.15],[.24,.11,-.07,.05,.09],[.275,.05,-.085,.02,.04],[.28,.01,-.085,.005,.01]],{a:c2,b:c,d:(x,y,z)=>Math.max(Math.min(.045-Math.abs(x),y-.03),Math.min(band(y-z*.35,-.03,.028),Math.abs(x)-.08))},{seg:30,sub:5,at:[0,.9,.2]}),
  loft([[.12,.13,.17,.015,.015,5],[.2,.15,.165,.012,.012,5],[.32,.12,.14,.01,.01,5],[.36,.05,.13,.006,.006,4]],c,{at:[0,.9,.2]}),
  part(ball(.155,24,14),'#0b1118',0,.915,.265,0,0,0,[1,.52,.92])]),shell$);
 for(const m of [cl,he]){m.castShadow=m.receiveShadow=true;rider.add(m)}{const h=d.wear&&hatMesh(d.wear.hat);if(h)rider.add(h)}g.add(rider);
 g.userData={rider,skis,ws};return g;
}

/* trees: needle cards round a trunk, textured with a painted spruce twig */
const twig=night=>canvasTex(256,256,(c,w,h)=>{let sd=night?5:3;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;c.clearRect(0,0,w,h);c.lineCap='round';
 const spray=(x,y,a,L,dep)=>{const n=Math.ceil(L/3);for(let i=0;i<n;i++){const t=i/n,px=x+Math.cos(a)*L*t,py=y+Math.sin(a)*L*t;for(const s of [-1,1]){const b=a+s*(.75+r()*.35),l=(9+r()*8)*(1-t*.35),g=dep*(.7+r()*.6);c.strokeStyle=night?`rgb(${34*g},${88*g},${96*g})`:`rgb(${44*g},${116*g},${80*g})`;c.lineWidth=1.9;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(b)*l,py+Math.sin(b)*l);c.stroke()}}
  c.strokeStyle='#3a2a1c';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke()};
 for(let k=0;k<11;k++){const t=k/11,y=h-6-t*212,L=104*(1-t*.74);for(const s of [-1,1])spray(w/2,y,-Math.PI/2+s*(1.02-t*.3)+(r()-.5)*.15,L,.75+t*.5)}spray(w/2,h-4,-Math.PI/2,232,1.1);
 c.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){const y=r()*h,x=w/2+(r()-.5)*w*.85*(y/h+.12),q=6+r()*15,g=c.createRadialGradient(x,y,0,x,y,q),k=night?'190,212,245':'250,253,255';g.addColorStop(0,`rgba(${k},.95)`);g.addColorStop(.6,`rgba(${k},.75)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,q,0,7);c.fill()}});
function pineCards(k){
 const p=[],n=[],uv=[],col=[];let sd=11+k*7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,H=7.4,rows=(k?12:14)-(gfx>1?0:3);
 for(let i=0;i<rows;i++){const t=i/(rows-1),y=1.25+t**.94*(H-1.5),R0=(2.35-k*.45)*(1-t)**.82+.3,m=Math.round(8.4-t*3.6);
  for(let j=0;j<m;j++){const a=(j+r()*.5+i*.37)/m*Math.PI*2,L=R0*(.82+r()*.32),w=L*.56+.16,dr=.34+.3*(1-t)+r()*.2,ca=Math.cos(a),sa=Math.sin(a),roll=(r()-.5)*.7,sh=.74+.26*t;
   const P=(u,s)=>{const d=L*u,x=s*w*(1-.15*u);return [ca*d-sa*x,y+.22*L*Math.sin(u*2.2)-L*dr*u*u*1.5-Math.abs(x)*.28+x*roll*.7,sa*d+ca*x]};
   const q=[[0,-1],[0,1],[.55,-1],[.55,1],[1.02,-1],[1.02,1]].map(([u,s])=>({p:P(u,s),uv:[(s+1)/2,u/1.02],n:new V3(ca*(.35+u*.5)-sa*s*.25,.75,sa*(.35+u*.5)+ca*s*.25).normalize(),c:sh*(.6+.4*u)}));
   for(const f of [0,1,2,2,1,3,2,3,4,4,3,5]){const e=q[f];p.push(...e.p);n.push(e.n.x,e.n.y,e.n.z);uv.push(...e.uv);col.push(e.c,e.c,e.c)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return g}
const pineCore=(k,night)=>merge([part(cyl(.05,.2,7,8),'#4a3323',0,3.2,0),part(cone(.72-k*.12,6.2,9),night?'#16343c':'#1d3f2a',0,4.1,0)]);

/* rocks, crystals, people, huts */
function blob(rad,seed,squash,fn){const g=new THREE.IcosahedronGeometry(rad,gfx>1?4:gfx?3:2),P=g.attributes.position,N=new Float32Array(P.count*3),C=new Float32Array(P.count*3),h=(x,y,z)=>1+.2*Math.sin(x*1.9+seed)*Math.cos(z*2.1+seed)+.16*Math.abs(Math.sin(y*2.6+x*1.7+seed*2))+.05*Math.sin(x*6+z*5+seed)-.07*Math.abs(Math.sin(z*7+y*6+2*Math.sin(x*4)))+.05*Math.sin(x*13+y*11)*Math.cos(z*12),
  D=v=>v.multiplyScalar(h(v.x/rad*1.6,v.y/rad*1.6,v.z/rad*1.6)).multiply(squash),a=new V3(),b=new V3(),c=new V3(),t=new V3(),u=new V3();
 for(let i=0;i<P.count;i++){a.fromBufferAttribute(P,i);t.set(-a.z,.01,a.x).normalize();u.crossVectors(a,t).normalize();b.copy(a).addScaledVector(t,.05);c.copy(a).addScaledVector(u,.05);D(a);D(b);D(c);b.sub(a);c.sub(a);b.cross(c).normalize();if(b.dot(a)<0)b.negate();N.set([b.x,b.y,b.z],i*3);COL.set(fn(a,b));C.set([COL.r,COL.g,COL.b],i*3);P.setXYZ(i,a.x,a.y,a.z)}
 g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return g}
const rockGeo=()=>{const f=(p,n)=>n.y>.52+.12*Math.sin(p.x*4+p.z*3)?'#ffffff':['#4d545e','#5b636d','#3f454e'][Math.floor(Math.abs(Math.sin(p.x*3+p.y*5))*2.99)];const a=blob(1.9,1,new V3(1.25,.95,1),f),b=blob(1,4,new V3(1,.9,1.1),f);a.translate(0,.6,0);b.translate(2,.2,.7);return merge([[a,null],[b,null]])};
const crystal=(r,h,x,z,rx,rz,s)=>{const g=lathe([[r*.8,-.6],[r,h*.12],[r*.86,h*.72],[r*.02,h]],6).toNonIndexed();g.computeVertexNormals();return part(g,(X,Y)=>Y>h*.62*s?'#e9fdff':Y>h*.3*s?'#9fe6f2':'#4fb6d0',x,0,z,rx,r*9,rz,s)};
const rockM=fx(std({color:'#ffffff'}),'rock');
const shardGeo=()=>merge([crystal(.75,4.6,0,0,.1,.08,1),crystal(.5,3.3,.95,.3,.12,-.34,1),crystal(.42,2.6,-.85,-.25,-.2,.42,1),crystal(.3,1.7,.25,-.95,-.5,.05,1),crystal(.26,1.4,-.5,.9,.5,.2,1)]);
const iceM=fx(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,emissive:0x0a3a48,emissiveIntensity:.35}),'obj',{snowy:0,rim:1.5});
const lcap=(a,b,r0,r1,c)=>[limb(a,b,r0,r1,c),part(ball(r1,7,5),c,...b)];
const personBody=()=>merge([part(lathe([[.0,.62],[.2,.62],[.25,.72],[.24,.95],[.26,1.12],[.22,1.32],[.1,1.42],[0,1.43]],9),'#ffffff'),...lcap([.22,1.27,0],[.44,1.62,.08],.085,.07,'#ffffff'),...lcap([.44,1.62,.08],[.4,1.92,.1],.07,.06,'#ffffff'),...lcap([-.22,1.27,0],[-.34,.98,.12],.085,.07,'#ffffff'),...lcap([-.34,.98,.12],[-.2,.9,.3],.07,.06,'#ffffff'),part(lathe([[0,.2],[.06,.19],[.15,.1],[.17,0],[.16,-.04],[0,-.04]],9),'#ffffff',0,1.68,0),part(ball(.06,6,4),'#ffffff',0,1.91,0)]);
const personSkin=()=>merge([...both(s=>[...lcap([.09*s,.62,0],[.1*s,.1,0],.09,.07,'#1d222b'),part(ball(.1,7,5),'#101318',.1*s,.06,.05,0,0,0,[.9,.6,1.5])]),part(ball(.14,10,7),'#e8b490',0,1.57,0),part(ball(.025,4,3),'#d99a78',0,1.56,.14),part(lathe([[.1,1.4],[.15,1.42],[.15,1.48],[.1,1.5]],8),'#2b313b'),part(ball(.066,6,4),'#101318',.4,1.98,.1),part(ball(.066,6,4),'#101318',-.2,.9,.33),part(box(.2,.06,.04),'#14171c',0,1.6,.12)]);
const cabinGeo=()=>{const P=[],wood=['#6e4225','#7d4d2c','#5f371e'];
 for(let i=0;i<9;i++){const y=.2+i*.34;P.push(part(cyl(.19,.19,6.5,10),wood[i%3],0,y,2.4,0,0,Math.PI/2),part(cyl(.19,.19,6.5,10),wood[(i+1)%3],0,y,-2.4,0,0,Math.PI/2),part(cyl(.19,.19,5.3,10),wood[(i+2)%3],2.9,y+.17,0,Math.PI/2),part(cyl(.19,.19,5.3,10),wood[i%3],-2.9,y+.17,0,Math.PI/2))}
 P.push(slab([[-2.5,3],[2.5,3],[0,5.1]],5.9,'#5f371e',0,.02));for(const s of [-1,1])P.push(part(box(7.4,.18,3.75),'#3a2415',0,4.12,1.62*s,.7*s),part(loft([[-3.7,.05,0,.05,.05,4],[-3.5,1.75,0,.26,.1,4],[0,1.85,0,.38,.1,4],[3.5,1.75,0,.26,.1,4],[3.7,.05,0,.05,.05,4]],'#fff',{seg:20})[0],'#ffffff',0,4.32,1.6*s,.7*s,Math.PI/2));
 for(let i=0;i<22;i++)P.push(part(cone(.05,.25+.35*Math.abs(Math.sin(i*2.7)),6),'#d8f1fb',-3.4+i*.325,2.62,3.0,Math.PI));
 P.push(part(box(1.1,2.2,.12),'#3c2213',0,1.2,2.62),part(box(.8,2.2,.8),'#77716c',1.7,5,-.4),part(loft([[-.5,.3,0,.12,.05,3],[0,.55,0,.2,.06,3],[.5,.3,0,.12,.05,3]],'#fff')[0],'#ffffff',1.7,6.12,-.4));
 for(const x of [-1.9,1.9])P.push(part(box(1.3,1.2,.1),'#e9e3d8',x,1.75,2.6));return merge(P)};
const windowGeo=()=>merge([-1.9,1.9].flatMap(x=>[[-.28,.26],[.28,.26],[-.28,-.26],[.28,-.26]].map(([a,b])=>part(box(.48,.44,.12),'#ffc56b',x+a,1.75+b,2.62))));
const snowmanGeo=()=>merge([part(ball(.74,28,20),'#ffffff',0,.6,0,0,0,0,[1,.92,1]),part(ball(.53,26,18),'#ffffff',0,1.5,0,0,0,0,[1,.95,1]),part(ball(.37,24,18),'#ffffff',0,2.2,0),part(cone(.075,.5,12),'#ff7a1a',0,2.2,-.55,-Math.PI/2),part(cyl(.26,.27,.42,20),'#14171c',0,2.7,0),part(cyl(.44,.44,.045,22),'#14171c',0,2.5,0),part(cyl(.275,.275,.08,20),'#e01f2d',0,2.56,0),
 part(new THREE.TorusGeometry(.36,.09,10,24),'#e01f2d',0,1.92,0,Math.PI/2),...cap([.22,1.9,-.34],[.3,1.4,-.52],.075,.085,'#e01f2d'),...[.13,-.13].map(x=>part(ball(.048,10,8),'#14171c',x,2.3,-.335)),...[-.16,-.08,0,.08,.16].map(x=>part(ball(.026,8,6),'#14171c',x,2.06+x*x*2.4,-.35)),...[1.72,1.5,1.28].map(y=>part(ball(.045,8,6),'#14171c',0,y,-.52)),
 ...both(s=>[limb([.4*s,1.6,0],[1.1*s,2.1,0],.035,.022,'#4a3323'),limb([.9*s,1.95,0],[1.12*s,1.88,.05],.02,.012,'#4a3323'),limb([.95*s,2,0],[1.0*s,2.28,.03],.02,.012,'#4a3323')])]);
const flagGeo=()=>{const g=new THREE.PlaneGeometry(.95,.56,12,3);g.rotateY(Math.PI/2);const P=g.attributes.position;for(let i=0;i<P.count;i++){const u=.5+P.getZ(i)/.95;P.setX(i,.11*Math.sin((1-u)*7)*(1-u));P.setY(i,P.getY(i)-.1*(1-u))}g.translate(0,1.62,-.5);g.computeVertexNormals();return merge([[g.toNonIndexed(),'#ffffff']])};
const canGeo=()=>merge([part(lathe([[0,-.45],[.26,-.45],[.33,-.38],[.34,-.3],[.34,.24],[.32,.34],[.2,.44],[.13,.46],[.13,.58],[.16,.59],[.16,.66],[0,.67]],26),'#ffc814'),part(cyl(.348,.348,.22,28),'#e01f2d',0,-.02,0),part(cyl(.14,.17,.2,18),'#59616b',0,.57,0)]);

/* the mountain ring: ridged noise height field, snow and rock chosen by slope in the shader */
const vh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vnoise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(vh(i,j),vh(i+1,j),u),lerp(vh(i,j+1),vh(i+1,j+1),u),v)};
function ridge(x,y){let a=.55,s=0,w=1;for(let i=0;i<6;i++){let n=1-Math.abs(2*vnoise(x,y)-1);n*=n;s+=a*n*w;w=clamp(n*1.7);[x,y]=[x*1.62+y*1.2+3.1,y*1.62-x*1.2+7.7];a*=.5}return s}
function mountains(cx,cz,sd){
 const A=gfx>1?540:360,M=gfx>1?46:32,v=[],ix=[];
 for(let i=0;i<=M;i++){const t=i/M,r=430+1250*t**1.25;for(let j=0;j<A;j++){const a=j/A*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r,big=.45+.75*vnoise(x*.0023+sd,z*.0023+5),e=sstep(0,.42,t)*(1-.55*sstep(.75,1,t));v.push(cx+x,-14+e*big*(ridge(x*.0031+sd,z*.0031+sd)*430-30),cz+z);
  if(i<M){const b=(j+1)%A,p=i*A+j,q=i*A+b;ix.push(p,q,p+A,q,q+A,p+A)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g}

function instances(geo,mat,list,shadow,tint){ // tint needs a material of its own in r128
 const m=new THREE.InstancedMesh(geo,mat,Math.max(1,list.length)),q=new THREE.Quaternion(),e=new THREE.Euler();
 list.forEach((o,i)=>{m.setMatrixAt(i,M4.compose(new V3(o.x,o.y,o.z),q.setFromEuler(e.set(0,o.r||0,0)),new V3(o.s||1,o.sy||o.s||1,o.s||1)));if(tint)m.setColorAt(i,COL.set(o.c))});
 m.count=list.length;m.castShadow=!!shadow;m.receiveShadow=true;// own bounding sphere, so three.js can skip instances that are out of view
 if(!list.length){m.visible=false;return m}
 const G=new THREE.BufferGeometry();for(const k in geo.attributes)G.setAttribute(k,geo.attributes[k]);if(geo.index)G.setIndex(geo.index);geo.boundingSphere||geo.computeBoundingSphere();
 const B=new THREE.Box3();for(const o of list)B.expandByPoint(new V3(o.x,o.y,o.z));G.boundingSphere=B.getBoundingSphere(new THREE.Sphere());G.boundingSphere.radius+=(geo.boundingSphere.radius+geo.boundingSphere.center.length())*Math.max(...list.map(o=>Math.max(o.s||1,o.sy||1)));m.geometry=G;
 return m;
}
// the same over a wide area: one mesh for each 110 m square
function scatter(geo,mat,list,shadow,depth){
 const C={},out=new THREE.Group();for(const o of list)(C[Math.floor(o.x/110)+','+Math.floor(o.z/110)]??=[]).push(o);
 for(const k in C){const m=instances(geo,mat,C[k],shadow);if(depth)m.customDepthMaterial=depth;out.add(m)}return out}

let envRT=null;
function buildWorld(ti,lanes){
 if(W){scene.remove(W.g);W.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&!o.material.keep){o.material.map&&o.material.map.dispose();o.material.dispose()}})}
 for(const m of [paint,gloss,cloth,glass,lampMat,tailMat,shell,matte,iceM,rockM])m.keep=true;
 const def=TRACKS[ti],T=sampleTrack(def),g=new THREE.Group();seed=77+ti*13;
 W={def,T,g,ti,lanes,ramps:def.ramps.map(f=>f*T.L),items:[],coins:[],men:[],ponds:[],wet:[],gx:GX[def.id],ice:def.id==='lake'};scene.add(g);
 const hw=def.hw,hor=new THREE.Color(def.hor),dir=new V3(...def.dir).normalize();
 const gx=W.gx;scene.fog=new THREE.Fog(def.hor,...def.fog);fogTone();sun.color.copy(lin(def.sun));sun.intensity=gx.sun;W.dir=dir;
 U.uSunD.value.copy(dir);U.uSunC.value.copy(sun.color).multiplyScalar(gx.sun);U.uSky.value.copy(lin(def.sky)).multiplyScalar(gx.env);U.uHaze.value.copy(lin(def.hor));U.uFog.value.set(...def.fog);U.uCa.value=gx.ca;U.uMH.value=def.id==='storm'?.0045:def.night?.0005:.00042;U.HW.value=hw;U.WIDE.value=2*hw+6;
 // light that falls on a flying snow puff
 W.lit=lin(def.snow).multiply(new THREE.Color().copy(U.uSunC.value).multiplyScalar(.36).add(U.uSky.value.clone().multiplyScalar(.5)));
 // sky
 const sky=new THREE.Mesh(new THREE.SphereGeometry(2000,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:SKY_V,fragmentShader:SKY_F,uniforms:{top:{value:new THREE.Color(def.top)},hor:{value:hor},sunC:{value:new THREE.Color(def.sun).multiplyScalar(def.id==='storm'?.1:def.night?.5:1)},sunD:{value:dir},t:time,night:{value:def.night?1:0},cloud:{value:def.night?0:gx.cloud},env:{value:-1/gx.e},gnd:{value:lin(def.gnd).multiplyScalar(gx.env*.8)}}}));
 sky.renderOrder=-2;sky.frustumCulled=false;g.add(sky);W.sky=sky;
 {const es=new THREE.Scene(),em=sky.material.clone();em.uniforms.env.value=gx.env;const eb=new THREE.Mesh(new THREE.SphereGeometry(50,32,20),em);es.add(eb);const pm=new THREE.PMREMGenerator(R);envRT?.dispose();envRT=pm.fromScene(es,0,.1,100);scene.environment=envRT.texture;pm.dispose();em.dispose();eb.geometry.dispose()}
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<T.n;i++){x0=Math.min(x0,T.x[i]);x1=Math.max(x1,T.x[i]);z0=Math.min(z0,T.z[i]);z1=Math.max(z1,T.z[i])}
 W.box=[x0,x1,z0,z1];const cx=(x0+x1)/2,cz=(z0+z1)/2;
 const distTo=(x,z)=>{let m=1e18;for(let i=0;i<T.n;i+=2){const a=x-T.x[i],b=z-T.z[i],d=a*a+b*b;if(d<m)m=d}return Math.sqrt(m)};
 // melt ponds on the outside of bends, where riders look straight at them
 {const R0=def.id==='canyon'?16:26,L=[];
  for(let s=60;s<T.L-60;s+=6)for(const e of [1,-1]){const c=at(s,e*(hw+def.wall+R0+1.5)),b=at(s-60,0);if(distTo(c.x,c.z)<hw+def.wall+R0+.8)continue;const d=Math.hypot(c.x-b.x,c.z-b.z);L.push({x:c.x,z:c.z,s,R:R0,y:def.amp?F(at(s,0).x,at(s,0).z)-.4:-.04,v:(Math.sin(b.h)*(c.x-b.x)+Math.cos(b.h)*(c.z-b.z))/d-Math.abs(d-50)*.004-(W.ramps.some(q=>Math.abs(q-s)<30)?.3:0)-s/T.L*.12})}
  L.sort((a,b)=>b.v-a.v);for(const p of L)if(W.ponds.length<gx.ponds&&W.ponds.every(q=>Math.hypot(q.x-p.x,q.z-p.z)>110))W.ponds.push(p);
  const floes=[];for(const p of W.ponds){const m=water(p.x,p.y,p.z,p.R);g.add(m);W.wet.push(m);g.add(bank(p,def.snow));for(let i=0;i<7;i++){const a=rnd()*6.28,d=p.R*(.35+rnd()*.5);floes.push({x:p.x+Math.cos(a)*d,z:p.z+Math.sin(a)*d,y:p.y-.12,r:rnd()*6,s:.8+rnd()*1.5,sy:1})}}
  g.add(instances(merge([part(cyl(1,.86,.34,7),'#bfe6f2',0,.05,0),part(cyl(.97,1,.1,7),'#ffffff',0,.27,0)]),paint,floes,true))}
 const wetAt=(x,z)=>W.ponds.some(p=>Math.hypot(x-p.x,z-p.z)<p.R*1.35);
 // terrain
 {const mg=230,w=x1-x0+2*mg,d=z1-z0+2*mg,q=gfx>1?3:4,nx=Math.round(w/q),nz=Math.round(d/q),geo=new THREE.PlaneGeometry(w,d,nx,nz);geo.rotateX(-Math.PI/2);geo.translate(cx,0,cz);
  const p=geo.attributes.position,c=new Float32Array(p.count*3),A=new THREE.Color(def.snow),B=new THREE.Color(def.steep);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),off=distTo(x,z)-hw;p.setY(i,F(x,z)+hill(x,z,off)-.45*(1-sstep(2,9,off))-(off<2?.5:0))}
  geo.computeVertexNormals();const N=geo.attributes.normal;
  for(let i=0;i<p.count;i++){const k=sstep(.93,.66,N.getY(i))+.07*Math.sin(p.getX(i)*.31)*Math.sin(p.getZ(i)*.27);COL.copy(A).lerp(B,clamp(k));c.set([COL.r,COL.g,COL.b],i*3)}
  geo.setAttribute('color',new THREE.BufferAttribute(c,3));const m=new THREE.Mesh(geo,fx(std({vertexColors:true}),'snow',{walls:1}));m.receiveShadow=true;g.add(m)}
 // far mountains
 {const m=new THREE.Mesh(mountains(cx,cz,ti*9.7+2),fx(std({color:'#ffffff',fog:false,roughness:1}),'mount'));m.frustumCulled=false;g.add(m)}
 // groomed track surface
 const tex=canvasTex(512,512,(c,w,h)=>{const m=w/(2*hw+6),e=3*m;c.fillStyle=def.track;c.fillRect(0,0,w,h);
  if(def.id==='lake'){c.strokeStyle='#ffffffaa';for(let i=0;i<26;i++){c.lineWidth=.6+rnd()*2;c.beginPath();let x=rnd()*w,y=rnd()*h;c.moveTo(x,y);for(let j=0;j<5;j++)c.lineTo(x+=(rnd()-.5)*110,y+=(rnd()-.5)*110);c.stroke()}c.fillStyle='#4fa6bd22';for(let i=0;i<14;i++){c.beginPath();c.ellipse(rnd()*w,rnd()*h,30+rnd()*60,14+rnd()*30,rnd()*3,0,7);c.fill()}}
  else{c.fillStyle='#5f8fc01c';for(let x=0;x<w;x+=7)c.fillRect(x,0,3,h);c.strokeStyle='#4f7db024';for(let i=0;i<9;i++){const x=e+rnd()*(w-2*e);c.lineWidth=5+rnd()*7;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+(rnd()-.5)*60,h/3,x+(rnd()-.5)*60,h*2/3,x,h);c.stroke()}}
  c.fillStyle=def.dye;c.fillRect(e+.3*m,0,.5*m,h);c.fillRect(w-e-.8*m,0,.5*m,h);
  c.fillStyle=def.snow;c.fillRect(0,0,e-.2*m,h);c.fillRect(w-e+.2*m,0,e,h)});
 tex.wrapT=THREE.RepeatWrapping;
 const reps=Math.round(T.L/24),lats=[hw+3];for(let k=0;k<=12;k++)lats.push(lerp(hw+2,-hw-2,k/12));lats.push(-hw-3);
 {const m=strip(0,T.L,2,lats,(s,l)=>{const o=Math.abs(l)-hw;return o>2.5?-.9:.04+(o>0?berm(o):0)},T.L/reps,fx(std({map:tex}),W.ice?'ice':'track'));if(W.ice)W.wet.push(m);
  const uv=m.geometry.attributes.uv,n=lats.length;for(let i=0;i<uv.count;i++)uv.setX(i,(hw+3-lats[i%n])/(2*hw+6));g.add(m)}
 // jump ramps
 const rt=canvasTex(256,256,(c,w,h)=>{c.fillStyle=def.id==='lake'?'#e8fbff':'#9fdcf2';c.fillRect(0,0,w,h);c.strokeStyle=def.dye;c.lineWidth=16;for(let k=0;k<4;k++)for(let y=0;y<2;y++){const x=32+k*64;c.beginPath();c.moveTo(x-22,y*110+88);c.lineTo(x,y*110+50);c.lineTo(x+22,y*110+88);c.stroke()}c.fillStyle='#fff';c.fillRect(0,0,w,14)});
 for(const r of W.ramps)g.add(strip(r,r+13.4,.67,[hw-.01,hw-.02,0,-hw+.02,-hw+.01],(s,l,j)=>j%4?rampAt(s)+.09:-.2,0,fx(std({map:rt,roughness:.35,side:THREE.DoubleSide}),'obj',{rim:.3})));
 // start grid with numbered lanes
 const lt=canvasTex(1024,1024,(c,w,h)=>{const k=w/lanes,sq=w/32;for(let i=0;i<32;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#14171c':'#ffffff';c.fillRect(i*sq,h*.5+j*sq,sq+1,sq+1)}
  for(let i=0;i<=lanes;i++){c.fillStyle='#e01f2d';c.fillRect(clamp(i*k-4,0,w-8),h*.5+sq*2,8,h)}
  c.fillStyle='#14171c';c.font='800 230px "Barlow Condensed",sans-serif';c.textAlign='center';for(let i=0;i<lanes;i++)c.fillText(lanes-i,(i+.5)*k,h*.42)});
 g.add(strip(-14,14,1.4,[hw-.8,hw/2,0,-hw/2,-hw+.8],()=>.08,0,fx(std({map:lt,transparent:true}))));
 // gate
 {const q=at(0,0),y=F(q.x,q.z),G=new THREE.Group();G.position.set(q.x,y,q.z);G.rotation.y=q.h;
  const f=new THREE.Mesh(merge([part(box(1.2,8,1.2),'#e01f2d',hw+1.8,3.4,0),part(box(1.2,8,1.2),'#e01f2d',-hw-1.8,3.4,0),part(box(2*hw+5.2,2.6,1),'#e01f2d',0,7.8,0),part(box(2*hw+5.4,.35,1.3),'#ffffff',0,9.2,0),part(box(1.5,.4,1.5),'#ffffff',hw+1.8,7.5,0),part(box(1.5,.4,1.5),'#ffffff',-hw-1.8,7.5,0)]),paint);f.castShadow=true;G.add(f);
  const bt=canvasTex(1024,128,(c,w,h)=>{c.fillStyle='#e01f2d';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="700 104px 'Barlow Condensed',Karantina,Oswald,Rubik,Arial,sans-serif";c.textAlign='center';c.textBaseline='middle';c.direction=RTL?'rtl':'ltr';c.fillText('Snow Ski Simulator  ·  '+def.name,w/2,h/2+6)});
  for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(2*hw+3,2.3),fx(new THREE.MeshBasicMaterial({map:bt})));p.position.set(0,7.8,.52*s);p.rotation.y=s>0?0:Math.PI;G.add(p)}g.add(G)}
 // edge flags / lanterns
 const poles=[],pen=[];for(let s=0;s<T.L;s+=11)for(const e of [1,-1]){const q=at(s,e*(hw+1.1));poles.push({x:q.x,z:q.z,y:F(q.x,q.z)+.3,r:q.h,c:e>0?'#e01f2d':'#1c62d1'});}
 g.add(instances(merge([part(cyl(.045,.045,1.9,5),'#ffffff',0,.9,0)]),paint,poles,true));
 g.add(instances(flagGeo(),fx(std({side:THREE.DoubleSide,roughness:.6}),'obj',{snowy:0}),poles,true,true));
 if(def.night){const L=poles.filter((_,i)=>i%6<2);const M=fx(new THREE.MeshBasicMaterial({color:0xffd08a}),'plain',{hdr:9});g.add(instances(ball(.3,8,6),M,L.map(p=>({...p,y:p.y+2.2}))));
  const ht=canvasTex(64,64,c=>{const q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,205,120,.55)');q.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=q;c.fillRect(0,0,64,64)});
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(L.flatMap(p=>[p.x,p.y+2.2,p.z]),3));g.add(new THREE.Points(pg,new THREE.PointsMaterial({map:ht,size:7,opacity:.45,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})))}
 // arrow boards on tight bends
 const at2=canvasTex(256,96,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e01f2d';for(let i=0;i<3;i++){const x=22+i*78;c.beginPath();c.moveTo(x+30,10);c.lineTo(x+58,10);c.lineTo(x+28,48);c.lineTo(x+58,86);c.lineTo(x+30,86);c.lineTo(x,48);c.fill()}});
 const am=fx(std({map:at2,side:THREE.DoubleSide,emissive:0x151515}));
 for(let i=0,last=-99;i<T.n;i++){const k=T.k[i];if(Math.abs(k)>.0135&&i-last>9){last=i;const e=k>0?-1:1,q=at(i*T.ds,e*(hw+2.3)),b=new THREE.Mesh(new THREE.PlaneGeometry(4,1.5),am);b.position.set(q.x,F(q.x,q.z)+1.5,q.z);b.rotation.y=q.h+Math.PI-e*.55;if(k<0)b.scale.x=-1;b.castShadow=true;g.add(b)}}
 // scenery
 const tx=twig(def.night),leaf=fx(std({map:tx,vertexColors:true,alphaTest:.42,side:THREE.DoubleSide,roughness:.85,alphaToCoverage:gfx>0}),'leaf'),leafD=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tx,alphaTest:.42,side:THREE.DoubleSide});
 const forest=L=>{for(const k of [0,1]){const l=L.filter((_,i)=>i%2===k);g.add(scatter(pineCards(k),leaf,l,true,leafD),scatter(pineCore(k,def.night),paint,l,false))}};
 const props=[],near=def.wall+hw+3;let guard=0;
 while(props.length<def.n*[.55,.75,1][gfx]&&guard++<9000){const x=lerp(x0-150,x1+150,rnd()),z=lerp(z0-150,z1+150,rnd()),d=distTo(x,z);if(d<near||wetAt(x,z)||(d>90&&rnd()<.55))continue;if(def.prop!=='pine'&&d>70&&rnd()<.5)continue;
  const s=.75+rnd()*.9;props.push({x,z,y:F(x,z)+hill(x,z,d-hw)-.5,r:rnd()*6,s:s*(def.prop==='shard'&&rnd()<.15?2.2:1),sy:s*(.85+rnd()*.45)})}
 if(def.prop==='pine')forest(props);else g.add(scatter(def.prop==='shard'?shardGeo():rockGeo(),def.prop==='shard'?iceM:rockM,props,true));
 if(def.prop==='rock')forest(props.filter((_,i)=>i%2).map(p=>({...p,x:p.x+4,z:p.z+3,s:p.s*.9,sy:p.sy*.9})).filter(p=>distTo(p.x,p.z)>near&&!wetAt(p.x,p.z)));
 const cabins=[],crowd=[];
 if(def.id!=='canyon')for(let i=0;i<7;i++){const s=i<2?20+i*26:rnd()*T.L,e=i%2?1:-1,l=e*(hw+def.wall+9),q=at(s,l);if(distTo(q.x,q.z)<hw+def.wall+6||W.ponds.some(p=>Math.hypot(q.x-p.x,q.z-p.z)<p.R*1.7))continue;cabins.push({x:q.x,z:q.z,y:F(q.x,q.z)+hill(q.x,q.z,Math.abs(l)-hw)-.6,r:q.h-e*Math.PI/2,s:1})}
 g.add(instances(cabinGeo(),paint,cabins,true));g.add(instances(windowGeo(),fx(new THREE.MeshBasicMaterial({vertexColors:true}),'plain',{hdr:def.night?7:3}),cabins));
 const jackets=['#e01f2d','#ffd21f','#1c62d1','#ff8a00','#8e3bd1','#ffffff','#1f9d57','#ff5fa2'];
 if(def.wall>4)for(let i=0;i<(gfx>1?150:90);i++){const e=i%2?1:-1,l=e*(hw+3.6+Math.floor(rnd()*3)*1.1),q=at(-28+rnd()*66,l);crowd.push({x:q.x,z:q.z,y:ground(q.x,q.z,0,l)-.15,r:q.h-e*Math.PI/2+(rnd()-.5),s:.85+rnd()*.25,c:jackets[Math.floor(rnd()*8)]})}
 g.add(instances(personBody(),fx(std({}),'obj',{snowy:0}),crowd,true,true));
 g.add(instances(personSkin(),paint,crowd));
 // turbo canisters
 const cg=canGeo(),cm=fx(std({vertexColors:true,roughness:.35,emissive:0x5a3a04,emissiveIntensity:def.night?2.6:1}),'obj',{snowy:0,rim:1});
 const rows=Math.round(T.L/150);for(let r=0;r<rows;r++){const s=(r+.62)/rows*T.L,c=(rnd()-.5)*hw;for(const k of [-1,0,1]){const l=clamp(c+k*3.6,-hw+2,hw-2),q=at(s,l),m=new THREE.Mesh(cg,cm);m.position.set(q.x,F(q.x,q.z)+rampAt(s)+1,q.z);m.castShadow=true;g.add(m);W.items.push({x:q.x,z:q.z,m,off:0,y:m.position.y})}}
 // snowmen on the course
 const sg=snowmanGeo();for(const f of def.men)for(const k of [0,1]){const s=f*T.L+k*16,l=(k?-1:1)*(hw*.25+rnd()*hw*.35),q=at(s,l),m=new THREE.Mesh(sg,paint);m.position.set(q.x,F(q.x,q.z),q.z);m.rotation.y=q.h;m.castShadow=true;g.add(m);W.men.push({x:q.x,z:q.z,s,l,m,off:0})}
 // golden flakes to collect, in short rows
 {const fg=merge([0,1,2].map(i=>part(box(.13,1.15,.1),'#ffc21a',0,0,0,0,0,i*Math.PI/3)).concat([...Array(6)].flatMap((_,i)=>{const a=i*Math.PI/3;return [-1,1].map(s=>part(box(.1,.32,.09),'#ffd75a',Math.sin(a)*.4+Math.cos(a)*.1*s,Math.cos(a)*.4-Math.sin(a)*.1*s,0,0,0,-a-s*.8))}))),fm=fx(std({vertexColors:true,roughness:.25,metalness:.6,envMapIntensity:2,emissive:0x7a4200,emissiveIntensity:def.night?1.8:.9}),'obj',{snowy:0,rim:1}),nr=Math.round(T.L/115);
  for(let r=0;r<nr;r++){const s0=(r+.3)/nr*T.L,c=(rnd()-.5)*hw*1.2,sw=(rnd()-.5)*2;for(let k=0;k<4;k++){const s=s0+k*5,l=clamp(c+sw*k,-hw+1.6,hw-1.6),q=at(s,l),m=new THREE.Mesh(fg,fm);m.position.set(q.x,F(q.x,q.z)+rampAt(s)+1,q.z);g.add(m);W.coins.push({x:q.x,z:q.z,m,off:0,y:m.position.y})}}}
 // map path
 const sc=100/Math.max(x1-x0,z1-z0);W.mx=x=>50-(x-cx)*sc;W.my=z=>50-(z-cz)*sc;
}

/* ---------- particles, snowfall, trails ---------- */
const NP=1400,pp=new Float32Array(NP*3),pc=new Float32Array(NP*4),ps=new Float32Array(NP),pv=new Float32Array(NP*3),pl=new Float32Array(NP),pm=new Float32Array(NP);let pi=0;
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('c',new THREE.BufferAttribute(pc,4));pg.setAttribute('s',new THREE.BufferAttribute(ps,1));
const view={value:600};
const pts=new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{view},vertexShader:'attribute vec4 c;attribute float s;varying vec4 k;varying float sd;uniform float view;void main(){k=c;sd=fract(s*.37+position.x*.13)*40.;vec4 p=modelViewMatrix*vec4(position,1.);k.a*=smoothstep(1.2,5.,-p.z);gl_Position=projectionMatrix*p;gl_PointSize=min(s*view/max(-p.z,.5),160.);}',fragmentShader:NOISE.replace(/\n/g,' ')+'varying vec4 k;varying float sd;void main(){float r=length(gl_PointCoord-.5)+(fbm(gl_PointCoord*3.6+sd)-.47)*.62;gl_FragColor=vec4(k.rgb,k.a*.75*smoothstep(.42,.05,r)*smoothstep(.5,.4,length(gl_PointCoord-.5)));\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));
pts.frustumCulled=false;pts.renderOrder=5;scene.add(pts);
function puff(x,y,z,vx,vy,vz,size,life,col,hdr){const i=pi;pi=(pi+1)%NP;pp.set([x,y,z],i*3);pv.set([vx,vy,vz],i*3);ps[i]=size;pl[i]=pm[i]=life;if(hdr)COL.set(col).convertSRGBToLinear().multiplyScalar(hdr);else COL.copy(W.lit);pc.set([COL.r,COL.g,COL.b,.8],i*4)}
function stepParts(dt){for(let i=0;i<NP;i++)if(pl[i]>0){pl[i]-=dt;const a=i*3;pp[a]+=pv[a]*dt;pp[a+1]+=pv[a+1]*dt;pp[a+2]+=pv[a+2]*dt;pv[a+1]-=7*dt;ps[i]+=dt*.7;pc[i*4+3]=Math.max(0,pl[i]/pm[i])*.75}
 pg.attributes.position.needsUpdate=pg.attributes.c.needsUpdate=pg.attributes.s.needsUpdate=true}
const flakes=(()=>{const n=2600,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=Math.random()*60;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:time,eye:{value:new V3()},wind:{value:new V3()},view,lit:{value:new THREE.Color(1,1,1)}},vertexShader:'uniform float t,view;uniform vec3 eye,wind;varying float a;void main(){vec3 q=position+wind*t;q.x+=sin(t*.9+position.y)*.6;q=mod(q-eye+30.,60.)-30.;a=smoothstep(30.,16.,length(q))*smoothstep(1.,3.,length(q));vec4 p=viewMatrix*vec4(q+eye,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(.075*view/max(-p.z,.5),1.,14.);}',fragmentShader:'varying float a;uniform vec3 lit;void main(){gl_FragColor=vec4(lit,a*.8*smoothstep(.5,.15,length(gl_PointCoord-.5)));\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));
 m.frustumCulled=false;m.renderOrder=6;scene.add(m);return m})();
const TN=110;
function makeTrail(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(TN*12),3));const ix=[];for(let i=0;i<TN;i++){const a=i*4;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x0d2340,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.frustumCulled=false;m.renderOrder=1;return {m,i:0,a:null}}
function trail(r){const t=r.trail,fx=Math.sin(r.h),fz=Math.cos(r.h),x=r.x-fx*1.1,z=r.z-fz*1.1,y=r.y+.07;
 if(r.air){t.a=null;return}
 const e=[x+fz*.24,y,z-fx*.24,x-fz*.24,y,z+fx*.24];if(!t.a){t.a=e;return}
 if(Math.hypot(e[0]-t.a[0],e[2]-t.a[2])<.9)return;
 const at=t.m.geometry.attributes.position;at.array.set([...t.a,...e],t.i*12);at.needsUpdate=true;t.i=(t.i+1)%TN;t.a=e}

/* ---------- sound ---------- */
let AC=null,eng=[],wind=null,master=null;
function audioOn(){if(AC){AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch{return}
 master=AC.createGain();master.gain.value=vol();master.connect(AC.destination);
 const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AC.nb=nb;
 for(let k=0;k<2;k++){const o=AC.createOscillator(),q=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';q.type='square';f.type='lowpass';f.frequency.value=500;g.gain.value=0;o.connect(f);q.connect(f);f.connect(g);g.connect(master);o.start();q.start();eng.push({o,q,f,g})}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=600;f.Q.value=.6;g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();wind={f,g}}
function beep(fq,t=.15,v=.25,type='square'){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=type;o.frequency.value=fq;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g);g.connect(master);o.start();o.stop(n+t)}
function thud(v=.5,fq=300,t=.25){if(!AC)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=AC.nb;f.type='lowpass';f.frequency.value=fq;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(f);f.connect(g);g.connect(master);s.start(n,Math.random());s.stop(n+t)}
function engines(){if(!AC)return;const n=AC.currentTime,on=state==='race'||state==='count'||state==='done';
 eng.forEach((e,k)=>{const r=racers.find(r=>r.human===k),v=r?Math.abs(r.vf):0,fq=48+v*2.9+(r&&r.boost?28:0)+(r&&r.air?22:0);e.o.frequency.setTargetAtTime(fq,n,.06);e.q.frequency.setTargetAtTime(fq*.503,n,.06);e.f.frequency.setTargetAtTime(320+v*22+(r&&r.boost?700:0),n,.08);e.g.gain.setTargetAtTime(on&&r?.13/opt.players:0,n,.08)});
 const h=racers.find(r=>r.human===0);wind.g.gain.setTargetAtTime(on&&h?clamp(h.vf/60)*.22+(h.drift?.16:0)+(W.def.id==='storm'?.12:0):0,n,.1);wind.f.frequency.setTargetAtTime(h&&h.drift?1500:500+(h?h.vf*9:0),n,.1)}

/* ---------- race state ---------- */
let state='title',racers=[],roster=[],champ=null,clock=0,countT=0,doneT=0,prev='';
const input=[{},{}],keys={},touch={};
function newRoster(){
 const out=[],L=LEVELS[opt.level][1];
 for(let k=0;k<opt.players;k++){const s=SLEDS[k?opt.sled[k]:mySled()],d={name:opt.players>1?'Spieler '+(k+1):opt.nick||'Du',c:s.c,c2:s.c2,spec:s,human:k,mul:1,pts:0};out.push(k?d:dress(d,look()))}
 const others=RIVALS.filter(r=>!out.some(o=>o.c===r[1]));
 for(let i=0;out.length<opt.lanes;i++){const r=others[i],k=i/(Math.max(1,opt.lanes-opt.players-1));out.push({name:r[0],c:r[1],c2:r[2],spec:SLEDS[(i*3+1)%4],mul:L*lerp(1.025,.955,k),pts:0})}
 return out;
}
function clearRacers(){for(const r of racers){scene.remove(r.mesh,r.trail.m,r.shade);if(r.tag){scene.remove(r.tag);r.tag.material.map.dispose();r.tag.material.dispose();r.tag.geometry.dispose()}r.mesh.traverse(o=>o.geometry&&o.geometry.dispose());r.trail.m.geometry.dispose()}racers=[]}
function placeRacers(list){
 clearRacers();const n=laneN(),w=(2*W.def.hw-1.6)/n,order=[...Array(n).keys()];
 seed=Date.now()%1e6+7;for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 list.forEach((d,i)=>{const lane=d.lane??order[i],lat=-(n-1)/2*w+lane*w,q=at(-5,lat),mesh=makeSled(d);
  const r={d,human:d.human,spec:d.spec,mul:d.mul,x:q.x,z:q.z,h:q.h,y:F(q.x,q.z),vx:0,vz:0,vy:0,vf:0,vl:0,steer:0,turbo:.35,idx:W.T.n-3,s:W.T.L-5,lat,lat0:lat,prog:-5,air:false,airT:0,pitch:0,roll:0,mesh,trail:makeTrail(),time:null,lapStart:0,bestLap:null,lap:1,bias:(rnd()-.5)*2.4,dodge:0,stuck:0,in:{},cam:{h:q.h,x:0,y:0,z:0,f:62,init:false}};
  scene.add(mesh,r.trail.m);if(d.tag){r.tag=makeTag(d.name,d.c);scene.add(r.tag)}racers.push(r)});
}
function project(r){
 const T=W.T;let b=r.idx,m=1e18;for(let k=-10;k<=10;k++){const i=(r.idx+k+T.n)%T.n,a=r.x-T.x[i],c=r.z-T.z[i],d=a*a+c*c;if(d<m){m=d;b=i}}
 r.idx=b;const dx=r.x-T.x[b],dz=r.z-T.z[b];let s=b*T.ds+dx*T.tx[b]+dz*T.tz[b];r.lat=dx*T.tz[b]-dz*T.tx[b];s=(s+T.L)%T.L;
 let d=s-r.s;if(d>T.L/2)d-=T.L;if(d<-T.L/2)d+=T.L;r.prog+=d;r.s=s;
}
function think(r,dt){
 const T=W.T,v=Math.max(0,r.vf),look=7+v*.52,i=Math.floor((r.s+look)/T.ds)%T.n;
 const mix=sstep(20,150,r.prog);let l=lerp(r.lat0,T.o[i]+r.bias,mix),dodge=0;
 for(const o of racers)if(o!==r){let g=o.prog-r.prog;g=((g+T.L/2)%T.L+T.L)%T.L-T.L/2;if(g>0&&g<4+Math.max(0,v-o.vf)*1.3+4&&Math.abs(o.lat-r.lat)<2.1)dodge+=(r.lat>=o.lat?1:-1)*2.4}
 for(const o of W.men)if(!o.off){let g=(o.s-r.s+T.L)%T.L;if(g<34&&Math.abs(o.l-r.lat)<2.4)dodge+=(r.lat>=o.l?1:-1)*3}
 r.dodge+=(clamp(dodge,-4.5,4.5)-r.dodge)*Math.min(1,dt*3);l=clamp(l+r.dodge,-W.def.hw+1.8,W.def.hw-1.8);
 const tx=T.x[i]+T.tz[i]*l,tz=T.z[i]-T.tx[i]*l,da=angle(Math.atan2(tx-r.x,tz-r.z)-Math.atan2(r.vx*.35+Math.sin(r.h)*(3+v*.65),r.vz*.35+Math.cos(r.h)*(3+v*.65)));
 let k=0;for(let j=2;j<34;j+=2)k=Math.max(k,Math.abs(T.k[(r.idx+j)%T.n])*(1-j*.008));
 const safe=.9*Math.sqrt(W.def.grip/5)*r.spec.g/Math.max(k,.004);
 r.in.steer=clamp(da*3,-1,1);r.in.gas=v<safe;r.in.brake=v>safe+5&&Math.abs(r.in.steer)<.25;
 r.in.turbo=r.boost?r.turbo>.04&&k<.013:r.turbo>.55&&k<.008&&r.prog>40;
 if(v<3&&(state==='race'||state==='title')){r.stuck+=dt;if(r.stuck>2.2)rescue(r)}else r.stuck=0;
}
function rescue(r){const q=at(r.s,clamp(r.lat,-W.def.hw*.5,W.def.hw*.5));Object.assign(r,{x:q.x,z:q.z,h:q.h,y:F(q.x,q.z)+rampAt(r.s)+.5,vx:Math.sin(q.h)*9,vz:Math.cos(q.h)*9,vy:0,stuck:0});project(r);r.trail.a=null}
function drive(r,dt){
 const D=W.def,i=r.in,off=Math.abs(r.lat)-D.hw,deep=clamp(off/3);
 r.steer+=(clamp(i.steer||0,-1,1)-r.steer)*Math.min(1,dt*9);
 let fx=Math.sin(r.h),fz=Math.cos(r.h),vf=r.vx*fx+r.vz*fz;
 r.drift=!r.air&&i.brake&&Math.abs(r.steer)>.3&&vf>13;
 if(i.turbo&&r.turbo>(r.boost?0:.08)&&vf>-1){if(!r.boost&&r.human!=null)thud(.5,1800,.5);r.boost=true;r.turbo=Math.max(0,r.turbo-dt*.42)}else r.boost=false;
 let band=1;if(r.human==null&&state!=='menu'){const h=racers.filter(o=>o.human!=null&&o.time==null);if(h.length&&!race.net){const g=Math.max(...h.map(o=>o.prog))-r.prog;band=1+clamp(g/2600,-.045,.045)}}
 const top=r.spec.v*r.mul*band*(1-.5*deep)*(r.boost?1.3:1);
 if(!r.air){
  if(i.gas||r.boost)vf+=(vf>top?-(vf-top)*1.6:(r.spec.a+(r.boost?16:0))*(1-Math.max(0,vf)/top*.86-(vf/top)**6*.14))*dt;
  else vf-=vf*.38*dt+(vf>0?1.2*dt:0);
  if(i.brake)vf=r.drift?vf-3.2*dt:vf>.6?vf-24*dt:Math.max(vf-9*dt,-7);
 }
 const sp=clamp(Math.abs(vf)/39),yaw=r.steer*lerp(2.1,1.08,sp)*r.spec.g*clamp(vf/6,-1,1)*(r.drift?1.5:1)*(r.air?.35:1);
 const ol=r.vx*fz-r.vz*fx;r.vx=fx*vf+fz*ol;r.vz=fz*vf-fx*ol;
 r.h=angle(r.h+yaw*dt);fx=Math.sin(r.h);fz=Math.cos(r.h);vf=r.vx*fx+r.vz*fz;let vl=r.vx*fz-r.vz*fx;
 if(!r.air){const g=(r.drift?1.7+.2*D.grip:lerp(D.grip,2.6,deep*.7)),n=vl*Math.exp(-g*dt);if(vf>0)vf=Math.sqrt(vf*vf+(vl*vl-n*n)*.62);vl=n}
 r.vf=vf;r.vl=vl;r.vx=fx*vf+fz*vl;r.vz=fz*vf-fx*vl;r.x+=r.vx*dt;r.z+=r.vz*dt;project(r);
 if(r.drift)r.turbo=Math.min(1,r.turbo+dt*.2);
 // soft walls
 const lim=D.hw+D.wall;if(Math.abs(r.lat)>lim){const e=Math.sign(r.lat),T=W.T,nx=T.tz[r.idx]*e,nz=-T.tx[r.idx]*e,p=Math.abs(r.lat)-lim;r.x-=nx*p;r.z-=nz*p;r.lat=e*lim;const vn=r.vx*nx+r.vz*nz;if(vn>0){r.vx-=nx*vn*1.35;r.vz-=nz*vn*1.35;r.vx*=.985;r.vz*=.985;if(vn>5){burst(r,10,W.def.snow);if(r.human!=null){thud(.5);r.shake=.3}}}}
 // vertical
 const y0=r.y,gy=ground(r.x,r.z,r.s,r.lat)-deep*.12;
 if(r.air){r.vy-=25*dt;r.y+=r.vy*dt;r.airT+=dt;r.turbo=Math.min(1,r.turbo+dt*.16);
  if(r.y<=gy){if(r.airT>.35){burst(r,18,W.def.snow);if(r.human!=null){thud(.7,220);r.shake=.35;if(r.airT>.7)r.jumps=(r.jumps||0)+1,say(r,'Sprung! '+r.airT.toFixed(1)+' s',1.1)}}r.y=gy;r.vy=0;r.air=false;r.airT=0}}
 else if(y0-gy>.3||(r.vy>4&&y0+r.vy*dt>gy+.06)){r.air=true;r.airT=0;r.vy=clamp(r.vy,-3,12);r.y=y0+r.vy*dt}
 else{r.vy=clamp((gy-y0)/dt,-14,14);r.y=gy}
 // pickups and snowmen
 if(r.human!=null)for(const o of W.coins)if(!o.off&&Math.abs(o.x-r.x)<1.7&&Math.abs(o.z-r.z)<1.7&&r.y<o.y+1.6){o.off=22;o.m.visible=false;r.coins=(r.coins||0)+1;beep(1180+90*(r.coins%5),.12,.16,'triangle');for(let k=0;k<7;k++)puff(o.x,o.y,o.z,r.vx*.7+(Math.random()-.5)*5,1+Math.random()*4,r.vz*.7+(Math.random()-.5)*5,.16,.6,'#ffc62e',2.6/W.gx.e)}
 if(r.drift)r.driftT=(r.driftT||0)+dt;
 for(const o of W.items)if(!o.off&&Math.abs(o.x-r.x)<1.9&&Math.abs(o.z-r.z)<1.9&&r.y<o.y+1.6){o.off=6;r.turbo=Math.min(1,r.turbo+.34);if(r.human!=null){beep(880,.1,.2,'triangle');setTimeout(()=>beep(1320,.16,.2,'triangle'),70)}}
 for(const o of W.men)if(!o.off&&Math.hypot(o.x-r.x,o.z-r.z)<1.45&&!r.air){o.off=10;r.vx*=.55;r.vz*=.55;for(let k=0;k<34;k++)puff(o.x,r.y+Math.random()*2,o.z,r.vx*.6+(Math.random()-.5)*9,2+Math.random()*6,r.vz*.6+(Math.random()-.5)*9,.5+Math.random()*.5,.9,'#ffffff');if(r.human!=null){thud(.8,500);r.shake=.5}}
}
function burst(r,n,c){for(let k=0;k<n;k++)puff(r.x,r.y+.2,r.z,r.vx*.5+(Math.random()-.5)*8,1+Math.random()*4,r.vz*.5+(Math.random()-.5)*8,.5+Math.random()*.6,.7,c)}
function bump(){for(let a=0;a<racers.length;a++)for(let b=a+1;b<racers.length;b++){const A=racers[a],B=racers[b],dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz);if(d>1.75||d<1e-4||Math.abs(A.y-B.y)>1.3||A.d.ghost||B.d.ghost||A.d.ext&&B.d.ext)continue;const wa=A.d.ext?0:B.d.ext?2:1,wb=2-wa;
 const nx=dx/d,nz=dz/d,p=(1.75-d)/2;A.x-=nx*p*wa;A.z-=nz*p*wa;B.x+=nx*p*wb;B.z+=nz*p*wb;const v=(A.vx-B.vx)*nx+(A.vz-B.vz)*nz;if(v>0){const j=v*.62;if(wa){A.vx-=nx*j;A.vz-=nz*j}if(wb){B.vx+=nx*j;B.vz+=nz*j}if(v>4&&(A.human!=null||B.human!=null))thud(.4,420)}}}
const ranking=()=>[...racers].sort((a,b)=>(a.time??1e9)-(b.time??1e9)||b.prog-a.prog);

function sim(dt){
 clock+=dt;
 for(const o of W.items)if(o.off){o.off=Math.max(0,o.off-dt);o.m.visible=!o.off}
 for(const o of W.coins)if(o.off){o.off=Math.max(0,o.off-dt);o.m.visible=!o.off}
 for(const o of W.men)if(o.off){o.off=Math.max(0,o.off-dt);o.m.visible=!o.off}
 if(state==='count'){const p=Math.ceil(countT);countT-=dt;const n=Math.ceil(countT);
  if(n!==p&&n>0&&n<4){racers.forEach(r=>say(r,String(n),.8));beep(440,.18)}
  if(countT<=0){state='race';clock=0;racers.forEach(r=>say(r,'LOS!',.9));beep(880,.5)}
  for(const r of racers)r.vf=0;return}
 for(const r of racers){
  if(r.d.ext){r.d.ext(r,dt);continue}
  if(r.human!=null&&r.time==null){const k=input[r.human];Object.assign(r.in,k);if(k.reset&&!r.rs)rescue(r);r.rs=k.reset}else think(r,dt);
  drive(r,dt);if(r.human===0)record(r);
  if(state==='race'||state==='done'){
   const lap=Math.floor(Math.max(0,r.prog)/W.T.L)+1;
   if(lap>r.lap&&r.time==null){const t=clock-r.lapStart;r.lapStart=clock;r.lap=lap;if(r.bestLap==null||t<r.bestLap)r.bestLap=t;
    if(lap>W.def.laps){r.time=clock;r.lap=W.def.laps;if(rec&&r.human===0){rec.r=r;rec.s.push(r.prog,r.lat,r.y-ground(r.x,r.z,r.s,r.lat))}if(r.human!=null){say(r,place(ranking().indexOf(r)+1),4);beep(660,.2);setTimeout(()=>beep(990,.5),160)}}
    else if(r.human!=null){say(r,lap===W.def.laps?'Letzte Runde!':'Runde '+lap,1.4);beep(700,.2)}}}
 }
 bump();
 if(state==='race'&&racers.filter(r=>r.human!=null).every(r=>r.time!=null)){state='done';doneT=3.2}
 if(state==='done'&&(doneT-=dt)<=0)finishRace();
}

/* ---------- visuals per frame ---------- */
function pose(r,dt){
 const m=r.mesh,u=m.userData,e=.0+1.2,fx=Math.sin(r.h),fz=Math.cos(r.h);let p;
 if(r.air)p=clamp(-r.vy*.035,-.35,.4);else{const c=Math.abs(angle(r.h-Math.atan2(W.T.tx[r.idx],W.T.tz[r.idx])))<1.57?1:-1;p=-Math.atan2(ground(r.x+fx*e,r.z+fz*e,r.s+e*c,r.lat)-ground(r.x-fx*e,r.z-fz*e,r.s-e*c,r.lat),2*e)}
 const k=Math.min(1,dt*10);r.pitch+=(p-r.pitch)*k;r.roll+=((-r.steer*.1*clamp(r.vf/15)-r.vl*.012)-r.roll)*k;
 m.position.set(r.x,r.y,r.z);m.rotation.set(r.pitch,r.h,r.roll,'YXZ');
 u.rider.rotation.z=-r.steer*.32*clamp(r.vf/12);u.rider.position.x=r.steer*.1;u.rider.rotation.x=r.boost?.16:r.air?-.12:0;u.skis.forEach(s=>s.rotation.y=r.steer*.42);
 trail(r);
 if(!r.air&&r.vf>7){const n=r.drift?3:Math.random()<r.vf/55?1:0;for(let q=0;q<n;q++)puff(r.x-fx*1.4+(Math.random()-.5)*.6,r.y+.15,r.z-fz*1.4+(Math.random()-.5)*.6,r.vx*.35+fz*r.vl*.5+(Math.random()-.5)*3,1.5+Math.random()*2.6,r.vz*.35-fx*r.vl*.5+(Math.random()-.5)*3,.35+Math.random()*.5,.65,...snowCol(r))}
 if(r.boost)for(let q=0;q<2;q++)puff(r.x-fx*1.7,r.y+.5,r.z-fz*1.7,r.vx*.6+(Math.random()-.5)*2,Math.random()*1.5+1,r.vz*.6+(Math.random()-.5)*2,.35,.28,...fireCol(r));
}
function chase(r,cam,dt){
 const c=r.cam,va=Math.atan2(r.vx,r.vz),want=r.vf>6?r.h+angle(va-r.h)*.45:r.h,k=1-Math.exp(-dt*5.5);
 if(!c.init){c.h=want;c.y=r.y;c.init=true}
 c.h=angle(c.h+angle(want-c.h)*k);c.y+=(r.y-c.y)*(1-Math.exp(-dt*9));c.f+=(60+clamp(r.vf/39)*12+(r.boost?12:0)-c.f)*(1-Math.exp(-dt*4));
 let D=6.4,H=2.75,a=c.h;if(state==='count'&&countT>3){const q=(countT-3)/2.2;a+=q*2.4;D+=q*7;H+=q*3}
 r.shake=Math.max(0,(r.shake||0)-dt);const j=calm?0:r.shake*.35;
 cam.position.set(r.x-Math.sin(a)*D+(Math.random()-.5)*j,c.y+H+(Math.random()-.5)*j,r.z-Math.cos(a)*D+(Math.random()-.5)*j);
 cam.position.y=Math.max(cam.position.y,F(cam.position.x,cam.position.z)+1);
 cam.lookAt(r.x+Math.sin(c.h)*5,c.y+1.25,r.z+Math.cos(c.h)*5);cam.fov=c.f+(cam.aspect<.9?14:0);cam.updateProjectionMatrix();
}
let mt=0;
function render(dt){
 const w=innerWidth,h=innerHeight;if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
 for(const o of W.coins)if(!o.off)o.m.rotation.y=time.value*2.6+o.x*.1;
 if(FIN.aurora)FIN.aurora.color.setHSL(time.value*.11%1,.85,.58);
 for(const o of W.items){o.m.rotation.y+=dt*2.4;o.m.position.y=o.y+Math.sin(clock*3+o.x)*.12}
 const hum=racers.filter(r=>r.human!=null),two=state!=='menu'&&hum.length>1,side=w/h>1.35;
 R.setRenderTarget(null);R.setScissorTest(false);R.clear();R.setScissorTest(true);
 const st=W.def.id==='storm';flakes.material.uniforms.wind.value.set(st?13:1.2,st?-9:-2.6,st?5:.8);flakes.geometry.setDrawRange(0,Math.floor(2600*W.def.flakes));flakes.material.uniforms.lit.value.copy(W.lit).multiplyScalar(1.5);
 for(let v=0;v<(two?2:1);v++){
  const cam=cams[v];let vx=0,vy=0,vw=w,vh=h;if(two){if(side){vw=w/2;vx=v?0:w/2}else{vh=h/2;vy=v?0:h/2}}
  cam.aspect=vw/vh;let f=hum[v];
  if(state==='title')f=titleCam(cam,dt);
  else if(state==='menu'){mt+=calm?0:dt*.22;const a=f.h+2.45+Math.sin(mt)*.5,nar=w<=620,D=nar?8.6:7.4,two2=hum[1];const px=two2?(f.x+two2.x)/2:f.x,pz=two2?(f.z+two2.z)/2:f.z;
   cam.position.set(px-Math.sin(a)*D*(two2?1.25:1),f.y+2,pz-Math.cos(a)*D*(two2?1.25:1));cam.lookAt(px,f.y+1.05,pz);cam.fov=44;
   if(nar)cam.setViewOffset(w,h,0,h*.32,w,h);else cam.setViewOffset(w,h,Math.min(440,w*.56)/2,-h*.04,w,h)}
  else{cam.clearViewOffset();chase(f,cam,dt)}
  for(const r of racers)if(r.tag){r.tag.position.set(r.x,r.y+2.75,r.z);r.tag.quaternion.copy(cam.quaternion)}
  view.value=vh*ratio*.9;flakes.material.uniforms.eye.value.copy(cam.position);W.sky.position.copy(cam.position);
  sun.target.position.set(f.x+Math.sin(f.h)*20,f.y,f.z+Math.cos(f.h)*20);// move the shadow map in whole texels, so its edges do not crawl
  {const X=_v.set(0,1,0).cross(W.dir).normalize(),Y=_t.copy(W.dir).cross(X),s=104/sun.shadow.mapSize.x,p=sun.target.position,a=p.dot(X),b=p.dot(Y);p.addScaledVector(X,Math.round(a/s)*s-a).addScaledVector(Y,Math.round(b/s)*s-b)}
  sun.position.copy(sun.target.position).addScaledVector(W.dir,120);
  R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
  if(gfx){targets(vw*ratio,vh*ratio);cam.updateProjectionMatrix();mirror(cam);R.setRenderTarget(P.scene);R.clear();R.render(scene,cam);post(cam,f,[vx,vy,vw,vh])}
  else{R.toneMappingExposure=W.gx.e;U.uReflOn.value=0;R.setViewport(vx,vy,vw,vh);R.setScissor(vx,vy,vw,vh);R.render(scene,cam)}
 }
}

/* ---------- HUD ---------- */
let huds=[];
function makeHuds(){
 $('bar').style.top=opt.players>1&&innerWidth/innerHeight>1.35?'104px':'';
 $('huds').innerHTML=racers.filter(r=>r.human!=null).sort((a,b)=>a.human-b.human).map(r=>`<div class="hud${opt.players>1?' half':''}${coarse?' touch':''}" style="--c:${r.d.c}"><div class="bib pos"><span class="num"></span><small></small></div><div class="bib lap"><span class="num"></span><span></span><br><span></span><br>${FLAKE}<span></span></div><canvas class="map" width="260" height="260"></canvas><div class="gauge"><span class="num"></span> <span>km/h</span><i></i><span>Turbo</span></div><div class="msg" role="status"></div></div>`).join('');
 huds=[...document.querySelectorAll('.hud')].map(e=>({e,pos:e.querySelector('.pos .num'),of:e.querySelector('.pos small'),lap:e.querySelector('.lap').children,map:e.querySelector('.map').getContext('2d'),sp:e.querySelector('.gauge .num'),bar:e.querySelector('.gauge i'),msg:e.querySelector('.msg')}));
}
function say(r,t,d){r.msg=t;r.msgT=d}
const put=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function drawHud(dt){
 const rank=ranking(),hum=racers.filter(r=>r.human!=null).sort((a,b)=>a.human-b.human),w=innerWidth,h=innerHeight,side=w/h>1.35;
 hum.forEach((r,i)=>{const H=huds[i];if(!H)return;const S=H.e.style;if(hum.length>1){if(side){S.left=i?'0':'50%';S.width='50%';S.top='0';S.height='100%'}else{S.left='0';S.width='100%';S.top=i?'50%':'0';S.height='50%'}}else{S.inset='0'}
  put(H.pos,String(rank.indexOf(r)+1));put(H.of,'/'+racers.length);put(H.lap[0],fmt(r.time??(state==='count'?0:clock)));put(H.lap[1],'Runde '+Math.min(r.lap,W.def.laps)+' von '+W.def.laps);put(H.lap[3],r.bestLap!=null?'Beste '+fmt(r.bestLap):champ?'Rennen '+(champ.i+1)+' von '+TRACKS.length:W.def.name);
  put(H.lap[6],String(r.coins||0));put(H.sp,String(Math.round(Math.abs(r.vf)*3.6)));H.bar.style.setProperty('--t',r.turbo.toFixed(3));
  r.msgT=(r.msgT||0)-dt;const T=W.T,wrong=state==='race'&&r.time==null&&Math.sin(r.h)*T.tx[r.idx]+Math.cos(r.h)*T.tz[r.idx]<-.35&&r.vf>2;put(H.msg,r.msgT>0?r.msg:wrong?'Falsche Richtung!':'');
  const c=H.map,m=x=>20+W.mx(x)*2.2,n=z=>20+W.my(z)*2.2;c.clearRect(0,0,260,260);c.lineJoin='round';
  for(const [lw,col] of [[20,'#14171c'],[11,'#ffffff']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();for(let k=0;k<T.n;k+=4)c.lineTo(m(T.x[k]),n(T.z[k]));c.closePath();c.stroke()}
  c.fillStyle='#e01f2d';c.fillRect(m(T.x[0])-9,n(T.z[0])-3,18,6);
  for(const o of [...racers].sort((a,b)=>(a===r)-(b===r))){c.beginPath();c.arc(m(o.x),n(o.z),o===r?13:8,0,7);c.fillStyle=o.d.c;c.fill();c.lineWidth=3;c.strokeStyle=o===r?'#fff':'#14171c';c.stroke()}
 });
}

/* ---------- input ---------- */
const GAMEKEYS=/^(Arrow|Key[WASDRPMQ]$|Space$|Enter$|Slash$)/;
addEventListener('keydown',e=>{if(state!=='menu'&&$('sheet').hidden&&GAMEKEYS.test(e.code))e.preventDefault();keys[e.code]=true;if(e.repeat)return;
 if(state==='title'){if(e.code==='Enter'||e.code==='Space'){if(!e.target.closest?.('button,select')){e.preventDefault();$('enter').onclick()}}return}
 if((e.code==='Escape'||e.code==='KeyP')&&state!=='menu')pause();if(e.code==='KeyM'&&state!=='menu')mute()});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;for(const k in touch)touch[k]=false;if(state==='race'&&document.hidden&&!race.net)pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(state==='race'||state==='count')&&!race.net)pause()});
for(const b of document.querySelectorAll('#touch button')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch[k]=true});for(const t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>touch[k]=false)}
function readInput(){
 const K=keys,two=opt.players>1,set=(o,g,b,l,r,t,x)=>{o.gas=!!g;o.brake=!!b;o.steer=(l?1:0)-(r?1:0);o.turbo=!!t;o.reset=!!x};
 if(two){set(input[0],K.KeyW,K.KeyS,K.KeyA,K.KeyD,K.Space||K.KeyQ,K.KeyR);set(input[1],K.ArrowUp,K.ArrowDown,K.ArrowLeft,K.ArrowRight,K.Enter||K.NumpadEnter||K.Slash,K.Backspace)}
 else set(input[0],K.KeyW||K.ArrowUp||coarse&&!touch.brake,K.KeyS||K.ArrowDown||touch.brake,K.KeyA||K.ArrowLeft||touch.left,K.KeyD||K.ArrowRight||touch.right,K.Space||touch.turbo,K.KeyR);
 let pads=[];try{pads=[...(navigator.getGamepads?.()||[])].filter(Boolean)}catch{}
 pads.slice(0,2).forEach((p,i)=>{const o=input[i],ax=p.axes[0]||0,b=n=>p.buttons[n]?.pressed;if(Math.abs(ax)>.15)o.steer=-ax;if(b(14))o.steer=1;if(b(15))o.steer=-1;o.gas||=!!(b(7)||b(0));o.brake||=!!(b(6)||b(1));o.turbo||=!!(b(2)||b(5));o.reset||=!!b(3)});
}

/* ---------- flow ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function setPlaying(on){$('menu').hidden=on;$('bar').hidden=!on;$('touch').hidden=!(on&&coarse);document.body.classList.toggle('touching',coarse);if(!on)$('huds').innerHTML='';$('title').hidden=true;$('shop').hidden=true}
function toMenu(soft){state='menu';champ=null;rec=null;race=net.room?{lanes:8}:{};$('sheet').hidden=true;setPlaying(false);if(net.room&&opt.mode!=='friends')opt.mode='friends';drawMenu();preview(soft!==true);if(net.room)netPeers(net.room.peers())}
function preview(force){
 if(!W||W.ti!==opt.track||W.lanes!==laneN()||force)buildWorld(opt.track,laneN());
 placeRacers(newRoster().filter(r=>r.human!=null));
 racers.forEach((r,i)=>{const q=at(-7,(opt.players>1?(i?-1.4:1.4):0));Object.assign(r,{x:q.x,z:q.z,h:q.h,y:F(q.x,q.z)+.08})});
}
function beginRace(){
 $('sheet').hidden=true;audioOn();const ti=champ?champ.i:race.track??opt.track;
 if(W.ti!==ti||W.lanes!==laneN())buildWorld(ti,laneN());
 rec=opt.players===1&&!race.net?{ti,n:0,s:[]}:null;W.items.concat(W.men,W.coins).forEach(o=>{o.off=0;o.m.visible=true});
 placeRacers(roster);state='count';countT=5.2;clock=0;setPlaying(true);makeHuds();
 racers.forEach(r=>say(r,W.def.name,2));document.activeElement?.blur?.();
}
$('start').onclick=()=>{if(opt.mode==='friends')return netGo();race={};roster=newRoster();champ=opt.mode==='champ'?{i:0}:null;beginRace()};
function sheet(html,acts){$('card').innerHTML=html+'<div class="acts">'+acts.map((a,i)=>`<button class="go${i?' alt':''}" id="act${i}">${a[0]}</button>`).join('')+'</div>';acts.forEach((a,i)=>$('act'+i).onclick=a[1]);$('sheet').hidden=false;setTimeout(()=>$('act0')?.focus({preventScroll:true}),900)}
function finishRace(){
 state='results';
 race.end=performance.now();if(!race.net)for(const r of racers)if(r.time==null)r.time=r.d.ghost?r.d.ghost.T:clock+(W.def.laps*W.T.L-r.prog)/(r.spec.v*r.mul*.86);
 const rank=ranking(),first=rank.find(r=>r.human!=null);let rec$='';
 for(const r of rank)if(r.human!=null&&r.bestLap!=null&&(best[W.def.id]==null||r.bestLap<best[W.def.id])){best[W.def.id]=r.bestLap;store.set('best',best);rec$=' · Neuer Rundenrekord!'}
 if(!race.net)rank.forEach((r,i)=>{r.d.gain=PTS[i];r.d.pts+=PTS[i]});
 const rows=rank.map((r,i)=>`<tr class="${r.human!=null?'me':''}"><td>${i+1}</td><td><span class="dot" style="--c:${r.d.c}"></span>${esc(r.d.name)}</td><td>${fmt(r.time)}</td><td>${fmt(r.bestLap)}</td>${champ?`<td>+${PTS[i]}</td>`:''}</tr>`).join('');
 const p=rank.indexOf(first)+1,duelR=racers.find(r=>r.d.ghost),got=payout(opt.players>1?{...first,coins:racers.reduce((a,r)=>a+(r.coins||0),0)}:first,p,{duel:!!duelR,net:!!race.net,rec:!!rec$}),title=duelR?(p===1?'Du schlägst '+duelR.d.name+'!':duelR.d.name+' gewinnt diesmal'):opt.players>1?(first.d.name+' gewinnt das Duell'):p===1?'SIEG!':place(p);
 const html=`<h2>${title}<small>${W.def.name}${rec$}</small></h2>${got}<table><tr><th>Pl.</th><th>Fahrer</th><th>Zeit</th><th>Beste Runde</th>${champ?'<th>Punkte</th>':''}</tr><tbody${race.net?' id="netrows"':''}>${race.net?netRows():rows}</tbody></table>`,dare=rec?[['Freund herausfordern',shareRide]]:[];
 if(champ)sheet(html,[['Tabelle',standings],['Menü',toMenu],...dare]);
 else if(race.net){sheet(html,[['Noch mal',netGo],['Raum',toMenu]]);netTable()}
 else sheet(html,[['Noch mal',()=>{beginRace()}],['Menü',toMenu],...dare]);
}
function standings(){
 const L=[...roster].sort((a,b)=>b.pts-a.pts||(b.gain||0)-(a.gain||0)),last=champ.i===TRACKS.length-1;
 const rows=L.map((d,i)=>`<tr class="${d.human!=null?'me':''}"><td>${i+1}</td><td><span class="dot" style="--c:${d.c}"></span>${esc(d.name)}</td><td>+${d.gain}</td><td>${d.pts}</td></tr>`).join('');
 const pod=last?`<div id="podium">${[1,0,2].map(i=>`<div style="--c:${L[i].c};--h:${[100,78,62][i]}%"><span class="num">${i+1}</span>${esc(L[i].name)}</div>`).join('')}</div>`:'';
 const me=L.findIndex(d=>d.human!=null)+1;
 let prize='';if(last&&!champ.paid){champ.paid=1;prize=pay([[placeC(me),[300,180,120][me-1]||60]])}
 sheet(`<h2>${last?(me===1?'Du bist Champion!':'Meisterschaft vorbei'):'Tabelle'}<small>${last?'Nach fünf Rennen':'Nach Rennen '+(champ.i+1)+' von '+TRACKS.length+' · Nächstes: '+TRACKS[champ.i+1].name}</small></h2>${prize}${pod}<table><tr><th>Pl.</th><th>Fahrer</th><th>Rennen</th><th>Gesamt</th></tr>${rows}</table>`,
  last?[['Neue Meisterschaft',()=>{roster=newRoster();champ={i:0};beginRace()}],['Menü',toMenu]]:[['Nächstes Rennen',()=>{champ.i++;beginRace()}],['Menü',toMenu]]);
}
function pause(){
 if(race.net){if(state==='race'||state==='count')sheet(`<h2>Online-Rennen<small>Im Rennen mit Freunden läuft die Uhr weiter</small></h2>`,[['Zurück ins Rennen',()=>{$('sheet').hidden=true}],['Zurück zum Raum',toMenu]]);return}
 if(state==='paused'){state=prev;$('sheet').hidden=true;last=0;return}
 if(state!=='race'&&state!=='count')return;prev=state;state='paused';
 sheet(`<h2>Pause<small>${W.def.name}</small></h2>`,[['Weiter',pause],['Neu starten',()=>{beginRace()}],['Menü',toMenu]]);
}
const vol=()=>opt.mute||CG.muted?0:.5;CG.onmute=()=>{if(master)master.gain.value=vol()};
function mute(){opt.mute=!opt.mute;store.set('opt',opt);if(master)master.gain.value=vol();put($('bMute'),opt.mute?'Ton aus':'Ton an')}
$('bPause').onclick=pause;$('bMute').onclick=()=>{mute();$('bMute').blur()};put($('bMute'),opt.mute?'Ton aus':'Ton an');

/* ---------- title screen: a race of its own runs behind the name ---------- */
let race={}; // what is special about this race: {lanes,track,net,ghost}
const laneN=()=>race.lanes||opt.lanes;
function openTitle(){
 state='title';race={};$('title').hidden=false;$('menu').hidden=true;
 placeRacers(newRoster().slice(0,laneN()).map(d=>({...d,human:null,mul:.93})));
 racers.forEach((r,i)=>{const p=150+(racers.length-i)*8,q=at(p,(i%3-1)*4.5);Object.assign(r,{x:q.x,z:q.z,h:q.h,prog:p,s:p%W.T.L,idx:Math.floor(p/W.T.ds)%W.T.n,lat0:0,vx:Math.sin(q.h)*26,vz:Math.cos(q.h)*26,vf:26});project(r);r.y=ground(r.x,r.z,r.s,r.lat)});
 for(let i=0;i<40;i++)sim(H);tt=0;
}
let tt=0;const shot={n:-1};
function titleCam(cam,dt){ // three shots in turn: ahead of the pack, beside the track, from the air
 tt+=calm?dt*.4:dt;const n=Math.floor(tt/6.5),q=(tt%6.5)/6.5,L=ranking(),r=L[n%Math.min(3,L.length)],fx=Math.sin(r.h),fz=Math.cos(r.h),k=n%3;let x,y,z;
 if(shot.n!==n||shot.w!==W){shot.n=n;shot.w=W;const p=at(r.s+62,(n%2?1:-1)*(W.def.hw+1.5));shot.x=p.x;shot.z=p.z;shot.h=r.h}
 shot.h=angle(shot.h+angle(r.h-shot.h)*(1-Math.exp(-dt*3)));const sx=Math.sin(shot.h),sz=Math.cos(shot.h);
 if(k===0){const D=6.6-q*1.4,l=2.6-q*4;x=r.x+sx*D+sz*l;z=r.z+sz*D-sx*l;y=r.y+1.25+q*.5}
 else if(k===1){x=shot.x;z=shot.z;y=F(x,z)+2.1}
 else{const a=shot.h+2.6+q*1.1;x=r.x+Math.sin(a)*13;z=r.z+Math.cos(a)*13;y=r.y+6.5-q*2}
 cam.position.set(x,Math.max(y,F(x,z)+1.1),z);const nar=innerWidth<=620;cam.lookAt(r.x-(k?0:fx),r.y+(nar?.2:.55),r.z-(k?0:fz));cam.fov=(k===1?38:50)+(nar?14:0);
 cam.setViewOffset(innerWidth,innerHeight,nar?0:innerWidth*(RTL?.14:-.16),nar?innerHeight*.16:innerHeight*.05,innerWidth,innerHeight);return r;
}
function leaveTitle(then){
 audioOn();[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.22,.16,'triangle'),i*85));
 $('title').classList.add('out');setTimeout(()=>{$('title').hidden=true;$('title').classList.remove('out');if(state==='title'){toMenu(true);then&&then()}},calm?0:380);
}
let invited=SNOW.rooms&&/^\d{6}$/.test(new URLSearchParams(location.search).get('room')||'')?new URLSearchParams(location.search).get('room'):'';
$('enter').onclick=()=>leaveTitle(invited?()=>{opt.mode='friends';drawMenu();$('fCode').value=invited;const c=invited;invited='';try{history.replaceState(null,'',location.pathname)}catch{}netJoin(c,false)}:SNOW.portal&&fresh?()=>{opt.mode='single';opt.track=0;drawMenu();preview();$('start').onclick()}:undefined);
for(const e of document.querySelectorAll('select.lang')){e.innerHTML=Object.entries(SNOW.langs).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');e.value=SNOW.lang;e.onchange=()=>{try{localStorage.setItem('snow.lang',e.value)}catch{}const u=new URL(location.href);u.searchParams.set('lang',e.value);location.replace(u)}}$('tShop').onclick=()=>leaveTitle(()=>openShop());$('tFriends').onclick=()=>leaveTitle(()=>{opt.mode='friends';drawMenu()});

/* ---------- shop ---------- */
const shop={on:false,tab:'paint',sel:null};
const HATS={pom:'<circle cx="24" cy="9" r="6" fill="#fff"/><path d="M8 32C8 18 16 13 24 13s16 5 16 19z" fill="#e01f2d"/><rect x="5" y="31" width="38" height="10" rx="5" fill="#fff"/>',bunny:'<ellipse cx="16" cy="20" rx="7" ry="17" fill="#fff"/><ellipse cx="32" cy="20" rx="7" ry="17" fill="#fff"/><ellipse cx="16" cy="21" rx="3.2" ry="12" fill="#ff9fc4"/><ellipse cx="32" cy="21" rx="3.2" ry="12" fill="#ff9fc4"/>',deer:'<path d="M21 42C10 34 9 24 8 8M9 20L2 13M10 27l9-9M27 42c11-8 12-18 13-34M39 20l7-7M38 27l-9-9" fill="none" stroke="#8a5a30" stroke-width="4.5" stroke-linecap="round"/>',horn:'<path d="M24 3l9 39H15z" fill="#f0b323"/><path d="M20 21l9 5M18 30l13 6M22 12l5 4" stroke="#fff3cf" stroke-width="2.5"/>',crown:'<path d="M5 39V13l10 11 9-17 9 17 10-11v26z" fill="#f0b323"/><circle cx="24" cy="31" r="4" fill="#e01f2d"/><circle cx="12" cy="32" r="3" fill="#38a8ff"/><circle cx="36" cy="32" r="3" fill="#38a8ff"/>'};
const RAIN='conic-gradient(#ff3b3b,#ffd21f,#2bff88,#38a8ff,#b04bff,#ff3b3b)';
function swatch(k,g){
 if(k==='hat')return `<svg viewBox="0 0 48 48">${HATS[g.id]||'<path d="M8 24h32" stroke="#98a2ad" stroke-width="5" stroke-linecap="round"/>'}</svg>`;
 if(k==='snow'||k==='fire'){const c=g.col||(k==='snow'?['#ffffff','#d5e6f5']:['#ffb01f','#ff5a1a']);return `<i class="orb" style="background:${g.rain?RAIN:`radial-gradient(circle at 40% 35%,${c[0]},${c[1]})`}"></i>`}
 const s=SLEDS[opt.sled[0]],c=g.c||s.c,c2=g.c2||s.c2;return `<i class="chip" style="background:${g.fin==='rain'?RAIN:g.fin==='metal'?`linear-gradient(115deg,${c},#fff 38%,${c} 55%,#6b5a3a)`:c}"><i style="background:${c2}"></i></i>`;
}
const look=()=>{const w={...wallet.wear};if(shop.on&&shop.sel&&shop.sel.k!=='sled')w[shop.sel.k]=shop.sel.id;return w};
const mySled=()=>shop.on&&shop.sel&&shop.sel.k==='sled'?+shop.sel.id:opt.sled[0];
function openShop(tab){shop.on=true;shop.sel=null;if(tab)shop.tab=tab;if(opt.players>1){opt.players=1}$('menu').hidden=true;$('shop').hidden=false;drawShop();preview()}
function closeShop(){shop.on=false;shop.sel=null;$('shop').hidden=true;$('menu').hidden=false;drawMenu();preview()}
function drawShop(){
 $('sPurse').innerHTML=FLAKE+`<span>${wallet.n}</span>`;
 $('sTabs').innerHTML=Object.entries(GOODS).map(([k,g])=>`<button aria-pressed="${shop.tab===k}">${g.title}</button>`).join('');
 [...$('sTabs').children].forEach((b,i)=>b.onclick=()=>{shop.tab=Object.keys(GOODS)[i];shop.sel=null;drawShop();preview()});
 const k=shop.tab,on=k==='sled'?String(opt.sled[0]):wallet.wear[k],sel=shop.sel?shop.sel.id:on;
 $('sGrid').innerHTML=GOODS[k].items.map(g=>`<button aria-pressed="${sel===g.id}">${swatch(k,g)}<b>${g.name}</b><small>${on===g.id?'In Gebrauch':owns(k,g.id)?'Gekauft':FLAKE+g.cost}</small></button>`).join('');
 [...$('sGrid').children].forEach((b,i)=>b.onclick=()=>{const g=GOODS[k].items[i];if(owns(k,g.id)){wearIt(k,g.id);shop.sel=null}else shop.sel={k,id:g.id};drawShop();preview();$('sGrid').children[i].focus({preventScroll:true})});
 const g=shop.sel&&good(k,shop.sel.id),b=$('sBuy');b.hidden=!g;if(g){const miss=g.cost-wallet.n;b.disabled=miss>0;b.innerHTML=miss>0?`Es fehlen ${miss} ${FLAKE}`:`Kaufen für ${g.cost} ${FLAKE}`}
 put($('sTip'),g?'Nur zur Anprobe. Kaufe es, um es zu behalten.':k==='sled'?'':'Verdiene goldene Flocken in jedem Rennen und sammle sie auf der Strecke.');
}
function wearIt(k,id){if(k==='sled'){opt.sled[0]=+id;if(opt.sled[1]===+id)opt.sled[1]=(+id+1)%4;store.set('opt',opt)}else{wallet.wear[k]=id;bank$()}}
$('sBuy').onclick=()=>{const s=shop.sel,g=s&&good(s.k,s.id);if(!g||owns(s.k,s.id)||wallet.n<g.cost)return;
 wallet.n-=g.cost;wallet.own[s.k+':'+s.id]=1;wearIt(s.k,s.id);shop.sel=null;audioOn();[660,880,1320].forEach((f,i)=>setTimeout(()=>beep(f,.2,.2,'triangle'),i*90));drawShop();preview();
 const r=racers[0];if(r)for(let i=0;i<70;i++)puff(r.x+(Math.random()-.5)*2,r.y+.6+Math.random(),r.z+(Math.random()-.5)*2,(Math.random()-.5)*7,2+Math.random()*6,(Math.random()-.5)*7,.16,1.1,'#ffc62e',2.4/W.gx.e)};
$('sBack').onclick=closeShop;$('bShop').onclick=()=>openShop();
function shopFx(){ // show the snow trail and the flame on the standing sled
 const r=racers[0];if(!r||!shop.on)return;const fx=Math.sin(r.h),fz=Math.cos(r.h),j=()=>Math.random()-.5;
 if(shop.tab==='snow')for(let q=0;q<2;q++)puff(r.x-fx*1.5+j()*.6,r.y+.15,r.z-fz*1.5+j()*.6,-fx*5+j()*3,1.5+Math.random()*3,-fz*5+j()*3,.4,.7,...snowCol(r));
 if(shop.tab==='fire')for(let q=0;q<2;q++)puff(r.x-fx*1.7,r.y+.5,r.z-fz*1.7,-fx*7+j()*2,1.4+Math.random(),-fz*7+j()*2,.35,.32,...fireCol(r));
}

/* ---------- challenge code: a recorded ride, packed into text ---------- */
const GDT=1/3;let rec=null;
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const sum=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%1679616;return h.toString(36)};
function record(r){if(!rec||r.human!==0||r.time!=null||state!=='race')return;if(clock>=rec.n*GDT){rec.n++;rec.s.push(r.prog,r.lat,r.y-ground(r.x,r.z,r.s,r.lat))}}
function packRide(){
 const r=rec.r,w=r.d.wear||{},head=[1,rec.ti,opt.nick||'Freund',r.d.c,r.d.c2,w.paint,w.hat,w.snow,w.fire,SLEDS.indexOf(r.spec),Math.round(r.time*100)];
 const out=[];let p=rec.s[0];for(let i=0;i<rec.s.length;i+=3){const d=clamp(Math.round((rec.s[i]-p)/.08)+15,0,255);p+=(d-15)*.08;out.push(d,clamp(Math.round(rec.s[i+1]*6)+128,0,255),clamp(Math.round(rec.s[i+2]*20),0,255))}
 const h=b64(new TextEncoder().encode(JSON.stringify(head))),b=b64(out);return `SNOW-${h}.${b}.${sum(h+b)}`;
}
const HEX=/^#[0-9a-f]{6}$/i,idIn=(k,v)=>good(k,String(v??'')).id,nameOf=v=>String(v||'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,12)||'Freund';
const friend=(n,c,c2,w,sl)=>({name:nameOf(n),c:HEX.test(c)?c:'#8e3bd1',c2:HEX.test(c2)?c2:'#ffffff',wear:{paint:idIn('paint',w[0]),hat:idIn('hat',w[1]),snow:idIn('snow',w[2]),fire:idIn('fire',w[3])},spec:SLEDS[sl|0]||SLEDS[0],mul:1,pts:0,human:null,tag:true});
function openRide(text){ // null when the text holds no whole code
 const m=String(text).replace(/\s+/g,'').match(/SNOW-([\w-]+)\.([\w-]+)\.([0-9a-z]+)/);if(!m||sum(m[1]+m[2])!==m[3])return null;
 try{const h=JSON.parse(new TextDecoder().decode(unb64(m[1]))),b=unb64(m[2]);if(h[0]!==1||!TRACKS[h[1]]||b.length<9||b.length>9000||!(h[10]>0))return null;
  const s=[];let p=-5;for(let i=0;i+2<b.length;i+=3){p+=(b[i]-15)*.08;s.push([p,(b[i+1]-128)/6,b[i+2]/20])}
  return {ti:h[1],T:h[10]/100,s,d:friend(h[2],h[3],h[4],h.slice(5,9),h[9])}}catch{return null}
}
const spline=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function rideAt(R,t,k){const n=R.s.length-1,f=Math.max(0,t/GDT),i=Math.min(Math.floor(f),n);if(i>=n)return k?R.s[n][k]:R.s[n][0]+(R.s[n][0]-R.s[n-1][0])*(1-Math.exp(-(f-n)*.25))*4;const g=j=>R.s[clamp(j,0,n)][k];return spline(g(i-1),g(i),g(i+1),g(i+2),f-i)}
function setOn(r,p,l,up){r.prog=p;r.s=((p%W.T.L)+W.T.L)%W.T.L;r.idx=Math.floor(r.s/W.T.ds)%W.T.n;r.lat=l;const q=at(r.s,l);r.x=q.x;r.z=q.z;r.y=ground(q.x,q.z,r.s,l)+up;return q}
function ghostDrive(r,dt){
 const R=r.d.ghost,t=clock,q=at(rideAt(R,t+.12,0),rideAt(R,t+.12,1)),h0=r.h,v=(rideAt(R,t+.1,0)-rideAt(R,t,0))*10,up=Math.max(0,rideAt(R,t,2)),y0=r.y;
 setOn(r,rideAt(R,t,0),rideAt(R,t,1),up);if(v>1.5)r.h=angle(h0+angle(Math.atan2(q.x-r.x,q.z-r.z)-h0)*Math.min(1,dt*9));
 r.vf=v;r.vl=0;r.vx=Math.sin(r.h)*v;r.vz=Math.cos(r.h)*v;r.air=up>.35;r.vy=(r.y-y0)/dt;r.boost=v>r.spec.v*1.06;r.steer+=(clamp(angle(r.h-h0)/dt/1.4,-1,1)-r.steer)*Math.min(1,dt*6);r.drift=false;
 if(r.time==null&&clock>=R.T)r.time=R.T;
}
function duel(R){
 opt.players=1;champ=null;race={lanes:4,track:R.ti,ghost:R};
 const w=(2*TRACKS[R.ti].hw-1.6)/4,l=clamp(Math.round(R.s[0][1]/w+1.5),0,3),me=newRoster()[0];me.lane=(l+2)%4;roster=[me,{...R.d,lane:l,ghost:R,ext:ghostDrive}];beginRace();
}

/* ---------- live race: everyone drives their own sled and shows it to the room ---------- */
const net={api:undefined,room:null,code:'',peers:[],map:{},me:null,host:null,flag:false,t0:0,go:null,seen:{},sig:'',sent:0,msg:''};
(async()=>{try{await null;net.api=SNOW.rooms&&window.RTCPeerConnection?Rooms:null}catch{net.api=null}
 drawFriends()})();
const num=(v,m)=>typeof v==='number'&&isFinite(v)&&Math.abs(v)<=m;
const inRoom=()=>!!net.room&&opt.mode==='friends';
function netLook(){if(!net.room)return;const w=wallet.wear,d=dress({c:SLEDS[opt.sled[0]].c,c2:SLEDS[opt.sled[0]].c2},w);
 net.room.presence({n:opt.nick||'Spieler',c:d.c,c2:d.c2,w:[w.paint,w.hat,w.snow,w.fire],sl:opt.sled[0],host:net.flag?1:0,...(net.flag?{trk:opt.track}:{})}).catch(()=>{})}
const newCode=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
async function netJoin(code,host){
 if(!net.api||net.busy)return;net.busy=true;net.msg='Verbinde mit dem Raum…';drawFriends();
 try{let r;for(let n=0;;n++)try{r=await net.api.join(code,host);break}catch(e){if(!host||e?.code!=='taken'||n>3)throw e;code=newCode()}
  Object.assign(net,{room:r,code,flag:host,t0:performance.now(),seen:{},go:null,peers:[],map:{},sig:'',msg:''});
  opt.players=1;race={lanes:8};netLook();r.onPeers(c=>netPeers(c.peers),()=>{netDrop();net.msg='Die Verbindung zum Raum ist abgebrochen.';drawFriends()});preview()}
 catch(e){net.msg=e?.code==='no_room'?'Kein Raum hat diesen Code. Frag die Person, die ihn geöffnet hat.':e?.code==='full'?'Der Raum ist voll. Es passen höchstens 8 Spieler hinein.':'Verbindung fehlgeschlagen. Versuch es noch mal oder nutze ein anderes Netz.'}
 net.busy=false;drawMenu();
}
function netDrop(){const r=net.room;net.room=null;net.go=null;net.peers=[];net.map={};if(r)r.leave().catch(()=>{});if(race.net&&state!=='menu')toMenu();else if(state==='menu'){race={};drawMenu();preview()}}
function netPeers(ps){
 if(!net.room)return;net.peers=ps.filter(p=>p.kind==='viewer');net.map=Object.fromEntries(net.peers.map(p=>[p.peer,p]));net.me=ps.find(p=>p.sameTab)?.peer??net.me;
 const ids=net.peers.map(p=>p.peer).sort(),hosts=ids.filter(i=>net.map[i].presence.host===1);net.host=hosts[0]||null;
 if(!net.host&&ids[0]===net.me&&performance.now()-net.t0>4000){net.flag=true;netLook()} // the host left: the next in line takes over
 const H=net.map[net.host]?.presence;
 if(H){if(net.host!==net.me){if(net.flag){net.flag=false;netLook()}if(state==='menu'&&!shop.on&&TRACKS[H.trk]&&H.trk!==opt.track){opt.track=H.trk;drawMenu();preview()}}
  const g=H.go;if(g&&num(g.id,1e15)&&TRACKS[g.trk]&&Array.isArray(g.r)&&!net.seen[g.id]){net.seen[g.id]=1;if(g.r.includes(net.me))netBegin({id:g.id,trk:g.trk,r:g.r.filter(i=>net.map[i]).slice(0,8)})}}
 const sig=JSON.stringify(net.peers.map(p=>[p.peer,p.presence.n,p.presence.c,p.presence.host]));if(sig!==net.sig){net.sig=sig;if(state==='menu')drawFriends()}
 if(state==='results'&&race.net)netTable();
}
addEventListener('pagehide',()=>net.room?.leave());
setInterval(()=>{if(net.room&&!net.host)netPeers(net.room.peers())},1500);
function netGo(){if(!net.room||net.host!==net.me)return;const r=[net.me,...net.peers.map(p=>p.peer).filter(i=>i!==net.me)].slice(0,8);net.room.presence({go:{id:Date.now(),trk:opt.track,r}}).catch(()=>{});netPeers(net.room.peers())}
function netBegin(g){
 const t=performance.now();net.go=g;champ=null;opt.players=1;if(shop.on)closeShop();race={lanes:8,track:g.trk,net:g};
 roster=g.r.map((id,i)=>{if(id===net.me)return {...newRoster()[0],lane:i,peer:id};const p=net.map[id].presence;return {...friend(p.n,p.c,p.c2,Array.isArray(p.w)?p.w:[],p.sl),lane:i,peer:id,ext:netDrive}});
 beginRace();countT-=Math.min(2,(performance.now()-t)/1000);
}
const r2=v=>Math.round(v*100)/100;
function netSend(now){
 if(!race.net||!net.room||state==='menu'||now-net.sent<60)return;const r=racers.find(r=>r.human===0);if(!r)return;net.sent=now;
 net.room.presence({s:[race.net.id,r2(r.x),r2(r.y),r2(r.z),r2(r.h),r2(r.vx),r2(r.vz),r2(r.prog),r2(r.lat),r2(r.steer),(r.air?1:0)+(r.boost?2:0)+(r.drift?4:0),r.time==null?0:r2(r.time),r.bestLap==null?0:r2(r.bestLap)]}).catch(()=>{});
}
function netState(id){const s=net.map[id]?.presence.s;return Array.isArray(s)&&s[0]===race.net?.id&&s.length>=13&&s.slice(1).every(v=>num(v,1e5))?s:null}
function netDrive(r,dt){
 const s=netState(r.d.peer);r.gone=!net.map[r.d.peer];if(!s||r.gone){r.vf*=.97;return}
 if(r.raw!==s){r.raw=s;r.at=performance.now()}
 const age=Math.min(.4,(performance.now()-r.at)/1000),px=s[1]+s[5]*age,pz=s[3]+s[6]*age,far=Math.hypot(px-r.x,pz-r.z)>14,k=far?1:1-Math.exp(-dt*9),v=age<.4?1:0;
 r.vx=s[5];r.vz=s[6];r.x+=r.vx*dt*v;r.z+=r.vz*dt*v;r.x+=(px-r.x)*k;r.z+=(pz-r.z)*k;r.h=angle(r.h+angle(s[4]-r.h)*(far?1:1-Math.exp(-dt*12)));
 r.vf=r.vx*Math.sin(r.h)+r.vz*Math.cos(r.h);r.vl=r.vx*Math.cos(r.h)-r.vz*Math.sin(r.h);r.prog+=(s[7]+r.vf*age-r.prog)*(far?1:1-Math.exp(-dt*9))+r.vf*dt*v;
 r.s=((r.prog%W.T.L)+W.T.L)%W.T.L;r.idx=Math.floor(r.s/W.T.ds)%W.T.n;r.lat+=(s[8]-r.lat)*k;r.steer+=(clamp(s[9],-1,1)-r.steer)*Math.min(1,dt*9);
 const f=s[10],y0=r.y;r.air=!!(f&1);r.boost=!!(f&2);r.drift=!!(f&4);r.y=r.air?r.y+(s[2]-r.y)*Math.min(1,dt*12):ground(r.x,r.z,r.s,r.lat);r.vy=(r.y-y0)/dt;
 if(s[11]>0&&r.time==null)r.time=s[11];if(s[12]>0)r.bestLap=s[12];
}
function netRows(){
 for(const r of racers)if(r.d.ext){const s=netState(r.d.peer);r.gone=!net.map[r.d.peer];if(s){if(s[11]>0)r.time=s[11];if(s[12]>0)r.bestLap=s[12];r.prog=s[7]}}
 return ranking().map((r,i)=>`<tr class="${r.human!=null?'me':''}"><td>${i+1}</td><td><span class="dot" style="--c:${r.d.c}"></span>${esc(r.d.name)}</td><td>${r.time!=null?fmt(r.time):r.gone?'Weg':'Noch unterwegs'}</td><td>${fmt(r.bestLap)}</td></tr>`).join('');
}
function netTable(){const b=$('netrows');if(!b)return;const h=netRows();if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}
 const a=$('act0'),host=net.host===net.me,wait=racers.some(r=>r.time==null&&!r.gone)&&performance.now()-race.end<30000;if(host){a.disabled=wait;put(a,wait?'Warten auf die anderen':'Noch mal')}else{a.disabled=true;put(a,'Der Gastgeber startet')}}

/* ---------- the friends panel ---------- */
function drawFriends(){
 const on=opt.mode==='friends';$('friends').hidden=!on;for(const i of ['playersRow','lanesRow','levelRow'])$(i).hidden=on||i==='playersRow'&&coarse;
 const b=$('start'),R=inRoom(),host=R&&net.host===net.me&&!!net.me;b.hidden=on&&!R;b.disabled=on&&!host;put(b,!on?'ZUM START':host?(net.peers.length>1?'START':'ALLEIN STARTEN'):'WARTEN AUF GASTGEBER');
 if(!on)return;
 $('fSame').hidden=coarse;$('fMsg').parentElement.hidden=!SNOW.rooms;$('fJoin').hidden=R||!net.api;$('fRoom').hidden=!R;
 put($('fMsg'),net.msg||(R?(net.peers.length>1?(host?'Alle da? Drück START.':'Der Gastgeber wählt die Strecke und startet.'):'Gib deinen Freunden diesen Code. Sie öffnen Freunde und tippen ihn ein.'):net.api===undefined?'Checking…':net.api?'Einer öffnet einen Raum und gibt den Code weiter, die anderen treten bei. Bis zu 8 Fahrer.':'Dieser Browser unterstützt keine Online-Rennen.'));
 put($('fNum'),net.code);$('fList').innerHTML=R?net.peers.map(p=>{const q=friend(p.presence.n,p.presence.c,p.presence.c2,[],0);return `<li><span class="dot" style="--c:${q.c}"></span>${esc(q.name)}${p.sameTab?' (ich)':''}${p.peer===net.host?' · Gastgeber':''}</li>`}).join(''):'';
}
$('nick').value=opt.nick||'';$('nick').oninput=()=>{opt.nick=nameOf($('nick').value)==='Freund'&&!$('nick').value.trim()?'':nameOf($('nick').value);store.set('opt',opt);netLook()};
$('fOpen').onclick=()=>netJoin(newCode(),true);
$('fLink').onclick=()=>{const u=location.origin+location.pathname+'?room='+net.code,ok=()=>{net.msg='Link kopiert. Schick ihn deinen Freunden.';drawFriends();setTimeout(()=>{net.msg='';drawFriends()},4000)};try{navigator.clipboard.writeText(u).then(ok,()=>prompt('',u))}catch{prompt('',u)}};
$('fGo').onclick=()=>{const c=$('fCode').value.replace(/\D/g,'');if(c.length!==6){net.msg='Ein Raumcode hat 6 Ziffern.';drawFriends();return}netJoin(c,false)};
$('fCode').onkeydown=e=>{if(e.key==='Enter')$('fGo').click()};$('fLeave').onclick=()=>{net.msg='';netDrop();drawMenu()};
$('fRace').onclick=()=>{const R=openRide($('fText').value);if(!R){put($('fErr'),$('fText').value.trim()?'Der Code ist unvollständig. Kopiere die ganze Nachricht und versuch es noch mal.':'Füge hier den Code eines Freundes ein.');return}put($('fErr'),'');if(net.room)netDrop();duel(R)};
$('fSame').onclick=()=>{opt.players=2;opt.mode='single';drawMenu();preview()};
function shareRide(){ // text to send to a friend
 const t=`Snow Ski Simulator Herausforderung: ${W.def.name} in ${fmt(rec.r.time)}. Kopiere die ganze Nachricht, öffne Freunde im Spiel und füge sie ein.\n${packRide()}`;
 let b=$('ride');if(!b){b=document.createElement('div');b.id='ride';b.innerHTML='<p role="status"></p><textarea readonly rows="3" aria-label="Herausforderungscode"></textarea>';$('card').append(b)}
 const a=b.querySelector('textarea'),m=b.querySelector('p');a.value=t;put(m,'Schick diesen Text an einen Freund:');
 const by=()=>{a.focus();a.select();put(m,'Markiere und kopiere den Text, dann schick ihn ab:')};try{navigator.clipboard.writeText(t).then(()=>put(m,'Kopiert. Füge ihn in eine Nachricht an deinen Freund ein.'),by)}catch{by()}
}

/* ---------- menu ---------- */
function seg(id,items,key,after){$(id).innerHTML=items.map(([v,t])=>`<button aria-pressed="${opt[key]===v}" data-v="${v}">${t}</button>`).join('');
 [...$(id).children].forEach((b,i)=>b.onclick=()=>{opt[key]=items[i][0];after()})}
const outline=t=>{const P=curveOf(t).getSpacedPoints(90),xs=P.map(p=>-p.x),ys=P.map(p=>-p.z),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys),s=100/Math.max(b-a,d-c);return 'M'+P.map((p,i)=>((xs[i]-(a+b)/2)*s+50).toFixed(1)+' '+((ys[i]-(c+d)/2)*s+50).toFixed(1)).join('L')+'Z'};
const lines=TRACKS.map(outline);
function drawMenu(){
 store.set('opt',opt);const redo=()=>{drawMenu();preview()};
 seg('mode',[['champ','Meisterschaft'],['single','Einzelrennen'],['friends','Freunde']],'mode',()=>{if(opt.mode==='friends')opt.players=1;else if(net.room)netDrop();redo()});
 $('bShop').innerHTML=`<b>Shop</b><span>${FLAKE}${wallet.n}</span>`;$('tPurse').innerHTML=FLAKE+`<span>${wallet.n}</span>`;
 seg('players',[[1,'1 Spieler'],[2,'2 Spieler']],'players',redo);
 seg('lanes',[[4,'4'],[6,'6'],[8,'8']],'lanes',redo);
 seg('level',LEVELS.map((l,i)=>[i,l[0]]),'level',drawMenu);
 seg('gfx',[[0,'Schnell'],[1,'Mittel'],[2,'Voll']],'gfx',()=>{setGfx(opt.gfx);drawMenu();preview(true)});
 $('tracks').innerHTML=TRACKS.map((t,i)=>`<button style="--c:${t.card}" aria-label="${t.name}" aria-pressed="${opt.track===i}"><svg viewBox="0 0 100 100"><path d="${lines[i]}"/></svg></button>`).join('');
 [...$('tracks').children].forEach((b,i)=>b.onclick=()=>{if(inRoom()&&net.host!==net.me)return;opt.track=i;redo()});
 const t=TRACKS[opt.track];$('tinfo').innerHTML=`<strong>${t.name}</strong>${opt.mode==='champ'?' · Rennen '+(opt.track+1)+' von 5':''}${best[t.id]?' · Beste Runde '+fmt(best[t.id]):''}<br>${t.info}`;
 for(const k of [0,1]){$('sled'+k).innerHTML=SLEDS.map((s,i)=>`<button style="--c:${s.c}" aria-pressed="${opt.sled[k]===i}">${s.name}${owns('sled',String(i))?'':`<br>${FLAKE}${s.cost}`}</button>`).join('');[...$('sled'+k).children].forEach((b,i)=>b.onclick=()=>{if(!owns('sled',String(i))){openShop('sled');shop.sel={k:'sled',id:String(i)};drawShop();preview();return}opt.sled[k]=i;if(opt.sled[1-k]===i)opt.sled[1-k]=(i+1)%4;redo()})}
 $('row2').hidden=opt.players<2;drawFriends();netLook();put($('s1'),opt.players>1?'Schlitten von Spieler 1':'Dein Schlitten');
 const w=SLEDS[opt.sled[0]].w;$('stats').innerHTML=['Tempo','Start','Haftung'].map((n,i)=>`<div>${n}<i style="--w:${w[i]}%"></i></div>`).join('');
 $('keys').innerHTML=coarse?'Gas läuft automatisch. Bremse in der Kurve, um zu driften und den Turbo zu füllen.':opt.players>1?'Spieler 1: <kbd>W A S D</kbd>, Turbo <kbd>Space</kbd><br>Spieler 2: <kbd>← ↑ ↓ →</kbd>, Turbo <kbd>Enter</kbd><br>Bremse in der Kurve, um zu driften und den Turbo zu füllen.':'Fahren <kbd>← ↑ ↓ →</kbd> oder <kbd>W A S D</kbd>, Turbo <kbd>Space</kbd>, zurück zur Strecke <kbd>R</kbd><br>Bremse in der Kurve, um zu driften und den Turbo zu füllen.';
}

/* ---------- loop ---------- */
let last=0,acc=0,slow=0;const H=1/60;
let was='';
function hooks(){CG.play(state==='race'||state==='count'||state==='done');if(state!==was){if(state==='results'&&ranking()[0]?.human!=null)CG.happy();was=state}
 $('hint').hidden=!(fresh&&(state==='count'||state==='race'&&clock<7))}
$('hint').classList.toggle('t',coarse);$('hint').innerHTML=coarse?'Gas läuft automatisch. Bremse in der Kurve, um zu driften und den Turbo zu füllen.':'<kbd>← ↑ ↓ →</kbd> Fahren &nbsp; <kbd>Space</kbd> Turbo<br>Bremse in der Kurve, um zu driften und den Turbo zu füllen.';
function frame(now){
 requestAnimationFrame(frame);const raw=last?(now-last)/1000:H,dt=Math.min(raw,.1);last=now;
 if(state!=='paused'){time.value+=dt;
  if(state==='race'||state==='count'||state==='done'||state==='title'){readInput();acc+=dt;while(acc>=H){sim(H);acc-=H;if(state==='results')break}}
  racers.forEach(r=>pose(r,dt));if(shop.on)shopFx();stepParts(dt);netSend(now);
  if(state!=='menu')drawHud(dt)}
 hooks();engines();render(state==='paused'?0:dt);
 slow=raw>.036&&raw<1.5&&now-tierT>3500?slow+Math.min(12,raw/.036):Math.max(0,slow-.5);if(slow>70){slow=0;const lo=Math.min(.75,fitRatio());if(ratio>lo+.01&&(raw<.1||!gfx))ratio=Math.max(lo,ratio*.8);else if(gfx)setGfx(gfx-1)}
}
setGfx(opt.gfx);addEventListener('resize',()=>{ratio=Math.min(ratio,fitRatio())});
drawMenu();preview();requestAnimationFrame(frame);
openTitle();
Promise.all([document.fonts?.load("700 40px 'Barlow Condensed',Karantina,Oswald,Rubik,Arial,sans-serif",TRACKS.map(t=>t.name).join("")+"Snow"),document.fonts?.load('800 40px "Barlow Condensed"','123')]).then(()=>{if(state==='menu')preview(true);else if(state==='title'){buildWorld(opt.track,laneN());openTitle()}}).catch(()=>{});
CG.loaded();
});
