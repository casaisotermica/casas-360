// Cómo llegar: vista satelital con la ruta, el acceso y lo que hay cerca. EOxCloudless 2016 (CC BY 4.0) + trazado © OpenStreetMap
(()=>{
const M={"inn":"M2438.7 755.7 2445.8 776 2457 797 2457.2 814.7 2459.4 823 2463 827 2477.7 836.7 2480.7 840.7 2480.7 844.2 2477.6 851 2467.3 865 2460.6 878.3 2453.8 886.9 2454.4 890.3 2458.1 893.6 2483 904.7 2486.8 909.6 2484.6 916.3 2470.3 935 2469 940 2469.8 945 2473.4 949.9 2480 951.1 2499 945.8 2510.9 944.2M2391.9 780.2 2385.3 783 2374.6 790 2364.8 799 2358.2 808.7 2356.4 823 2353.4 835 2352 856 2358.3 881 2362.8 886.1 2368.1 886.6 2396 881.9 2427.3 874.3M2419.9 938.9 2417.7 936.9 2415 937 2378 950.7 2372.1 954.7 2363.8 989 2355 1010.8 2355.4 1015 2359.6 1020.3 2367 1024.4 2380 1024.3 2401.9 1019M2447.1 1002.3 2461 1006.9 2491 1008 2506 1004.3 2530.9 995.1M2448.1 1068.4 2457 1071 2464 1070.3 2495 1060 2542.9 1047.3M2449.1 1098.4 2457 1099.4 2465 1098.7 2551.9 1074.1M2447.3 1099.1 2443 1119 2440.2 1124.6 2434.2 1130.6 2427.4 1134.4 2416 1130.3 2410.8 1125.9 2406 1117.7 2399.1 1096 2393.4 1088.6 2387 1087.8 2362.1 1093.6","rut":"M602 716 604 745 664 722 665.5 719.6 678.3 707.8 689.6 702.4 693.5 704.2 705 712.1 770.3 740 779 745.6 825.6 766.5 851 771.5 908 794 947 805.2 964 812.2 986 816.6 1024 817.1 1043.8 824.8 1075 827.2 1107 833.6 1126.2 839.8 1145 840.3 1161.8 846.8 1183 859.3 1197.2 861.8 1217 857.7 1258 841.8 1330 837.7 1351.1 828.2 1390 827.2 1423 816.2 1471.4 781.9 1488 774.3 1523 765.7 1568 760.5 1605 752.2 1641 750.2 1683.7 744.6 1792 697.5 1824 689.6 1853.8 685.8 1875 691 1884 688.9 1902.6 680.4 1914 678.5 2062 690.2 2093 699.3 2126 689.1 2179 661.2 2191.9 656.9 2216 656.6 2265 661.9 2293.8 667.6 2319 664.3 2351.6 649.6","pai":"M2351.6 649.6 2356.9 648.3 2363 651.2 2383 651.1 2402 653.9 2427.9 662.3 2430.9 667 2430.8 677.2 2424 681.8 2420.8 686.4 2418.7 691 2418.8 696.9 2421.5 702.7 2425.3 706.9 2443.4 716.3 2449.2 723.9 2449.5 728.5 2446.1 738 2436.8 755.4","tie":"M2436.8 755.4 2398.1 775.9 2394.4 779.1 2393.5 782 2401.7 803 2401 826 2404 842 2408.1 848.5 2424.6 868 2427.5 876.4 2429.3 891 2428.7 899 2420.1 937.7 2419.9 944.1 2422.5 953 2438.2 982 2447.4 1020 2448 1029 2443.8 1074 2445.5 1093 2447.4 1096.9 2451.2 1098.9 2458 1099.4 2468.6 1097.5"};
const tel=matchMedia('(max-width:900px) and (orientation:portrait)').matches,mini=tel||matchMedia('(max-height:480px)').matches;
const PT={plaza:[602,716],acc:[2364,652],hosp:[454,632],com:[507,800],col:[815,765],ni:[2466,1112],nc:[2449,1119],bg:[2534,1040]};
// vistas: centro x, centro y, ancho y alto que tienen que entrar
const V={todo:tel?[1530,850,2380,900]:[1420,850,2860,1180],loteo:tel?[2425,900,600,770]:[2375,880,700,760],ini:tel?[720,745,1000,700]:[860,745,1500,800]};
const css=document.createElement('style');css.textContent=`
#ll{position:fixed;inset:0;z-index:20;background:#1b1e20;color:#fff;display:none;font-family:Jost,system-ui,sans-serif}
#ll.ab{display:block;outline:0}
#ll svg.mp{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:hidden}
#ll .mz img{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;max-width:none;display:block;user-select:none}#ll .mz img.dl{-webkit-mask:linear-gradient(90deg,#0000,#000 14%,#000 86%,#0000),linear-gradient(#0000,#000 14%,#000 86%,#0000);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#0000,#000 14%,#000 86%,#0000),linear-gradient(#0000,#000 14%,#000 86%,#0000);mask-composite:intersect;opacity:0;transition:opacity .5s}
#ll .mz .so{position:absolute;inset:0;background:linear-gradient(180deg,#0f1412b8,#0f141200 210px),linear-gradient(0deg,#0f1412a8,#0f141200 170px);pointer-events:none}
#ll .mz{position:absolute;left:0;top:0;bottom:0;right:430px;overflow:hidden}
#ll .pn{position:absolute;right:0;top:0;bottom:0;width:430px;background:#17191B;overflow:auto;padding:30px 34px 28px;line-height:1.35}
#ll h2{font-weight:500;font-size:40px;line-height:1.02;letter-spacing:-.01em;margin:0 56px 0 0}#ll h2 span{display:block;color:var(--am)}
#ll h3{font-weight:600;font-size:18px;margin:26px 0 8px}
#ll p{margin:0;font-size:17px}
#ll .tr{display:grid;grid-template-columns:44px 1fr auto;gap:9px 14px;align-items:center;font-size:17px;margin-top:22px}
#ll .tr small{display:block;font-size:14px;color:#ffffffb0}#ll .tr svg{width:44px;height:10px;display:block}#ll .tr b,#ll dd b{font-weight:600}
#ll dl{margin:0;display:grid;grid-template-columns:1fr auto auto;font-size:17px}
#ll dl>*{margin:0;padding:8px 0;border-top:1px solid #ffffff1f}#ll dd{padding-left:20px!important;text-align:right;white-space:nowrap}#ll dl>:nth-child(-n+3){border-top:0}
#ll dd.t{color:#ffffffb8;min-width:74px}
#ll .go{display:inline-block;margin-top:26px;background:var(--am);color:var(--gr);font-weight:600;font-size:18px;text-decoration:none;padding:13px 22px;border-radius:6px}#ll .go:hover{background:#fff}
#ll .nt{font-size:13px;color:#ffffffa6;margin-top:18px}#ll .nt a{color:inherit}
#ll .x{position:absolute;z-index:3;right:20px;top:22px;width:48px;height:48px;border:0;border-radius:6px;background:#2b2f32;color:#fff;cursor:pointer;padding:13px}#ll .x:hover{background:var(--am);color:var(--gr)}
#ll .vi{position:absolute;z-index:2;left:var(--mg);bottom:26px;display:flex;gap:2px;border-radius:6px;overflow:hidden}
#ll .vi button{border:0;background:#17191B;color:#fff;font:500 17px Jost,sans-serif;padding:12px 18px;cursor:pointer}#ll .vi button[aria-pressed=true]{background:var(--am);color:var(--gr)}
#ll .km{position:absolute;z-index:2;left:var(--mg);top:26px;font-weight:500;font-size:clamp(44px,5vw,76px);line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}#ll .km small{display:block;font-weight:400;font-size:19px;letter-spacing:0;margin-top:8px}
#ll .e{text-shadow:0 1px 3px #000c,0 0 14px #0009;font-weight:500;position:absolute;left:0;top:0;white-space:nowrap;font-size:16px;line-height:1.2;transition:opacity .4s;pointer-events:none}
#ll .e>i{position:absolute;left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #17191b,0 2px 10px #0008}
#ll .e>span{position:absolute;left:14px;top:-10px}#ll .e.iz>span{left:auto;right:14px;text-align:right}#ll .e.ab>span{left:0;top:16px;transform:translateX(-50%);text-align:center}#ll .e.ar>span{left:0;top:auto;bottom:16px;transform:translateX(-50%);text-align:center}
#ll .e.g>span{font-size:22px;font-weight:500;top:-14px}#ll .e.g.ar>span{top:auto;bottom:18px}#ll .e.g>span small{font-size:16px;font-weight:400;display:block}
#ll .e.a>i{background:var(--am);width:16px;height:16px;left:-8px;top:-8px}
#ll .e.a>span{text-shadow:none;background:var(--am);color:var(--gr);border-radius:6px;padding:7px 12px 8px;top:-20px;left:20px;font-weight:500;font-size:18px}#ll .e.a.iz>span{left:auto;right:20px}#ll .e.a.ar>span{left:0;top:auto;bottom:20px}#ll .e.a.ab>span{left:0;top:20px}
#ll .e.r>span{left:0;top:0;transform:translate(-50%,-50%);color:#fff;font-size:15px}
#ll .e.pz>span{transform:translateX(-26%)!important}#ll .e.ci>span{font-size:26px!important;font-weight:500;color:#fff!important}#ll .e.w>span{color:#8fb6c8;font-style:italic}
#ll .e.of{opacity:0;visibility:hidden}#ll .pu{position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #17191b,0 0 22px 8px #ffec0f66;transition:opacity .4s;pointer-events:none}#ll .e.tx>span{transform:none;left:16px;top:-10px}#ll a.e{pointer-events:auto;color:#fff;text-decoration:none}#ll a.e>span{background:#17191B;border-radius:6px;padding:6px 12px 7px;top:-17px;left:18px;font-size:17px;text-shadow:none}#ll a.e.iz>span{left:auto;right:18px}#ll a.e:hover>span,#ll a.e:focus-visible>span{background:#fff;color:var(--gr)}#ll .km{text-shadow:0 2px 16px #0009;transition:opacity .4s}@media(max-width:900px) and (orientation:portrait),(max-height:480px){#ll.lo .km{opacity:0}}
.cl{white-space:nowrap;margin-left:auto;margin-right:10px;background:#17191bd9;color:#fff;border:0;font:600 18px Jost,sans-serif;padding:13px 24px;border-radius:6px;cursor:pointer;text-shadow:none}.cl:hover{background:#fff;color:var(--gr)}
@media(max-width:1200px){#ll .e.a.ar>span,#ll .e.a.ab>span{transform:translateX(-76%)}#ll .e.r:not(.ci),#ll .e.mm{display:none}}
@media(max-width:900px) and (orientation:portrait){#ll .mz{right:0;bottom:auto;height:46%}#ll .pn{left:0;right:0;width:auto;top:46%;padding:22px 20px calc(24px + env(safe-area-inset-bottom))}#ll h2{font-size:32px;margin:0}#ll .x{right:14px;top:calc(12px + env(safe-area-inset-top))}#ll .km{top:calc(16px + env(safe-area-inset-top));font-size:44px}#ll .km small{font-size:16px;margin-top:4px}#ll .vi{bottom:14px}#ll .vi button{font-size:15px;padding:9px 13px}#ll .e{font-size:13px}#ll .e.g>span{font-size:17px}#ll .e.g>span small{font-size:13px}#ll .e.a>span{text-shadow:none;font-size:15px;padding:5px 9px 6px}#ll .e.r:not(.ci),#ll .e.mm{display:none}#ll .e.ci>span{font-size:18px!important}#ll .e.a.ar>span,#ll .e.a.ab>span{transform:translateX(-74%)}#ll .e.a>i{width:13px;height:13px;left:-6.500px;top:-6.500px}}
@media(max-width:700px){.cl{margin:16px 0 0;font-size:17px;padding:12px 20px;display:block}}
@media(max-height:480px) and (orientation:landscape){#ll .mz{right:320px}#ll .pn{width:320px;padding:18px 22px}#ll h2{font-size:25px}#ll .km{font-size:34px;top:14px}#ll .km small{font-size:14px;margin-top:3px}#ll .x{top:12px;right:14px;width:42px;height:42px;padding:11px}#ll .vi{bottom:12px}#ll .vi button{font-size:14px;padding:9px 12px}#ll .e{font-size:13px}#ll .e.a>span{text-shadow:none;font-size:14px;padding:4px 9px 5px}#ll .e.r:not(.ci),#ll .e.mm{display:none}#ll .e.ci>span{font-size:17px!important}#ll .tr,#ll dl,#ll p{font-size:15px}}
`;document.head.append(css);
const L=document.createElement('div');L.id='ll';L.tabIndex=-1;L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','Cómo llegar al Loteo Alta Vista');
L.innerHTML=`<div class="mz"><img class="bs" alt="Vista satelital entre Coyhaique y el Loteo Alta Vista"><img class="dl" alt=""><svg class="mp" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path class="in" d="${M.inn}" stroke="#d9cdb6" stroke-opacity=".8" vector-effect="non-scaling-stroke"/>
<path class="so1" stroke="#0c0f0d" stroke-opacity=".5" vector-effect="non-scaling-stroke"/><path class="pv" stroke="#FFEC0F" vector-effect="non-scaling-stroke"/><path class="ti" stroke="#FFEC0F" vector-effect="non-scaling-stroke"/></g></svg><div class="so"></div>
<div class="et"></div><div class="km"><span>0,0</span> km<small>desde la Plaza de Armas de Coyhaique</small></div>
<div class="vi"><button type="button" data-v="todo" aria-pressed="true">Camino completo</button><button type="button" data-v="loteo" aria-pressed="false">Entrada al loteo</button></div></div>
<div class="pn"><h2>Cómo llegar<span>A 15 minutos de Coyhaique</span></h2>
<div class="tr"><svg viewBox="0 0 44 10"><path d="M3 5H41" stroke="#FFEC0F" stroke-width="6" stroke-linecap="round"/></svg><span>Camino pavimentado<small>Ruta 243-CH y primer tramo del loteo</small></span><b>7,3 km</b><svg viewBox="0 0 44 10"><path d="M4 5H42" stroke="#FFEC0F" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 9"/></svg><span>Camino de tierra<small>Dentro del loteo, hasta los lotes</small></span><b>1,4 km</b></div>
<h3>Acceso controlado</h3><p>Portón automático de apertura remota, con garita. Al llegar se hace un llamado y el portón se abre a distancia.</p>
<h3>Qué hay cerca, en auto</h3><dl><dt>Colegios</dt><dd><b>8 km</b></dd><dd class="t">13 min</dd><dt>Plaza de Armas</dt><dd><b>8,7 km</b></dd><dd class="t">15 min</dd><dt>Supermercados</dt><dd><b>9 km</b></dd><dd class="t">15 min</dd><dt>Hospital Regional</dt><dd><b>9 km</b></dd><dd class="t">16 min</dd><dt>Aeropuerto Balmaceda</dt><dd><b>65 km</b></dd><dd class="t">1 hora</dd></dl>
<h3>Si vienes de Santiago</h3><p>El vuelo directo a Balmaceda dura unas 2 horas y 20 minutos. Desde el aeropuerto hay cerca de una hora en auto hasta el loteo.</p>
<h3>Para salir el fin de semana</h3><p>La Reserva Nacional Coyhaique está a 5 km de la ciudad y el centro de esquí El Fraile, a 29 km.</p>
<a class="go" href="https://www.google.com/maps/dir/?api=1&destination=-45.56895,-71.99172" target="_blank" rel="noopener">Abrir la ruta en Google Maps</a>
<p class="nt">Distancias y tiempos aproximados, en auto y sin tránsito. Imagen satelital: <a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> de EOX (Copernicus Sentinel 2016 modificado), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Trazado de los caminos: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>.</p></div>
<button class="x" type="button" aria-label="Cerrar"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 3L19 19M19 3L3 19"/></svg></button>`;
document.body.append(L);
const q=s=>L.querySelector(s),sv=q('svg.mp'),et=q('.et'),mz=q('.mz'),bs=q('.bs'),dl=q('.dl'),pI=q('.in'),pS=q('.so1'),pV=q('.pv'),pT=q('.ti'),num=q('.km span');
// imagen: base x -1000..4480, y -660..2720; detalle x 1780..3160, y 300..1420
const B={x:-1000,y:-660,w:5480,h:3380,px:mini?2000:3600},DT={x:1780,y:300,w:1380,h:1120,px:1846};bs.width=B.px;bs.height=Math.round(B.px*B.h/B.w);dl.width=DT.px;dl.height=1499;
// etiquetas: [clase, x, y, texto, se ve en, posición, enlace]
const E=[['e pz',...PT.plaza,'Plaza de Armas','todo ini','ar'],['e r ci',1010,1010,'Coyhaique','todo'],['e mm',...PT.hosp,'Hospital Regional','todo','ar'],['e mm iz',...PT.com,'Supermercados','todo'],['e mm ab',...PT.col,'Colegios','todo'],
['e a',...PT.acc,'Portón de acceso','todo loteo','ar'],['e a',2466,1090,'Loteo Alta Vista','todo','ab'],['e r',1700,600,'Ruta 243-CH, camino a Coyhaique Alto','todo'],
['e r',2240,712,'Ruta 243-CH','loteo'],['e r tx',2466,700,'Camino interno pavimentado','loteo'],['e r tx',2446,968,'Camino de tierra','loteo'],['e',...PT.nc,'Nueva Coyhaique','loteo','iz','nueva-coyhaique/'],['e',...PT.ni,'Los Ñires','loteo','','los-nires/'],['e',...PT.bg,'Baguales','loteo','','baguales/']].map(([c,x,y,t,v,p,h])=>{const d=document.createElement(h?'a':'div');if(h)d.href=h;d.className=c+' '+(p||'');d.innerHTML=(/ r/.test(c)?'':'<i></i>')+`<span>${t}</span>`;et.append(d);return{d,x,y,v,g:c.includes(' a')&&y<700}});
const punta=document.createElement('div');punta.className='pu';et.append(punta);
let cam=null,vista='',raf,Kr=0;
function pon(){const w=mz.clientWidth,h=mz.clientHeight,s=w/cam[2],ox=w/2-cam[0]*s,oy=h/2-cam[1]*s,f=(g,o)=>g.style.transform=`translate(${(ox+o.x*s).toFixed(2)}px,${(oy+o.y*s).toFixed(2)}px) scale(${(s*o.w/o.px).toFixed(5)})`;f(bs,B);f(dl,DT);dl.style.opacity=s>.62?1:0;
 sv.setAttribute('viewBox',`${cam[0]-cam[2]/2} ${cam[1]-h/s/2} ${cam[2]} ${h/s}`);const k=Math.min(1,Math.max(0,(s-.35)/.9)),g=(mini?4:5.5)+k*(mini?2:3.5);pI.setAttribute('stroke-width',(k*3).toFixed(1));pI.style.opacity=k;pV.setAttribute('stroke-width',g);pS.setAttribute('stroke-width',g+5);pT.setAttribute('stroke-width',(g*.86).toFixed(1));pT.setAttribute('stroke-dasharray',`.1 ${(g*1.55).toFixed(1)}`);
 for(const e of E)e.d.style.transform=`translate(${(e.x*s+ox).toFixed(1)}px,${(e.y*s+oy).toFixed(1)}px)`;const p=en(Kr);punta.style.transform=`translate(${(p[0]*s+ox).toFixed(1)}px,${(p[1]*s+oy).toFixed(1)}px)`}
const enc=n=>{const [x,y,w,h]=V[n],a=mz.clientWidth/mz.clientHeight,W=Math.min(Math.max(w,h*a),3340*a,5400),H=W/a;return[Math.min(Math.max(W<w?1520:x,-990+W/2),4470-W/2),Math.min(Math.max(y,-645+H/2),2705-H/2),W]};
const ver=n=>{vista=n;L.classList.toggle('lo',n==='loteo');for(const b of L.querySelectorAll('.vi button'))b.setAttribute('aria-pressed',b.dataset.v===n);for(const e of E)e.d.classList.toggle('of',!e.v.includes(n)||(e.g&&Kr<.755))};
// recorrido: puntos de los tres tramos, medidos en km
const pz=d=>d.match(/-?[\d.]+/g).map(Number).reduce((a,v,i)=>(i%2?a[a.length-1].push(v):a.push([v]),a),[]),T=[pz(M.rut),pz(M.pai),pz(M.tie)],Q=[];let ac=0;T.forEach((t,j)=>t.forEach((p,i)=>{if(i){ac+=Math.hypot(p[0]-t[i-1][0],p[1]-t[i-1][1])}else if(j)return;Q.push([p[0],p[1],ac,j])}));for(const p of Q)p[2]/=ac;
const iPav=Q.findLastIndex(p=>p[3]<2);
function en(k){k=Math.min(1,Math.max(0,k));let i=1;while(i<Q.length-1&&Q[i][2]<k)i++;const a=Q[i-1],b=Q[i],t=(k-a[2])/((b[2]-a[2])||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function ruta(k){Kr=k;const p=en(k),n=Q.filter(o=>o[2]<k),c=l=>l.length?'M'+l.map(o=>o[0].toFixed(1)+' '+o[1].toFixed(1)).join(' '):'M0 0',fin=[p[0],p[1]];const pa=n.filter((o,i)=>i<=iPav),ti=n.filter((o,i)=>i>=iPav);
 pV.setAttribute('d',c(ti.length?pa:[...pa,fin]));pT.setAttribute('d',ti.length?c([...ti,fin]):'M0 0');pS.setAttribute('d',c([...n,fin]));num.textContent=(k*8.7).toFixed(1).replace('.',',');punta.style.opacity=k<1?1:0}
const ea=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,es=t=>t*t*(3-2*t),mez=(a,b,k)=>{const W=Math.exp(Math.log(a[2])+(Math.log(b[2])-Math.log(a[2]))*k),z=Math.abs(b[2]-a[2])<1?k:(W-a[2])/(b[2]-a[2]);return[a[0]+(b[0]-a[0])*z,a[1]+(b[1]-a[1])*z,W]};
function ir(n,ms){cancelAnimationFrame(raf);ruta(1);ver(n);const a=cam.slice(),b=enc(n),t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/ms);cam=mez(a,b,ea(k));pon();if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
// película de entrada: sale de la plaza, sigue la ruta, pasa el portón y termina en los lotes
function peli(){const a=enc('ini'),lo=enc('loteo'),t0=performance.now(),A=5200,P=2600,H=1500,kp=.757;let paso=0;const f=t=>{if(!L.classList.contains('ab'))return;const d=t-t0-600;
 if(d<0){raf=requestAnimationFrame(f);return}
 if(d<A){const u=d/A,k=es(u)*kp;ruta(k);const p=en(k),z=es(Math.min(1,u*1.6)),m=[p[0],p[1]+30,a[2]*.86];cam=mez(a,m,z);const w=es(Math.max(0,(u-.72)/.28));cam=mez(cam,lo,w*.55);cam[0]=cam[0];pon()}
 else if(d<A+P){if(!paso){paso=1;f.c=cam.slice();Kr=kp;ver('loteo')}const u=(d-A)/P;ruta(kp+(1-kp)*es(u));cam=mez(f.c,lo,es(Math.min(1,u*1.4)));pon();if(paso<2&&Kr>.758){paso=2;ver('loteo')}}
 else if(d<A+P+H){if(paso<3){paso=3;ruta(1);ver('loteo');pon()}}
 else{ir('todo',2200);return}
 raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function abrir(){if(!bs.src){bs.src=`m/sat_${mini?'m':'h'}.webp?v=1`;dl.src='m/sat_l.webp?v=2'}L.classList.add('ab');document.documentElement.classList.add('llg');L.focus({preventScroll:true});cancelAnimationFrame(raf);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){cam=enc('todo');ruta(1);ver('todo');pon();return}
 cam=enc('ini');ruta(0);ver('ini');pon();(bs.complete?Promise.resolve():new Promise(r=>{bs.onload=r;setTimeout(r,4000)})).then(()=>{if(vista==='ini')peli()})}
function cerrar(){cancelAnimationFrame(raf);L.classList.remove('ab');document.documentElement.classList.remove('llg');if(location.hash==='#como-llegar')history.replaceState(null,'',location.pathname);bt.focus({preventScroll:true})}
const bt=document.createElement('button');bt.type='button';bt.className='cl';bt.textContent='Cómo llegar';bt.onclick=abrir;if(innerWidth<=700)document.querySelector('.tit').append(bt);else document.querySelector('header .wa').before(bt);
q('.x').onclick=cerrar;for(const b of L.querySelectorAll('.vi button'))b.onclick=()=>ir(b.dataset.v,1500);
addEventListener('keydown',e=>{if(!L.classList.contains('ab'))return;if(e.key==='Escape')cerrar();if(e.key==='Tab'){const f=[...L.querySelectorAll('button,a')].filter(o=>!o.classList.contains('of')),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
addEventListener('resize',()=>{if(L.classList.contains('ab')&&(vista==='todo'||vista==='loteo')){cam=enc(vista);pon()}});
window.abrirLlegar=abrir;if(location.hash==='#como-llegar'){window.LLEGAR=1;abrir()}
})();
