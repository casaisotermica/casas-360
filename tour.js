// Parte común de los tres recorridos: menú de casas, consulta con contexto y día / atardecer
{
const yo=document.body.dataset.casa,C=CASAS[yo],$=i=>document.getElementById(i),base=i=>i.replace(/_v$/,'');
// menú de casas
const cb=$('casa'),pn=$('casas');
pn.innerHTML=`<p>${C.m}, ${C.d} dormitorios, ${C.b} baños<br>Lote ${C.l}. Entrega estimada: ${C.e}</p>`+Object.entries(CASAS).filter(([k])=>k!==yo).map(([k,c])=>`<a href="../${k}/"><img src="../m/${c.f}.webp" alt=""><span>${c.n}</span></a>`).join('')+'<a class="lt" href="../#loteo">Ver el loteo</a><a class="lt" href="../#como-llegar">Cómo llegar</a>';
const abre=s=>{pn.hidden=!s;cb.setAttribute('aria-expanded',s)};
cb.onclick=e=>{e.stopPropagation();abre(pn.hidden)};document.addEventListener('pointerdown',e=>{if(!pn.hidden&&!pn.contains(e.target)&&!cb.contains(e.target))abre(false)});addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});
// día y atardecer: la segunda versión de cada exterior está en la carpeta "<ambiente>_v"
let tarde=false;const V=(document.body.dataset.v||'').split(',').filter(Boolean),bt=$('hora');
for(const id of V){A[id+'_v']={...A[id]};escenas[id+'_v']={...escenas[id],cubeMap:caras(id+'_v'),hotSpots:escenas[id].hotSpots.map(({yaw,pitch,cssClass,createTooltipFunc,createTooltipArgs,clickHandlerFunc})=>({yaw,pitch,cssClass,createTooltipFunc,createTooltipArgs,clickHandlerFunc}))};v.addScene(id+'_v',escenas[id+'_v'])}
const ir0=ir;ir=id=>ir0(tarde&&V.includes(id)?id+'_v':id);
bt.onclick=async()=>{const s=base(v.getScene());if(!V.includes(s))return;tarde=!tarde;const d=tarde?s+'_v':s,p=[v.getPitch(),v.getYaw(),v.getHfov()];bt.disabled=true;await traer(d);bt.disabled=false;v.loadScene(d,...p);pinta(s)};
function pinta(s){bt.hidden=!V.includes(s);bt.lastChild.textContent=tarde?'Ver de día':'Ver al atardecer';bt.classList.toggle('n',tarde);
 $('wa').href=WA(`Hola, me interesa la Casa ${C.n} (lote ${C.l}). Estoy viendo el recorrido 360, en: ${A[s].n}.`)}
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!==an){an=innerWidth;v.setHfov(fov(A[base(v.getScene())]))}});
const m0=marca;marca=id=>{id=base(id);m0(id);pinta(id)};marca(v.getScene()||inicio);
}
