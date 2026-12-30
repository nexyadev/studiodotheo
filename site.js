{
/* ===== LINKS DE COMPRA: mude só aqui ===== */
const CAKTO={
  basico:"https://pay.cakto.com.br/pogfn89_1585433",
  completo:"https://pay.cakto.com.br/6uov9mj_1585440"
};
const EXTRAS=[
  ["300 roteiros curtos","R$ 7,90","eb-300-roteiros","https://pay.cakto.com.br/33g865m_1585517"],
  ["450 ganchos e finais","R$ 7,90","eb-450-ganchos","https://pay.cakto.com.br/3d8zheq_1585528"],
  ["400 ideias de séries","R$ 7,90","eb-400-ideias","https://pay.cakto.com.br/njnrmsd_1585542"],
  ["Pacote com os três","R$ 14,90","eb-pacote","https://pay.cakto.com.br/bsshwrf_1585550"]
];
const MODULOS=[
  ["História",["O que você vai criar","Uma ideia que cabe em uma frase","O roteiro de 30 a 60 segundos"]],
  ["Personagem",["Descreva antes de gerar","O retrato e a ficha de ângulos","Quando ele vira outra pessoa"]],
  ["Imagem e vídeo",["O prompt de uma cena","Todas as cenas em imagem primeiro","Da imagem para o vídeo","Erros comuns e quando refazer"]],
  ["Vozes",["Escolha uma voz por personagem","Grave as falas e acerte a boca"]],
  ["Montagem",["Vozes, cenas e ritmo","Som, música e legenda"]],
  ["Publicação",["Capa, legenda e comentário fixado","Poste, leia os números e faça o próximo"]]
];
const REELS=[
  ["A filha do caseiro","O entregador do bairro","A professora substituta","O irmão esquecido","A avó do 302","O goleiro reserva","A garçonete da madrugada","O motorista de ônibus"],
  ["recebe uma carta de quem já morreu","herda uma casa trancada há dez anos","encontra o próprio nome em um contrato","ganha na loteria e esconde de todo mundo","ouve a própria voz em um telefone velho","acha uma mala de dinheiro no ônibus","vê a mesma foto em três casas diferentes","recebe o convite de casamento do próprio pai"],
  ["e a mãe já sabia de tudo.","mas só o cachorro viu quem foi.","e alguém da família está mentindo.","e tem até domingo para contar a verdade.","mas o dono quer tudo de volta.","e a única prova some na mesma noite.","mas o melhor amigo chegou antes.","e o vizinho filmou tudo."]
];

const $=i=>document.getElementById(i),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("[data-buy]").forEach(a=>a.href=CAKTO[a.dataset.buy]);
$("mods").innerHTML=MODULOS.map(([n,l],i)=>`<li><img src="img/mod${i+1}.jpg" width="520" height="780" alt="Módulo ${i+1}: ${n}" loading="lazy">${l.map(x=>`<span>${x}</span>`).join("")}</li>`).join("");
$("extras").innerHTML=EXTRAS.map(([n,p,i,u])=>`<li><a href="${u}"><img src="img/${i}.jpg" alt="" loading="lazy"><h3>${n}</h3><div>${p}<u>Comprar</u></div></a></li>`).join("");
$("wave").innerHTML="<i></i>".repeat(22);

/* menu do celular */
const bar=document.querySelector(".nav"),menu=o=>{bar.classList.toggle("open",o);$("burger").setAttribute("aria-expanded",o);$("burger").setAttribute("aria-label",o?"Fechar menu":"Abrir menu")};
$("burger").onclick=()=>menu(!bar.classList.contains("open"));
$("menu").onclick=e=>{if(e.target.closest("a"))menu(false)};
addEventListener("pointerdown",e=>{if(!bar.contains(e.target))menu(false)});
addEventListener("keydown",e=>{if(e.key=="Escape"&&bar.classList.contains("open")){menu(false);$("burger").focus()}});

/* filme */
const frame=i=>`<i style="background-position:${(i%4)*100/3}% ${[4,37,67,97][i>>2]}%"></i>`,order=[0,5,10,3,6,9,12,2,15,8,1,13,4,14,7,11];
$("filmA").innerHTML=[...order,...order].map(frame).join("");
$("filmB").innerHTML=[...order,...order].reverse().map(frame).join("");

/* carrossel */
const step=d=>$("mods").scrollBy({left:d*($("mods").firstElementChild.offsetWidth+22),behavior:calm?"auto":"smooth"});
$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);
$("mods").addEventListener("keydown",e=>{if(e.key=="ArrowRight"||e.key=="ArrowLeft"){e.preventDefault();step(e.key=="ArrowRight"?1:-1)}});
if(matchMedia("(hover:hover)").matches&&!calm)document.querySelectorAll(".mods img").forEach(m=>{
  m.onpointermove=e=>{const r=m.getBoundingClientRect();m.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*18}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg) scale(1.02)`};
  m.onpointerleave=()=>m.style.transform=""});

/* gerador de ideias */
let pick=[3,2,0],busy=false;
const strips=[...document.querySelectorAll(".reel>div")];
const cell=t=>`<p>${t}</p>`,rest=()=>strips.forEach((s,i)=>{s.getAnimations().forEach(a=>a.cancel());s.innerHTML=cell(REELS[i][pick[i]])});
const say=()=>$("idea").textContent=REELS.map((r,i)=>r[pick[i]]).join(" ");
rest();say();
$("spin").onclick=()=>{
  if(busy)return;busy=true;const old=pick;
  pick=REELS.map((r,i)=>{let n;do n=Math.random()*r.length|0;while(n==old[i]);return n});
  if(calm){rest();say();busy=false;return}
  Promise.all(strips.map((s,i)=>{
    const run=[REELS[i][pick[i]]];for(let k=0;k<12+i*5;k++)run.push(REELS[i][(pick[i]+k+1)%8]);run.push(REELS[i][old[i]]);
    s.innerHTML=run.map(cell).join("");const h=s.firstElementChild.offsetHeight;
    return s.animate([{transform:`translateY(${-h*(run.length-1)}px)`},{transform:"translateY(14px)",offset:.93},{transform:"none"}],{duration:1100+i*450,easing:"cubic-bezier(.15,.6,.25,1)"}).finished
  })).then(()=>{rest();say();busy=false},()=>{busy=false});
};
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText($("idea").textContent);$("copy").textContent="Copiada!"}catch{$("copy").textContent="Selecione e copie"}setTimeout(()=>$("copy").textContent="Copiar ideia",1800)};

/* trecho com som */
const vt=$("trecho"),pb=$("play");
pb.onclick=()=>vt.paused?vt.play().catch(()=>{}):vt.pause();
const pl=()=>{pb.classList.toggle("on",!vt.paused);pb.setAttribute("aria-label",vt.paused?"Assistir com som":"Pausar")};
vt.onplay=vt.onpause=pl;vt.onended=()=>{vt.load();pl()};

/* cena nascendo */
const phrase=$("typed").textContent,lis=[...$("steps").children],bars=[...$("wave").children],caps=["HOJE,","O FILÉ MIGNON","É PRA VOCÊ,","MÃE!"];
const tint=["#4d3b00","#23282d","#163f33","#0f3a5a","#5c1015","#0b0d0f"];let last=-1;
const op=(id,v)=>$(id).style.opacity=v;
function scene(p){
  const x=clamp(p)*6*.9999,i=x|0,t=x-i;
  $("pbar").style.transform=`scaleX(${p})`;
  if(i!=last){last=i;lis.forEach((l,k)=>{l.className=k==i?"on":k<i?"past":""});$("glow").style.backgroundColor=tint[i];
    i>=3?$("l3").play().catch(()=>{}):$("l3").pause()}
  $("typed").textContent=i?phrase:phrase.slice(0,Math.max(12,Math.round(phrase.length*clamp(t*1.35+.12))));
  op("l0",i==0?1:i==1?1-clamp(t*5):0);
  op("l1",i==1?1:i==2?1-clamp(t*5):0);
  $("l1").firstElementChild.style.transform=`scale(${1.25-.25*(i==1?t:1)})`;
  op("l2a",i==2?clamp(t*5):0);
  const s=i==2?ease(clamp((t-.25)/.65)):i>2?1:0;op("l2",i>=2&&s>0?1:0);$("l2").style.clipPath=`inset(0 0 ${100-s*100}% 0)`;
  $("scan").style.top=s*100+"%";op("scan",s>0&&s<1?1:0);
  op("l3",i>=3?clamp(i>3?1:t*6):0);
  op("l4",i==4?1:0);if(i==4)$("cap").textContent=caps[Math.min(3,t*4|0)];
  op("l5",i==5?clamp(t*4):0);
}

/* rolagem */
const hero=$("hero"),proc=$("processo"),planos=$("planos"),films=document.querySelector(".films");
const prog=e=>{const r=e.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
let hp=0,mx=0,my=0;
function onScroll(){
  hp=prog(hero);const f=clamp(1-hp*3);$("title").style.opacity=f;$("title").style.transform=`translateY(${-hp*160}px)`;$("title").style.visibility=f?"visible":"hidden";
  scene(prog(proc));
  const r=films.getBoundingClientRect(),d=(innerHeight-r.top)*.45;
  $("filmA").style.transform=`translateX(${-d-60}px)`;$("filmB").style.transform=`translateX(${d-innerWidth*.9-400}px)`;
  const pr=planos.getBoundingClientRect(),end=document.querySelector(".fim").getBoundingClientRect().top<innerHeight*.8;
  $("sticky").classList.toggle("show",proc.getBoundingClientRect().bottom<innerHeight*.6&&!(pr.top<innerHeight*.7&&pr.bottom>innerHeight*.3)&&!end);
}
let tick=0;addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;onScroll()})},{passive:true});
addEventListener("resize",onScroll);onScroll();
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});

/* loop leve: celular inclinado e onda de voz */
let seen=false;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(proc);
const wob=n=>{if(seen&&!calm){$("phone").style.transform=`perspective(1200px) rotateY(${-9+mx*7+Math.sin(n/1700)*3}deg) rotateX(${4-my*5}deg)`;
  if(last==4)bars.forEach((b,i)=>b.style.transform=`scaleY(${.15+.85*Math.abs(Math.sin(n/150+i*.9)*Math.sin(n/410+i*.35))})`)}requestAnimationFrame(wob)};
requestAnimationFrame(wob);

/* parede de cenas em 3D */
const own=async u=>{try{const r=await fetch(u);if(!r.ok)throw 0;return URL.createObjectURL(await r.blob())}catch{return u}};
const load=u=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>ok(m);m.onerror=no;m.src=u});
async function wall(){
  if(!window.THREE)return;
  const T=THREE,cv=$("wall");let R;
  try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"})}catch{return}
  R.setClearColor(0x0b0d0f);R.outputColorSpace=T.LinearSRGBColorSpace;
  const [still,man]=await Promise.all(["img/atlas.jpg","img/theo.webp"].map(u=>own(u).then(load)));
  const tex=m=>{const t=new T.Texture(m);t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t};
  const base=tex(still),map={value:base},S=new T.Scene,C=new T.PerspectiveCamera(50,1,.1,60);
  const vs="varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}";
  const fs=`varying vec2 u;varying float d;uniform sampler2D map;uniform vec2 cell;uniform float lit;
   void main(){vec2 q=abs(u-.5)*vec2(1.,1.775)-vec2(.5,.8875)+.07;float r=length(max(q,0.))-.07;if(r>0.)discard;
   vec3 c=texture2D(map,(cell+mix(vec2(.012),vec2(.988),u))/4.).rgb;float edge=smoothstep(-.018,-.006,r);
   c=mix(c*lit,vec3(1.,.82,.25)*lit,edge*.55);gl_FragColor=vec4(c*smoothstep(17.,7.,d),1.);}`;
  const N=20,W=2.62,Hh=W*1.775,rad=N*(W+.3)/(2*Math.PI),geo=new T.PlaneGeometry(W,Hh),rows=[],cards=[];
  for(let y=0;y<3;y++){const g=new T.Group;g.position.y=(y-1)*(Hh+.3)+.5;S.add(g);rows.push(g);
    for(let i=0;i<N;i++){const k=order[(i*3+y*5)%16],a=i/N*Math.PI*2;
      const m=new T.Mesh(geo,new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{map,cell:{value:new T.Vector2(k%4,3-(k>>2))},lit:{value:.6}}}));
      m.position.set(Math.sin(a)*rad,0,-Math.cos(a)*rad);m.rotation.y=-a;m.userData.s=Math.random()*9;g.add(m);cards.push(m)}}
  const theo=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthTest:false,vertexShader:vs,
    fragmentShader:"varying vec2 u;uniform sampler2D map;uniform float o;void main(){vec4 c=texture2D(map,u);gl_FragColor=vec4(c.rgb*1.04,c.a*o);}",uniforms:{map:{value:tex(man)},o:{value:1}}}));
  theo.renderOrder=5;S.add(theo);
  const n=160,pts=new Float32Array(n*3);for(let i=0;i<n;i++){pts[i*3]=(Math.random()-.5)*12;pts[i*3+1]=(Math.random()-.5)*8;pts[i*3+2]=-2-Math.random()*6}
  const dust=new T.Points(new T.BufferGeometry().setAttribute("position",new T.BufferAttribute(pts,3)),new T.PointsMaterial({color:0xffd23f,size:.035,transparent:true,opacity:.7}));S.add(dust);
  let vw,vh;const D=4;
  const size=()=>{vw=cv.clientWidth;vh=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,vw<700?1.75:1.6));R.setSize(vw,vh,false);C.aspect=vw/vh;C.fov=vw<vh?62:50;C.updateProjectionMatrix();
    const H=2*D*Math.tan(C.fov*Math.PI/360),h=Math.min(H*.98,H*C.aspect*1.12*1.451);theo.scale.set(h/1.451,h,1);theo.userData.y=H/2-h/2-H*(vw<700?.1:.115)};
  size();new ResizeObserver(size).observe(cv);
  let on=true,cx=0,cy=0,z=0;new IntersectionObserver(e=>{on=e[0].isIntersecting;on&&vid?vid.play().catch(()=>{}):vid?.pause()}).observe(hero);
  let vid;
  const film=async()=>{vid=document.createElement("video");vid.muted=vid.loop=vid.playsInline=true;vid.src=await own("img/atlas.mp4");
    vid.addEventListener("playing",()=>{const t=new T.VideoTexture(vid);t.minFilter=T.LinearFilter;t.generateMipmaps=false;map.value=t},{once:true});vid.play().catch(()=>{addEventListener("pointerdown",()=>vid.play().catch(()=>{}),{once:true})})};
  const draw=ms=>{requestAnimationFrame(draw);if(!on)return;const t=calm?0:ms/1000;
    z+=(hp-z)*.14;cx+=(mx-cx)*.05;cy+=(my-cy)*.05;const e=ease(clamp(z*1.12));
    rows.forEach((g,i)=>g.rotation.y=(i==1?-1:1)*t*.035+(i-1)*.11+e*(i==1?-.5:.5));
    cards.forEach(m=>m.material.uniforms.lit.value=.62+.16*Math.sin(t*.8+m.userData.s)+e*.3);
    C.position.set(cx*.45,-cy*.25,-e*(rad-2.2));C.rotation.set(0,-cx*.07,Math.sin(t*.25)*.008-e*.12);
    theo.position.set(-cx*.12,theo.userData.y-e*2.4+Math.sin(t*1.1)*.018,-D-e*(rad-5.2));theo.rotation.y=cx*.12;theo.material.uniforms.o.value=clamp(1-(e-.45)*2.6);
    dust.rotation.y=t*.02;dust.position.y=Math.sin(t*.2)*.4;
    cv.style.opacity=clamp((1-z)*5);
    try{R.render(S,C)}catch(e){if(map.value==base)throw e;map.value=base}};
  draw(performance.now());document.documentElement.classList.add("gl");
  if(!calm)film();
}
wall().catch(()=>document.documentElement.classList.remove("gl"));
}
