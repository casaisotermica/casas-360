// Parte común de los tres recorridos: menú de casas, consulta con contexto y día / atardecer
{
const yo=document.body.dataset.casa,C=CASAS[yo],$=i=>document.getElementById(i),base=i=>i.replace(/_v$/,'');
// menú de casas
const cb=$('casa'),pn=$('casas');
pn.innerHTML=`<p>${C.m}, ${C.d} dormitorios, ${C.b} baños<br>Lote ${C.l}. Entrega estimada: ${C.e}</p>`+Object.entries(CASAS).filter(([k])=>k!==yo).map(([k,c])=>`<a href="../${k}/"><img src="../../m/${c.f}.webp" alt=""><span>${c.n}</span></a>`).join('')+'<a class="lt" href="../../#loteo">Ver el loteo</a><a class="lt" href="../../#como-llegar">Cómo llegar</a>';
const abre=s=>{pn.hidden=!s;cb.setAttribute('aria-expanded',s)};
cb.onclick=e=>{e.stopPropagation();abre(pn.hidden)};document.addEventListener('pointerdown',e=>{if(!pn.hidden&&!pn.contains(e.target)&&!cb.contains(e.target))abre(false)});addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});
// día y atardecer: la segunda versión de cada exterior está en la carpeta "<ambiente>_v"
let tarde=false;const V=(document.body.dataset.v||'').split(',').filter(Boolean),bt=$('hora');
for(const id of V){A[id+'_v']={...A[id]};escenas[id+'_v']={...escenas[id],cubeMap:caras(id+'_v'),hotSpots:escenas[id].hotSpots.map(({yaw,pitch,cssClass,createTooltipFunc,createTooltipArgs,clickHandlerFunc})=>({yaw,pitch,cssClass,createTooltipFunc,createTooltipArgs,clickHandlerFunc}))};v.addScene(id+'_v',escenas[id+'_v'])}
// Paso entre ambientes: si están comunicados, la vista gira hacia la puerta, avanza, entra y se acomoda. Si no, cambia la imagen como antes
const ir0=ir,quieto=matchMedia('(prefers-reduced-motion:reduce)'),espera=ms=>new Promise(r=>setTimeout(r,ms)),dif=(a,b)=>Math.abs(((a-b)%360+540)%360-180),llega=d=>new Promise(r=>{const f=()=>{v.off('load',f);r()};v.on('load',f);setTimeout(r,4000)});
let paso=0;
async function camina(id,cerca,mira){ // mira: vista al llegar [pitch,yaw]; sin ella, la mejor vista del ambiente
 id=base(id);const de=base(v.getScene());if(!A[id]||de===id)return false;
 const d=tarde&&V.includes(id)?id+'_v':id,h=A[de].ir.find(x=>x[0]===id)||(cerca&&[id,...A[id].p,1]),t=++paso,[pi,ya]=mira||[A[id].t??-5,A[id].y],F=fov(A[id]);
 pedido=d;mide('ambiente',id);
 if(!h||quieto.matches){document.body.classList.remove('anda');await ir0(d);return t===paso}
 const rumbo=ang(A[de],h[1],h[2]),carga=lista[d]?null:traer(d),giro=Math.min(1100,480+dif(rumbo,v.getYaw())*4),b=menu.querySelector(`[data-id=${id}]`);
 document.body.classList.add('anda');v.lookAt(-4,rumbo,Math.max(48,v.getHfov()*.66),giro);await espera(giro-40);
 if(carga){b.classList.add('esp');await carga;b.classList.remove('esp')}
 if(t!==paso||pedido!==d)return false;
 const ll=llega();v.loadScene(d,-4,rumbo,Math.min(120,F+7));await ll;if(t!==paso)return false;
 const vu=Math.min(2300,1000+dif(ya,rumbo)*7);v.lookAt(pi,ya,F,vu);setTimeout(()=>{if(t===paso)document.body.classList.remove('anda')},900);
 return espera(vu).then(()=>t===paso)}
ir=id=>{guia.corta();camina(id)};
// Estadísticas de visitas: apagadas. Falta que Ricardo y Nicolás decidan el servicio; sin dirección no se envía nada
const MEDIR='';function mide(que,dato){if(MEDIR)navigator.sendBeacon(MEDIR,JSON.stringify({casa:yo,que,dato}))}
bt.onclick=async()=>{const s=base(v.getScene());if(!V.includes(s))return;paso++;document.body.classList.remove('anda');tarde=!tarde;const d=tarde?s+'_v':s,p=[v.getPitch(),v.getYaw(),v.getHfov()];bt.disabled=true;await traer(d);bt.disabled=false;v.loadScene(d,...p);pinta(s)};
function pinta(s){bt.hidden=!V.includes(s);bt.lastChild.textContent=tarde?'Ver de día':'Ver al atardecer';bt.classList.toggle('n',tarde);
 $('wa').href=WA(`Hola, me interesa la Casa ${C.n} (lote ${C.l}). Estoy viendo el recorrido 360, en: ${A[s].n}.`)}
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!==an){an=innerWidth;v.setHfov(fov(A[base(v.getScene())]))}});
const m0=marca;marca=id=>{id=base(id);m0(id);pinta(id)};marca(v.getScene()||inicio);

