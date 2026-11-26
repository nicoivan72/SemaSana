/* SemaSana · lógica de la app */
(function(){
// Platos: [nombre, min, €/ración, dificultad, colores del plato, ingredientes [nombre, cantidad, sección, €], pasos]
const P = {
  bol:["Bol de garbanzos y aguacate",15,2.40,"Fácil",[["#81C784",40,42,14],["#66BB6A",58,40,12],["#FF7043",60,58,8],["#E8C98E",42,60,6]],
    [["Garbanzos cocidos","200 g","Despensa",0.90],["Aguacate","1 ud.","Frutas y verduras",0.80],["Tomates cherry","100 g","Frutas y verduras",0.60],["Espinacas","1 puñado","Frutas y verduras",0.40]],
    ["Escurre y enjuaga los garbanzos.","Corta el aguacate y los tomates.","Mezcla todo con las espinacas y aliña con aceite, limón y sal."]],
  pasta:["Pasta integral con verduras",20,1.90,"Fácil",[["#F5DEB3",50,50,18],["#FF8A65",44,44,7],["#81C784",60,58,8]],
    [["Pasta integral","90 g","Despensa",0.30],["Calabacín","1/2 ud.","Frutas y verduras",0.45],["Pimiento rojo","1/2 ud.","Frutas y verduras",0.50],["Tomate triturado","150 g","Despensa",0.35]],
    ["Cuece la pasta según el paquete.","Saltea el calabacín y el pimiento en dados 6 minutos.","Añade el tomate, mezcla con la pasta y sirve."]],
  pollo:["Pollo al limón con arroz",25,2.80,"Media",[["#FFE082",44,46,13],["#F5F5F5",60,56,11],["#81C784",58,38,6]],
    [["Pechuga de pollo","150 g","Carne y pescado",1.60],["Arroz","70 g","Despensa",0.15],["Limón","1/2 ud.","Frutas y verduras",0.20],["Brócoli","100 g","Frutas y verduras",0.45]],
    ["Pon el arroz a cocer 15 minutos.","Dora el pollo en tiras con sal y pimienta.","Añade el zumo de limón y el brócoli al vapor y sirve con el arroz."]],
  tortilla:["Tortilla de espinacas y queso",12,1.30,"Fácil",[["#FFE082",50,50,17],["#66BB6A",42,44,5],["#66BB6A",56,42,4],["#FFF59D",58,56,5]],
    [["Huevos","2 ud.","Lácteos y huevos",0.50],["Espinacas","1 puñado","Frutas y verduras",0.40],["Queso fresco","40 g","Lácteos y huevos",0.40]],
    ["Bate los huevos con sal.","Saltea las espinacas un minuto.","Añade los huevos y el queso y cuaja a fuego medio."]],
  salmon:["Salmón al horno con patata",25,3.60,"Fácil",[["#FF8A65",50,46,14],["#FFE082",42,60,8],["#AED581",60,60,6]],
    [["Lomo de salmón","150 g","Carne y pescado",2.90],["Patata","1 ud.","Frutas y verduras",0.25],["Judías verdes","100 g","Frutas y verduras",0.40]],
    ["Hornea la patata en rodajas 10 minutos a 200 °C.","Añade el salmón y las judías y hornea 12 minutos más.","Sirve con un chorrito de aceite."]],
  lentejas:["Lentejas rápidas con verduras",20,1.20,"Fácil",[["#A1887F",46,48,15],["#FF8A65",60,58,7],["#81C784",58,38,6]],
    [["Lentejas cocidas","250 g","Despensa",0.85],["Zanahoria","1 ud.","Frutas y verduras",0.15],["Cebolla","1/2 ud.","Frutas y verduras",0.15]],
    ["Pica la cebolla y la zanahoria y sofríe 5 minutos.","Añade las lentejas escurridas y un vaso de agua.","Cocina 10 minutos con pimentón y sal."]],
  wok:["Wok de tofu y verduras",15,2.10,"Fácil",[["#FFF3E0",46,46,12],["#81C784",60,52,10],["#FF7043",44,60,6],["#FFE082",58,38,6]],
    [["Tofu firme","125 g","Lácteos y huevos",1.10],["Pimiento verde","1/2 ud.","Frutas y verduras",0.35],["Zanahoria","1 ud.","Frutas y verduras",0.15],["Salsa de soja","1 cda.","Despensa",0.10]],
    ["Corta el tofu en dados y dóralo.","Saltea las verduras en tiras a fuego fuerte.","Junta todo con la soja y sirve."]],
  ensalada:["Ensalada de quinoa y atún",15,2.30,"Fácil",[["#FFF8E1",48,50,16],["#B0BEC5",58,42,7],["#81C784",42,40,7],["#FF7043",58,60,5]],
    [["Quinoa","60 g","Despensa",0.45],["Atún en lata","1 lata","Despensa",0.95],["Pepino","1/2 ud.","Frutas y verduras",0.30],["Tomate","1 ud.","Frutas y verduras",0.35]],
    ["Cuece la quinoa 12 minutos y enfríala.","Pica el pepino y el tomate.","Mezcla con el atún y aliña."]],
  crema:["Crema de calabaza y pan",20,1.40,"Fácil",[["#FFB74D",50,50,20],["#FFF8E1",50,50,6]],
    [["Calabaza","300 g","Frutas y verduras",0.75],["Cebolla","1/2 ud.","Frutas y verduras",0.15],["Pan integral","2 rebanadas","Panadería",0.40]],
    ["Cuece la calabaza y la cebolla 15 minutos.","Tritura con un poco del caldo.","Sirve con el pan tostado."]],
  pizza:["Pizza casera de verduras",20,2.20,"Fácil",[["#FFCC80",50,50,20],["#EF5350",40,44,5],["#81C784",58,52,5],["#FFF59D",48,60,5]],
    [["Base de pizza integral","1 ud.","Panadería",0.90],["Tomate triturado","80 g","Despensa",0.20],["Champiñones","100 g","Frutas y verduras",0.55],["Mozzarella","60 g","Lácteos y huevos",0.55]],
    ["Unta la base con tomate.","Añade los champiñones y la mozzarella.","Hornea 12 minutos a 220 °C."]]
};
const SEM = [
  ["Lunes","L","1 feb",["bol","tortilla"]],["Martes","M","2 feb",["pasta","lentejas"]],["Miércoles","X","3 feb",["pollo","crema"]],
  ["Jueves","J","4 feb",["ensalada","wok"]],["Viernes","V","5 feb",["salmon","tortilla"]],["Sábado","S","6 feb",["lentejas","pizza"]],["Domingo","D","7 feb",["pollo","bol"]]];
const RESERVA = ["wok","ensalada","crema","pasta"];
let dia = 0, receta = ["bol",0], cambios = 1, plan = "anual";
const $ = s => document.querySelector(s);
const eur = n => n.toFixed(2).replace('.',',') + ' €';
function plato(c){return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="53" r="46" fill="#000" opacity=".06"/><circle cx="50" cy="50" r="46" fill="#fff"/><circle cx="50" cy="50" r="36" fill="#F3EFE6"/>${c.map(i=>`<circle cx="${i[1]}" cy="${i[2]}" r="${i[3]}" fill="${i[0]}"/>`).join('')}</svg>`;}
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2600);}


// ===== Cuentas con Supabase: registro, inicio de sesión y recuperación de contraseña =====
const CFG = window.SEMASANA_CONFIG || {};
const HASH_INICIAL = location.hash; // se lee antes de que Supabase limpie el enlace del correo
const configurado = !!(window.supabase && CFG.supabaseUrl && CFG.supabaseKey && !/TU-PROYECTO|PEGA-AQUI/.test(CFG.supabaseUrl + CFG.supabaseKey));
const sb = configurado ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, {auth:{flowType:'implicit', detectSessionInUrl:true, persistSession:true, autoRefreshToken:true}}) : null;
const URL_APP = location.origin + location.pathname;
let sesion = null, perfil = null, modoRecuperacion = false;
const fallos = {};

function usuarioActual(){
  if(!sesion) return null;
  const m = sesion.user.user_metadata || {};
  return {id:sesion.user.id, email:sesion.user.email, nombre:(perfil && perfil.nombre) || m.nombre || ''};
}
const nombreCorto = () => { const u = usuarioActual(); return u && u.nombre ? u.nombre.split(' ')[0] : ''; };

async function cargarPerfil(){
  if(!sesion){ perfil = null; return; }
  const {data, error} = await sb.from('profiles').select('nombre,gustos_hechos,preferencias').eq('id', sesion.user.id).maybeSingle();
  if(error){ console.warn('No se pudo leer el perfil', error); perfil = null; return; }
  if(!data){ // por si el perfil no se creó al registrarse
    const nombre = (sesion.user.user_metadata || {}).nombre || '';
    const r = await sb.from('profiles').upsert({id: sesion.user.id, nombre}).select('nombre,gustos_hechos,preferencias').maybeSingle();
    perfil = r.data || {nombre, gustos_hechos:false, preferencias:{}};
  } else perfil = data;
  if(perfil.preferencias) aplicarGustos(perfil.preferencias);
}

// --- utilidades de formulario ---
function error(id,t){const i=$('#'+id),e=$('#'+id+'-err'); if(e) e.textContent=t; if(i) i.setAttribute('aria-invalid',t?'true':'false');}
function ocupado(btn,si,texto){ if(!btn.dataset.txt) btn.dataset.txt=btn.textContent; btn.disabled=si; btn.textContent=si?texto:btn.dataset.txt; }
['reg-nom','reg-id','reg-pw','reg-pw2','reg-legal','acc-id','acc-pw','nv-pw','nv-pw2'].forEach(id=>$('#'+id).addEventListener('input',()=>error(id,'')));
$('#acc-id').addEventListener('input',()=>{$('#recup').hidden=true;});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver]'); if(!b) return; const i=$('#'+b.dataset.ver); const ver=i.type==='password'; i.type=ver?'text':'password'; b.textContent=ver?'Ocultar':'Mostrar'; b.setAttribute('aria-label',ver?'Ocultar contraseña':'Mostrar contraseña');});
function ocultarClaves(){document.querySelectorAll('[data-ver]').forEach(b=>{$('#'+b.dataset.ver).type='password';b.textContent='Mostrar';b.setAttribute('aria-label','Mostrar contraseña');});}
function validarCorreo(v){
  const c=v.trim().toLowerCase();
  if(!c) return ['','Escribe tu correo de Gmail.'];
  if(!/^[a-z0-9._%+-]+@gmail\.com$/.test(c)) return ['','Debe ser un correo de Gmail, por ejemplo tunombre@gmail.com.'];
  return [c,''];
}
function errClave(pw){
  if(pw.length<8) return 'La contraseña debe tener al menos 8 caracteres.';
  if(!/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(pw)||!/\d/.test(pw)) return 'Incluye al menos una letra y un número.';
  return '';
}
function checkClaves(a,b){
  const pw=$('#'+a).value, e1=errClave(pw), e2=!e1&&pw!==$('#'+b).value?'Las contraseñas no coinciden.':'';
  error(a,e1); error(b,e2); return e1?a:(e2?b:'');
}
const oculto = c => c.replace(/^(.{2}).*(@.*)$/,(m,a,b)=>a+'•••'+b);
function errorServidor(err){
  const m=(err && (err.code||'')+' '+(err.message||'')).toLowerCase();
  if(err && err.status===429 || /rate limit|too many/.test(m)) return 'Has hecho demasiados intentos seguidos. Espera unos minutos y vuelve a probar.';
  if(/failed to fetch|network/.test(m)) return 'No hay conexión con el servidor. Revisa tu internet y vuelve a intentarlo.';
  if(/weak_password|password should/.test(m)) return 'Esa contraseña es demasiado débil. Prueba con otra más larga.';
  return 'Algo ha fallado. Vuelve a intentarlo en un momento.';
}
function prepararAcceso(correo,titulo,texto){
  $('#acc-id').value=correo||''; $('#acc-pw').value=''; error('acc-id',''); error('acc-pw','');
  $('#acc-tit').textContent=titulo||'Inicia sesión';
  $('#acc-sub').textContent=texto||'Entra con tu correo de Gmail y tu contraseña.';
}

// --- Registro ---
$('#f-registro').addEventListener('submit',async e=>{
  e.preventDefault();
  const nom=$('#reg-nom').value.trim().replace(/\s+/g,' ');
  const [correo,errC]=validarCorreo($('#reg-id').value);
  error('reg-nom', nom.length<2?'Escribe tu nombre.':'');
  error('reg-id', errC);
  const malPw=checkClaves('reg-pw','reg-pw2');
  const legal=$('#reg-legal').checked; error('reg-legal', legal?'':'Tienes que aceptar la política de privacidad y el aviso legal.');
  const primero = nom.length<2?'reg-nom':(errC?'reg-id':(malPw||(!legal?'reg-legal':'')));
  if(primero){$('#'+primero).focus();return;}
  const btn=$('#reg-btn'); ocupado(btn,true,'Creando tu cuenta…');
  const {data,error:err}=await sb.auth.signUp({email:correo,password:$('#reg-pw').value,options:{data:{nombre:nom,acepta_legal:new Date().toISOString()},emailRedirectTo:URL_APP}});
  ocupado(btn,false);
  if(err){
    if(/already|registered|exists/i.test(err.message||'')) error('reg-id','Este correo ya tiene una cuenta. Inicia sesión.');
    else error('reg-id',errorServidor(err));
    return;
  }
  // Con la confirmación de correo activada, Supabase no da error si el correo ya existía: lo detectamos así
  if(data.user && Array.isArray(data.user.identities) && data.user.identities.length===0){ error('reg-id','Este correo ya tiene una cuenta. Inicia sesión.'); return; }
  $('#f-registro').reset(); ocultarClaves();
  if(data.session){ await sb.auth.signOut(); sesion=null; perfil=null; }
  // Acto seguido: iniciar sesión con los datos recién guardados
  if(data.session) prepararAcceso(correo,`¡Cuenta creada, ${nom.split(' ')[0]}!`,'Hemos guardado tus datos. Escribe tu contraseña para iniciar sesión.');
  else prepararAcceso(correo,`¡Casi está, ${nom.split(' ')[0]}!`,`Te hemos enviado un correo a ${oculto(correo)}. Pulsa el enlace para confirmar tu cuenta y después inicia sesión aquí.`);
  $('#recup').hidden=true;
  ir('acceso'); setTimeout(()=>$('#acc-pw').focus(),50);
});

// --- Inicio de sesión: 2 intentos y, si falla otra vez, correo de recuperación ---
$('#f-acceso').addEventListener('submit',async e=>{
  e.preventDefault();
  const [correo,errC]=validarCorreo($('#acc-id').value);
  if(errC){error('acc-id',errC);$('#acc-id').focus();return;}
  const pw=$('#acc-pw').value;
  if(!pw){error('acc-pw','Escribe tu contraseña.');$('#acc-pw').focus();return;}
  const btn=$('#acc-btn'); ocupado(btn,true,'Entrando…');
  const {data,error:err}=await sb.auth.signInWithPassword({email:correo,password:pw});
  if(err){
    ocupado(btn,false);
    const m=((err.code||'')+' '+(err.message||'')).toLowerCase();
    if(/not_confirmed|not confirmed/.test(m)){
      error('acc-pw','Todavía no has confirmado tu correo. Busca el mensaje de SemaSana (mira también en Spam).');
      mostrarRecup('confirmar',correo); return;
    }
    if(/invalid_credentials|invalid login/.test(m)){
      fallos[correo]=(fallos[correo]||0)+1; $('#acc-pw').value='';
      if(fallos[correo]===1){ error('acc-pw','Correo o contraseña incorrectos. Vuelve a intentarlo.'); $('#acc-pw').focus(); }
      else { error('acc-pw','La contraseña sigue siendo incorrecta.'); await enviarRecuperacion(correo); }
      return;
    }
    error('acc-pw',errorServidor(err)); return;
  }
  delete fallos[correo];
  sesion=data.session; await cargarPerfil(); ocupado(btn,false);
  $('#f-acceso').reset(); ocultarClaves(); $('#recup').hidden=true; prepararAcceso();
  toast(`¡Hola, ${nombreCorto()}! Has iniciado sesión.`);
  ir(perfil && perfil.gustos_hechos ? 'menu' : 'gustos');
});

let recupCorreo='', recupTipo='';
function mostrarRecup(tipo,correo){
  recupTipo=tipo; recupCorreo=correo;
  if(tipo==='confirmar'){
    $('#recup-tit').innerHTML='<b>Confirma tu correo para entrar.</b>';
    $('#recup-txt').textContent=`Si no te llegó el correo de confirmación a ${oculto(correo)}, te lo volvemos a enviar.`;
    $('#recup-reenviar').textContent='Reenviar correo de confirmación';
  } else {
    $('#recup-tit').innerHTML='<b>Has fallado la contraseña dos veces.</b>';
    $('#recup-txt').textContent=`Si ${oculto(correo)} tiene una cuenta en SemaSana, le hemos enviado un correo con un enlace para crear una contraseña nueva. Caduca en 1 hora. Mira también en Spam.`;
    $('#recup-reenviar').textContent='Reenviar el correo';
  }
  $('#recup').hidden=false;
}
async function enviarRecuperacion(correo){
  const {error:err}=await sb.auth.resetPasswordForEmail(correo,{redirectTo:URL_APP});
  if(err && (err.status===429 || /rate/i.test(err.message||''))){ mostrarRecup('recuperar',correo); $('#recup-txt').textContent='Ya te hemos enviado un correo hace poco. Espera unos minutos antes de pedir otro y revisa también la carpeta de Spam.'; return; }
  if(err){ error('acc-pw',errorServidor(err)); return; }
  mostrarRecup('recuperar',correo);
}
$('#recup-reenviar').addEventListener('click',async()=>{
  const b=$('#recup-reenviar'); ocupado(b,true,'Enviando…');
  if(recupTipo==='confirmar'){
    const {error:err}=await sb.auth.resend({type:'signup',email:recupCorreo,options:{emailRedirectTo:URL_APP}});
    ocupado(b,false); toast(err?errorServidor(err):'Correo de confirmación reenviado.');
  } else { await enviarRecuperacion(recupCorreo); ocupado(b,false); toast('Te hemos reenviado el correo de recuperación.'); }
});

// --- Nueva contraseña (al abrir el enlace del correo) ---
$('#f-nueva').addEventListener('submit',async e=>{
  e.preventDefault();
  const mal=checkClaves('nv-pw','nv-pw2'); if(mal){$('#'+mal).focus();return;}
  if(!sesion){ toast('El enlace ha caducado. Pide otro desde Iniciar sesión.'); modoRecuperacion=false; ir('acceso'); return; }
  const btn=$('#nv-btn'); ocupado(btn,true,'Guardando…');
  const {error:err}=await sb.auth.updateUser({password:$('#nv-pw').value});
  ocupado(btn,false);
  if(err){ error('nv-pw', /same|different/i.test(err.message||'')?'La nueva contraseña tiene que ser distinta de la anterior.':errorServidor(err)); return; }
  const correo=sesion.user.email;
  modoRecuperacion=false; await sb.auth.signOut(); sesion=null; perfil=null; delete fallos[correo];
  $('#f-nueva').reset(); ocultarClaves(); $('#recup').hidden=true;
  prepararAcceso(correo,'Contraseña cambiada','Ya puedes iniciar sesión con tu contraseña nueva.');
  ir('acceso'); setTimeout(()=>$('#acc-pw').focus(),50);
});

$('#salir').addEventListener('click',async()=>{ if(sb) await sb.auth.signOut(); sesion=null; perfil=null; toast('Has cerrado sesión.'); ir('inicio'); });

// --- Gustos: se guardan en el perfil ---
function leerGustos(){
  return {grupos:[...document.querySelectorAll('#p-gustos .chips')].map(g=>[...g.querySelectorAll('.chip[aria-pressed="true"]')].map(c=>c.textContent.trim())),
    tiempo:+$('#tiempo').value, presu:+$('#presu').value};
}
function aplicarGustos(p){
  if(!p || !Array.isArray(p.grupos)) return;
  document.querySelectorAll('#p-gustos .chips').forEach((g,i)=>{const sel=p.grupos[i]||[]; g.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',sel.includes(c.textContent.trim())));});
  if(p.tiempo){$('#tiempo').value=p.tiempo;$('#tiempo-v').textContent=p.tiempo+' min';}
  if(p.presu){$('#presu').value=p.presu;$('#presu-v').textContent=p.presu+' €';}
}
async function guardarGustos(){
  if(!sesion) return;
  const preferencias=leerGustos();
  const {error:err}=await sb.from('profiles').upsert({id:sesion.user.id,nombre:usuarioActual().nombre,gustos_hechos:true,preferencias,updated_at:new Date().toISOString()});
  if(err){ console.warn(err); toast('No hemos podido guardar tus gustos. Revisa tu conexión.'); return; }
  perfil=Object.assign(perfil||{},{gustos_hechos:true,preferencias});
}

const PANT=['inicio','registro','acceso','nueva','config','gustos','menu','receta','lista','premium'], LIBRES=['inicio','registro','acceso','nueva','config'];
function ir(n){
  if(!sb) n='config';
  else {
    if(!PANT.includes(n) || n==='config') n='inicio';
    if(modoRecuperacion) n='nueva'; else if(n==='nueva') n='acceso';
    if(!LIBRES.includes(n) && !usuarioActual()){ if(n!=='inicio') toast('Inicia sesión o regístrate para entrar en la app.'); n='acceso'; }
    if((n==='registro'||n==='acceso') && usuarioActual()) n = perfil && perfil.gustos_hechos ? 'menu' : 'gustos';
  }
  document.querySelectorAll('.pantalla').forEach(s=>s.hidden = s.dataset.pant!==n);
  $('#tabs').hidden = LIBRES.includes(n);
  document.querySelectorAll('.tab').forEach(t=>{ if(t.dataset.ir===n) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current'); });
  if(n==='menu'){ $('#hola').textContent='Hola, '+nombreCorto(); pintarMenu(); }
  if(n==='receta') pintarReceta();
  if(n==='lista') pintarLista();
  const p=document.getElementById('p-'+n); if(p) p.scrollTop=0;
  if(location.hash.slice(1)!==n) history.replaceState(null,'','#'+n);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]'); if(b){e.preventDefault(); ir(b.dataset.ir);}});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1); if(!h.includes('=')) ir(h);});

// Gustos
document.querySelectorAll('.chips').forEach(g=>g.addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c) return;
  if(g.hasAttribute('data-unico')) g.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed', x===c));
  else c.setAttribute('aria-pressed', c.getAttribute('aria-pressed')!=='true');
  if(c.classList.contains('prem') && c.getAttribute('aria-pressed')==='true') toast('Opción Premium: gratis mientras dure la beta.');
}));
[['tiempo',' min'],['presu',' €']].forEach(([id,u])=>{const i=$('#'+id),o=$('#'+id+'-v');i.addEventListener('input',()=>o.textContent=i.value+u);});
$('#generar').addEventListener('click',()=>{const c=$('#cargando');c.hidden=false;setTimeout(async()=>{await guardarGustos();c.hidden=true;ir('menu');toast('¡Listo! Tu menú de la semana está preparado.');},1500);});

// Menú
function pintarMenu(){
  $('#dias').innerHTML = SEM.map((d,i)=>`<button class="dia" aria-pressed="${i===dia}" data-d="${i}" aria-label="${d[0]}">${d[1]}<small>${d[2].split(' ')[0]}</small></button>`).join('');
  const d=SEM[dia];
  $('#comidas').innerHTML = `<span class="etq">${d[0]} ${d[2]}</span>` + d[3].map((k,j)=>{const p=P[k];return `<button class="plato" data-k="${k}" data-j="${j}">${plato(p[4])}<span class="info"><span class="etq">${j?'Cena':'Comida'}</span><strong>${p[0]}</strong><span class="meta"><span>${p[1]} min</span><span>${eur(p[2])}</span><span>${p[3]}</span></span></span><span class="flecha" aria-hidden="true">›</span></button>`;}).join('');
  $('#cambios').textContent=cambios;
}
$('#dias').addEventListener('click',e=>{const b=e.target.closest('.dia'); if(b){dia=+b.dataset.d; pintarMenu();}});
$('#comidas').addEventListener('click',e=>{const b=e.target.closest('.plato'); if(b){receta=[b.dataset.k,+b.dataset.j]; ir('receta');}});
$('#cambiar').addEventListener('click',()=>{
  if(cambios<=0){toast('Has usado tu cambio gratis. Con Premium son ilimitados.'); return;}
  const d=SEM[dia]; const nuevo=RESERVA.find(k=>!d[3].includes(k))||'bol'; const viejo=P[d[3][1]][0];
  d[3][1]=nuevo; cambios--; pintarMenu(); toast(`Cambiado: ${viejo} → ${P[nuevo][0]}`);
});

// Receta
function pintarReceta(){
  const p=P[receta[0]];
  $('#r-img').innerHTML=plato(p[4]); $('#r-nom').textContent=p[0];
  $('#r-dia').textContent=(receta[1]?'Cena':'Comida')+' · '+SEM[dia][0];
  $('#r-min').textContent=p[1]; $('#r-eur').textContent=eur(p[2]); $('#r-dif').textContent=p[3];
  $('#r-ingr').innerHTML=p[5].map(i=>`<li><span>${i[0]}</span><span>${i[1]}</span></li>`).join('');
  $('#r-pasos').innerHTML=p[6].map(s=>`<li>${s}</li>`).join('');
}

// Lista de la compra (se genera a partir del menú de la semana)
const hechos=new Set();
function pintarLista(){
  const items={};
  SEM.forEach(d=>d[3].forEach(k=>P[k][5].forEach(([n,c,s,e])=>{const id=s+'|'+n; if(!items[id]) items[id]={n,s,e:0,u:0}; items[id].e+=e; items[id].u++;})));
  const secs={}; let total=0;
  Object.entries(items).forEach(([id,it])=>{(secs[it.s]=secs[it.s]||[]).push([id,it]); total+=it.e;});
  const orden=['Frutas y verduras','Carne y pescado','Lácteos y huevos','Despensa','Panadería'];
  $('#secciones').innerHTML=orden.filter(s=>secs[s]).map(s=>`<div class="seccion"><span class="etq">${s}</span>${secs[s].sort((a,b)=>a[1].n.localeCompare(b[1].n)).map(([id,it],k)=>{const uid='it-'+s.slice(0,3)+k;return `<label class="item ${hechos.has(id)?'hecho':''}" for="${uid}"><input type="checkbox" id="${uid}" data-id="${id}" ${hechos.has(id)?'checked':''}><span class="nom">${it.n}</span><span class="can">×${it.u}</span><span class="pre">${eur(it.e)}</span></label>`;}).join('')}</div>`).join('');
  $('#total').textContent=eur(total);
  $('#hechos').textContent=hechos.size+' / '+Object.keys(items).length;
}
$('#secciones').addEventListener('change',e=>{const i=e.target; if(i.dataset.id){i.checked?hechos.add(i.dataset.id):hechos.delete(i.dataset.id); pintarLista();}});

// Premium
document.querySelectorAll('.plan').forEach(b=>b.addEventListener('click',()=>{plan=b.dataset.plan; document.querySelectorAll('.plan').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
$('#prueba').addEventListener('click',()=>toast('¡Apuntado! Premium llegará pronto. Mientras tanto, todo es gratis.'));

// --- Arranque ---
async function arrancar(){
  if(!sb){ ir('config'); return; }
  const h=HASH_INICIAL;
  sb.auth.onAuthStateChange((ev,s)=>{
    sesion=s;
    if(ev==='PASSWORD_RECOVERY' && s){ modoRecuperacion=true; $('#nueva-sub').textContent='Cuenta: '+s.user.email; setTimeout(()=>ir('nueva'),0); }
    if(ev==='SIGNED_OUT'){ perfil=null; }
  });
  const {data}=await sb.auth.getSession(); sesion=data.session;
  if(sesion) await cargarPerfil();
  if(/error_code=|[#&]error=/.test(h)){
    toast(/expired/.test(h)?'El enlace ha caducado o ya se ha usado. Pide uno nuevo.':'El enlace no es válido. Pide uno nuevo.');
    ir('acceso'); return;
  }
  if(/type=recovery/.test(h) && sesion){ modoRecuperacion=true; $('#nueva-sub').textContent='Cuenta: '+sesion.user.email; ir('nueva'); return; }
  if(/type=(signup|email|invite)/.test(h) && sesion){ toast('¡Correo confirmado! Ya puedes usar SemaSana.'); ir(perfil&&perfil.gustos_hechos?'menu':'gustos'); return; }
  const d=h.slice(1);
  ir(d && !d.includes('=') ? d : (sesion ? (perfil&&perfil.gustos_hechos?'menu':'gustos') : 'inicio'));
}
arrancar();
})();
