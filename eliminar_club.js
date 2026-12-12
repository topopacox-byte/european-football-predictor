(function () {
'use strict';
const KEY='efp_local_v1';
const OFFICIAL=[
'Athletic Club','Atlético de Madrid','CA Osasuna','Celta','Deportivo Alavés','Elche CF','FC Barcelona','Getafe CF','Levante UD','Málaga CF','R. Racing Club','Rayo Vallecano','RC Deportivo','RCD Espanyol de Barcelona','Real Betis','Real Madrid','Real Sociedad','Sevilla FC','Valencia CF','Villarreal CF','UD Almería','CD Castellón','Granada CF','SD Eibar','RCD Mallorca','Girona FC','Burgos CF','Córdoba CF','UD Las Palmas','Real Sporting','Real Valladolid CF','Real Oviedo','CE Sabadell','CD Eldense','CD Tenerife','CD Leganés','Albacete BP','R. Sociedad B','Celta Fortuna','Cádiz CF','FC Andorra','AD Ceuta FC',
'AD Mérida','Arenas Club',"Athletic Club 'B'",'Barakaldo CF','CD Coria','CD Extremadura','CD Lugo','CD Mirandés','CP Cacereño','CyD Leonesa','Pontevedra CF','Racing Club Ferrol','RC Deportivo Fabril','Real Avilés Industrial','Real Unión Club','SD Ponferradina','UD Logroñés','UD Ourense','Unionistas de Salamanca CF','Zamora CF','AD Alcorcón','Águilas FC','Algeciras CF','Antequera CCF','Atlético Madrileño','CD Teruel','CE Europa','CF Rayo Majadahonda','FC Cartagena','Gimnàstic de Tarragona','Hércules de Alicante CF','Juventud de Torremolinos CF','Real Jaén CF','Real Madrid Castilla','Real Murcia CF','Real Zaragoza','SD Huesca','UD Ibiza','UE Sant Andreu',"Villarreal CF 'B'",
'Manchester City','Liverpool','Arsenal','Manchester United','Bayern Múnich','Borussia Dortmund','Bayer Leverkusen','Paris Saint-Germain','Olympique de Marseille','Inter de Milán','AC Milan','Juventus','Napoli','Benfica','Sporting CP','Ajax','PSV Eindhoven','Celtic','Club Brugge','Galatasaray','Shakhtar Donetsk'
];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const protectedNames=new Set(OFFICIAL.map(norm));
function dbRead(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');return d&&Array.isArray(d.clubs)?d:null;}catch(e){return null;}}
function install(){
 const section=document.getElementById('spanish');
 if(!section||document.getElementById('manualDeleteCard'))return;
 const addCard=[...section.querySelectorAll('.card')].find(x=>x.querySelector('h2')&&x.querySelector('h2').textContent.includes('Añadir club'));
 if(!addCard)return;
 const card=document.createElement('div');card.className='card';card.id='manualDeleteCard';
 const h=document.createElement('h2');h.textContent='Eliminar club añadido manualmente';
 const l=document.createElement('label');l.htmlFor='manualDeleteSelect';l.textContent='Selecciona el club que quieres quitar';
 const s=document.createElement('select');s.id='manualDeleteSelect';
 const b=document.createElement('button');b.type='button';b.className='primary';b.textContent='Eliminar club seleccionado';
 const p=document.createElement('p');p.className='help';p.textContent='Los equipos del catálogo precargado están protegidos. Si el club tiene resultados o pronósticos, aparecerá un aviso y se conservará su historial.';
 card.append(h,l,s,b,p);addCard.insertAdjacentElement('afterend',card);
 function refresh(){
  const d=dbRead();if(!d)return 0;const old=s.value;
  const list=d.clubs.filter(c=>!protectedNames.has(norm(c.name))).sort((a,z)=>String(a.name).localeCompare(String(z.name),'es'));
  s.replaceChildren();const o=document.createElement('option');o.value='';o.textContent=list.length?'Selecciona un club añadido manualmente':'No hay clubes manuales para eliminar';s.appendChild(o);
  list.forEach(c=>{const x=document.createElement('option');x.value=c.name;x.textContent=c.name;s.appendChild(x);});
  if(list.some(c=>c.name===old))s.value=old;b.disabled=!list.length;return list.length;
 }
 refresh();
 const add=document.getElementById('addClub');if(add)add.addEventListener('click',()=>setTimeout(refresh,0));
 b.addEventListener('click',()=>{
  const name=s.value;if(!name){alert('Selecciona primero un club.');return;}
  const d=dbRead();if(!d){alert('No se han podido leer los datos. No se ha borrado nada.');return;}
  if(protectedNames.has(norm(name))){alert('Este equipo pertenece al catálogo y está protegido.');refresh();return;}
  const club=d.clubs.find(c=>c.name===name);if(!club){alert('No se encuentra el club. No se ha borrado nada.');refresh();return;}
  const matches=(d.matches||[]).filter(m=>m.home===name||m.away===name).length;
  const forecasts=(d.forecasts||[]).filter(f=>f.home===name||f.away===name).length;
  let msg='¿Seguro que quieres eliminar "'+name+'" de la lista de clubes?';
  if(matches||forecasts)msg+='\n\nTiene '+matches+' resultado(s) y '+forecasts+' pronóstico(s). Se quitará de la lista, pero los registros históricos se conservarán.';
  if(!confirm(msg))return;
  d.clubs=d.clubs.filter(c=>c.name!==name);
  try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){alert('No se pudieron guardar los cambios. No se ha borrado nada.');return;}
  alert('Club eliminado de la lista. El historial se ha conservado.');location.reload();
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
document.addEventListener('click',e=>{if(e.target&&e.target.matches('.tab[data-view="spanish"]'))setTimeout(install,50);});
})();