// Visita guiada: recorre la casa sola. [ambiente, segundos, giro]. Se pausa al tocar la imagen o al cambiar de pestaña
const RUTA={'baguales':['exterior','hall','quincho','terraza','cocina','comedor','living','sala','dormitorio','walkin','bano'],
'nueva-coyhaique':['exterior','hall','quincho','terraza','living','cocina','comedor','estar','dormitorio','walkin','bano'],
'los-nires':['exterior','hall','living','comedor','cocina','paso','quincho','tv','dormitorio','walkin','banosuite']}[yo];
var guia={n:-1,sigue:false,turno:0,corta(){if(this.n>=0)this.fin()},
 abre(){this.n=0;document.body.classList.add('guiada');bar.hidden=false;abre(false);mide('guiada','empieza');this.toca()},
 async toca(){const t=++this.turno,k=RUTA[this.n],a=A[k],vale=()=>t===this.turno&&this.n>=0;this.sigue=true;this.pinta();if(!vale())return;
  const s=k==='paso'?1400:6200,[g0,g1]=GIRO[k]||(k==='paso'?[0,0]:[-15,15]),pi=a.t??-5,q=RUTA[this.n+1];
  if(base(v.getScene())!==k){const ok=await camina(k,JUNTOS.includes(base(v.getScene())+'>'+k),[pi,a.y+g0]);if(!vale())return;if(!ok&&base(v.getScene())!==k){await llega();if(!vale())return}}
  if(dif(v.getYaw(),a.y+g0)>2||Math.abs(v.getHfov()-fov(a))>2){v.lookAt(pi,a.y+g0,fov(a),1100);await espera(1150);if(!vale())return}
  if(q)traer(tarde&&V.includes(q)?q+'_v':q);
  if(g1&&!quieto.matches)v.lookAt(pi,a.y+g1,fov(a),s);li.children[this.n].style.setProperty('--s',s+'ms');li.children[this.n].classList.add('va');await espera(s);if(!vale())return;
  this.n<RUTA.length-1?(this.n++,this.toca()):this.cierra()},
 pausa(){if(this.n<0||!this.sigue)return;this.turno++;paso++;this.sigue=false;v.stopMovement();document.body.classList.remove('anda');this.pinta()},
 salta(d){const n=this.n+d;if(n<0)return;if(n>=RUTA.length)return this.cierra();this.n=n;paso++;this.toca()},
 fin(){this.n=-1;this.turno++;paso++;this.sigue=false;v.stopMovement();document.body.classList.remove('guiada','anda');bar.hidden=true},
 cierra(){this.fin();mide('guiada','termina');fin.showModal()},
 pinta(){[...li.children].forEach((e,i)=>{e.className=i<this.n?'ya':i===this.n&&!this.sigue?'ya':''});bar.classList.toggle('alto',!this.sigue);$('gp').setAttribute('aria-label',this.sigue?'Pausar':'Continuar');$('gn').textContent=A[RUTA[this.n]].n;$('ga').disabled=this.n===0}};
const JUNTOS=['living>cocina'],GIRO={'los-nires':{hall:[4,30]}}[yo]||{};
const bar=document.createElement('div');bar.id='guia';bar.hidden=true;bar.innerHTML=`<div class="li">${RUTA.map(()=>'<i></i>').join('')}</div><b id="gn"></b><div class="bo"><button id="ga" type="button" aria-label="Ambiente anterior"><svg viewBox="0 0 20 20"><path d="M12.500 4L6.500 10L12.500 16"/></svg></button><button id="gp" type="button"><svg class="pa" viewBox="0 0 20 20"><path d="M7 4V16M13 4V16"/></svg><svg class="pl" viewBox="0 0 20 20"><path d="M6.500 4L15.500 10L6.500 16Z"/></svg></button><button id="gs" type="button" aria-label="Ambiente siguiente"><svg viewBox="0 0 20 20"><path d="M7.500 4L13.500 10L7.500 16"/></svg></button><button id="gx" type="button">Salir</button></div>`;
const li=bar.firstChild,ini=document.createElement('button');ini.id='ini';ini.type='button';ini.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.500 4L15.500 10L6.500 16Z"/></svg>Visita guiada';
const fin=document.createElement('dialog');fin.id='fin';fin.setAttribute('aria-labelledby','ft');
fin.innerHTML=`<h2 id="ft">¿Te gustaría conocerla en persona?</h2><p>Casa ${C.n}, ${C.m}<br>${C.d} dormitorios y ${C.b} baños<br>Lote ${C.l}, Loteo Alta Vista, Coyhaique</p><a class="ag" target="_blank" rel="noopener" href="${WA(`Hola, hice la visita guiada de la Casa ${C.n} (lote ${C.l}) y me gustaría coordinar una visita.`)}">Agendar visita por WhatsApp</a><button id="fl" type="button">Recorrerla a mi ritmo</button><div class="ot"><span>Otras casas</span>${Object.entries(CASAS).filter(([k])=>k!==yo).map(([k,c])=>`<a href="../${k}/"><img src="../../m/${c.f}.webp" alt="">${c.n}</a>`).join('')}</div>`;
document.body.append(bar,ini,fin);
ini.onclick=()=>guia.abre();$('ga').onclick=()=>guia.salta(-1);$('gs').onclick=()=>guia.salta(1);$('gx').onclick=()=>guia.fin();$('gp').onclick=()=>guia.sigue?guia.pausa():guia.toca();$('fl').onclick=()=>fin.close();
fin.onclick=e=>{if(e.target===fin)fin.close()};fin.querySelector('.ag').addEventListener('click',()=>mide('whatsapp','guiada'));$('wa').addEventListener('click',()=>mide('whatsapp',base(v.getScene())));
for(const e of['pointerdown','wheel'])$('v').addEventListener(e,()=>guia.pausa(),{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)guia.pausa()});
addEventListener('keydown',e=>{if(guia.n<0||fin.open)return;if(e.key==='Escape')guia.fin();else if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();guia.sigue?guia.pausa():guia.toca()}});
mide('entra','');
if(new URLSearchParams(location.search).has('visita')){const f=()=>{v.off('load',f);setTimeout(()=>guia.abre(),900)};v.isLoaded()?f():v.on('load',f)}
}
