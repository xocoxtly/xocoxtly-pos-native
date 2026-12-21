const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ═══ QR GENERATOR (embebido, sin CDN) + TICKET QR LOGIC ═══ */
const QRCode=(function(){const x=new Array(256),d=new Array(256);(function(){let c=1;for(let t=0;t<255;t++)x[t]=c,d[c]=t,c<<=1,c&256&&(c^=285);x[255]=x[0]})();const p=(c,t)=>c===0||t===0?0:x[(d[c]+d[t])%255];function F(c){let t=[1];for(let o=0;o<c;o++){const f=new Array(t.length+1).fill(0);for(let l=0;l<t.length;l++)f[l]^=t[l],f[l+1]^=p(t[l],x[o]);t=f}return t}function B(c,t){const o=F(t),f=c.slice().concat(new Array(t).fill(0));for(let l=0;l<c.length;l++){const i=f[l];if(i!==0)for(let s=0;s<o.length;s++)f[l+s]^=p(o[s],i)}return f.slice(c.length)}const w=[null,{ec:7,g:[[1,19]]},{ec:10,g:[[1,34]]},{ec:15,g:[[1,55]]},{ec:20,g:[[1,80]]},{ec:26,g:[[1,108]]},{ec:18,g:[[2,68]]},{ec:20,g:[[2,78]]},{ec:24,g:[[2,97]]},{ec:30,g:[[2,116]]},{ec:18,g:[[2,68],[2,69]]},{ec:20,g:[[4,81]]},{ec:24,g:[[2,92],[2,93]]},{ec:26,g:[[4,107]]},{ec:30,g:[[3,115],[1,116]]},{ec:22,g:[[5,87],[1,88]]},{ec:24,g:[[5,98],[1,99]]},{ec:28,g:[[1,107],[5,108]]},{ec:30,g:[[5,120],[1,121]]},{ec:28,g:[[3,113],[4,114]]},{ec:28,g:[[3,107],[5,108]]},{ec:28,g:[[4,116],[4,117]]},{ec:28,g:[[2,111],[7,112]]},{ec:30,g:[[4,121],[5,122]]},{ec:30,g:[[6,117],[4,118]]},{ec:26,g:[[8,106],[4,107]]},{ec:28,g:[[10,114],[2,115]]},{ec:30,g:[[8,122],[4,123]]},{ec:30,g:[[3,117],[10,118]]},{ec:30,g:[[7,116],[7,117]]},{ec:30,g:[[5,115],[10,116]]},{ec:30,g:[[13,115],[3,116]]},{ec:30,g:[[17,115]]},{ec:30,g:[[17,115],[1,116]]},{ec:30,g:[[13,115],[6,116]]},{ec:30,g:[[12,121],[7,122]]},{ec:30,g:[[6,121],[14,122]]},{ec:30,g:[[17,122],[4,123]]},{ec:30,g:[[4,122],[18,123]]},{ec:30,g:[[20,117],[4,118]]},{ec:30,g:[[19,118],[6,119]]}];function A(c){let t=0;return w[c].g.forEach(([o,f])=>t+=o*f),t}function y(c){for(let t=1;t<=40;t++){const o=A(t)*8-(4+(t<=9?8:16));if(c*8<=o)return t}throw new Error("Datos demasiado grandes para un QR")}function C(){this.bits=[]}C.prototype.put=function(c,t){for(let o=t-1;o>=0;o--)this.bits.push(c>>o&1)};function E(c,t){const o=new C;o.put(4,4),o.put(c.length,t<=9?8:16);for(let e=0;e<c.length;e++)o.put(c[e],8);const f=A(t)*8;for(o.put(0,Math.min(4,f-o.bits.length));o.bits.length%8!==0;)o.bits.push(0);const l=[236,17];let i=0;for(;o.bits.length<f;)o.put(l[i++%2],8);const s=[];for(let e=0;e<o.bits.length;e+=8){let n=0;for(let r=0;r<8;r++)n=n<<1|o.bits[e+r];s.push(n)}return s}function m(c,t){const o=w[t],f=o.ec,l=[];let i=0;o.g.forEach(([n,r])=>{for(let a=0;a<n;a++){const u=c.slice(i,i+r);i+=r,l.push({data:u,ec:B(u,f)})}});const s=Math.max(...l.map(n=>n.data.length)),e=[];for(let n=0;n<s;n++)for(const r of l)n<r.data.length&&e.push(r.data[n]);for(let n=0;n<f;n++)for(const r of l)e.push(r.ec[n]);return e}function D(c){return c===1?[]:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]][c-1]}const M={7:31892,8:34236,9:39577,10:42195,11:48118,12:51042,13:55367,14:58893,15:63784,16:68472,17:70749,18:76311,19:79154,20:84390,21:87683,22:92361,23:96236,24:102084,25:102881,26:110507,27:110734,28:117786,29:119615,30:126325,31:127568,32:133589,33:136944,34:141498,35:145311,36:150283,37:152622,38:158308,39:161089,40:167017};function k(c){const t=8|c;let o=t;for(let f=0;f<10;f++)o=o<<1^(o>>9&1?1335:0);return((t<<10|o&1023)^21522)&32767}function R(c){const t=c*4+17,o=Array.from({length:t},()=>new Array(t).fill(0)),f=Array.from({length:t},()=>new Array(t).fill(!1)),l=(e,n,r)=>{o[e][n]=r,f[e][n]=!0};function i(e,n){for(let r=-1;r<=7;r++)for(let a=-1;a<=7;a++){const u=e+r,g=n+a;if(u<0||u>=t||g<0||g>=t)continue;const h=r>=0&&r<=6&&a>=0&&a<=6&&(r===0||r===6||a===0||a===6),b=r>=2&&r<=4&&a>=2&&a<=4;l(u,g,h||b?1:0)}}i(0,0),i(0,t-7),i(t-7,0);for(let e=0;e<t;e++)f[6][e]||l(6,e,e%2===0?1:0),f[e][6]||l(e,6,e%2===0?1:0);const s=D(c);for(const e of s)for(const n of s){const r=e<=8&&n<=8,a=e<=8&&n>=t-9,u=e>=t-9&&n<=8;if(!(r||a||u))for(let g=-2;g<=2;g++)for(let h=-2;h<=2;h++){const b=Math.max(Math.abs(g),Math.abs(h));l(e+g,n+h,b===1?0:1)}}for(let e=0;e<=8;e++)f[8][e]=!0,f[e][8]=!0;for(let e=0;e<8;e++)f[8][t-1-e]=!0,f[t-1-e][8]=!0;if(l(t-8,8,1),c>=7)for(let e=0;e<6;e++)for(let n=0;n<3;n++)f[e][t-11+n]=!0,f[t-11+n][e]=!0;return{m:o,reserved:f,size:t}}function S(c,t){const{m:o,reserved:f,size:l}=c,i=[];for(const r of t)for(let a=7;a>=0;a--)i.push(r>>a&1);let s=0,e=-1,n=l-1;for(let r=l-1;r>0;r-=2)for(r===6&&r--;;){for(let a=0;a<2;a++){const u=r-a;f[n][u]||(o[n][u]=s<i.length?i[s++]:0)}if(n+=e,n<0||n>=l){n-=e,e=-e;break}}}function z(c,t,o){switch(c){case 0:return(t+o)%2===0;case 1:return t%2===0;case 2:return o%3===0;case 3:return(t+o)%3===0;case 4:return(Math.floor(t/2)+Math.floor(o/3))%2===0;case 5:return t*o%2+t*o%3===0;case 6:return(t*o%2+t*o%3)%2===0;case 7:return((t+o)%2+t*o%3)%2===0}}function I(c,t,o){const{reserved:f,size:l}=c,i=c.m.map(e=>e.slice());for(let e=0;e<l;e++)for(let n=0;n<l;n++)!f[e][n]&&z(t,e,n)&&(i[e][n]^=1);const s=k(t);for(let e=0;e<15;e++){const n=s>>e&1;e<6?i[e][8]=n:e<8?i[e+1][8]=n:i[8][14-e]=n,e<8?i[8][l-1-e]=n:i[l-15+e][8]=n}if(i[l-8][8]=1,o>=7){const e=M[o];for(let n=0;n<18;n++){const r=e>>n&1,a=Math.floor(n/3),u=n%3;i[a][l-11+u]=r,i[l-11+u][a]=r}}return i}function j(c){const t=c.length;let o=0;for(let e=0;e<t;e++){let n=1;for(let r=1;r<t;r++)c[e][r]===c[e][r-1]?(n++,n===5?o+=3:n>5&&o++):n=1}for(let e=0;e<t;e++){let n=1;for(let r=1;r<t;r++)c[r][e]===c[r-1][e]?(n++,n===5?o+=3:n>5&&o++):n=1}for(let e=0;e<t-1;e++)for(let n=0;n<t-1;n++){const r=c[e][n];r===c[e][n+1]&&r===c[e+1][n]&&r===c[e+1][n+1]&&(o+=3)}const f=[1,0,1,1,1,0,1,0,0,0,0],l=[0,0,0,0,1,0,1,1,1,0,1];function i(e,n){for(let r=0;r<=n-11;r++){let a=!0,u=!0;for(let g=0;g<11;g++){const h=e(r+g);h!==f[g]&&(a=!1),h!==l[g]&&(u=!1)}(a||u)&&(o+=40)}}for(let e=0;e<t;e++)i(n=>c[e][n],t);for(let e=0;e<t;e++)i(n=>c[n][e],t);let s=0;for(let e=0;e<t;e++)for(let n=0;n<t;n++)c[e][n]&&s++;return o+=Math.floor(Math.abs(s*100/(t*t)-50)/5)*10,o}function v(c){const t=[];for(const e of unescape(encodeURIComponent(c)))t.push(e.charCodeAt(0));const o=y(t.length),f=m(E(t,o),o),l=R(o);S(l,f);let i=null,s=1/0;for(let e=0;e<8;e++){const n=I(l,e,o),r=j(n);r<s&&(s=r,i=n)}return i}function L(c,t,o){o=o||{};const f=o.scale||6,l=o.margin!=null?o.margin:4,i=c.length,s=(i+l*2)*f;t.width=s,t.height=s;const e=t.getContext("2d");e.fillStyle=o.light||"#fff",e.fillRect(0,0,s,s),e.fillStyle=o.dark||"#000";for(let n=0;n<i;n++)for(let r=0;r<i;r++)c[n][r]&&e.fillRect((r+l)*f,(n+l)*f,f,f)}return{generate:v,renderCanvas:L}})();

/* ═══════════════════════════════════════════════════════════════
   XOCOXTLY — Ticket QR (B2: datos embebidos en la URL, sin servidor)
   Comprime el HTML del ticket con DEFLATE nativo del navegador y lo
   coloca en el fragmento (#) de una URL que apunta a /t.html del mismo
   origen. El visor t.html descomprime y muestra el ticket. No se guarda
   nada en ningún servidor; el fragmento # nunca viaja por la red.
   ═══════════════════════════════════════════════════════════════ */

// Comprime un string a base64url usando CompressionStream('deflate').
async function deflateToB64url(str) {
  const enc = new TextEncoder().encode(str);
  const cs = new CompressionStream('deflate');
  const stream = new Blob([enc]).stream().pipeThrough(cs);
  const buf = await new Response(stream).arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// ⚠️ URL DEL SITIO DE TICKETS (separado de la app por seguridad).
// El visor de tickets vive en su PROPIO sitio Netlify, NO en el dominio de la
// app, para que un cliente con un QR nunca pueda llegar a la app interna
// recortando la URL. Si el sitio de tickets cambia de nombre, edita SOLO esta
// línea con la URL real (sin barra final).
const TICKET_VIEWER_BASE = 'https://xocoxtly-tickets.netlify.app';

// Construye la URL del ticket para el QR a partir del HTML del ticket.
async function buildTicketURL(ticketHtml) {
  const b64 = await deflateToB64url(ticketHtml);
  return TICKET_VIEWER_BASE + '/t.html#' + b64;
}


/* ════════════════════════════════════════════════════════════
   FIREBASE CONFIG — pega tus credenciales aquí
   ════════════════════════════════════════════════════════════ */
const FB_CFG = {
  apiKey:            "AIzaSyCoTAuXsiG6s2-SlzuzXaG40KePVGLto70",
  authDomain:        "xocoxtly-pos-00.firebaseapp.com",
  projectId:         "xocoxtly-pos-00",
  storageBucket:     "xocoxtly-pos-00.firebasestorage.app",
  messagingSenderId: "137755414450",
  appId:             "1:137755414450:web:72d22d78bc9d9e09e25eab"
};
/* ════════════════════════════════════════════════════════════ */

const USE_FB = !Object.values(FB_CFG).some(v => v.startsWith("AQUI_"));

/* ─ Firestore: orders, order_items, daily_cuts, counters, device_codes, authorized_devices ─ */
let db = null;
if (USE_FB) {
  try {
    if (!firebase.apps.length) firebase.initializeApp(FB_CFG);
    db = firebase.firestore();
    // Cache local en IndexedDB: al reconectar Firestore solo pide el delta en
    // vez de re-descargar toda la consulta. Debe llamarse ANTES de cualquier
    // otra operacion sobre db. synchronizeTabs permite varias pestanas.
    db.enablePersistence({ synchronizeTabs: true }).catch(err => {
      if (err && err.code === 'failed-precondition')      console.warn('[Xocoxtly] Persistencia: otra pestana la tiene tomada.');
      else if (err && err.code === 'unimplemented')       console.warn('[Xocoxtly] Persistencia no soportada en este navegador.');
      else                                                console.warn('[Xocoxtly] Persistencia:', err && err.message);
    });
  }
  catch(e) { console.warn("Firebase error:", e); }
}

// Force Firestore to resync when the PWA returns to foreground or regains network.
// Without this, after Android backgrounds the app or kills the WebSocket, listeners
// may stay silent until a full reload — which is exactly the "back button" symptom.
if (USE_FB && db) {
  const nudgeFirestore = () => {
    if (document.visibilityState === 'hidden') return;
    try {
      db.disableNetwork().then(() => db.enableNetwork()).catch(()=>{});
    } catch(e) {}
  };
  document.addEventListener('visibilitychange', nudgeFirestore);
  window.addEventListener('online', nudgeFirestore);
}

/* ═══ LOCAL STORE ═══ */
const lsG = k => { try{ const v=localStorage.getItem(k); return v?JSON.parse(v):[]; }catch{return [];} };
const lsS = (k,v) => { try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} };
const uid  = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const nowTs= () => ({toDate:()=>new Date(),_iso:new Date().toISOString()});
const LS={};
const lsEmit = k => (LS[k]||new Set()).forEach(fn=>fn());
const lsSub  = (k,fn) => { if(!LS[k]) LS[k]=new Set(); LS[k].add(fn); return ()=>LS[k].delete(fn); };

/* ════════════════════════════════════════════════════════════
   LOGO — referencia externa (antes iba embebido en base64 x5,
   ~599 KB de los 879 KB del bundle). Ahora es UN archivo servido
   por el hosting y cacheado por el service worker.
   Si cambias el nombre del archivo, edita SOLO esta constante.
   ════════════════════════════════════════════════════════════ */
const LOGO_URL = '/logo_oficial.jpeg';

// jsPDF necesita los bytes de la imagen, no una URL. La descargamos una
// sola vez por sesion y la memorizamos como data-URL. El SW la sirve desde
// cache, asi que en la practica es una lectura de disco.
let __logoDataUrl = null;
let __logoPromise = null;
function getLogoDataUrl(){
  if (__logoDataUrl) return Promise.resolve(__logoDataUrl);
  if (__logoPromise)  return __logoPromise;
  __logoPromise = fetch(LOGO_URL)
    .then(r => { if(!r.ok) throw new Error('logo '+r.status); return r.blob(); })
    .then(blob => new Promise((ok,err)=>{
      const fr = new FileReader();
      fr.onload  = () => ok(fr.result);
      fr.onerror = err;
      fr.readAsDataURL(blob);
    }))
    .then(d => { __logoDataUrl = d; return d; })
    .catch(e => { console.warn('[Xocoxtly] logo no disponible:', e.message); __logoPromise = null; return null; });
  return __logoPromise;
}

// Precarga en segundo plano para que el primer PDF/ticket no espere la red.
if (typeof window !== 'undefined') { setTimeout(()=>{ getLogoDataUrl(); }, 1500); }

/* ── Hora de entrega comprometida ──────────────────────────────────────────
   Se guarda como texto 'HH:MM' (24 h) para no depender de zonas horarias ni
   de la fecha: es la hora del dia en curso.
   Devuelve cuantos minutos faltan, o null si no hay hora fijada.            */
function minutosParaEntrega(hhmm){
  if(!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return null;
  const [h,m] = hhmm.split(':').map(Number);
  if(h>23||m>59) return null;
  const ahora = new Date();
  const objetivo = new Date(ahora);
  objetivo.setHours(h,m,0,0);
  return Math.round((objetivo - ahora)/60000);
}

// Color segun urgencia: vencida (rojo), <=15 min (ambar), holgada (azul).
function tonoEntrega(hhmm){
  const min = minutosParaEntrega(hhmm);
  if(min===null) return null;
  if(min < 0)  return {color:'#dc2626', bg:'#fef2f2', txt:'vencida'};
  if(min<=15)  return {color:'#b45309', bg:'#fffbeb', txt:`en ${min} min`};
  return {color:'#1d4ed8', bg:'#eff6ff', txt:`en ${min} min`};
}

/* ── Inicio de la jornada operativa actual ──────────────────────────────────
   Devuelve la Date desde la cual las consultas deben traer datos.
   Espeja exactamente la logica de isAfterCut(): si hay corte registrado la
   jornada arranca ahi; si nunca ha habido corte, arranca a las 00:00 de hoy.
   Se usa como cota inferior en las queries de Firestore para no descargar
   el historico completo en cada apertura.                                    */
function jornadaStart(lastCutTime){
  return (lastCutTime instanceof Date && !isNaN(lastCutTime)) ? lastCutTime : todayStart();
}
// Clave estable para dependencias de useEffect (evita re-suscribir en cada snapshot)
const cutKey = lastCutTime => (lastCutTime instanceof Date && !isNaN(lastCutTime)) ? lastCutTime.getTime() : 0;

const IVA_RATE = 0.16; // 16% IVA (Mexico)
function payLabel(pm){ return pm==='transferencia'?'Transferencia':pm==='mixto'?'Mixto':'Efectivo'; }
function payLabelE(pm){ return pm==='transferencia'?'📲 Transferencia':pm==='mixto'?'💵📲 Mixto':'💵 Efectivo'; }
// Total que paga el cliente para una orden cerrada: subtotal productos + envio + IVA (IVA aplica sobre subtotal + envio)
const orderGrandTotal = (o) => { const sub=o.total||0; const delivery=o.deliveryCost||0; const iva=o.ivaApplied?Math.round((sub+delivery)*IVA_RATE*100)/100:0; return sub+delivery+iva; };
function makeWhere(name, filters) {
  const toIso = x => x?._iso
    || (x instanceof Date ? x.toISOString() : null)
    || (typeof x?.toDate === 'function' ? x.toDate().toISOString() : null)
    || (typeof x === 'string' ? x : '');
  const apply = arr => arr.filter(r => filters.every(([f,op,v]) => {
    const rv = r[f];
    const riso = toIso(rv);
    const viso = toIso(v);
    if(op==='==') return rv===v;
    if(op==='in') return Array.isArray(v)&&v.includes(rv);
    if(op==='!=') return rv!==v;
    if(op==='>=') return riso>=viso;
    if(op==='<=') return riso<=viso;
    if(op==='>') return riso>viso;
    return true;
  }));
  return {
    where:(f,op,v)=>makeWhere(name,[...filters,[f,op,v]]),
    orderBy:(sf,dir='asc')=>({
      limit:(n)=>({
        onSnapshot:cb=>{const run=()=>cb({docs:apply(lsG(name)).slice(0,n).map(r=>({id:r.id,data:()=>r,...r}))});run();return lsSub(name,run);},
        get:async()=>({docs:apply(lsG(name)).slice(0,n).map(r=>({id:r.id,data:()=>r,...r}))}),
      }),
      onSnapshot:cb=>{
        const run=()=>{
          let arr=apply(lsG(name));
          arr.sort((a,b)=>{const ai=a[sf]?._iso||'',bi=b[sf]?._iso||'';return dir==='desc'?(bi>ai?1:-1):(ai>bi?1:-1);});
          cb({docs:arr.map(r=>({id:r.id,data:()=>r,...r}))});
        };run();return lsSub(name,run);
      },
      get:async()=>{
        let arr=apply(lsG(name));
        arr.sort((a,b)=>{const ai=a[sf]?._iso||'',bi=b[sf]?._iso||'';return dir==='desc'?(bi>ai?1:-1):(ai>bi?1:-1);});
        return {docs:arr.map(r=>({id:r.id,data:()=>r,...r}))};
      },
    }),
    onSnapshot:cb=>{const run=()=>cb({docs:apply(lsG(name)).map(r=>({id:r.id,data:()=>r,...r}))});run();return lsSub(name,run);},
    get:async()=>({docs:apply(lsG(name)).map(r=>({id:r.id,data:()=>r,...r}))}),
  };
}

const localDB = {
  collection(name){
    return {
      add:async(data)=>{
        const id=uid(), arr=lsG(name);
        const rec={...data,id,createdAt:nowTs(),updatedAt:nowTs()};
        lsS(name,[...arr,rec]); lsEmit(name);
        return {id};
      },
      where:(f,op,v)=>makeWhere(name,[[f,op,v]]),
      orderBy:(sf,dir='asc')=>({
        limit:(n)=>({
          onSnapshot:cb=>{
            const run=()=>{
              let arr=lsG(name);
              arr.sort((a,b)=>{const ai=a[sf]?._iso||'',bi=b[sf]?._iso||'';return dir==='desc'?(bi>ai?1:-1):(ai>bi?1:-1);});
              cb({docs:arr.slice(0,n).map(r=>({id:r.id,data:()=>r,...r}))});
            };run();return lsSub(name,run);
          },
          get:async()=>{
            let arr=lsG(name);
            arr.sort((a,b)=>{const ai=a[sf]?._iso||'',bi=b[sf]?._iso||'';return dir==='desc'?(bi>ai?1:-1):(ai>bi?1:-1);});
            return {docs:arr.slice(0,n).map(r=>({id:r.id,data:()=>r,...r}))};
          },
        }),
        onSnapshot:cb=>{
          const run=()=>{
            let arr=lsG(name);
            arr.sort((a,b)=>{const ai=a[sf]?._iso||'',bi=b[sf]?._iso||'';return dir==='desc'?(bi>ai?1:-1):(ai>bi?1:-1);});
            cb({docs:arr.map(r=>({id:r.id,data:()=>r,...r}))});
          };run();return lsSub(name,run);
        },
      }),
      doc:(id)=>({
        onSnapshot:cb=>{
          const run=()=>{const rec=lsG(name).find(r=>r.id===id);cb(rec?{exists:true,id,...rec,data:()=>rec}:{exists:false});};
          run();return lsSub(name,run);
        },
        update:async(data)=>{
          const arr=lsG(name),idx=arr.findIndex(r=>r.id===id);
          if(idx>=0){
            const c={};
            for(const[k,v] of Object.entries(data)) c[k]=(v&&typeof v==='object'&&v._serverTimestamp)?nowTs():v;
            arr[idx]={...arr[idx],...c,updatedAt:nowTs()};
            lsS(name,arr); lsEmit(name);
          }
        },
        get:async()=>{const rec=lsG(name).find(r=>r.id===id);return rec?{exists:true,id,...rec,data:()=>rec}:{exists:false};},
        delete:async()=>{lsS(name,lsG(name).filter(r=>r.id!==id));lsEmit(name);},
      }),
    };
  }
};

const FBts = USE_FB ? firebase.firestore.FieldValue.serverTimestamp : ()=>({_serverTimestamp:true});



const store = USE_FB ? db : localDB;

async function saveFCMToken(userId, role){
  try{
    if(!USE_FB||!("serviceWorker" in navigator)) return;
    await new Promise(r=>setTimeout(r,2000));
    const reg = window.__swReg || await navigator.serviceWorker.ready;
    const VAPID = "BHzbPKBxEsfXNaIXn2OO5Ya6md_GRBOyeuJzcEGO_mm97mapE9jnCYNNDuVD2NsXhPA-KLsomLgbSRwVx3arLBw";
    let token = null;
    if(typeof firebase !== "undefined" && firebase.apps && firebase.apps.length > 0){
      try{
        const messaging = firebase.messaging();
        token = await messaging.getToken({vapidKey:VAPID, serviceWorkerRegistration:reg});
      }catch(e2){ console.warn("[FCM] getToken:", e2.message); }
    }
    if(token){
      await store.collection("fcm_tokens").doc(userId+"_"+role).set({
        token, userId, role, updatedAt:FBts(), type:"fcm",
      });
      console.log("[Xocoxtly] FCM token OK", role);
    } else {
      let sub = await reg.pushManager.getSubscription();
      if(!sub) sub = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:VAPID});
      const s = sub.toJSON();
      await store.collection("fcm_tokens").doc(userId+"_"+role).set({
        endpoint:s.endpoint, keys:s.keys, userId, role, updatedAt:FBts(), type:"webpush",
      });
      console.log("[Xocoxtly] WebPush sub OK", role);
    }
  }catch(e){ console.warn("saveFCMToken:", e.message); }
}

/* ─ Contador atómico en Firestore para número de pedido ─
   Usa runTransaction para garantizar unicidad entre dispositivos.
   En modo local usa localStorage como fallback. */
async function getNextOrderNumber() {
  if (!USE_FB || !db) {
    // Modo local: contador en localStorage por día
    const today = new Date().toISOString().slice(0,10).replace(/-/g,'');
    const key = 'xocotl_order_seq_'+today;
    const cur = parseInt(localStorage.getItem(key)||'0',10)+1;
    localStorage.setItem(key, cur);
    return String(cur).padStart(3,'0');
  }
  // Modo Firebase: transacción atómica
  const today = new Date().toISOString().slice(0,10).replace(/-/g,''); // ej. "20260318"
  const counterRef = db.collection('counters').doc('orders_'+today);
  let orderNum = '001';
  await db.runTransaction(async tx => {
    const snap = await tx.get(counterRef);
    const prev = snap.exists ? (snap.data().count||0) : 0;
    const next = prev + 1;
    tx.set(counterRef, { count: next, date: today, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    orderNum = String(next).padStart(3,'0');
  });
  return orderNum;
}

/* ════════════════════════════════════════════════════════════
   USUARIOS — credenciales locales (no van a Firebase)
   ════════════════════════════════════════════════════════════ */
const USERS = [
  {id:'oscar',  name:'Oscar',  password:'3uro2',      roles:['mesero','repartidor']},
  {id:'roberto',name:'Roberto',password:'ensalada',   roles:['mesero','repartidor']},
  // cocinaCats limita QUE ve este usuario en la pantalla de Cocina.
  // Son ids de categoria del MENU. Omitirlo = ve todo (comportamiento normal).
  {id:'roman',  name:'Román',  password:'roman',      roles:['repartidor','cocina'], cocinaCats:['jugos','beb_frias','fruta']},
  {id:'lupita', name:'Lupita', password:'arcoiris',   roles:['cocina']},
  {id:'ana',    name:'Ana',    password:'CoraSound1', roles:['mesero','repartidor','cocina','gerencia']},
  {id:'chris',  name:'Chris',  password:'CoraSound2', roles:['mesero','repartidor','cocina','gerencia']},
];
const ROLE_LABELS={mesero:'Asesor/a',cocina:'Cocina',repartidor:'Repartidor',gerencia:'Gerencia'};
const ROLE_ICONS ={mesero:'🧑‍🍽️',cocina:'👨‍🍳',repartidor:'🛵',gerencia:'📊'};

/* ── Device auth helpers ── */
function getDeviceId(){
  let id=localStorage.getItem('xocotl_device_id');
  if(!id){id='dev_'+Math.random().toString(36).slice(2,10)+'_'+Date.now().toString(36);localStorage.setItem('xocotl_device_id',id);}
  return id;
}
async function isDeviceAuthorized(){
  if(!USE_FB) return true; // local mode: skip device check
  try{
    const devId=getDeviceId();
    // Check if THIS device is already authorized
    const snap=await db.collection('authorized_devices').doc(devId).get();
    if(snap.exists) return true;
    // Bootstrap: if NO devices are authorized yet, auto-authorize the first one
    const allDevices=await db.collection('authorized_devices').limit(1).get();
    if(allDevices.empty){
      await db.collection('authorized_devices').doc(devId).set({
        deviceId:devId,
        activatedAt:firebase.firestore.FieldValue.serverTimestamp(),
        activatedBy:'bootstrap',
        label:'Primer dispositivo (auto-activado)',
      });
      return true;
    }
    return false;
  }catch(e){return false;}
}
async function activateDevice(code,activatorName){
  if(!USE_FB) return {ok:true};
  const devId=getDeviceId();
  const codeKey=code.trim().toUpperCase();
  try{
    // Direct doc lookup by code as ID — no composite index required
    const codeDoc=await db.collection('device_codes').doc(codeKey).get();
    if(!codeDoc.exists) return {ok:false,msg:'Código no encontrado. Pide a Gerencia que genere uno nuevo.'};
    const data=codeDoc.data();
    if(data.used) return {ok:false,msg:'Este código ya fue usado. Pide un nuevo código a Gerencia.'};
    await db.runTransaction(async tx=>{
      tx.update(db.collection('device_codes').doc(codeKey),{
        used:true, usedAt:firebase.firestore.FieldValue.serverTimestamp(),
        deviceId:devId, activatedBy:activatorName
      });
      tx.set(db.collection('authorized_devices').doc(devId),{
        deviceId:devId,
        activatedAt:firebase.firestore.FieldValue.serverTimestamp(),
        activatedWithCode:codeKey,
        activatedBy:activatorName,
        label:navigator.userAgent.slice(0,80)
      });
    });
    return {ok:true};
  }catch(e){return {ok:false,msg:'Error al activar: '+e.message};}
}
async function generateDeviceCode(createdBy){
  if(!USE_FB) return {ok:false,msg:'Solo disponible con Firebase'};
  // Only unambiguous characters — no 0/O, 1/I/L confusion
  const chars='ACDEFGHJKMNPQRTUVWXY23456789';
  let code='';
  for(let i=0;i<6;i++) code+=chars[Math.floor(Math.random()*chars.length)];
  try{
    // Use code as document ID — enables direct lookup without composite index
    await db.collection('device_codes').doc(code).set({
      code, createdAt:firebase.firestore.FieldValue.serverTimestamp(), createdBy, used:false
    });
    return {ok:true,code};
  }catch(e){return {ok:false,msg:e.message};}
}

/* ═════════════════════════════════════════════════════════════ */

/* ═══ COLORS ═══ */
const C={
  green:'#4a9a35',greenL:'#edf7ea',greenM:'#c6e8bc',
  amber:'#d97706',amberL:'#fffbeb',amberM:'#fde68a',
  red:'#dc2626',redL:'#fef2f2',
  blue:'#2563eb',blueL:'#eff6ff',
  purple:'#7c3aed',purpleL:'#f5f3ff',
  teal:'#0d9488',tealL:'#f0fdfa',
  gray:'#6b7280',grayL:'#f3f2ee',
  border:'#e5e2db',bg:'#f5f4f0',card:'#ffffff',
  text:'#1a1a18',muted:'#6b7280',top:'#1e2417',
};

/* ═══ HELPERS ═══ */
const $n = n => { n = +n || 0; const c = Math.round(Math.abs(n)*100)%100; return n.toLocaleString('es-MX',{minimumFractionDigits:c?2:0,maximumFractionDigits:2}); };
const $f  = n => '$'+$n(n);
const tsD = ts => { if(!ts) return null; return ts.toDate?ts.toDate():(ts._iso?new Date(ts._iso):null); };
const fmtDt= ts => { const d=tsD(ts); return d?d.toLocaleString('es-MX',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'' };
const fmtT = ts => { const d=tsD(ts); return d?d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}):'' };
const fmtDate=ts=>{ const d=tsD(ts); return d?d.toLocaleDateString('es-MX',{weekday:'short',day:'2-digit',month:'short',year:'numeric'}):'' };
const elapsed=ts=>{ const d=tsD(ts); if(!d) return ''; const s=Math.floor((Date.now()-d.getTime())/1000); if(s<60)return s+'s'; if(s<3600)return Math.floor(s/60)+'min'; return Math.floor(s/3600)+'h '+Math.floor((s%3600)/60)+'m'; };
const normDoc=d=>({id:d.id,...(d.data?d.data():d)});

// Group identical items within the same order
// Returns array of {rep, ids, qty} where rep = representative item, ids = all item IDs, qty = count
/* ── Pedidos agrupados por persona (app de clientes) ──
   Cada order_item puede traer groupName/groupIdx ("Pedido de María"). Sirve para empacar
   por persona. Si ningún producto lo trae, todo se ve igual que siempre.          */
const GROUP_COLORS=['#2563eb','#c2410c','#7c3aed','#0f766e','#be185d','#4d7c0f','#b45309','#0e7490'];
const groupColor=i=>GROUP_COLORS[(+i||0)%GROUP_COLORS.length];
const hasPersonGroups=items=>(items||[]).some(i=>i&&i.groupName);
// Nombres de los pedidos (personas) de un pedido en línea, en orden, a partir de sus productos.
function onlineGroupNames(on){
  const seen=new Map();
  (on.items||[]).forEach(l=>{ if(l&&l.groupName&&!seen.has(l.groupName)) seen.set(l.groupName,+l.groupIdx||0); });
  return [...seen.entries()].sort((a,b)=>a[1]-b[1]).map(e=>String(e[0]).slice(0,40));
}
function sortByPerson(items){
  if(!hasPersonGroups(items)) return items;
  return items.map((it,i)=>[it,i]).sort((a,b)=>((a[0].groupIdx??99)-(b[0].groupIdx??99))||a[1]-b[1]).map(x=>x[0]);
}
function PersonHeader({name,idx,count,compact}){
  const col=groupColor(idx);
  return (
    <div style={{gridColumn:'1/-1',display:'flex',alignItems:'center',gap:8,padding:compact?'4px 10px':'7px 12px',marginTop:compact?4:6,
      background:col+'14',borderLeft:`4px solid ${col}`,borderRadius:8,color:col,fontWeight:800,fontSize:compact?13:14}}>
      <span>👤 {name}</span>
      {count!=null&&<span style={{marginLeft:'auto',fontSize:12,fontWeight:700,opacity:.85}}>{count} {count===1?'producto':'productos'}</span>}
    </div>
  );
}
// Como items.map(render), pero ordenado por persona y con un encabezado antes de cada grupo.
function mapGrouped(items, render, opts={}){
  if(!hasPersonGroups(items)) return items.map(render);
  const sorted=sortByPerson(items);
  const counts={}; sorted.forEach(i=>{ if(i.status!=='cancelled'){ const k=i.groupName||''; counts[k]=(counts[k]||0)+(i.qty||1); } });
  const out=[]; let last=null;
  sorted.forEach((it,i)=>{
    const g=it.groupName||'';
    if(g!==last){ out.push(<PersonHeader key={'pg-'+g+'-'+i} name={g||'Sin nombre'} idx={it.groupIdx} count={counts[g]||0} compact={opts.compact}/>); last=g; }
    out.push(render(it,i));
  });
  return out;
}

function groupItems(items) {
  const map = {};
  for(const it of sortByPerson(items)) {
    const extrasKey = JSON.stringify(
      (it.extras||[]).filter(e=>e.name&&e.name.trim())
        .map(e=>({n:e.name.trim(),q:e.qty||'',c:e.cost||0}))
        .sort((a,b)=>a.n.localeCompare(b.n))
    );
    const key = `${it.orderId||''}||${it.groupName||''}||${(it.itemName||'').trim()}||${extrasKey}||${(it.notes||'').trim()}`;
    if(!map[key]){ map[key]={rep:it, ids:[it.id], qty:1}; }
    else { map[key].ids.push(it.id); map[key].qty++; }
  }
  return Object.values(map);
}

/* ═══ STATUS ═══ */
const SITEM={
  cart:       {dot:C.blue,  txt:'En carrito', bg:C.blueL,  tc:C.blue,  btn:null,      next:null},
  pending:    {dot:C.red,   txt:'Pendiente',  bg:C.redL,   tc:C.red,   btn:'▶ Tomar',next:'in_progress'},
  in_progress:{dot:C.amber, txt:'En Proceso', bg:C.amberL, tc:C.amber, btn:'✓ Listo', next:'done'},
  done:       {dot:C.green, txt:'Listo ✓',    bg:C.greenL, tc:C.green, btn:null,      next:null},
  cancelled:  {dot:'#9ca3af',txt:'Cancelado', bg:'#f3f4f6',tc:'#6b7280',btn:null,     next:null},
};
/* ── ¿El pedido ya esta LISTO? ───────────────────────────────────
   Regla UNICA para los tres tipos de venta (mesa, mostrador y domicilio):
     · tiene que haber al menos un producto vivo (no cancelado)
     · nada puede seguir en el carrito: si hay carrito el pedido no esta completo
     · todos los productos vivos deben estar en 'done'
   Se calcula sobre los order_items reales y no sobre la bandera itemsReady,
   asi el pedido se ve listo aunque esa bandera no se haya escrito.          */
function pedidoListo(items){
  const vivos=(items||[]).filter(i=>i&&i.status!=='cancelled');
  if(vivos.length===0) return false;
  if(vivos.some(i=>i.status==='cart')) return false;
  return vivos.every(i=>i.status==='done');
}

const SORD={
  open:           {color:C.blue,  txt:'Abierta',    icon:'●'},
  payment_pending:{color:C.purple,txt:'Cuenta',     icon:'◉'},
  closed:         {color:C.green, txt:'Pagado ✓',   icon:'✓'},
  cancelled:      {color:'#9ca3af',txt:'Cancelado', icon:'✕'},
};

const SDELIVERY={
  pending:    {dot:'#94a3b8', txt:'En espera',      bg:'#f1f5f9',tc:'#64748b'},
  in_transit: {dot:'#2563eb', txt:'En camino',      bg:'#eff6ff', tc:'#2563eb'},
  arrived:    {dot:'#d97706', txt:'En domicilio',   bg:'#fffbeb', tc:'#d97706'},
  delivered:  {dot:'#4a9a35', txt:'Entregado',      bg:'#edf7ea', tc:'#4a9a35'},
};

/* ─ DATE HELPERS ─ */
function todayStart(){ const d=new Date(); d.setHours(0,0,0,0); return d; }
function todayEnd(){   const d=new Date(); d.setHours(23,59,59,999); return d; }
function isToday(ts){
  if(!ts) return false;
  const d=tsD(ts);
  if(!d) return false;
  const now=new Date();
  return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()&&d.getDate()===now.getDate();
}

// Returns true if timestamp belongs to the current jornada (after last cut).
// If no cut has ever happened, falls back to isToday.
function isAfterCut(ts, lastCutTime){
  if(!ts) return false;
  const d=tsD(ts);
  if(!d) return false;
  if(lastCutTime) return d>=lastCutTime; // jornada starts at last cut
  return isToday(ts);                    // no cuts yet → show today
}

// ── Fidelización: points calculation (Propuesta B)
function earnPoints(price){
  if(price<=40)  return 1;
  if(price<=70)  return 2;
  if(price<=100) return 3;
  return 4;
}
function redeemPoints(price){
  if(price<=40)  return 60;
  if(price<=70)  return 120;
  if(price<=100) return 180;
  return 280;
}
// Normalize client name for lookup key
function normalizeClientKey(name){
  return (name||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,'-');
}
// ID único del cliente de la app (XC-XXXXXXXX). Si la orden lo trae, los puntos se guardan con ese ID
// y no con el nombre, así el cliente se reconoce aunque cambie su nombre o teléfono.
const APP_ID_RE=/^XC-[ACDEFGHJKMNPQRTUVWXY2-9]{8}$/;
function clientKeyOf(o){ return (o&&APP_ID_RE.test(o.clientAppId||''))?o.clientAppId:normalizeClientKey(o&&o.clientName); }
const fmtAppId=id=>String(id||'').replace(/^(XC-)(\w{4})(\w{4})$/,'$1$2 $3');
function appClientFields(o){ return (o&&APP_ID_RE.test(o.clientAppId||''))?{appId:o.clientAppId,phone:o.clientPhone||''}:{}; }

// Hook: listen to the last cut time (any day — defines current jornada)
function useLastCut(){
  const [lastCutTime,setLastCutTime]=React.useState(null);
  React.useEffect(()=>{
    let unsub;
    try{
      unsub=store.collection('daily_cuts').orderBy('cutAt','desc').limit(1)
        .onSnapshot(s=>{
          if(s.docs.length>0){
            const cut=normDoc(s.docs[0]);
            const d=tsD(cut.cutAt);
            setLastCutTime(d||null);
          } else {
            setLastCutTime(null);
          }
        },()=>setLastCutTime(null));
    }catch(e){setLastCutTime(null);}
    return()=>{try{if(unsub)unsub();}catch(e){}};
  },[]);
  return lastCutTime;
}

/* ═══ MENU ═══ */
const MENU=[
/* ─── 1. ENSALADAS ─────────────────────────────────────────── */
{id:"ensaladas",name:"Ensaladas",e:"🥗",items:[
  /* Ensaladas de Atún */
  {id:"en01",name:"Ensalada Náutica — atún cremoso, lechuga, pepino, cebolla, aguacate, mayonesa, galletas saladas",p:110},
  {id:"en02",name:"Ensalada Pasta del Mar — atún, pasta, elote, jitomate, pimiento, cebolla, lechuga, mayonesa, galletas saladas",p:110},
  {id:"en03",name:"Ensalada Frescura Total — atún, mayonesa, pepino, jitomate, elote, cebolla, limón, espinaca, galletas saladas",p:110},
  /* De la Pasta a la Hoja Verde */
  {id:"en04",name:"Ensalada Pasta y Pollo — pechuga asada, lechuga, pasta, jitomate, manzana, zanahoria, arándano (elige semilla y aderezo)",p:110},
  {id:"en05",name:"Ensalada Espinaca y Pollo — pechuga asada, lechuga, espinaca, pepino, zanahoria, jitomate, apio, croutón (elige semilla y aderezo)",p:110},
  {id:"en06",name:"Ensalada Dulce de Pollo — pollo asado, lechuga, espinaca, piña, jitomate, tortillita en tiras (elige aderezo)",p:110},
  {id:"en07",name:"Ensalada Arándano — pollo asado, lechuga, espinaca, aguacate, jitomate, arándano, tortillita en tiras (elige aderezo)",p:110},
  {id:"en08",name:"Ensalada Pasta Primavera — lechuga, pasta, jitomate, manzana, zanahoria, arándano (elige semilla, aderezo y proteína)",p:100},
  {id:"en09",name:"Ensalada Espinaca Primavera — lechuga, espinaca, pepino, zanahoria, jitomate, apio, croutón (elige semilla, aderezo y proteína)",p:100},
  {id:"en10",name:"Ensalada A tu Gusto — 1 proteína, 3 ingredientes, 2 complementos, 1 aderezo (anota selecciones en instrucciones)",p:120},
]},
/* ─── 2. CÓCTEL DE FRUTA ────────────────────────────────────── */
{id:"fruta",name:"Cóctel de Fruta",e:"🍓",items:[
  {id:"fr01",name:"Cóctel Sencillo — frutas de estación, miel y granola",p:50},
  {id:"fr02",name:"Cóctel con Yoghurt — frutas de estación, miel y granola",p:70},
  {id:"fr03",name:"Cóctel con Chantilly — frutas de estación, miel y granola",p:70},
  {id:"fr04",name:"Verdura Fresca — zanahoria rallada, pepino fresco, limón y chile en polvo",p:45},
  {id:"fr05",name:"Vaso Frescura Estacional — elige 2 frutas o 1 sola (miel y granola / limón y chile)",p:45},
  {id:"fr06",name:"Vaso Fruta con Yogurt — elige 2 frutas o 1 sola, miel y granola o sólo yogurt",p:55},
]},
/* ─── 3. HUEVOS AL GUSTO ────────────────────────────────────── */
{id:"huevos",name:"Huevos al Gusto",e:"🍳",items:[
  {id:"hu01",name:"Huevos con Jamón — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu02",name:"Huevos con Salchicha — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu03",name:"Huevos con Tocino — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu04",name:"Huevos con Chorizo — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu05",name:"Huevos Revueltos Naturales — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu06",name:"Huevos con Cebolla — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu07",name:"Huevos a la Mexicana — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu08",name:"Huevos con Espinaca — con frijoles refritos, totopos y queso rallado",p:75},
  {id:"hu09",name:"Huevos Estrellados Naturales — 2 fritos sobre tortilla de maíz, frijoles refritos, totopos y queso",p:75},
  {id:"hu10",name:"Huevos con Machaca — revueltos con carne de res y pico de gallo, acompañados de 3 tortillas de harina",p:120},
  {id:"hu11",name:"Huevos Divorciados — 2 fritos sobre tortilla de maíz, uno con salsa verde y otro con roja, separados por frijoles",p:80},
  {id:"hu12",name:"Huevos Rancheros — 2 fritos sobre tortilla de maíz, bañados con salsa verde",p:80},
  {id:"hu13",name:"Huevos al Albañil — revueltos bañados con salsa verde o roja",p:80},
  /* Omelettes */
  {id:"hu14",name:"Huevo con Tortilla — huevo al gusto servido con tortillas de maíz, frijoles refritos y queso rallado",p:75},
  {id:"om01",name:"Omelette de Espinaca",p:95},
  {id:"om02",name:"Omelette de Tocino",p:95},
  {id:"om03",name:"Omelette de Salchicha",p:95},
  {id:"om04",name:"Omelette de Jamón",p:95},
  {id:"om05",name:"Omelette de Quesillo",p:100},
  {id:"om06",name:"Omelette de Atún",p:115},
  {id:"om07",name:"Omelette de Champiñones",p:115},
]},
/* ─── 4. CON HARINA ─────────────────────────────────────────── */
{id:"harina",name:"Con Harina",e:"🌯",items:[
  /* Sincronizadas */
  {id:"ha01",name:"Sincronizada Sencilla — quesillo y jamón, crema, cebolla, jitomate, aguacate y lechuga",p:55},
  {id:"ha02",name:"Sincronizada Hawaiana — quesillo, jamón y piña, crema, cebolla, jitomate, aguacate y lechuga",p:65},
  /* Burritas */
  {id:"ha03",name:"Burrita Sencilla — 3 tortillas, quesillo y jamón, crema, cebolla, jitomate, aguacate y lechuga",p:65},
  {id:"ha04",name:"Burrita Hawaiana — 3 tortillas, quesillo, jamón y piña, crema, cebolla, jitomate, aguacate y lechuga",p:75},
  /* Burritos */
  {id:"ha05",name:"Burrito Choriqueso — quesillo, cebolla, chorizo y frijol refrito",p:95},
  {id:"ha06",name:"Burrito de Pollo — pollo, cebolla, pimiento, quesillo y jitomate",p:105},
  {id:"ha07",name:"Burrito de Bistec — bistec, cebolla, pimiento, quesillo y jitomate",p:115},
  {id:"ha08",name:"Burrito Campechano — quesillo, cebolla, chorizo, bistec y frijol refrito",p:130},
  {id:"ha09",name:"Burrito Machaca — carne de res, pico de gallo, huevo y frijol",p:105},
]},
/* ─── 5. SANDWICHERÍA ───────────────────────────────────────── */
{id:"sandwicheria",name:"Sandwichería",e:"🥪",items:[
  /* Sándwich Sencillo */
  {id:"sw01",name:"Sándwich de Huevo — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:60},
  {id:"sw02",name:"Sándwich de Jamón — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:60},
  {id:"sw03",name:"Sándwich de Atún — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:75},
  {id:"sw04",name:"Sándwich de Pierna — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:75},
  {id:"sw05",name:"Sándwich de Pollo — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:75},
  {id:"sw06",name:"Sándwich de Salchicha — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:75},
  {id:"sw07",name:"Sándwich de Champiñones — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga, queso amarillo",p:90},
  /* Sándwich Combinado */
  {id:"sw08",name:"Sándwich Combinado Jamón-Huevo — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:75},
  {id:"sw09",name:"Sándwich Combinado Atún a la Mexicana — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  {id:"sw10",name:"Sándwich Combinado Huevo-Salchicha — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  {id:"sw11",name:"Sándwich Combinado Pollo-Quesillo — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  {id:"sw12",name:"Sándwich Combinado Pollo-Pierna — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  {id:"sw13",name:"Sándwich Combinado Salchicha-Pierna — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  {id:"sw14",name:"Sándwich Combinado Salchicha-Quesillo — pan integral o blanco, frijol, mayonesa, jitomate, aguacate, cebolla, lechuga",p:80},
  /* Club Sándwich */
  {id:"sw15",name:"Club Sándwich — pan blanco con papas de hojuela natural",p:110},
  /* Bisquet */
  {id:"sw16",name:"Bisquet con Jamón — bisquet salado con jamón, quesillo y frijol",p:70},
  /* Cuernito */
  {id:"sw17",name:"Cuernito de Jamón — frijol, mayonesa, jitomate, aguacate, cebolla, lechuga y queso amarillo",p:75},
  {id:"sw18",name:"Cuernito de Pierna Española — frijol, mayonesa, jitomate, aguacate, cebolla, lechuga y queso amarillo",p:75},
  {id:"sw19",name:"Cuernito de Salchicha — frijol, mayonesa, jitomate, aguacate, cebolla, lechuga y queso amarillo",p:90},
  {id:"sw20",name:"Cuernito de Atún — frijol, mayonesa, jitomate, aguacate, cebolla, lechuga y queso amarillo",p:90},
  {id:"sw20b",name:"Cuernito de Quesillo",p:95},
  /* Molletes */
  {id:"sw21",name:"Molletes Sencillos — frijol, crema y quesillo",p:75},
  {id:"sw22",name:"Molletes con Jamón — frijol, crema, quesillo y jamón",p:85},
  {id:"sw23",name:"Molletes con Salchicha — frijol, crema, quesillo y salchicha",p:85},
  {id:"sw24",name:"Molletes con Chorizo — frijol, crema, quesillo y chorizo",p:85},
  {id:"sw25",name:"Molletes con Tocino — frijol, crema, quesillo y tocino",p:90},
  /* Baguette */
  {id:"sw26",name:"Baguette de Jamón — frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"sw27",name:"Baguette de Huevo — frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"sw28",name:"Baguette de Pierna — frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"sw29",name:"Baguette de Atún — frijol, mayonesa, jitomate, aguacate y cebolla",p:105},
  {id:"sw30",name:"Baguette de Pollo — frijol, mayonesa, jitomate, aguacate y cebolla",p:105},
]},
/* ─── 6. TORTAS ─────────────────────────────────────────────── */
{id:"tortas",name:"Tortas",e:"🥖",items:[
  /* Torta de Chilaquiles Verdes o Rojos */
  {id:"to01",name:"Torta Chilaquiles Sencillos — chilaquiles verdes o rojos, frijol, cebolla, crema y queso",p:65},
  {id:"to02",name:"Torta Chilaquiles con Huevo — chilaquiles verdes o rojos, frijol, cebolla, crema y queso",p:75},
  {id:"to03",name:"Torta Chilaquiles con Jamón — chilaquiles verdes o rojos, frijol, cebolla, crema y queso",p:75},
  {id:"to04",name:"Torta Chilaquiles con Chorizo — chilaquiles verdes o rojos, frijol, cebolla, crema y queso",p:75},
  {id:"to05",name:"Torta Chilaquiles con Quesillo — chilaquiles verdes o rojos, frijol, cebolla, crema y queso",p:80},
  {id:"to06",name:"Torta Chilaquiles con Pollo — chilaquiles verdes o rojos, pollo deshebrado, frijol, cebolla, crema y queso",p:85},
  {id:"to07",name:"Torta Chilaquiles con Milanesa — chilaquiles verdes o rojos, milanesa de res o pollo, frijol, cebolla, crema y queso",p:90},
  /* Torta Especial */
  {id:"to08",name:"Torta Niza — jamón, milanesa, salchicha, huevo, chorizo, pierna, quesillo, queso amarillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:110},
  /* Tortas 1 Ingrediente */
  {id:"to09",name:"Torta de Huevo — frijol, mayonesa, jitomate, aguacate y cebolla",p:70},
  {id:"to10",name:"Torta de Jamón — frijol, mayonesa, jitomate, aguacate y cebolla",p:70},
  {id:"to11",name:"Torta de Pierna — frijol, mayonesa, jitomate, aguacate y cebolla",p:70},
  {id:"to12",name:"Torta de Salchicha — frijol, mayonesa, jitomate, aguacate y cebolla",p:70},
  {id:"to13",name:"Torta de Pollo Asado — frijol, mayonesa, jitomate, aguacate y cebolla",p:75},
  {id:"to14",name:"Torta de Milanesa de Pollo — frijol, mayonesa, jitomate, aguacate y cebolla",p:75},
  {id:"to15",name:"Torta de Milanesa de Res — frijol, mayonesa, jitomate, aguacate y cebolla",p:75},
  {id:"to16",name:"Torta Solo de Quesillo — frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  /* Tortas 2 Ingredientes */
  {id:"to17",name:"Torta Al Pastor con Quesillo — frijol, cebolla, cilantro, acompañado de limón y salsa",p:95},
  {id:"to18",name:"Torta Huevo-Quesillo — frijol, mayonesa, jitomate, aguacate y cebolla",p:80},
  {id:"to19",name:"Torta Huevo-Salchicha — frijol, mayonesa, jitomate, aguacate y cebolla",p:80},
  {id:"to20",name:"Torta Huevo-Jamón — frijol, mayonesa, jitomate, aguacate y cebolla",p:80},
  {id:"to21",name:"Torta Huevo-Chorizo — frijol, mayonesa, jitomate, aguacate y cebolla",p:80},
  {id:"to22",name:"Torta Milanesa-Huevo — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  {id:"to23",name:"Torta Milanesa-Jamón — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  {id:"to24",name:"Torta Milanesa-Quesillo — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  {id:"to25",name:"Torta Milanesa-Chorizo — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  {id:"to26",name:"Torta Milanesa-Salchicha — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  {id:"to27",name:"Torta Milanesa-Pierna — frijol, mayonesa, jitomate, aguacate y cebolla",p:85},
  /* Tortas 3 Ingredientes */
  {id:"to28",name:"Torta Zapoteca — huevo, chorizo y pierna, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to29",name:"Torta Zoque — jamón, quesillo y piña, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to30",name:"Torta Huaxteca — salchicha, queso amarillo y chorizo, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to31",name:"Torta Mazahua — huevo, chorizo y jamón, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to32",name:"Torta Mexica — salchicha, piña y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to33",name:"Torta Mixteca — jamón, queso amarillo y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to34",name:"Torta Tarasco — pierna, salchicha y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:90},
  {id:"to35",name:"Torta Azteca — milanesa, pierna y piña, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to36",name:"Torta Inca — milanesa, huevo y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to37",name:"Torta Matlatzinca — milanesa, jamón y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to38",name:"Torta Maya — milanesa, chorizo y pierna, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to39",name:"Torta Mayo — milanesa, huevo y pierna, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to40",name:"Torta Olmeca — milanesa, pierna y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to41",name:"Torta Otomí — milanesa, pierna y salchicha, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to42",name:"Torta Purépecha — milanesa, piña y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to43",name:"Torta Tolteca — milanesa, chorizo y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to44",name:"Torta Totonaca — milanesa, salchicha y piña, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to45",name:"Torta Triqui — milanesa, jamón y piña, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to46",name:"Torta Teotihuacana — milanesa, huevo y jamón, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
  {id:"to47",name:"Torta Tlapaneco — milanesa, salchicha y quesillo, frijol, mayonesa, jitomate, aguacate y cebolla",p:95},
]},
/* ─── 7. MAÍZ ───────────────────────────────────────────────── */
{id:"maiz",name:"Maíz",e:"🌽",items:[
  /* Chilaquiles Verdes o Rojos */
  {id:"ma01",name:"Chilaquiles Sencillos Chicos — verdes o rojos, cebolla, crema y queso",p:55},
  {id:"ma02",name:"Chilaquiles Sencillos Grandes — verdes o rojos, cebolla, crema y queso",p:65},
  {id:"ma03",name:"Chilaquiles con Jamón Chicos — verdes o rojos, cebolla, crema y queso",p:60},
  {id:"ma04",name:"Chilaquiles con Jamón Grandes — verdes o rojos, cebolla, crema y queso",p:70},
  {id:"ma05",name:"Chilaquiles con Huevo Chicos — verdes o rojos, cebolla, crema y queso",p:60},
  {id:"ma06",name:"Chilaquiles con Huevo Grandes — verdes o rojos, cebolla, crema y queso",p:70},
  {id:"ma07",name:"Chilaquiles con Salchicha Chicos — verdes o rojos, cebolla, crema y queso",p:60},
  {id:"ma08",name:"Chilaquiles con Salchicha Grandes — verdes o rojos, cebolla, crema y queso",p:70},
  {id:"ma09",name:"Chilaquiles con Chorizo Chicos — verdes o rojos, cebolla, crema y queso",p:60},
  {id:"ma10",name:"Chilaquiles con Chorizo Grandes — verdes o rojos, cebolla, crema y queso",p:70},
  {id:"ma10b",name:"Chilaquiles con Pollo Chicos — verdes o rojos, cebolla, crema y queso",p:65},
  {id:"ma11",name:"Chilaquiles con Pollo Grandes — verdes o rojos, cebolla, crema y queso",p:80},
  {id:"ma12",name:"Chilaquiles con Bistec Chicos — verdes o rojos, cebolla, crema y queso",p:85},
  {id:"ma13",name:"Chilaquiles con Bistec Grandes — verdes o rojos, cebolla, crema y queso",p:105},
  {id:"ma14",name:"Chilaquiles con Milanesa Chicos — verdes o rojos, cebolla, crema y queso",p:85},
  {id:"ma15",name:"Chilaquiles con Milanesa Grandes — verdes o rojos, cebolla, crema y queso",p:105},
  /* Tacos Dorados — orden 3 piezas */
  {id:"ma16",name:"Tacos Dorados de Pollo (3 pzs) — cebolla, crema, aguacate, queso, jitomate, lechuga y frijoles de cortesía",p:80},
  {id:"ma17",name:"Tacos Dorados de Jamón (3 pzs) — cebolla, crema, aguacate, queso, jitomate, lechuga y frijoles de cortesía",p:75},
  {id:"ma18",name:"Tacos Dorados de Quesillo (3 pzs) — cebolla, crema, aguacate, queso, jitomate, lechuga y frijoles de cortesía",p:80},
  {id:"ma19",name:"Tacos Dorados Mixtos (3 pzs) — pollo, jamón y quesillo, cebolla, crema, aguacate, queso, jitomate, lechuga y frijoles",p:75},
  {id:"ma20",name:"Tacos Dorados Ahogados — salsa verde o roja, pollo, jamón o quesillo (3 pzs)",p:75},
  /* Enchiladas Sencillas — 4 piezas */
  {id:"ma21",name:"Enchiladas Verdes (4 pzs) — rellenas de jamón, pollo, chorizo o quesillo, cebolla, crema y queso",p:85},
  {id:"ma22",name:"Enchiladas Rojas (4 pzs) — rellenas de jamón, pollo, chorizo o quesillo, cebolla, crema y queso",p:85},
  {id:"ma23",name:"Enchiladas Divorciadas (4 pzs) — salsa verde y roja, separadas por frijoles, cebolla, crema y queso",p:90},
  {id:"ma24",name:"Enchiladas en Mole (4 pzs) — rellenas de jamón, pollo, chorizo o quesillo, cebolla, crema y queso",p:90},
  {id:"ma25",name:"Enchiladas Suizas Verdes (4 pzs) — salsa verde con quesillo gratinado y crema",p:95},
  {id:"ma26",name:"Enchiladas Suizas Rojas (4 pzs) — salsa roja con quesillo gratinado y crema",p:95},
  {id:"ma27",name:"Enfrijoladas (4 pzs) — rellenas de jamón, pollo, chorizo o quesillo",p:85},
  /* Enchiladas Especiales */
  {id:"ma28",name:"Enchiladas Las Guerreras — enchiladas verdes o rojas coronadas con bistec asado, crema, cebolla y queso (4 pzs)",p:145},
  {id:"ma29",name:"Enchiladas El Gratinado del Sol — enchiladas verdes o rojas con queso gratinado, crema, cebolla y queso (4 pzs)",p:120},
  {id:"ma30",name:"Enchiladas Xochitl (Flor del Alba) — enchiladas verdes o rojas con huevo al gusto, crema, cebolla y queso (4 pzs)",p:110},
  {id:"ma31",name:"Enchiladas Tlequetzal (Fuego Precioso) — enchiladas verdes o rojas con chorizo, crema, cebolla y queso (4 pzs)",p:120},
  {id:"ma32",name:"Enchiladas Cuauhtli (Águila Dorada) — enchiladas verdes o rojas con milanesa, crema, cebolla y queso (4 pzs)",p:155},
  /* Sopa */
  {id:"ma33",name:"Sopa Azteca — tortilla, crema, quesillo, aguacate, chile árbol, acompañada con bolillo",p:80},
]},
/* ─── 8. LOS CLÁSICOS ───────────────────────────────────────── */
{id:"clasicos",name:"Los Clásicos",e:"🧇",items:[
  {id:"cl01",name:"Hot Cakes Sencillos (2 pzs) — lechera, chocolate, mermelada o miel",p:60},
  {id:"cl01w",name:"Waffles Sencillos (2 pzs) — lechera, chocolate, mermelada o miel",p:60},
  {id:"cl02",name:"Hot Cakes con Fruta (2 pzs) — con fruta, lechera, chocolate, mermelada o miel",p:70},
  {id:"cl02w",name:"Waffles con Fruta (2 pzs) — con fruta, lechera, chocolate, mermelada o miel",p:70},
  {id:"cl02b",name:"Hot Cakes con Tocino (2 pzs) — tocino crujiente, lechera, chocolate, mermelada o miel",p:80},
  {id:"cl03",name:"Pan Dulce (3 pzs)",p:25},
  {id:"cl04",name:"Pan Tostado (2 pzs) — lechera, chocolate, mermelada, mantequilla o miel",p:20},
  {id:"cl05",name:"Bisquet — lechera, chocolate, mermelada o miel",p:45},
]},
/* ─── 9. BEBIDAS CALIENTES ──────────────────────────────────── */
{id:"beb_cal",name:"Bebidas Calientes",e:"☕",items:[
  {id:"bc01",name:"Café de Olla",p:35},
  {id:"bc02",name:"Café con Leche Entera",p:40},
  {id:"bc03",name:"Café con Leche Deslactosada",p:45},
  {id:"bc04",name:"Cappuccino",p:60},
  {id:"bc05",name:"Chocolate Caliente",p:55},
  {id:"bc06",name:"Té Doce Flores",p:35},
  {id:"bc07",name:"Té Siete Azahares",p:35},
  {id:"bc08",name:"Té Manzanilla",p:35},
  {id:"bc09",name:"Té Limón",p:35},
  {id:"bc10",name:"Té Hierbabuena",p:35},
  {id:"bc11",name:"Té Verde",p:35},
]},
/* ─── 10. BEBIDAS FRÍAS ─────────────────────────────────────── */
{id:"beb_frias",name:"Bebidas Frías",e:"🥤",items:[
  /* Licuados */
  {id:"bf01",name:"Licuado ½L Leche Entera — amaranto, avena, chocolate, fresa, nuez, papaya, plátano, granola, guayaba, manzana, melón o mamey",p:35},
  {id:"bf02",name:"Licuado 1L Leche Entera — amaranto, avena, chocolate, fresa, nuez, papaya, plátano, granola, guayaba, manzana, melón o mamey",p:70},
  {id:"bf03",name:"Licuado ½L Deslactosada — amaranto, avena, chocolate, fresa, nuez, papaya, plátano, granola, guayaba, manzana, melón o mamey",p:40},
  {id:"bf04",name:"Licuado 1L Deslactosada — amaranto, avena, chocolate, fresa, nuez, papaya, plátano, granola, guayaba, manzana, melón o mamey",p:80},
  /* Esquimos */
  {id:"bf05",name:"Esquimo Café ½L",p:60},
  {id:"bf06",name:"Esquimo Chocolate ½L",p:60},
  
  {id:"bf08",name:"Esquimo Fresa ½L",p:60},
  {id:"bf09",name:"Esquimo Moka ½L",p:60},
  {id:"bf10",name:"Esquimo Nuez ½L",p:60},
  {id:"bf11",name:"Esquimo Pistache ½L",p:60},
  {id:"bf12",name:"Esquimo Rompope ½L",p:60},
  {id:"bf13",name:"Esquimo Tres Leches ½L",p:60},
  {id:"bf14",name:"Esquimo Vainilla ½L",p:60},
  /* Smoothies */
  {id:"bf15",name:"Smoothie Fresa ½L",p:75},
  {id:"bf16",name:"Smoothie Mango ½L",p:75},
  {id:"bf17",name:"Smoothie Blue Berry ½L",p:75},
  {id:"bf18",name:"Smoothie Zarzamora ½L",p:75},
  {id:"bf19",name:"Smoothie Frutos Rojos ½L",p:75},
  /* Frappé */
  {id:"bf20",name:"Frappé Café ½L",p:75},
  {id:"bf21",name:"Frappé Chocolate ½L",p:75},
  {id:"bf22",name:"Frappé Nuez ½L",p:75},
  {id:"bf23",name:"Frappé Rompope ½L",p:75},
  {id:"bf24",name:"Frappé Vainilla ½L",p:75},
  {id:"bf25",name:"Frappé Fresa ½L",p:75},
  {id:"bf26",name:"Frappé Moka ½L",p:75},
  {id:"bf27",name:"Frappé Cookies and Cream ½L",p:85},
  /* Agua de Fruta */
  /* Los ids fr07/fr08 se conservan a proposito: order_items guarda itemId y
     mantenerlos evita romper la resolucion de categoria de pedidos anteriores. */
  {id:"fr07",name:"Agua de Fruta ½L — melón, sandía, limón, guayaba, avena o pepino (1 ingrediente)",p:25},
  {id:"bf28",name:"Agua de Fruta 1 ingrediente 1L — melón, sandía, limón, guayaba, avena o pepino",p:40},
  {id:"fr08",name:"Agua del Día ½L",p:20},
  {id:"bf29",name:"Agua del Día 1L",p:35},
  {id:"bf30",name:"Coca Cola 600ml",p:30},
]},
/* ─── 11. JUGOS ─────────────────────────────────────────────── */
{id:"jugos",name:"Jugos",e:"🍊",items:[
  /* Básicos */
  {id:"ju01",name:"Jugo Naranja ½L",p:35},
  {id:"ju02",name:"Jugo Naranja 1L",p:70},
  {id:"ju03",name:"Jugo Zanahoria ½L",p:30},
  {id:"ju04",name:"Jugo Zanahoria 1L",p:60},
  {id:"ju05",name:"Jugo Toronja ½L",p:35},
  {id:"ju06",name:"Jugo Toronja 1L",p:70},
  {id:"ju07",name:"Jugo Verde ½L",p:45},
  {id:"ju08",name:"Jugo Verde 1L",p:90},
  {id:"ju09",name:"Vampiro ½L — betabel, apio, piña, naranja y zanahoria",p:45},
  {id:"ju10",name:"Vampiro 1L — betabel, apio, piña, naranja y zanahoria",p:90},
  /* 2 Ingredientes */
  {id:"ju11",name:"Naranja-Papaya ½L",p:40},
  {id:"ju12",name:"Naranja-Papaya 1L",p:80},
  {id:"ju13",name:"Naranja-Zanahoria ½L",p:35},
  {id:"ju14",name:"Naranja-Zanahoria 1L",p:70},
  {id:"ju15",name:"Naranja-Fresa ½L",p:40},
  {id:"ju16",name:"Naranja-Fresa 1L",p:80},
  {id:"ju17",name:"Zanahoria-Papa ½L",p:35},
  {id:"ju18",name:"Zanahoria-Papa 1L",p:70},
  {id:"ju19",name:"Zanahoria-Betabel ½L",p:35},
  {id:"ju20",name:"Zanahoria-Betabel 1L",p:70},
  {id:"ju21",name:"Zanahoria-Manzana ½L",p:35},
  {id:"ju22",name:"Zanahoria-Manzana 1L",p:70},
  /* Especiales */
  {id:"ju25",name:"Digestivo ½L — zanahoria, naranja y jengibre",p:45},
  {id:"ju26",name:"Digestivo 1L — zanahoria, naranja y jengibre",p:90},
  {id:"ju27",name:"Súper Combustible ½L — sandía, limón, naranja, piña, fresa y agua",p:45},
  {id:"ju28",name:"Súper Combustible 1L — sandía, limón, naranja, piña, fresa y agua",p:90},
  {id:"ju29",name:"Multivitamínico ½L — limón, naranja, espinaca, plátano, pepino, jengibre, miel y agua",p:45},
  {id:"ju30",name:"Multivitamínico 1L — limón, naranja, espinaca, plátano, pepino, jengibre, miel y agua",p:90},
  /* Limpieza de Colon */
  {id:"ju31",name:"Limpieza de Colon Base Manzana ½L — jengibre, apio, perejil, manzana, pepino, naranja y agua",p:45},
  {id:"ju32",name:"Limpieza de Colon Base Manzana 1L — jengibre, apio, perejil, manzana, pepino, naranja y agua",p:90},
  {id:"ju33",name:"Limpieza de Colon Base Espinaca ½L — pepino, papaya, nopal, jengibre, espinaca, naranja y agua",p:45},
  {id:"ju34",name:"Limpieza de Colon Base Espinaca 1L — pepino, papaya, nopal, jengibre, espinaca, naranja y agua",p:90},
  /* Antigripal */
  {id:"ju35",name:"Antigripal Base Naranja ½L — naranja, piña, guayaba, jengibre, limón y miel",p:45},
  {id:"ju36",name:"Antigripal Base Naranja 1L — naranja, piña, guayaba, jengibre, limón y miel",p:90},
  {id:"ju37",name:"Antigripal Base Zanahoria ½L — naranja, toronja, zanahoria, jengibre y limón",p:50},
  {id:"ju38",name:"Antigripal Base Zanahoria 1L — naranja, toronja, zanahoria, jengibre y limón",p:100},
  /* Antioxidante */
  {id:"ju39",name:"Antioxidante Base Betabel ½L — betabel, naranja, zanahoria, pepino, apio y jengibre",p:45},
  {id:"ju40",name:"Antioxidante Base Betabel 1L — betabel, naranja, zanahoria, pepino, apio y jengibre",p:90},
  {id:"ju41",name:"Antioxidante Base Papaya ½L — papaya y naranja",p:40},
  {id:"ju42",name:"Antioxidante Base Papaya 1L — papaya y naranja",p:80},
  {id:"ju43",name:"Antioxidante Base Jengibre ½L — jengibre, piña, naranja, pepino, apio, manzana y agua",p:45},
  {id:"ju44",name:"Antioxidante Base Jengibre 1L — jengibre, piña, naranja, pepino, apio, manzana y agua",p:90},
  /* Baja Azúcar */
  {id:"ju45",name:"Baja Azúcar Base Apio ½L — apio, zanahoria, espinaca, pepino, manzana y agua",p:45},
  {id:"ju46",name:"Baja Azúcar Base Apio 1L — apio, zanahoria, espinaca, pepino, manzana y agua",p:90},
  {id:"ju47",name:"Baja Azúcar Base Zanahoria ½L — zanahoria, apio, espinaca y agua",p:45},
  {id:"ju48",name:"Baja Azúcar Base Zanahoria 1L — zanahoria, apio, espinaca y agua",p:90},
  /* Revitalizante */
  {id:"ju49",name:"Revitalizante Base Fresa ½L — fresa, piña, linaza, naranja y agua",p:45},
  {id:"ju50",name:"Revitalizante Base Fresa 1L — fresa, piña, linaza, naranja y agua",p:90},
  {id:"ju51",name:"Revitalizante Base Jengibre ½L — manzana, limón, jengibre, naranja y agua",p:45},
  {id:"ju52",name:"Revitalizante Base Jengibre 1L — manzana, limón, jengibre, naranja y agua",p:90},
  /* Antianémico */
  {id:"ju53",name:"Antianémico Base Betabel ½L — betabel, naranja y zanahoria",p:45},
  {id:"ju54",name:"Antianémico Base Betabel 1L — betabel, naranja y zanahoria",p:90},
  {id:"ju55",name:"Antianémico Base Espinaca ½L — naranja y espinaca",p:40},
  {id:"ju56",name:"Antianémico Base Espinaca 1L — naranja y espinaca",p:80},
  {id:"ju57",name:"Antianémico Base Piña ½L — piña, perejil, naranja y agua",p:45},
  {id:"ju58",name:"Antianémico Base Piña 1L — piña, perejil, naranja y agua",p:90},
  /* Colesterol */
  {id:"ju59",name:"Colesterol Base Manzana ½L — manzana, zanahoria y avena",p:45},
  {id:"ju60",name:"Colesterol Base Manzana 1L — manzana, zanahoria y avena",p:90},
  {id:"ju61",name:"Colesterol Base Perejil ½L — perejil y zanahoria",p:35},
  {id:"ju62",name:"Colesterol Base Perejil 1L — perejil y zanahoria",p:70},
  {id:"ju63",name:"Colesterol Base Piña ½L — piña, limón, apio y agua",p:45},
  {id:"ju64",name:"Colesterol Base Piña 1L — piña, limón, apio y agua",p:90},
  /* Energizante */
  {id:"ju65",name:"Energizante Base Cúrcuma ½L — cúrcuma, zanahoria, betabel y agua",p:45},
  {id:"ju66",name:"Energizante Base Cúrcuma 1L — cúrcuma, zanahoria, betabel y agua",p:90},
  {id:"ju67",name:"Energizante Base Plátano ½L — plátano, naranja, granola y miel",p:45},
  {id:"ju68",name:"Energizante Base Plátano 1L — plátano, naranja, granola y miel",p:90},
  /* Baja Ácido Úrico */
  {id:"ju69",name:"Baja Ácido Úrico Base Fresa ½L — fresa, manzana, limón, jugo de naranja y agua",p:45},
  {id:"ju70",name:"Baja Ácido Úrico Base Fresa 1L — fresa, manzana, limón, jugo de naranja y agua",p:90},
  {id:"ju71",name:"Baja Ácido Úrico Base Apio ½L — apio, zanahoria, piña, naranja y agua",p:45},
  {id:"ju72",name:"Baja Ácido Úrico Base Apio 1L — apio, zanahoria, piña, naranja y agua",p:90},
  /* Fortalece Sistema Inmune */
  {id:"ju73",name:"Fortalece Sistema Inmune Base Ajo ½L — ajo, toronja, jengibre y naranja",p:45},
  {id:"ju74",name:"Fortalece Sistema Inmune Base Ajo 1L — ajo, toronja, jengibre y naranja",p:90},
  /* Gastritis */
  {id:"ju75",name:"Gastritis Base Papa ½L — zanahoria y papa",p:35},
  {id:"ju76",name:"Gastritis Base Papa 1L — zanahoria y papa",p:70},
  {id:"ju77",name:"Gastritis Base Papaya ½L — papaya, linaza, miel y agua",p:45},
  {id:"ju78",name:"Gastritis Base Papaya 1L — papaya, linaza, miel y agua",p:90},
  /* Desintoxicación */
  {id:"ju79",name:"Desintoxicación Base Papaya ½L — papaya, limón, naranja y agua",p:45},
  {id:"ju80",name:"Desintoxicación Base Papaya 1L — papaya, limón, naranja y agua",p:90},
  {id:"ju81",name:"Desintoxicación Base Betabel ½L — betabel, jengibre, limón, naranja y agua",p:45},
  {id:"ju82",name:"Desintoxicación Base Betabel 1L — betabel, jengibre, limón, naranja y agua",p:90},
  /* Baja Presión */
  {id:"ju83",name:"Baja Presión Base Espinaca ½L — espinaca, apio, plátano, naranja y agua",p:45},
  {id:"ju84",name:"Baja Presión Base Espinaca 1L — espinaca, apio, plátano, naranja y agua",p:90},
  {id:"ju85",name:"Baja Presión Base Pepino ½L — pepino, ajo, naranja y agua",p:45},
  {id:"ju86",name:"Baja Presión Base Pepino 1L — pepino, ajo, naranja y agua",p:90},
  {id:"ju87",name:"Baja Presión Base Apio ½L — apio, limón, chía, naranja y agua",p:45},
  {id:"ju88",name:"Baja Presión Base Apio 1L — apio, limón, chía, naranja y agua",p:90},
]},
/* ─── 12. ESPECIALES DEL DÍA ────────────────────────────────── */
{id:"especiales",name:"Especiales del Día",e:"⭐",items:[
  {id:"es01",name:"Lunes — Pasta Pesto Artesanal (consultar guisado del día)",p:0},
  {id:"es02",name:"Lunes — Pasta a la Boloñesa Artesanal (consultar guisado del día)",p:0},
  {id:"es03",name:"Martes / Miércoles — Taco de Guisado (frijol, arroz, tortilla doble) por taco",p:35},
  {id:"es03b",name:"Viernes — Taco de Pastor",p:45},
  {id:"es03c",name:"Viernes — Taco de Pastor con Quesillo",p:55},
  {id:"es04",name:"Viernes — Taco de Bistec",p:35},
  {id:"es05",name:"Viernes — Taco de Longaniza",p:35},
  {id:"es06",name:"Viernes — Taco Campechano",p:40},
  {id:"es07",name:"Viernes — Taco de Pechuga",p:35},
  {id:"es08",name:"Viernes — Paquete 1: 2 tacos (bistec, longaniza o pechuga) + Coca Cola",p:95},
  {id:"es09",name:"Viernes — Paquete 2: 2 tacos (bistec, longaniza, pechuga o campechano) + Coca Cola",p:100},
  {id:"es10",name:"Platillo — elige 1 proteína (milanesa de res, milanesa de pollo, bistec encebollado, bistec de res o bistec de pollo) y 1 guarnición (ensalada mixta de lechuga o ensalada mixta de verduras al vapor)",p:80},
]},
/* ─── 13. PASTAS ───────────────────────────────────────────── */
{id:"pastas",name:"Pastas",e:"🍝",items:[
  {id:"pa01",name:"Pasta Pesto Genovés — Tagliolini con pollo páprika, 4 piezas de pan de ajo",p:260},
  {id:"pa08",name:"Pasta Pesto Genovés Media Orden — Tagliolini con pollo páprika, 2 piezas de pan de ajo",p:130},
  {id:"pa02",name:"Pasta Alfredo con Jamón — Fettuccine cremosa con jamón",p:199},
  {id:"pa03",name:"Pasta Alfredo con Pollo — Fettuccine cremosa con pollo",p:199},
  {id:"pa04",name:"Pasta alla Bolognese — Fettuccine con ragú de res, 4 piezas de pan de ajo",p:240},
  {id:"pa09",name:"Pasta alla Bolognese Media Orden — Fettuccine con ragú de res, 2 piezas de pan de ajo",p:120},
  {id:"pa05",name:"Pasta al Ajillo — Cherry al horno, pechuga a la pimienta, 4 piezas de pan de ajo",p:220},
  {id:"pa10",name:"Pasta al Ajillo Media Orden — Cherry al horno, pechuga a la pimienta, 4 piezas de pan de ajo",p:110},
  {id:"pa11",name:"Pasta Strogonoff Cremoso — Con pollo jugoso, disco de queso aderezado, 4 piezas de pan de ajo",p:240},
  {id:"pa12",name:"Pasta Strogonoff Cremoso Media Orden — Con pollo jugoso, disco de queso aderezado, 2 piezas de pan de ajo",p:120},
  {id:"pa13",name:"Pasta Ai Quattro Formaggi — Fusión de cuatro quesos, 4 piezas de pan de ajo",p:240},
  {id:"pa14",name:"Pasta Ai Quattro Formaggi Media Orden — Fusión de cuatro quesos, 2 piezas de pan de ajo",p:120},
  {id:"pa06",name:"Pan de ajo (4 piezas) — combo con pasta",p:30},
  {id:"pa07",name:"Pan de ajo sin pasta (4 piezas)",p:40},
]},

/* ─── 14. PLÁSTICOS / DESECHABLES ──────────────────────────── */
{id:"plasticos",name:"Plásticos / Desechables",e:"🛍️",items:[
  {id:"pl00a",name:"Vaso solo o con tapa ½L 12oz",p:5},
  {id:"pl00b",name:"Vaso solo o con tapa 1L",p:7},
  {id:"pl00c",name:"Charola no.7 o mini",p:5},
  {id:"pl00d",name:"Contenedor hamburguesero",p:5},
  {id:"pl00e",name:"Contenedor de división no.8 o liso no.7",p:10},
  {id:"pl01",name:"Bolsa desechable",p:3},
  {id:"pl02",name:"Vaso desechable",p:5},
  {id:"pl03",name:"Tenedor desechable",p:2},
  {id:"pl04",name:"Cuchara desechable",p:2},
]},
/* ─── 14. PRODUCTO LIBRE ────────────────────────────────────── */
{id:"producto_libre",name:"Producto Libre",e:"✏️",items:[
  {id:"libre01",name:"Producto a describir (indica nombre y precio)",p:0,esLibre:true},
]},
];

/* ═══ INDICE DE CATEGORIAS ═══════════════════════════════════════════════
   order_items guarda `itemId` y `category` (el NOMBRE de la categoria al
   momento de tomar el pedido). Si un producto se mueve de categoria, ese
   `category` queda viejo. Por eso resolvemos siempre contra el MENU actual
   usando itemId, y solo caemos al campo guardado si no hay coincidencia.   */
const CAT_BY_ITEM_ID = {};
const CAT_ID_BY_NAME = {};
MENU.forEach(c=>{
  CAT_ID_BY_NAME[c.name] = c.id;
  c.items.forEach(i=>{ CAT_BY_ITEM_ID[i.id] = c.id; });
});

// Indice por NOMBRE de producto: ultimo recurso cuando el itemId guardado ya no
// existe en el MENU (p. ej. un producto renombrado o reestructurado).
const CAT_BY_ITEM_NAME = {};
MENU.forEach(c=>{ c.items.forEach(i=>{ CAT_BY_ITEM_NAME[i.name] = c.id; }); });

// Avisa una sola vez por producto irresoluble, para no llenar la consola.
const __catAvisados = new Set();

// Devuelve el id de categoria de un order_item, probando en orden:
//   1. itemId contra el MENU actual  — la fuente de verdad
//   2. nombre exacto del producto    — si el itemId quedo huerfano
//   3. nombre de categoria guardado  — si el producto ya no esta en el MENU
// null solo si nada de lo anterior resuelve.
function itemCatId(it){
  if(!it) return null;
  if(it.itemId   && CAT_BY_ITEM_ID[it.itemId])     return CAT_BY_ITEM_ID[it.itemId];
  if(it.itemName && CAT_BY_ITEM_NAME[it.itemName]) return CAT_BY_ITEM_NAME[it.itemName];
  if(it.category && CAT_ID_BY_NAME[it.category])   return CAT_ID_BY_NAME[it.category];
  const clave = it.itemId || it.itemName || '?';
  if(!__catAvisados.has(clave)){
    __catAvisados.add(clave);
    console.warn('[Xocoxtly] Sin categoria:', {itemId:it.itemId, itemName:it.itemName, category:it.category});
  }
  return null;
}

/* ═══ PDF (FIXED — fetches items directly) ═══ */
async function genPDF(order) {
  const __logo = await getLogoDataUrl();
  try {
    if (!window.jspdf) { alert('La librería de PDF no está disponible. Espera un momento y vuelve a intentar.'); return; }
    const snap = await store.collection('order_items').where('orderId','==',order.id).get();
    const items = snap.docs.map(normDoc).filter(i=>i.status!=='cancelled');
    if (!items.length) { alert('Este pedido no tiene productos registrados.'); return; }

    // Releer la orden desde Firestore para que IVA/envio/pago mixto siempre esten actualizados, sin importar el punto de entrada
    try { const _o = await store.collection('orders').doc(order.id).get(); if (_o && _o.exists) order = { ...order, ...normDoc(_o) }; } catch(_e){}

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({orientation:'portrait',unit:'mm',format:'a5'});
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    let y = 0;

    // ── Header
    doc.setFillColor(74,154,53); doc.rect(0,0,W,4,'F');
    doc.setFillColor(30,36,23); doc.rect(0,4,W,40,'F');
    try{
      if(__logo){
      // Placa blanca detras: el logo es JPEG (fondo blanco) y la cabecera es oscura.
      doc.setFillColor(255,255,255); doc.roundedRect(W/2-18-1.5,5-1.5,36+3,36+3,2.5,2.5,'F');
      doc.addImage(__logo,'JPEG',W/2-18,5,36,36);
    } else { throw new Error('sin logo'); }
    }catch(e){
      doc.setFont('helvetica','bold'); doc.setFontSize(24); doc.setTextColor(74,154,53);
      doc.text('XOCOXTLY', W/2, 24, {align:'center'});
    }
    doc.setFontSize(7.5); doc.setTextColor(100,130,90);
    doc.text('COMPROBANTE DE CUENTA', W/2, 46, {align:'center'});
    y = 56;

    // ── Order info box — dynamic height based on content
    let infoH = 30;
    if(order.clientName) infoH+=6;
    if(order.clientAddress) infoH+=5;
    doc.setFillColor(245,248,243); doc.roundedRect(9,y-7,W-18,infoH,3,3,'F');

    // Row 1: label (left) + date (right) — no overlap
    doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.setTextColor(25,25,25);
    doc.text(order.displayLabel||`Mesa ${order.tableNumber}`, 15, y);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(110,110,110);
    doc.text(fmtDt(order.createdAt), W-14, y, {align:'right'});
    y+=7;

    // Row 2: order number (left) + sale type (right if not mesa)
    if(order.orderNumber){
      doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(74,154,53);
      doc.text(`Pedido #${order.orderNumber}`, 15, y);
    }
    const stLabels={'domicilio':'Domicilio','mostrador':'Mostrador'};
    if(order.saleType&&order.saleType!=='mesa'){
      doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.setTextColor(80,80,80);
      doc.text(stLabels[order.saleType]||order.saleType, W-14, y, {align:'right'});
    }
    y+=6;

    // Row 3: waiter (left) + payment method (right) — separated clearly
    doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(60,60,60);
    doc.text('Atendido por: Asesor gastronómico', 15, y);
    if(order.paymentMethod){
      const pmLabel=payLabel(order.paymentMethod);
      doc.setFontSize(8); doc.setTextColor(80,80,80);
      doc.text(`Pago: ${pmLabel}`, W-14, y, {align:'right'});
    }
    y+=6;

    // Optional rows: client name + address
    if(order.clientName){
      doc.setFontSize(8.5); doc.setTextColor(40,40,40);
      doc.text(`Cliente: ${order.clientName}`, 15, y); y+=5.5;
    }
    if(order.comensales>0){
      doc.setFontSize(8.5); doc.setTextColor(40,40,40);
      doc.text(`Personas: ${order.comensales}`, 15, y); y+=5.5;
    }
    if(order.clientAddress){
      doc.setFontSize(8); doc.setTextColor(80,80,80);
      const addrLines=doc.splitTextToSize(`Domicilio: ${order.clientAddress}`, W-30);
      doc.text(addrLines, 15, y); y+=addrLines.length*4.2;
    }

    // Folio + cierre
    doc.setFontSize(7); doc.setTextColor(150,150,150);
    doc.text(`Folio: ${(order.id||'').slice(-8).toUpperCase()}`, 15, y);
    if(order.closedAt) doc.text(`Cierre: ${fmtDt(order.closedAt)}`, W-14, y, {align:'right'});
    y+=7;

    // ── Payment status stamp
    if(order.status==='closed'&&order.paymentMethod){
      const pmLabel = 'PAGADO — '+payLabel(order.paymentMethod);
      doc.setFillColor(237,247,234); doc.roundedRect(9,y-4,W-18,10,2,2,'F');
      doc.setDrawColor(74,154,53); doc.setLineWidth(.4); doc.roundedRect(9,y-4,W-18,10,2,2,'S');
      doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(40,120,30);
      doc.text(pmLabel, W/2, y+2.5, {align:'center'});
    } else {
      doc.setFillColor(255,251,235); doc.roundedRect(9,y-4,W-18,10,2,2,'F');
      doc.setDrawColor(217,119,6); doc.setLineWidth(.4); doc.roundedRect(9,y-4,W-18,10,2,2,'S');
      doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(146,64,14);
      doc.text('PAGO PENDIENTE', W/2, y+2.5, {align:'center'});
    }
    y+=14;

    // ── Table header
    const COL_PRICE_W = 16; // width for each price column
    const COL3_X = W-10;    // TOTAL right edge
    const COL2_X = COL3_X-COL_PRICE_W-3; // EXTRA right edge
    const COL1_X = COL2_X-COL_PRICE_W-3; // BASE right edge
    const NAME_W = COL1_X-16; // product name max width — wider to prevent overlap

    doc.setFillColor(74,154,53); doc.rect(9,y-5,W-18,10,'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(255,255,255);
    doc.text('PRODUCTO', 14, y+0.5);
    doc.text('BASE',  COL1_X, y+0.5, {align:'right'});
    doc.text('EXTRA', COL2_X, y+0.5, {align:'right'});
    doc.text('TOTAL', COL3_X, y+0.5, {align:'right'});
    y+=12;

    // Group identical items (same name + extras + notes)
    const groupedItems = groupItems(items);

    let grandTotal=0, alt=false, lastGrpPdf=null;
    const multiGrpPdf=hasPersonGroups(items);
    for(const {rep:it, qty} of groupedItems){
      if(multiGrpPdf && (it.groupName||'')!==lastGrpPdf){
        lastGrpPdf=it.groupName||'';
        doc.setFont('helvetica','bold'); doc.setFontSize(9.5); doc.setTextColor(40,40,40);
        doc.text(`Pedido de ${lastGrpPdf||'Sin nombre'}`, 14, y+1); y+=6;
        doc.setFont('helvetica','normal');
      }
      // ── calculate row height before drawing
      const base  = it.basePrice||it.price||0;
      const extra = it.extraCost||0;
      const unitTotal = it.price||0;
      const total = unitTotal * qty;
      const namePrefix = qty>1 ? `${qty}x ` : '';
      const nameLines = doc.splitTextToSize(namePrefix+(it.itemName||''), NAME_W);
      const validExtras = (it.extras||[]).filter(e=>e.name&&e.name.trim());
      const noteLines = it.notes ? doc.splitTextToSize('Nota: '+it.notes, NAME_W+10) : [];
      const rowH = nameLines.length*5 + validExtras.length*4.5 + noteLines.length*4 + 3;

      if(y+rowH>H-28){ doc.addPage(); y=15; alt=false; }

      // ── alternating background
      if(alt){ doc.setFillColor(248,253,246); doc.rect(9,y-4,W-18,rowH,'F'); }
      alt=!alt;

      // ── product name (may wrap)
      doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(20,20,20);
      // Render each wrapped line explicitly at 5 mm spacing to avoid jsPDF auto-spacing overlap with prices
      nameLines.forEach((ln, i) => doc.text(ln, 14, y + i * 5));

      // ── prices on first line only
      doc.setFontSize(8.5);
      doc.setTextColor(60,60,60);
      doc.text($f(base)+(qty>1?` ×${qty}`:''), COL1_X, y, {align:'right'});
      if(extra>0){
        doc.setTextColor(160,90,10);
        doc.text('+'+$f(extra*(qty)), COL2_X, y, {align:'right'});
      }
      doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(20,20,20);
      doc.text($f(total), COL3_X, y, {align:'right'});

      // ── advance past name lines
      y += nameLines.length*5;

      // ── extras list (name + cost, no qty/magnitud)
      if(validExtras.length>0){
        doc.setFont('helvetica','normal'); doc.setFontSize(7.5);
        validExtras.forEach(e=>{
          doc.setTextColor(140,80,10);
          const label = e.cost>0 ? `+ ${e.name} (${$f(e.cost)})` : `+ ${e.name}`;
          doc.text(label, 16, y);
          y+=4.5;
        });
      }

      // ── notes
      if(noteLines.length>0){
        doc.setFont('helvetica','italic'); doc.setFontSize(7.5); doc.setTextColor(100,100,130);
        noteLines.forEach((ln, i) => doc.text(ln, 16, y + i * 4)); y+=noteLines.length*4;
      }

      y+=3;
      grandTotal+=total;
    }

    y+=5;
    // ── Page break si el bloque de total no cabe (~62 mm sin envío, ~82 con envío)
    const totalBlockH = (order.deliveryCost>0 ? 20 : 0) + (order.ivaApplied ? 8 : 0) + (order.paymentMethod==='mixto' ? 14 : 0) + 62;
    if(y + totalBlockH > H - 8){ doc.addPage(); y = 15; }

    // Desglose subtotal / envio / IVA  (el IVA aplica sobre subtotal + envio)
    const ivaAmount = order.ivaApplied ? Math.round((grandTotal+(order.deliveryCost||0))*IVA_RATE*100)/100 : 0;
    if(order.deliveryCost>0 || ivaAmount>0){
      doc.setDrawColor(200,200,200); doc.setLineWidth(.3); doc.line(9,y,W-9,y); y+=7;
      doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(60,60,60);
      doc.text('Subtotal productos:', 14, y);
      doc.text($f(grandTotal), W-13, y, {align:'right'});
      y+=6;
      if(order.deliveryCost>0){
        doc.setTextColor(37,99,235);
        doc.text('Costo de envío:', 14, y);
        doc.text($f(order.deliveryCost), W-13, y, {align:'right'});
        y+=6;
        grandTotal += order.deliveryCost;
      }
      if(ivaAmount>0){
        doc.setTextColor(146,64,14);
        doc.text('IVA 16%:', 14, y);
        doc.text($f(ivaAmount), W-13, y, {align:'right'});
        y+=3;
        grandTotal += ivaAmount;
      }
    }
    doc.setDrawColor(74,154,53); doc.setLineWidth(.5); doc.line(9,y,W-9,y); y+=10;
    doc.setFillColor(30,36,23); doc.roundedRect(W/2+2,y-6,W/2-11,20,3,3,'F');
    doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(160,190,140);
    doc.text('TOTAL A PAGAR', W/2+9, y+1);
    doc.setFont('helvetica','bold'); doc.setFontSize(19); doc.setTextColor(74,154,53);
    doc.text($f(grandTotal), W-13, y+7, {align:'right'});
    y+=24;
    if(order.paymentMethod==='mixto'){
      doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(80,80,80);
      doc.text('Pago efectivo:', 14, y); doc.text($f(order.montoEfectivo||0), W-13, y, {align:'right'}); y+=5.5;
      doc.text('Pago transferencia:', 14, y); doc.text($f(order.montoTransferencia||0), W-13, y, {align:'right'}); y+=8;
    }
    doc.setFont('helvetica','italic'); doc.setFontSize(9.5); doc.setTextColor(100,140,90);
    doc.text('¡Gracias por su visita!', W/2, y, {align:'center'});
    y+=5; doc.setFontSize(8); doc.setTextColor(160,160,160);
    doc.text('Servicio a domicilio: 56 5806 2662', W/2, y, {align:'center'});
    doc.setFillColor(74,154,53); doc.rect(0,H-2,W,2,'F');
    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    const fileName = `Xocoxtly-${(order.displayLabel||'Mesa'+order.tableNumber).replace(/\s/g,'-')}-${(order.id||'').slice(-6).toUpperCase()}.pdf`;
    // Show in-app PDF viewer modal
    if(window.__showPDFModal) {
      window.__showPDFModal(pdfUrl, fileName);
    } else {
      // Fallback: open in new tab
      window.open(pdfUrl,'_blank');
    }
  } catch(e){ console.error('PDF error:',e); alert('Error al generar PDF: '+e.message); }
}

async function genPreviewPDF(order) {
  const __logo = await getLogoDataUrl();
  try {
    if (!window.jspdf) { alert('La librería de PDF no está disponible.'); return; }
    const snap = await store.collection('order_items').where('orderId','==',order.id).get();
    const items = snap.docs.map(normDoc).filter(i=>i.status!=='cancelled');
    if (!items.length) { alert('Este pedido no tiene productos.'); return; }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'mm',format:'a5',orientation:'portrait'});
    const W=148, H=210;
    // Header
    doc.setFillColor(30,36,23); doc.rect(0,0,W,36,'F');
    try{if(__logo){
      // Placa blanca detras: el logo es JPEG (fondo blanco) y la cabecera es oscura.
      doc.setFillColor(255,255,255); doc.roundedRect(W/2-16-1.5,2-1.5,32+3,32+3,2.5,2.5,'F');
      doc.addImage(__logo,'JPEG',W/2-16,2,32,32);
    } else { throw new Error('sin logo'); }}catch(e){
      doc.setFont('helvetica','bold');doc.setFontSize(20);doc.setTextColor(74,154,53);
      doc.text('XOCOXTLY',W/2,18,{align:'center'});
    }
    // Orange "VISTA PREVIA — SIN PAGAR" pill
    doc.setFillColor(217,119,6); doc.roundedRect(W/2-38,35,76,10,2,2,'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(255,255,255);
    doc.text('VISTA PREVIA — AÚN NO PAGADO', W/2, 41.5, {align:'center'});
    // Order info
    let y=50;
    doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.setTextColor(20,20,20);
    doc.text(order.displayLabel||`Mesa ${order.tableNumber}`, 15, y);
    doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(130,130,130);
    doc.text(new Date().toLocaleString('es-MX',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}), W-14, y, {align:'right'});
    y+=6;
    if(order.orderNumber){doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(74,154,53);doc.text(`Pedido #${order.orderNumber}`,15,y);y+=6;}
    doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(80,80,80);
    doc.text(`Asesor: ${order.waiterName||''}`,15,y);
    if(order.clientName){y+=5;doc.text(`Cliente: ${order.clientName}`,15,y);}
    if(order.clientAddress){y+=4.5;doc.text(`Domicilio: ${order.clientAddress}`,15,y);}
    y+=6;
    // SIN PAGAR stamp
    doc.setFillColor(255,251,235); doc.roundedRect(9,y-4,W-18,10,2,2,'F');
    doc.setDrawColor(217,119,6); doc.setLineWidth(.4); doc.roundedRect(9,y-4,W-18,10,2,2,'S');
    doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(146,64,14);
    doc.text('PAGO PENDIENTE — VISTA PREVIA', W/2, y+2.5, {align:'center'});
    y+=14;
    // Table
    const COL3_X=W-14,COL2_X=COL3_X-22,COL1_X=COL2_X-22,NAME_W=COL1_X-18;
    doc.setFillColor(74,154,53);doc.rect(9,y-5,W-18,10,'F');
    doc.setFont('helvetica','bold');doc.setFontSize(8.5);doc.setTextColor(255,255,255);
    doc.text('PRODUCTO',14,y+0.5);doc.text('BASE',COL1_X,y+0.5,{align:'right'});
    doc.text('EXTRA',COL2_X,y+0.5,{align:'right'});doc.text('TOTAL',COL3_X,y+0.5,{align:'right'});
    y+=12;
    const groupedItems=groupItems(items);
    let grandTotal=0,alt=false;
    for(const {rep:it,qty} of groupedItems){
      const base=it.basePrice||it.price||0,extra=it.extraCost||0,unitTotal=it.price||0,total=unitTotal*qty;
      const namePrefix=qty>1?`${qty}x `:'';
      const nameLines=doc.splitTextToSize(namePrefix+(it.itemName||''),NAME_W);
      const validExtras=(it.extras||[]).filter(e=>e.name&&e.name.trim());
      const noteLines=it.notes?doc.splitTextToSize('Nota: '+it.notes,NAME_W+10):[];
      const rowH=nameLines.length*5+validExtras.length*4.5+noteLines.length*4+3;
      if(y+rowH>H-28){doc.addPage();y=15;alt=false;}
      if(alt){doc.setFillColor(248,253,246);doc.rect(9,y-4,W-18,rowH,'F');}
      alt=!alt;
      doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(20,20,20);
      nameLines.forEach((ln,i)=>doc.text(ln,14,y+i*5));
      doc.setTextColor(60,60,60);doc.text($f(base)+(qty>1?` ×${qty}`:''),COL1_X,y,{align:'right'});
      if(extra>0){doc.setTextColor(160,90,10);doc.text('+'+$f(extra*qty),COL2_X,y,{align:'right'});}
      doc.setFont('helvetica','bold');doc.setFontSize(9);doc.setTextColor(20,20,20);
      doc.text($f(total),COL3_X,y,{align:'right'});
      y+=nameLines.length*5;
      if(validExtras.length>0){doc.setFont('helvetica','normal');doc.setFontSize(7.5);validExtras.forEach(e=>{doc.setTextColor(140,80,10);doc.text(`+ ${e.name}${e.cost>0?' ('+$f(e.cost)+')':''}`,16,y);y+=4.5;});}
      if(noteLines.length>0){doc.setFont('helvetica','italic');doc.setFontSize(7.5);doc.setTextColor(100,100,130);noteLines.forEach((ln,i)=>doc.text(ln,16,y+i*4));y+=noteLines.length*4;}
      y+=3;grandTotal+=total;
    }
    y+=5;
    const pvIva = order.ivaApplied ? Math.round((grandTotal+(order.deliveryCost||0))*IVA_RATE*100)/100 : 0;
    // ── Salto de página si el bloque de total no cabe
    const pvTotalH = (order.deliveryCost>0 ? 8 : 0) + (pvIva>0 ? 8 : 0) + 55;
    if(y + pvTotalH > H - 8){ doc.addPage(); y = 15; }
    if(order.deliveryCost>0 || pvIva>0){
      doc.setDrawColor(200,200,200);doc.setLineWidth(.3);doc.line(9,y,W-9,y);y+=7;
      doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(60,60,60);
      doc.text('Subtotal productos:',14,y);doc.text($f(grandTotal),W-13,y,{align:'right'});y+=6;
      if(order.deliveryCost>0){
        doc.setTextColor(37,99,235);
        doc.text('Costo de envío:',14,y);doc.text($f(order.deliveryCost),W-13,y,{align:'right'});y+=6;
        grandTotal+=order.deliveryCost;
      }
      if(pvIva>0){
        doc.setTextColor(146,64,14);
        doc.text('IVA 16%:',14,y);doc.text($f(pvIva),W-13,y,{align:'right'});y+=3;
        grandTotal+=pvIva;
      }
    }
    doc.setDrawColor(74,154,53);doc.setLineWidth(.5);doc.line(9,y,W-9,y);y+=10;
    doc.setFillColor(30,36,23);doc.roundedRect(W/2+2,y-6,W/2-11,20,3,3,'F');
    doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(160,190,140);
    doc.text('TOTAL ESTIMADO',W/2+9,y+1);
    doc.setFont('helvetica','bold');doc.setFontSize(19);doc.setTextColor(74,154,53);
    doc.text($f(grandTotal),W-13,y+7,{align:'right'});
    y+=24;
    doc.setFont('helvetica','italic');doc.setFontSize(8);doc.setTextColor(150,150,150);
    doc.text('* Vista previa — no es un comprobante de pago',W/2,y,{align:'center'});
    doc.setFillColor(74,154,53);doc.rect(0,H-2,W,2,'F');
    const pdfBlob=doc.output('blob');
    const pdfUrl=URL.createObjectURL(pdfBlob);
    const fileName=`Xocoxtly-Vista-Previa-${(order.displayLabel||'Mesa'+order.tableNumber).replace(/\s/g,'-')}.pdf`;
    if(window.__showPDFModal){window.__showPDFModal(pdfUrl,fileName);}else{window.open(pdfUrl,'_blank');}
  } catch(e){console.error('Preview PDF error',e);alert('Error: '+e.message);}
}


/* ═══════════════════════════════════════════════════════════════
   TICKET TÉRMICO — genera HTML que simula papel de 80 mm
   ═══════════════════════════════════════════════════════════════ */
async function genTicket(order) {
  try {
    const snap = await store.collection('order_items').where('orderId','==',order.id).get();
    const items = snap.docs.map(normDoc).filter(i=>i.status!=='cancelled');
    if(!items.length){ alert('Este pedido no tiene productos.'); return; }

    // Releer la orden desde Firestore para que IVA/envio/pago mixto siempre esten actualizados, sin importar el punto de entrada
    try { const _o = await store.collection('orders').doc(order.id).get(); if (_o && _o.exists) order = { ...order, ...normDoc(_o) }; } catch(_e){}

    const grouped = groupItems(items);
    let subtotal = 0;
    grouped.forEach(({rep:it,qty})=>{ subtotal += (it.price||0)*qty; });
    const deliveryCost = order.deliveryCost||0;
    const ivaAmount = order.ivaApplied ? Math.round((subtotal+deliveryCost)*IVA_RATE*100)/100 : 0;
    const grandTotal = subtotal + ivaAmount + deliveryCost;
    const fecha = new Date();
    const fechaStr = fecha.toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'});
    const horaStr  = fecha.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});

    // ── línea separadora
    const sep = `<div class="sep">----------------------------------------</div>`;

    // ── ítems
    let itemsHtml = '';
    let lastGrp = null;
    const multiGrp = hasPersonGroups(items);
    grouped.forEach(({rep:it,qty})=>{
      if(multiGrp && (it.groupName||'')!==lastGrp){
        lastGrp = it.groupName||'';
        itemsHtml += `<div class="item-note" style="font-weight:700;margin-top:6px">== ${lastGrp||'Sin nombre'} ==</div>`;
      }
      const base  = it.basePrice||it.price||0;
      const extra = it.extraCost||0;
      const total = (it.price||0)*qty;
      const validExtras = (it.extras||[]).filter(e=>e.name&&e.name.trim());
      const qtyPfx = qty>1 ? `${qty}x ` : '';
      // Cada producto va dentro de .item-block para que el CSS pueda separarlos
      // visualmente. Antes las lineas se encimaban y no se distinguia donde
      // terminaba un producto y empezaba el siguiente.
      itemsHtml += `<div class="item-block">`;
      itemsHtml += `
        <div class="item-row">
          <span class="item-name">${qtyPfx}${it.itemName||''}</span>
          <span class="item-price">$${$n(total)}</span>
        </div>`;
      if(base&&extra>0){
        itemsHtml += `<div class="item-sub">  Base $${$n(base)} + extra $${$n((extra*qty))}</div>`;
      }
      validExtras.forEach(e=>{
        const lbl = e.cost>0 ? `+ ${e.name} ($${$n(e.cost)})` : `+ ${e.name}`;
        itemsHtml += `<div class="item-sub">  ${lbl}</div>`;
      });
      if(it.notes){
        itemsHtml += `<div class="item-note">  NOTA: ${it.notes}</div>`;
      }
      itemsHtml += `</div>`;
    });

    // ── comensales (mesa)
    let comensalesHtml = '';
    if(order.comensales>0){
      comensalesHtml = `<div class="header-info">Personas: ${order.comensales}</div>`;
    }

    // ── domicilio / cliente
    let domHtml = '';
    if(order.saleType==='domicilio'){
      domHtml += sep;
      if(order.clientName)  domHtml += `<div class="meta-line">CLIENTE: ${order.clientName}</div>`;
      if(order.clientPhone) domHtml += `<div class="meta-line">TEL: ${order.clientPhone}</div>`;
      if(order.clientAddress) domHtml += `<div class="meta-line">DIR: ${order.clientAddress}</div>`;
    }

    // ── desglose subtotal / envio / IVA  (IVA sobre subtotal + envio)
    let envioHtml = '';
    if(deliveryCost>0 || ivaAmount>0){
      envioHtml += `
        <div class="total-line">
          <span>Subtotal</span><span>$${$n(subtotal)}</span>
        </div>`;
      if(deliveryCost>0){
        envioHtml += `
        <div class="total-line">
          <span>Costo de envio</span><span>$${$n(deliveryCost)}</span>
        </div>`;
      }
      if(ivaAmount>0){
        envioHtml += `
        <div class="total-line">
          <span>IVA 16%</span><span>$${$n(ivaAmount)}</span>
        </div>`;
      }
    }

    // ── cambio
    let cambioHtml = '';
    if(order.paymentMethod==='efectivo' && order.billeteCliente>0){
      const cambio = Math.max(0, order.billeteCliente - grandTotal);
      cambioHtml = `
        <div class="total-line">
          <span>Billete cliente</span><span>$${$n(order.billeteCliente)}</span>
        </div>
        <div class="total-line">
          <span>Cambio</span><span>$${$n(cambio)}</span>
        </div>`;
    }

    // ── pago mixto
    let mixtoHtml = '';
    if(order.paymentMethod==='mixto'){
      mixtoHtml = `
        <div class="total-line">
          <span>Pago efectivo</span><span>$${$n((order.montoEfectivo||0))}</span>
        </div>
        <div class="total-line">
          <span>Pago transferencia</span><span>$${$n((order.montoTransferencia||0))}</span>
        </div>`;
    }

    // ── estado pago (sin iconos)
    const pagoLabel = order.status==='closed'
      ? ('PAGADO - '+payLabel(order.paymentMethod))
      : 'PENDIENTE DE PAGO';

    // ── folio y número de pedido
    const folio = (order.id||'').slice(-8).toUpperCase();
    const numPedido = order.orderNumber ? `#${order.orderNumber}` : '';
    const labelDisplay = order.displayLabel || `Mesa ${order.tableNumber}`;

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=304">
<title>Ticket Xocoxtly</title>
<style>
  /* 80 mm = 302 px @96 dpi — ancho estándar impresora térmica.
     Diseño térmico puro: TODO en negro sólido (#000), sin grises ni
     colores (salen lavados en papel térmico) y sin iconos (no existen
     en la fuente de la impresora). El peso de fuente se usa para
     jerarquia visual en lugar del color. */
  * { box-sizing:border-box; margin:0; padding:0; }
  body {
    font-family: 'Courier New', Courier, monospace;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.35;
    width: 302px;
    background: #fff;
    color: #000;
    padding: 8px 8px 16px;
    -webkit-font-smoothing: none;
  }
  .center { text-align:center; }
  .brand  { font-size:24px; font-weight:900; letter-spacing:3px; text-align:center; margin:4px 0 2px; color:#000; }
  .tagline{ font-size:11px; font-weight:700; text-align:center; color:#000; margin-bottom:4px; letter-spacing:1px; }
  .sep    { text-align:center; color:#000; font-size:12px; font-weight:700; margin:4px 0; overflow:hidden; white-space:nowrap; }
  .header-info { font-size:12px; font-weight:700; color:#000; text-align:center; margin-bottom:2px; }
  .mesa   { font-size:18px; font-weight:900; text-align:center; margin:4px 0; color:#000; }
  .pago-badge {
    display:block; text-align:center; padding:5px 8px;
    font-weight:900; font-size:13px; margin:6px auto; width:100%;
    color:#000; border:2px solid #000;
  }
  /* Cada producto es un bloque con aire y una linea punteada arriba, para
     que en papel termico se distinga claramente uno de otro. El primero no
     lleva linea ni margen superior. */
  .item-block { padding-top:7px; margin-top:7px; border-top:1px dotted #000; }
  .item-block:first-child { padding-top:0; margin-top:0; border-top:none; }
  .item-row {
    display:flex; justify-content:space-between; align-items:baseline;
    margin:0 0 2px; font-size:13px; font-weight:700; color:#000;
  }
  .item-name { flex:1; padding-right:4px; word-break:break-word; }
  .item-price{ font-weight:900; white-space:nowrap; }
  .item-sub  { font-size:12px; font-weight:700; color:#000; margin-left:8px; margin-bottom:1px; }
  .item-note { font-size:12px; font-weight:900; color:#000; margin-left:8px; margin-bottom:1px; }
  .meta-line { font-size:12px; font-weight:700; color:#000; margin:2px 0 2px 4px; }
  .total-line{
    display:flex; justify-content:space-between;
    font-size:13px; font-weight:700; color:#000; margin:3px 0;
  }
  .grand-total {
    display:flex; justify-content:space-between; align-items:center;
    margin:6px 0 4px; padding:5px 0;
    border-top:3px solid #000; border-bottom:3px solid #000;
  }
  .grand-total .label { font-size:14px; font-weight:900; color:#000; }
  .grand-total .amount{ font-size:24px; font-weight:900; color:#000; }
  .footer { text-align:center; font-size:12px; font-weight:700; color:#000; margin-top:8px; line-height:1.6; }
  .folio  { text-align:center; font-size:11px; font-weight:700; color:#000; margin-top:4px; letter-spacing:1px; }
  @media print {
    body { width:80mm; padding:2px 4px 12px; color:#000; }
    .no-print { display:none !important; }
    * { color:#000 !important; }
  }
</style>
</head>
<body>

<div class="brand">XOCOXTLY</div>
<div class="tagline">SABOR, TRADICION Y CALIDAD</div>
${sep}
<div class="header-info">${fechaStr} | ${horaStr}</div>
<div class="mesa">${labelDisplay} ${numPedido}</div>
${comensalesHtml}
${domHtml}
${sep}
${itemsHtml}
${sep}
${envioHtml}
<div class="grand-total">
  <span class="label">TOTAL</span>
  <span class="amount">$${$n(grandTotal)}</span>
</div>
${mixtoHtml}
${cambioHtml}
<span class="pago-badge">${pagoLabel}</span>
${sep}
<div class="footer">
  Gracias por su visita<br>
  Domicilio: 56 5806 2662<br>
</div>
<div class="folio">Folio: ${folio}</div>

</body>
</html>`;

    if(window.__showTicketModal){
      window.__showTicketModal(html, order);
    }
  } catch(e){ console.error('Ticket error:',e); alert('Error al generar ticket: '+e.message); }
}

/* ═══ TICKET MODAL ═══ */
function TicketModal({ticketHtml, order, onClose}) {
  if(!ticketHtml) return null;
  const iframeRef = React.useRef(null);

  const getBlob = () => new Blob([ticketHtml], {type:'text/html'});

  const handlePrint = () => {
    if(iframeRef.current){
      iframeRef.current.contentWindow.focus();
      iframeRef.current.contentWindow.print();
    } else {
      const w = window.open('','_blank');
      if(w){ w.document.write(ticketHtml); w.document.close(); w.print(); }
    }
  };

  const handleDownload = () => {
    const label = (order.displayLabel||'Mesa'+order.tableNumber).replace(/\s/g,'-');
    const folio = (order.id||'').slice(-6).toUpperCase();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(getBlob());
    a.download = `Ticket-Xocoxtly-${label}-${folio}.html`;
    a.click();
  };

  const handleShare = async () => {
    try {
      const label = (order.displayLabel||'Mesa'+order.tableNumber).replace(/\s/g,'-');
      const folio = (order.id||'').slice(-6).toUpperCase();
      const file = new File([getBlob()], `Ticket-Xocoxtly-${label}-${folio}.html`, {type:'text/html'});
      if(navigator.canShare && navigator.canShare({files:[file]})){
        await navigator.share({files:[file], title:'Ticket Xocoxtly'});
      } else {
        handleDownload();
      }
    } catch(e){ handleDownload(); }
  };

  // ── QR para que el cliente reciba el ticket en su celular ──
  const [qrURL, setQrURL] = React.useState(null);     // URL del ticket (data en #)
  const [qrError, setQrError] = React.useState(null);
  const qrCanvasRef = React.useRef(null);

  const handleQR = async () => {
    setQrError(null);
    try {
      const url = await buildTicketURL(ticketHtml);
      setQrURL(url);
    } catch(e){
      console.error('QR error:', e);
      setQrError('No se pudo generar el QR: ' + e.message);
    }
  };

  // Dibujar el QR en el canvas cuando hay URL
  React.useEffect(()=>{
    if(qrURL && qrCanvasRef.current){
      try {
        const matrix = QRCode.generate(qrURL);
        // Buffer interno generoso (8px/módulo) para máxima nitidez; el CSS lo
        // escala al ancho disponible. imageRendering:pixelated mantiene bordes limpios.
        QRCode.renderCanvas(matrix, qrCanvasRef.current, {scale:8, margin:4, dark:'#0b2d35', light:'#ffffff'});
      } catch(e){
        console.error('QR render:', e);
        setQrError('No se pudo dibujar el QR: ' + e.message);
      }
    }
  }, [qrURL]);

  const isAndroid = /android/i.test(navigator.userAgent);

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.85)',zIndex:210,display:'flex',flexDirection:'column'}}>
      {/* Header */}
      <div style={{background:'#1a2416',padding:'10px 14px',display:'flex',alignItems:'center',gap:8,flexShrink:0,boxShadow:'0 2px 8px rgba(0,0,0,.4)'}}>
        <span style={{fontSize:18}}>🧾</span>
        <span style={{color:'#7dd8a0',fontWeight:700,fontSize:13,flex:1}}>
          Ticket Térmico — {order.displayLabel||'Mesa '+order.tableNumber}
        </span>
        <button onClick={onClose}
          style={{padding:'8px 16px',background:'#dc2626',color:'#fff',borderRadius:9,fontSize:14,fontWeight:800,minHeight:42,flexShrink:0}}>
          ✕
        </button>
      </div>

      {/* Action buttons */}
      <div style={{padding:'10px 12px',display:'flex',gap:8,flexShrink:0,background:'#0b2d35'}}>
        <button onClick={handleQR}
          style={{flex:1,padding:'12px 6px',background:'#0891b2',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44,display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
          <span style={{fontSize:18}}>📱</span>
          <span>QR</span>
        </button>
        <button onClick={handlePrint}
          style={{flex:1,padding:'12px 6px',background:'#1d4ed8',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44,display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
          <span style={{fontSize:18}}>🖨️</span>
          <span>Imprimir</span>
        </button>
        <button onClick={handleDownload}
          style={{flex:1,padding:'12px 6px',background:'#059669',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44,display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
          <span style={{fontSize:18}}>⬇</span>
          <span>Descargar</span>
        </button>
        <button onClick={handleShare}
          style={{flex:1,padding:'12px 6px',background:'#7c3aed',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44,display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
          <span style={{fontSize:18}}>📤</span>
          <span>Compartir</span>
        </button>
      </div>

      {/* Preview */}
      {isAndroid ? (
        <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:24,gap:14}}>
          <span style={{fontSize:56}}>🧾</span>
          <p style={{color:'#fff',fontSize:16,fontWeight:700,textAlign:'center'}}>Ticket listo</p>
          <p style={{color:'rgba(255,255,255,.6)',fontSize:13,textAlign:'center',lineHeight:1.6}}>
            Usa los botones de arriba para imprimir, descargar o compartir.
          </p>
          <button onClick={handlePrint}
            style={{padding:'16px 32px',background:'#1d4ed8',color:'#fff',borderRadius:12,fontSize:16,fontWeight:800,boxShadow:'0 4px 16px rgba(29,78,216,.4)'}}>
            🖨️ Imprimir ticket
          </button>
          <button onClick={handleQR}
            style={{padding:'16px 32px',background:'#0891b2',color:'#fff',borderRadius:12,fontSize:16,fontWeight:800,boxShadow:'0 4px 16px rgba(8,145,178,.4)'}}>
            📱 Mostrar QR al cliente
          </button>
          <button onClick={handleShare}
            style={{padding:'14px 32px',background:'#7c3aed',color:'#fff',borderRadius:12,fontSize:15,fontWeight:700,boxShadow:'0 4px 16px rgba(124,58,237,.3)'}}>
            📤 Compartir
          </button>
        </div>
      ) : (
        <div style={{flex:1,overflow:'auto',background:'#e5e7eb',display:'flex',justifyContent:'center',alignItems:'flex-start',padding:'16px 0'}}>
          {/* Simulated thermal paper */}
          <div style={{
            background:'#fff',
            boxShadow:'0 4px 24px rgba(0,0,0,.35)',
            borderRadius:4,
            overflow:'hidden',
            width:310,
          }}>
            <iframe
              ref={iframeRef}
              srcDoc={ticketHtml}
              style={{width:310,height:600,border:'none',display:'block'}}
              title="Vista previa ticket"
            />
          </div>
        </div>
      )}

      {/* QR overlay — el cliente escanea para recibir el ticket en su celular */}
      {qrURL && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.92)',zIndex:220,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:24,gap:16}}
             onClick={()=>setQrURL(null)}>
          <div style={{background:'#fff',borderRadius:18,padding:'24px 24px 20px',display:'flex',flexDirection:'column',alignItems:'center',gap:14,maxWidth:380,width:'100%',boxShadow:'0 12px 48px rgba(0,0,0,.5)'}}
               onClick={e=>e.stopPropagation()}>
            <div style={{textAlign:'center'}}>
              <p style={{fontSize:17,fontWeight:800,color:'#0b2d35'}}>📱 Ticket por QR</p>
              <p style={{fontSize:13,color:'#64748b',marginTop:4,lineHeight:1.5}}>
                Pídele al cliente que escanee este código con la cámara de su celular para recibir su ticket.
              </p>
            </div>
            {qrError ? (
              <p style={{color:'#dc2626',fontSize:13,textAlign:'center',padding:'20px 0'}}>{qrError}</p>
            ) : (
              <canvas ref={qrCanvasRef} style={{width:'100%',maxWidth:320,height:'auto',imageRendering:'pixelated',borderRadius:8}}/>
            )}
            <button onClick={()=>setQrURL(null)}
              style={{padding:'12px 28px',background:'#0b2d35',color:'#fff',borderRadius:10,fontSize:15,fontWeight:700,minHeight:46,width:'100%'}}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══ SHARED COMPONENTS ═══ */
// Nota del pedido + hora de entrega en una linea compacta.
// La usan repartidor y gerencia, donde el espacio por tarjeta es reducido.
// `size` controla si se muestra al tamano de una tarjeta de lista (compacto)
// o dentro de un detalle (normal). No renderiza nada si no hay que mostrar.
function NotaPedido({orden,size='normal'}) {
  if(!orden || (!orden.orderNote && !orden.deliveryTime)) return null;
  const chico = size==='compact';
  return (
    <div style={{display:'flex',gap:6,flexWrap:'wrap',alignItems:'center',marginTop:chico?3:6}}>
      {orden.deliveryTime&&(
        <span style={{background:'#fffbee',color:'#7a4a00',border:`1px solid ${C.amber}55`,borderRadius:7,padding:chico?'2px 7px':'4px 10px',fontSize:chico?11:13,fontWeight:800,whiteSpace:'nowrap'}}>
          ⏰ Entrega {orden.deliveryTime}
        </span>
      )}
      {orden.orderNote&&(
        <span style={{background:'#fffbee',color:'#7a4a00',border:`1px solid ${C.amber}40`,borderRadius:7,padding:chico?'2px 7px':'4px 10px',fontSize:chico?11:13,fontWeight:600,wordBreak:'break-word'}}>
          🗒 {orden.orderNote}
        </span>
      )}
    </div>
  );
}

// Etiqueta de hora de entrega. La usan el asesor y la cocina.
function EntregaBadge({hora,size='normal'}) {
  if(!hora) return null;
  const t = tonoEntrega(hora) || {color:'#1d4ed8',bg:'#eff6ff',txt:''};
  const big = size==='big';
  return (
    <span style={{
      display:'inline-flex',alignItems:'center',gap:5,
      background:t.bg,color:t.color,border:`1.5px solid ${t.color}40`,
      borderRadius:big?10:20,padding:big?'6px 12px':'3px 10px',
      fontSize:big?16:12,fontWeight:800,whiteSpace:'nowrap',
    }}>
      ⏰ Entregar {hora}{t.txt?<span style={{fontWeight:600,opacity:.8}}> · {t.txt}</span>:null}
    </span>
  );
}

function Badge({txt,color,bg,style={}}) {
  return <span style={{fontSize:12,padding:'3px 10px',borderRadius:20,background:bg,color,fontWeight:700,display:'inline-flex',alignItems:'center',lineHeight:1.6,whiteSpace:'nowrap',...style}}>{txt}</span>;
}

const ROLE_COLORS={
  mesero:     '#1b5e3b',
  cocina:     '#7f1d1d',
  repartidor: '#1e3a5f',
  gerencia:   '#27303f',
};
function TopBar({user,onLogout,onSwitchRole,back,title,right}) {
  const topColor = (user&&ROLE_COLORS[user.role])||C.top;
  const hasMultiRole = user&&user.roles&&user.roles.length>1;
  const [menuOpen,setMenuOpen]=React.useState(false);
  const closeMenu=()=>setMenuOpen(false);
  const menuItems=[];
  if(back) menuItems.push({label:'← Regresar',action:()=>{closeMenu();back();}});
  if(hasMultiRole&&onSwitchRole) menuItems.push({label:'⇄ Cambiar Rol',action:()=>{closeMenu();onSwitchRole();}});
  if(onLogout) menuItems.push({label:'Salir',action:()=>{closeMenu();onLogout();},danger:true});
  return (
    <div style={{display:'flex',alignItems:'center',gap:6,padding:'0 12px',height:54,background:topColor,flexShrink:0,boxShadow:'0 1px 8px rgba(0,0,0,.3)',position:'relative',zIndex:50}}>
      <img src={LOGO_URL} alt="Xocoxtly" style={{height:36,width:36,borderRadius:'50%',objectFit:'cover',flexShrink:0}}/>
      {title&&<span style={{color:'rgba(255,255,255,.7)',fontSize:12,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',flex:1,minWidth:0}}> · {title}</span>}
      {!title&&<div style={{flex:1}}/>}
      {/* Fixed-width right zone — only right prop + menu button */}
      {/* La zona de botones cede espacio (y se desplaza si no cabe); el ⋮ nunca se esconde */}
      {right&&<div className="tb-right">{right}</div>}
      <div style={{display:'flex',alignItems:'center',flexShrink:0}}>
        <button onClick={()=>setMenuOpen(v=>!v)}
          style={{background:'rgba(255,255,255,.2)',color:'#fff',padding:'4px 10px',borderRadius:8,fontSize:20,minHeight:38,minWidth:38,fontWeight:900,border:'1px solid rgba(255,255,255,.25)',lineHeight:1,flexShrink:0}}>
          ⋮
        </button>
      </div>
      {/* Dropdown menu */}
      {menuOpen&&(
        <>
          <div onClick={closeMenu} style={{position:'fixed',inset:0,zIndex:98}}/>
          <div style={{position:'absolute',top:54,right:8,background:'#fff',borderRadius:12,boxShadow:'0 6px 24px rgba(0,0,0,.22)',zIndex:99,minWidth:180,overflow:'hidden'}}>
            {user?.name&&(
              <div style={{padding:'10px 16px',borderBottom:'1px solid #f0ede8',color:'#6b7280',fontSize:13,fontWeight:600}}>
                👤 {user.name}
              </div>
            )}
            {menuItems.map((item,i)=>(
              <button key={i} onClick={item.action}
                style={{display:'block',width:'100%',textAlign:'left',padding:'13px 16px',fontSize:15,fontWeight:700,color:item.danger?'#dc2626':'#1a1a18',background:'none',borderBottom:i<menuItems.length-1?'1px solid #f5f3ef':'none',minHeight:48}}>
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ModeBanner() {
  if(USE_FB) return null;
  return (
    <div style={{background:'#fff8e1',borderBottom:'1px solid #f0d060',padding:'7px 14px',display:'flex',alignItems:'center',gap:8,fontSize:13,color:'#7a5a00',flexShrink:0}}>
      ⚠️ <span><strong>Modo local</strong> — datos guardados en este navegador. Configura Firebase para sincronizar en red.</span>
    </div>
  );
}

function ConfirmModal({msg,onConfirm,onCancel,confirmLabel='Confirmar',confirmColor=C.red}) {
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100,padding:20}}>
      <div className="fu" style={{background:C.card,borderRadius:16,padding:'1.5rem',maxWidth:340,width:'100%',boxShadow:'0 8px 32px rgba(0,0,0,.2)'}}>
        <p style={{fontSize:16,lineHeight:1.6,color:C.text,marginBottom:'1.25rem'}}>{msg}</p>
        <div style={{display:'flex',gap:8}}>
          <button onClick={onCancel} style={{flex:1,padding:'13px',background:C.grayL,color:C.muted,borderRadius:10}}>Cancelar</button>
          <button onClick={onConfirm} style={{flex:1,padding:'13px',background:confirmColor,color:'#fff',borderRadius:10}}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

/* ═══ LOGIN ═══ */
function LoginScreen({onLogin}) {
  const [step,setStep]=useState('creds');
  const [userId,setUserId]=useState('');
  const [password,setPassword]=useState('');
  const [showPwd,setShowPwd]=useState(false);
  const [selRole,setSelRole]=useState('');
  const [matchedUser,setMatchedUser]=useState(null);
  const [code,setCode]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);

  const handleCreds=async()=>{
    setError('');
    const u=USERS.find(x=>x.name.toLowerCase()===userId.toLowerCase().trim()&&x.password===password);
    if(!u){ setError('Usuario o contraseña incorrectos'); return; }
    setMatchedUser(u);
    if(u.roles.length===1){ await continueWithRole(u,u.roles[0]); }
    else { setSelRole(u.roles[0]); setStep('role'); }
  };

  const continueWithRole=async(u,role)=>{
    if(!USE_FB){ onLogin({name:u.name,role,roles:u.roles,userId:u.id}); return; }
    setBusy(true);
    const allowed=await isDeviceAuthorized();
    setBusy(false);
    if(allowed){ onLogin({name:u.name,role,roles:u.roles,userId:u.id}); }
    else { setSelRole(role); setStep('device'); }
  };

  const handleActivate=async()=>{
    if(!code.trim()){ setError('Escribe el código'); return; }
    setBusy(true); setError('');
    const result=await activateDevice(code,matchedUser.name);
    setBusy(false);
    if(result.ok){ onLogin({name:matchedUser.name,role:selRole,roles:matchedUser.roles,userId:matchedUser.id}); }
    else { setError(result.msg||'Código inválido'); }
  };

  const ROLE_ICONS={mesero:'🧑‍🍽️',cocina:'👨‍🍳',repartidor:'🛵',gerencia:'📊'};

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'1.5rem',background:'#0b2d35',overflowY:'auto'}}>
      <div style={{maxWidth:360,width:'100%'}} className="fu">
        <div style={{textAlign:'center',marginBottom:'1.75rem'}}>
          <img src={LOGO_URL} alt="Xocoxtly" style={{width:96,height:96,borderRadius:'50%',objectFit:'cover',margin:'0 auto 12px',display:'block',boxShadow:'0 2px 12px rgba(0,0,0,.12)'}}/>
          <p style={{color:'#6aabb8',fontSize:11,letterSpacing:3,marginTop:3}}>SISTEMA DE PEDIDOS</p>
          {/* PWA install button — shown by JS when prompt is available */}
          <div id="pwa-install-btn" style={{display:'none',marginTop:16}}>
            <button
              style={{padding:'10px 22px',background:'#0f6b7a',color:'#fff',borderRadius:10,fontWeight:700,fontSize:13,border:'1.5px solid #1a9aad'}}
              onClick={()=>{
                if(window.__pwaPrompt){
                  window.__pwaPrompt.prompt();
                  window.__pwaPrompt.userChoice.then(()=>{window.__pwaPrompt=null;});
                }
              }}>
              📲 Instalar app en este dispositivo
            </button>
          </div>
          {!USE_FB&&<p style={{marginTop:8,fontSize:11,color:C.amber,background:C.amberL,padding:'4px 10px',borderRadius:20,display:'inline-block'}}>⚠️ Modo local</p>}
        </div>
        <div style={{background:C.card,border:`1.5px solid ${C.border}`,borderRadius:16,padding:'1.75rem',boxShadow:'0 2px 16px rgba(0,0,0,.07)'}}>

          {step==='creds'&&(<>
            <label style={{display:'block',marginBottom:6,color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.5}}>NOMBRE DE USUARIO</label>
            <input value={userId} onChange={e=>{setUserId(e.target.value);setError('');}}
              placeholder="Ej. Oscar" style={{marginBottom:12}} autoFocus
              onKeyDown={e=>e.key==='Enter'&&document.getElementById('xpwd')?.focus()}/>
            <label style={{display:'block',marginBottom:6,color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.5}}>CONTRASEÑA</label>
            <div style={{position:'relative',marginBottom:error?8:20}}>
              <input id="xpwd" type={showPwd?'text':'password'} value={password}
                onChange={e=>{setPassword(e.target.value);setError('');}}
                placeholder="••••••••" style={{paddingRight:50}}
                onKeyDown={e=>e.key==='Enter'&&handleCreds()}/>
              <button onClick={()=>setShowPwd(v=>!v)} style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',color:C.muted,fontSize:18,minHeight:'auto',padding:4}}>
                {showPwd?'🙈':'👁️'}
              </button>
            </div>
            {error&&<p style={{color:C.red,fontSize:13,marginBottom:12,fontWeight:600}}>⚠️ {error}</p>}
            <button onClick={handleCreds} disabled={!userId.trim()||!password||busy}
              style={{width:'100%',padding:'15px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:16}}>
              {busy?'Verificando…':'Ingresar →'}
            </button>
          </>)}

          {step==='role'&&matchedUser&&(<>
            <p style={{fontWeight:700,fontSize:15,marginBottom:4}}>Hola, {matchedUser.name} 👋</p>
            <p style={{color:C.muted,fontSize:13,marginBottom:14}}>Selecciona tu rol para hoy:</p>
            <div style={{display:'grid',gap:8,marginBottom:16}}>
              {matchedUser.roles.map(r=>(
                <button key={r} onClick={()=>setSelRole(r)}
                  style={{padding:'13px 16px',border:`2px solid ${selRole===r?C.green:C.border}`,background:selRole===r?C.greenL:'#fafaf8',borderRadius:12,color:selRole===r?C.green:C.text,display:'flex',alignItems:'center',gap:12,fontSize:15,fontWeight:600,textAlign:'left'}}>
                  <span style={{fontSize:24}}>{ROLE_ICONS[r]||'👤'}</span>
                  {ROLE_LABELS[r]||r}
                </button>
              ))}
            </div>
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>{setStep('creds');setBusy(false);}} style={{padding:'13px',background:C.grayL,color:C.muted,borderRadius:10,flex:.5,fontSize:14}}>← Volver</button>
              <button onClick={()=>continueWithRole(matchedUser,selRole)} disabled={!selRole||busy}
                style={{flex:1,padding:'13px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:15}}>
                {busy?'Verificando…':'Continuar →'}
              </button>
            </div>
          </>)}

          {step==='device'&&(<>
            <div style={{textAlign:'center',marginBottom:16}}>
              <div style={{fontSize:40,marginBottom:8}}>📱</div>
              <p style={{fontWeight:700,fontSize:15}}>Dispositivo no registrado</p>
              <p style={{color:C.muted,fontSize:13,marginTop:6,lineHeight:1.5}}>Pide a Gerencia un código de activación para este dispositivo.</p>
            </div>
            <label style={{display:'block',marginBottom:6,color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.5}}>CÓDIGO DE ACTIVACIÓN</label>
            <input value={code} onChange={e=>{setCode(e.target.value.toUpperCase());setError('');}}
              placeholder="Ej. XK7F2A" style={{marginBottom:error?8:16,letterSpacing:3,fontSize:18,textAlign:'center',fontWeight:700}} autoFocus/>
            {error&&<p style={{color:C.red,fontSize:13,marginBottom:12,fontWeight:600}}>⚠️ {error}</p>}
            <button onClick={handleActivate} disabled={!code.trim()||busy}
              style={{width:'100%',padding:'15px',background:C.blue,color:'#fff',borderRadius:11,fontWeight:700,fontSize:16,marginBottom:8}}>
              {busy?'Activando…':'✓ Activar Dispositivo'}
            </button>
            <button onClick={()=>{setStep('creds');setCode('');setError('');}} style={{width:'100%',padding:'12px',background:C.grayL,color:C.muted,borderRadius:10,fontSize:14}}>← Cambiar usuario</button>
          </>)}

        </div>
      </div>
    </div>
  );
}


/* ═══ CLOSED ORDER DETAIL ═══ */
function ClosedOrderDetail({order,user,onBack,onLogout}) {
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    store.collection('order_items').where('orderId','==',order.id)
      .onSnapshot(s=>{
        const sorted=[...s.docs.map(normDoc)]
          .filter(i=>i.status!=='cart')
          .sort((a,b)=>(a.addedAt?._iso||0)>(b.addedAt?._iso||0)?1:-1);
        setItems(sorted); setLoading(false);
      },()=>setLoading(false));
  },[order.id]);
  const total=items.reduce((s,i)=>s+(i.price||0),0);
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} back={onBack}
        title={`${order.displayLabel||'Mesa '+order.tableNumber}${order.orderNumber?' #'+order.orderNumber:''}`}/>
      {(order.clientName||order.clientAddress)&&(
        <div style={{background:'#f0f8ff',borderBottom:`1px solid ${C.blue}20`,padding:'8px 16px',display:'flex',gap:14,flexWrap:'wrap',flexShrink:0,alignItems:'center'}}>
          {order.clientName&&<span style={{color:C.blue,fontSize:13,fontWeight:700}}>👤 {order.clientName}</span>}
          {order.clientAddress&&<span style={{color:'#3b82f6',fontSize:13}}>📍 {order.clientAddress}</span>}
        </div>
      )}
      {/* La nota y la hora sobreviven al cierre: quedan guardadas en el pedido
          y aqui se muestran como parte del registro historico. */}
      {(order.orderNote||order.deliveryTime)&&(
        <div style={{background:'#fffbee',borderBottom:`1px solid ${C.amber}35`,padding:'10px 16px',flexShrink:0,display:'flex',gap:9,flexWrap:'wrap',alignItems:'center'}}>
          {order.deliveryTime&&(
            <span style={{background:'#fff',color:'#7a4a00',border:`1.5px solid ${C.amber}55`,borderRadius:8,padding:'4px 10px',fontSize:13,fontWeight:800,whiteSpace:'nowrap'}}>
              ⏰ Entrega {order.deliveryTime}
            </span>
          )}
          {order.orderNote&&(
            <span style={{color:'#7a4a00',fontSize:14,fontWeight:600,flex:1,minWidth:180,wordBreak:'break-word'}}>
              🗒 {order.orderNote}
            </span>
          )}
        </div>
      )}
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,padding:'10px 16px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:6}}>
          <Badge txt="✓ Pagado" color={C.green} bg={C.greenL}/>
          {order.paymentMethod&&<Badge txt={payLabel(order.paymentMethod)} color={C.purple} bg={C.purpleL}/>}
          {order.ivaApplied&&<Badge txt="IVA 16%" color={C.amber} bg={C.amberL}/>}
          <span style={{color:C.green,fontWeight:800,fontSize:17,marginLeft:'auto'}}>{$f(orderGrandTotal({...order,total:(total||order.total||0)}))}</span>
        </div>
        <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
          <span style={{color:C.muted,fontSize:13}}>🧑‍🍽️ {order.waiterName}</span>
          <span style={{color:C.muted,fontSize:13}}>🕐 {fmtT(order.createdAt)}</span>
          {order.orderNumber&&<span style={{color:C.green,fontSize:13,fontWeight:700}}>Pedido #{order.orderNumber}</span>}
          <span style={{color:C.muted,fontSize:13}}>Cierre: {fmtT(order.closedAt)}</span>
        </div>
      </div>
      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:12,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {loading ? (
          <div style={{textAlign:'center',padding:'3rem',color:C.muted}}>Cargando…</div>
        ) : items.length===0 ? (
          <div style={{textAlign:'center',padding:'3rem',color:C.muted}}>Sin productos registrados</div>
        ) : (
          <div style={{display:'grid',gap:7}}>
            {items.map(it=>(
              <div key={it.id} className="fu" style={{background:C.card,border:`1px solid ${C.border}`,borderLeft:`4px solid ${C.green}`,borderRadius:12,padding:'12px 14px'}}>
                <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                  <span style={{color:C.text,fontSize:14,fontWeight:600,lineHeight:1.4,flex:1}}>{it.itemName}</span>
                  <div style={{textAlign:'right',flexShrink:0}}>
                    {it.extraCost>0&&<div style={{fontSize:11,color:C.amber}}>base {$f(it.basePrice)}</div>}
                    <span style={{color:C.green,fontWeight:700,fontSize:14}}>{$f(it.price)}</span>
                    {it.extraCost>0&&<div style={{fontSize:11,color:C.amber}}>+{$f(it.extraCost)} extra</div>}
                  </div>
                </div>
                {it.notes&&<p style={{color:'#8a7a60',fontSize:12,marginTop:4,fontStyle:'italic'}}>📝 {it.notes}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bottom-bar" style={{background:C.card,borderTop:`1px solid ${C.border}`,padding:'12px 14px',display:'flex',gap:8,flexShrink:0,boxShadow:'0 -2px 10px rgba(0,0,0,.05)'}}>
        <button onClick={()=>genPDF(order)} style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:15}}>📄 Generar PDF</button>
        <button onClick={()=>genTicket(order)} style={{flex:1,padding:'14px',background:'#1d4ed8',color:'#fff',borderRadius:11,fontWeight:700,fontSize:15}}>🧾 Ticket</button>
      </div>
    </div>
  );
}

/* ═══ ASESOR APP ═══ */
/* ═══ PEDIDOS EN LÍNEA — app de clientes (xocoxtly-gastronomic-customer) ═══════
   Flujo:
     · El cliente crea un doc en `online_orders` con status 'pending'.
     · El asesor lo revisa aquí, define tiempo estimado y costo de envío y lo
       acepta: se crea la orden normal (`orders` + `order_items` en 'pending',
       directo a cocina) con los PRECIOS DEL MENU DE ESTE POS, no los que mandó
       el cliente.
     · OnlineOrderSync refleja el avance real de la orden (cocina, listo,
       repartidor, cerrado) en `online_orders.status` para que el cliente lo vea.
   La disponibilidad (agotados, horario, recibiendo pedidos, WhatsApp, datos de
   transferencia) vive en `config/online_store` y se edita en Gerencia → 🏪 Tienda (solo Gerencia).
   Todo esto requiere Firebase; en modo local queda oculto.                    */
const ONLINE_COL = 'online_orders';
const ONLINE_CFG_DOC = 'online_store';
// TEMPORAL PRUEBAS: horario 00:00–23:59. Regresar a opensAt:'08:00', closesAt:'16:00' antes de publicar.
const ONLINE_DEFAULT_CFG = {acceptingOrders:true, opensAt:'00:00', closesAt:'23:59', whatsapp:'', transferInfo:'', notice:'', soldOut:[],
  bankName:'', clabe:'', bankHolder:'', accountEndings:'', payWindowMin:15, thanksMessage:''};
// Mensaje de agradecimiento por WhatsApp al terminar un pedido. {nombre} y {pedido} se reemplazan.
const THANKS_DEFAULT='¡Hola {nombre}! 🌱 Muchas gracias por tu preferencia en Xocoxtly. Te deseamos un bonito día y que disfrutes mucho tu pedido {pedido}. ¡Esperamos verte pronto!';
const ONLINE_PAY_WINDOW_DEFAULT = 15;   // minutos para pagar / para volver a verificar un pago pendiente
let ONLINE_SPECIAL_CFG = null;          // última config conocida (la usa payWindowMs)
const ONLINE_HIDDEN_CATS = ['plasticos','producto_libre'];   // el cliente no los ve
const ONLINE_ST = {
  pending:    {txt:'Nuevo',          c:C.red,    bg:C.redL},
  accepting:  {txt:'Aceptándose',    c:C.amber,  bg:C.amberL},
  awaiting_payment:{txt:'Esperando pago', c:C.amber, bg:C.amberL},
  accepted:   {txt:'Aceptado',       c:C.blue,   bg:C.blueL},
  preparing:  {txt:'En cocina',      c:C.amber,  bg:C.amberL},
  quality_check:{txt:'Revisión de calidad', c:C.purple, bg:C.purpleL},
  ready:      {txt:'Validado',       c:C.green,  bg:C.greenL},
  on_the_way: {txt:'En camino',      c:C.blue,   bg:C.blueL},
  arrived:    {txt:'En domicilio',   c:C.amber,  bg:C.amberL},
  delivered:  {txt:'Entregado',      c:C.gray,   bg:C.grayL},
  rejected:   {txt:'Rechazado',      c:C.red,    bg:C.redL},
  cancelled:  {txt:'Cancelado',      c:C.gray,   bg:C.grayL},
};
const ONLINE_REJECT_REASONS = ['Fuera de nuestra zona de entrega','Se nos agotó un producto','Ya vamos a cerrar','Mucha demanda en este momento'];
const MENU_ITEM_BY_ID = {};
MENU.forEach(c=>c.items.forEach(i=>{ MENU_ITEM_BY_ID[i.id]={...i,catId:c.id,catName:c.name}; }));
const onlineDoc = s => ({id:s.id, ...s.data({serverTimestamps:'estimate'})});
// Revisión de calidad: los pedidos de la app, al quedar listos en cocina, los valida el asesor
// antes de salir. Mientras no estén validados, el repartidor no los ve como listos.
const needsQuality = o => !!o && o.channel==='app';
const readyForDelivery = o => !!o && !!o.itemsReady && (!needsQuality(o) || o.qualityStatus==='validated');
// Ubicación del cliente (pin de Google Maps en la app de clientes)
const validLoc = l => !!l && typeof l.lat==='number' && typeof l.lng==='number' && Math.abs(l.lat)<=90 && Math.abs(l.lng)<=180;
const mapsRouteUrl = l => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}&travelmode=driving`;
const mapsPointUrl = l => `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lng}`;
function MapsLink({loc,big}){
  if(!validLoc(loc)) return null;
  if(big) return (
    <a href={mapsRouteUrl(loc)} target="_blank" rel="noopener"
      style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,width:'100%',padding:'13px',marginTop:10,background:C.blue,color:'#fff',borderRadius:11,fontWeight:800,fontSize:15,textDecoration:'none',boxShadow:`0 3px 10px ${C.blue}40`}}>
      🗺️ Abrir ruta en Google Maps
    </a>
  );
  return (
    <a href={mapsPointUrl(loc)} target="_blank" rel="noopener" onClick={e=>e.stopPropagation()}
      style={{display:'inline-flex',alignItems:'center',gap:4,padding:'3px 10px',borderRadius:20,background:C.blueL,color:C.blue,fontSize:12,fontWeight:700,textDecoration:'none',whiteSpace:'nowrap'}}>
      🗺️ Ver en mapa{loc.accuracy?` · ±${loc.accuracy} m`:''}
    </a>
  );
}

// Último platillo especial conocido (lo usa resolveOnlineItems para cobrarlo con el precio del POS).
let ONLINE_SPECIAL=null;
function useOnlineConfig(){
  const [cfg,setCfg]=useState(ONLINE_DEFAULT_CFG);
  useEffect(()=>{
    if(!USE_FB||!db) return;
    const u=db.collection('config').doc(ONLINE_CFG_DOC).onSnapshot(
      s=>{ const c={...ONLINE_DEFAULT_CFG,...(s.exists?s.data():{})}; ONLINE_SPECIAL=c.special||null; ONLINE_SPECIAL_CFG=c; setCfg(c); },
      e=>console.warn('[Xocoxtly] config en línea:',e.message));
    return ()=>{ try{u();}catch(e){} };
  },[]);
  return cfg;
}
// ── Imagen publicitaria de la app de clientes ──
// Firebase Storage pide plan Blaze, así que la imagen se comprime aquí y se guarda como texto
// (data URL) en su propio documento config/online_banner (límite de Firestore: 1 MB por documento).
const ONLINE_BANNER_DOC='online_banner';
const BANNER_MAX_CHARS=450000;   // ≈ 330 KB de imagen
function useOnlineBanner(){
  const [b,setB]=useState(null);
  useEffect(()=>{
    if(!USE_FB||!db) return;
    const u=db.collection('config').doc(ONLINE_BANNER_DOC).onSnapshot(s=>setB(s.exists?s.data():null),e=>console.warn('[Xocoxtly] banner:',e.message));
    return ()=>{ try{u();}catch(e){} };
  },[]);
  return b;
}
function saveOnlineBanner(patch){
  return db.collection('config').doc(ONLINE_BANNER_DOC).set({...patch,updatedAt:FBts()},{merge:true});
}
async function compressBannerImage(file){
  if(!file||!/^image\//.test(file.type)) throw new Error('Elige un archivo de imagen (JPG, PNG o WebP).');
  if(file.size>15*1024*1024) throw new Error('La imagen pesa más de 15 MB. Usa una más ligera.');
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>rej(new Error('No se pudo leer la imagen.')); i.src=url; });
    for(const maxW of [1080,900,720,560]){
      const sc=Math.min(1,maxW/img.naturalWidth);
      const w=Math.round(img.naturalWidth*sc), h=Math.round(img.naturalHeight*sc);
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
      const cx=cv.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,w,h); cx.drawImage(img,0,0,w,h);
      for(const q of [0.82,0.72,0.62,0.52]){
        let d=cv.toDataURL('image/webp',q);
        if(!d.startsWith('data:image/webp')) d=cv.toDataURL('image/jpeg',q);   // Safari no genera WebP
        if(d.length<=BANNER_MAX_CHARS) return {image:d,width:w,height:h};
      }
    }
    throw new Error('No se pudo comprimir lo suficiente. Prueba con una imagen más sencilla o recortada.');
  } finally { URL.revokeObjectURL(url); }
}
function BannerEditor(){
  const banner=useOnlineBanner();
  const [draft,setDraft]=useState(null);
  const [alt,setAlt]=useState('');
  const [busy,setBusy]=useState(false);
  const fileRef=useRef(null);
  const pick=async e=>{
    const f=e.target.files&&e.target.files[0]; e.target.value='';
    if(!f) return;
    setBusy(true);
    try{ const r=await compressBannerImage(f); setDraft(r); setAlt(banner?.alt||''); }
    catch(err){ alert(err.message); }
    setBusy(false);
  };
  const publish=async()=>{
    setBusy(true);
    try{ await saveOnlineBanner({image:draft.image,width:draft.width,height:draft.height,alt:alt.trim().slice(0,120),active:true}); setDraft(null); }
    catch(err){ alert('No se pudo publicar: '+err.message); }
    setBusy(false);
  };
  const has=!!(banner&&banner.image);
  const live=has&&banner.active;
  const shown=draft||(has?banner:null);
  return (
    <div style={{marginTop:16,padding:'12px',borderRadius:12,background:'#fbfaf4',border:`1.5px dashed ${C.blue}55`}}>
      <span style={{fontWeight:800,fontSize:13,letterSpacing:.5,color:C.blue}}>🖼️ IMAGEN PUBLICITARIA</span>
      <p style={{color:C.muted,fontSize:12,margin:'4px 0 0'}}>Se ve en la app debajo del aviso. Se guarda al tocar “Publicar”; no necesita “Guardar cambios”.</p>
      <div style={{marginTop:8,padding:'7px 10px',borderRadius:9,fontSize:12.5,fontWeight:700,background:draft?C.amberL:live?C.greenL:C.grayL,color:draft?C.amber:live?C.green:C.muted}}>
        {draft?'🟡 Vista previa: todavía no se publica':live?'🟢 En la app ahora':has?'⚪ Guardada pero oculta':'⚪ Sin imagen en la app'}
      </div>
      {shown&&<img src={shown.image} alt={alt||banner?.alt||'Anuncio'} style={{display:'block',width:'100%',maxHeight:360,objectFit:'contain',borderRadius:12,marginTop:10,background:'#fff',border:`1px solid ${C.border}`,opacity:!draft&&has&&!live?.5:1}}/>}
      {draft&&<p style={{color:C.muted,fontSize:11.5,marginTop:4}}>{draft.width}×{draft.height}px · {Math.round(draft.image.length*0.75/1024)} KB</p>}
      <input ref={fileRef} type="file" accept="image/*" onChange={pick} style={{display:'none'}}/>
      {draft?(
        <>
          <label style={olLbl}>DESCRIPCIÓN BREVE (para lectores de pantalla, opcional)</label>
          <input value={alt} onChange={e=>setAlt(e.target.value)} placeholder="Ej. Promoción: 2 jugos por $60" maxLength={120}/>
          <div style={{display:'flex',gap:8,marginTop:10}}>
            <button onClick={publish} disabled={busy} style={{flex:2,background:C.green,color:'#fff'}}>{busy?'Publicando…':'✓ Publicar en la app'}</button>
            <button onClick={()=>setDraft(null)} disabled={busy} style={{flex:1,background:C.grayL,color:C.muted}}>Cancelar</button>
          </div>
        </>
      ):(
        <div style={{display:'flex',gap:8,marginTop:10,flexWrap:'wrap'}}>
          <button onClick={()=>fileRef.current&&fileRef.current.click()} disabled={busy} style={{flex:'2 1 160px',background:C.blueL,color:C.blue,border:`1.5px solid ${C.blue}40`}}>
            {busy?'Preparando imagen…':has?'📷 Cambiar imagen':'📷 Subir imagen'}
          </button>
          {has&&<button onClick={()=>saveOnlineBanner({active:!banner.active}).catch(e=>alert(e.message))} style={{flex:'1 1 90px',background:C.grayL,color:C.text||'#333'}}>{banner.active?'Ocultar':'Mostrar'}</button>}
          {has&&<button onClick={()=>{ if(confirm('¿Quitar la imagen de la app?')) db.collection('config').doc(ONLINE_BANNER_DOC).delete().catch(e=>alert(e.message)); }} style={{flex:'1 1 90px',background:C.redL,color:C.red}}>Quitar</button>}
        </div>
      )}
    </div>
  );
}

function saveOnlineConfig(patch){
  return db.collection('config').doc(ONLINE_CFG_DOC).set({...patch,updatedAt:FBts()},{merge:true});
}

// Pedidos en línea vivos (pendientes y en curso). Filtro de un solo campo: sin índice compuesto.
function useActiveOnlineOrders(){
  const [list,setList]=useState([]);
  useEffect(()=>{
    if(!USE_FB||!db) return;
    const u=db.collection(ONLINE_COL).where('active','==',true).onSnapshot(
      s=>setList(s.docs.map(onlineDoc).sort((a,b)=>(tsD(a.createdAt)||0)-(tsD(b.createdAt)||0))),
      e=>console.warn('[Xocoxtly] pedidos en línea:',e.message));
    return ()=>{ try{u();}catch(e){} };
  },[]);
  return list;
}

// ASESOR — arpegio ascendente de 4 notas: distinto a los avisos de cocina y repartidor.
function playOnlineOrderSound(){
  playTones([[0,.14,784,'triangle',.4],[.16,.14,988,'triangle',.4],[.32,.14,1175,'triangle',.4],[.5,.35,1568,'triangle',.4]]);
}

// Reprecia cada renglón con el MENU de este POS.
// ── Platillo especial (lo captura el asesor en Tienda; la app lo muestra debajo del aviso) ──
const splitList=t=>String(t||'').split(/[,\n]+/).map(x=>x.trim()).filter(Boolean);
function parseSpecialExtras(t){
  // Un extra por renglón o separado por comas: "Aguacate 10", "Quesillo $10"
  const ok=[], bad=[];
  splitList(t).forEach(x=>{
    const m=x.match(/^(.*?)[\s:=-]*\$?\s*(\d+(?:\.\d+)?)\s*(?:pesos)?$/i);
    if(m&&m[1].trim()&&+m[2]>0) ok.push({name:m[1].trim().slice(0,40),cost:Math.min(ONLINE_MAX_EXTRA,+m[2])});
    else bad.push(x);
  });
  return {ok,bad};
}
const specialToForm=sp=>({spActive:!!(sp&&sp.active), spName:sp?.name||'', spIng:(sp?.ingredients||[]).join(', '),
  spPrice:sp?.price?String(sp.price):'', spExtras:(sp?.extras||[]).map(e=>`${e.name} ${e.cost}`).join('\n')});

// Personalización que manda la app: elecciones, ingredientes quitados y extras con costo.
// Tope por extra para que un dato raro no dispare el cobro; el asesor lo ve desglosado antes de aceptar.
const ONLINE_MAX_EXTRA=50, ONLINE_MAX_EXTRAS=12;
function cleanOnlineExtras(l){
  return (Array.isArray(l.extras)?l.extras:[]).slice(0,ONLINE_MAX_EXTRAS)
    .map(e=>({name:String(e&&e.name||'').trim().slice(0,40), cost:Math.max(0,Math.min(ONLINE_MAX_EXTRA,+(e&&e.cost)||0))}))
    .filter(e=>e.name);
}
function onlineLineNotes(l){
  const choices=(Array.isArray(l.choices)?l.choices:[]).map(c=>c&&c.value?`${c.label}: ${c.value}`:'').filter(Boolean);
  const lc=a=>(Array.isArray(a)?a:[]).map(x=>String(x).toLowerCase());
  const joinY=a=>a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:a.join('');
  let ingr=[];
  if(Array.isArray(l.included)){
    // Chilaquiles: "con todo" o los ingredientes que eligió el cliente
    const inc=lc(l.included), rem=lc(l.removed);
    if(l.conTodo) ingr=['CON TODO: '+joinY(inc)];
    else ingr=[inc.length?'Con: '+joinY(inc):'Sin ingredientes', rem.length?'Sin: '+joinY(rem):''];
  } else ingr=lc(l.removed).map(r=>'Sin '+r);
  return [...choices, ...ingr, (l.note||'').trim()].filter(Boolean).join(' · ');
}
function resolveOnlineItems(on){
  return (on.items||[]).map(l=>{
    const sp=ONLINE_SPECIAL&&ONLINE_SPECIAL.id&&ONLINE_SPECIAL.id===l.itemId?ONLINE_SPECIAL:null;
    const m=MENU_ITEM_BY_ID[l.itemId]||(sp?{p:+sp.price||0,name:sp.name,catName:'Platillo especial'}:null);
    const qty=Math.max(1,Math.min(30,parseInt(l.qty,10)||1));
    let extras=cleanOnlineExtras(l);
    // En el especial, el costo de cada extra sale de lo que capturó el asesor.
    if(sp) extras=extras.map(e=>{ const c=(sp.extras||[]).find(x=>x.name===e.name); return c?{...e,cost:+c.cost||0}:e; });
    const extraCost=extras.reduce((s,e)=>s+e.cost,0);
    const posPrice=m?m.p:(+(l.basePrice??l.price)||0);
    const clientBase=+(l.basePrice??l.price)||0;
    return {...l, qty, known:!!m,
      posName: m?m.name:(l.itemName||l.title||'Producto'),
      posPrice, extrasClean:extras, extraCost, unitPrice:posPrice+extraCost,
      kitchenNotes: onlineLineNotes(l),
      catName: m?m.catName:'',
      changed: !m || m.p!==clientBase};
  });
}

// Estado que ve el cliente, derivado de la orden real y sus productos.
function onlineStatusFrom(ord, items){
  if(ord.status==='cancelled') return 'cancelled';
  if(ord.deliveryStatus==='delivered') return 'delivered';
  if(ord.pickedUp) return 'delivered';   // para recoger, entregado con la transferencia por confirmar
  if(ord.status==='closed' && (!ord.deliveryStatus||ord.deliveryStatus==='pending')) return 'delivered';
  if(ord.deliveryStatus==='arrived') return 'arrived';
  if(ord.deliveryStatus==='in_transit') return 'on_the_way';
  if(pedidoListo(items)) return (needsQuality(ord) && ord.qualityStatus!=='validated') ? 'quality_check' : 'ready';
  if(items.some(i=>i.status==='in_progress'||i.status==='done')) return 'preparing';
  return 'accepted';
}

// Candado: dos asesores no pueden mover el mismo pedido a la vez.
async function lockOnlineOrder(onRef, fromStatus, user){
  await db.runTransaction(async tx=>{
    const s=await tx.get(onRef);
    if(!s.exists) throw new Error('Este pedido ya no existe.');
    const st=s.data().status;
    if(st!==fromStatus) throw new Error(st==='accepting'?'Otro dispositivo lo está atendiendo.':`Este pedido ya fue atendido (${(ONLINE_ST[st]||{}).txt||st}).`);
    tx.update(onRef,{status:'accepting',acceptingBy:user.name,updatedAt:FBts()});
  });
}
function onlineTotals(on,{deliveryCost,ivaApplied}){
  const isDel=on.type==='delivery';
  const lines=resolveOnlineItems(on);
  const units=lines.reduce((s,l)=>s+l.qty,0);
  if(!units) throw new Error('El pedido no tiene productos.');
  if(units>400) throw new Error('El pedido tiene demasiados productos para aceptarlo de una vez.');
  const sub=lines.reduce((s,l)=>s+l.unitPrice*l.qty,0);
  const env=isDel?(parseFloat(deliveryCost)||0):0;
  const iva=ivaApplied?Math.round((sub+env)*IVA_RATE*100)/100:0;
  return {lines,sub,env,iva,total:Math.round((sub+env+iva)*100)/100};
}
const payWindowMs=cfg=>Math.max(1,Math.min(180,+((cfg||ONLINE_SPECIAL_CFG||{}).payWindowMin)||ONLINE_PAY_WINDOW_DEFAULT))*60000;

// Aceptar: en efectivo pasa directo a cocina. Con transferencia, el pedido espera el pago:
// se fija el total (para que el cliente sepa cuánto transferir) y entra a cocina hasta que
// el asesor confirma el pago o lo marca como pendiente.
async function acceptOnlineOrder(on, {deliveryCost, ivaApplied}, user){
  if(!USE_FB||!db) throw new Error('Los pedidos en línea requieren Firebase.');
  const onRef=db.collection(ONLINE_COL).doc(on.id);
  await lockOnlineOrder(onRef,'pending',user);
  try{
    const t=onlineTotals(on,{deliveryCost,ivaApplied});
    if((on.payment||{}).method==='transferencia'){
      await onRef.update({
        status:'awaiting_payment', payStatus:'awaiting', payDeadline:Date.now()+payWindowMs(),
        deliveryCost:t.env, ivaApplied:!!ivaApplied, finalSubtotal:t.sub, finalTotal:t.total,
        acceptedBy:user.name, acceptedAt:FBts(), acceptingBy:'', updatedAt:FBts(),
      });
      return {awaitingPayment:true};
    }
    return await createOnlineKitchenOrder(on,{deliveryCost,ivaApplied},user,{acceptedBy:user.name, acceptedAt:FBts()});
  }catch(e){
    // Si algo falla, el pedido vuelve a la bandeja para que se pueda reintentar.
    await onRef.update({status:'pending',acceptingBy:'',updatedAt:FBts()}).catch(()=>{});
    throw e;
  }
}

// Manda a cocina un pedido de pago por transferencia: al confirmar el pago o al dejarlo pendiente.
async function sendPaidOnlineToKitchen(on, user, payPatch){
  const onRef=db.collection(ONLINE_COL).doc(on.id);
  await lockOnlineOrder(onRef,'awaiting_payment',user);
  try{
    return await createOnlineKitchenOrder(on,{deliveryCost:on.deliveryCost,ivaApplied:on.ivaApplied},user,payPatch);
  }catch(e){
    await onRef.update({status:'awaiting_payment',acceptingBy:'',updatedAt:FBts()}).catch(()=>{});
    throw e;
  }
}
// Pago confirmado: la orden del POS queda PAGADA (no se vuelve a cobrar) pero sigue en
// "Mis Pedidos" hasta que se entrega; al entregarse se cierra sola (ver closePrepaidOrder).
const PREPAID_PATCH=()=>({prepaid:true, paymentMethod:'transferencia', transferStatus:'confirmed', prepaidAt:FBts()});
async function confirmOnlinePayment(on, user){
  const patch={payStatus:'confirmed', payConfirmedBy:user.name, payConfirmedAt:FBts()};
  if(on.orderId){   // ya estaba en cocina (pago pendiente o aún no reflejado)
    await db.collection(ONLINE_COL).doc(on.id).update({...patch,updatedAt:FBts()});
    const ref=db.collection('orders').doc(on.orderId);
    const snap=await ref.get();
    const note=String((snap.exists&&snap.data().orderNote)||'').replace(/Transferencia (PENDIENTE de verificar|AÚN NO REFLEJADA)/,'Transferencia CONFIRMADA');
    await ref.update({...PREPAID_PATCH(), orderNote:note, updatedAt:FBts()});
    // Si ya se había entregado, se cierra la orden y el pedido sale de las listas.
    if(on.status==='delivered'){
      const its=(await db.collection('order_items').where('orderId','==',on.orderId).get()).docs.map(normDoc);
      await closePrepaidOrder(on.orderId,its);
      await db.collection(ONLINE_COL).doc(on.id).update({thanksPending:true,updatedAt:FBts()});
    }
    return;
  }
  await sendPaidOnlineToKitchen(on,user,patch);
}
// Botón "Pago confirmado" que se puede usar desde cualquier pantalla con el id del pedido en línea.
function ConfirmPaymentButton({onlineId, user, small}){
  const [busy,setBusy]=useState(false);
  if(!onlineId) return null;
  const go=async()=>{
    if(busy) return;
    if(!window.confirm('¿Ya viste la transferencia en la cuenta? Se marcará el pedido como PAGADO y se le avisará al cliente.')) return;
    setBusy(true);
    try{
      const s=await db.collection(ONLINE_COL).doc(onlineId).get();
      if(!s.exists) throw new Error('No se encontró el pedido en línea.');
      await confirmOnlinePayment({id:s.id,...s.data()},user);
    }catch(e){ alert('No se pudo confirmar: '+e.message); }
    setBusy(false);
  };
  return (
    <button onClick={go} disabled={busy}
      style={{flex:'0 0 auto',padding:small?'6px 12px':'10px 14px',minHeight:small?36:44,background:C.green,color:'#fff',borderRadius:10,fontWeight:800,fontSize:small?13:14,whiteSpace:'nowrap'}}>
      {busy?'Confirmando…':'✓ Pago confirmado'}
    </button>
  );
}

// Comprobante válido (cuenta, hora, monto…) pero el dinero aún no aparece: pasa a cocina y
// se queda en la lista del asesor hasta que confirme que ya cayó.
async function notReflectedOnlinePayment(on, user){
  await sendPaidOnlineToKitchen(on,user,{payStatus:'not_reflected', payNotReflectedBy:user.name, payNotReflectedAt:FBts()});
}
// Al entregarse, una orden ya pagada se cierra sola (con sus puntos de cliente frecuente).
// Transacción: si varios dispositivos lo intentan, solo uno la cierra.
async function closePrepaidOrder(orderId, items){
  const ref=db.collection('orders').doc(orderId);
  let won=false, data=null, total=0;
  await db.runTransaction(async tx=>{
    const s=await tx.get(ref);
    if(!s.exists) return;
    data=s.data();
    if(data.status==='closed'||data.status==='cancelled'||!data.prepaid) return;
    const active=items.filter(i=>i.status!=='cancelled');
    total=active.reduce((a,i)=>a+(i.price||0),0);
    const iva=data.ivaApplied?Math.round((total+(data.deliveryCost||0))*IVA_RATE*100)/100:0;
    tx.update(ref,{status:'closed',total,paymentMethod:'transferencia',ivaApplied:!!data.ivaApplied,iva,
      closedAt:FBts(),updatedAt:FBts(),closedBy:'Pago en línea (automático)'});
    won=true;
  });
  if(!won) return;
  const cName=(data.clientName||'').trim();
  if(!cName) return;
  try{
    const earned=items.filter(i=>i.status!=='cancelled').reduce((a,i)=>a+earnPoints(i.price||0),0);
    if(earned<=0) return;
    const ck=clientKeyOf(data);
    const cRef=db.collection('clients').doc(ck);
    const cSnap=await cRef.get();
    if(cSnap.exists){
      const prev=cSnap.data()||{};
      await cRef.update({points:(prev.points||0)+earned,totalOrders:(prev.totalOrders||0)+1,totalSpent:(prev.totalSpent||0)+total,lastVisit:FBts(),updatedAt:FBts(),name:cName,...appClientFields(data)});
    } else {
      await cRef.set({name:cName,key:ck,points:earned,totalOrders:1,totalSpent:total,createdAt:FBts(),lastVisit:FBts(),updatedAt:FBts(),...appClientFields(data)});
    }
    await db.collection('point_transactions').add({clientId:ck,clientName:cName,type:'earn',points:earned,orderId,orderTotal:total,createdAt:FBts(),createdBy:'App (pago en línea)'});
  }catch(e){ console.warn('[Xocoxtly] puntos:',e.message); }
}
async function pendingOnlinePayment(on, user){
  await sendPaidOnlineToKitchen(on,user,{payStatus:'pending', payPendingBy:user.name, payPendingUntil:Date.now()+payWindowMs()});
}
async function mismatchOnlinePayment(on, reason, user){
  await db.collection(ONLINE_COL).doc(on.id).update({payStatus:'mismatch', payMismatchReason:reason, payMismatchBy:user.name,
    payDeadline:Date.now()+payWindowMs(), updatedAt:FBts()});
}
async function extendOnlinePayment(on, field){
  await db.collection(ONLINE_COL).doc(on.id).update({[field]:Date.now()+payWindowMs(),updatedAt:FBts()});
}
async function unpaidOnlinePayment(on, user){
  await db.collection(ONLINE_COL).doc(on.id).update({payStatus:'unpaid', payUnpaidBy:user.name, updatedAt:FBts(), ...(on.status==='delivered'?{active:false}:{})});
  if(on.orderId) await db.collection('orders').doc(on.orderId).update({transferStatus:'unpaid',updatedAt:FBts()}).catch(()=>{});
}
async function cancelUnpaidOnlineOrder(on, user){
  await db.collection(ONLINE_COL).doc(on.id).update({status:'cancelled', active:false, rejectReason:'No recibimos tu pago a tiempo', rejectedBy:user.name, updatedAt:FBts()});
}

async function createOnlineKitchenOrder(on, {deliveryCost, ivaApplied}, user, onPatch){
  const onRef=db.collection(ONLINE_COL).doc(on.id);
  {
    const isDel=on.type==='delivery';
    const {lines,sub,env,iva}=onlineTotals(on,{deliveryCost,ivaApplied});
    const orderNum=await getNextOrderNumber();
    const cust=on.customer||{}, pay=on.payment||{};
    const tableNumber='App-'+on.code;
    const displayLabel=(isDel?'Dom. App ':'Mostr. App ')+on.code;
    const saleType=isDel?'domicilio':'mostrador';
    const orderNote=[
      '🌐 App '+on.code,
      cust.phone?'📞 '+cust.phone:'',
      pay.method==='transferencia'
        ?(onPatch.payStatus==='confirmed'?'Transferencia CONFIRMADA':onPatch.payStatus==='not_reflected'?'Transferencia AÚN NO REFLEJADA':'Transferencia PENDIENTE de verificar')
        :'Paga en efectivo',
      on.invoice?'Requiere factura':'',
      on.scheduledTime?'Lo pidió para las '+on.scheduledTime:'',
      onlineGroupNames(on).length>1?`${onlineGroupNames(on).length} pedidos: ${onlineGroupNames(on).join(', ')}`:'',
      on.note||'',
    ].filter(Boolean).join(' · ');
    const orderRef=db.collection('orders').doc();
    const batch=db.batch();
    const orderData={
      tableNumber, displayLabel, orderNumber:orderNum, waiterName:user.name,
      status:'open', total:0, saleType,
      clientName:(cust.name||'').trim(), comensales:null,
      clientAddress:isDel?[on.address,on.addressRef?`(${on.addressRef})`:''].filter(Boolean).join(' '):'',
      deliveryCost:env, deliveryTime:on.scheduledTime||'', orderNote,   // solo si el cliente programó hora
      ivaApplied:!!ivaApplied, iva,
      channel:'app', onlineOrderId:on.id, onlineCode:on.code, clientPhone:cust.phone||'',
      ...(APP_ID_RE.test(cust.id||'')?{clientAppId:cust.id}:{}),
      onlinePayMethod:pay.method||'efectivo',
      ...(onlineGroupNames(on).length>1?{personGroups:onlineGroupNames(on)}:{}),
      ...(pay.method==='transferencia'?{transferStatus:onPatch.payStatus||'pending'}:{}),
      ...(pay.method==='transferencia'&&onPatch.payStatus==='confirmed'?PREPAID_PATCH():{}),
      itemsReady:false, createdAt:FBts(), updatedAt:FBts(),
    };
    if(pay.method==='efectivo'&&+pay.cashAmount>0) orderData.billeteCliente=+pay.cashAmount;
    if(isDel&&validLoc(on.location)) orderData.clientLocation={lat:on.location.lat,lng:on.location.lng,accuracy:on.location.accuracy??null,source:on.location.source||'pin'};
    batch.set(orderRef,orderData);
    lines.forEach(l=>{
      for(let k=0;k<l.qty;k++){
        batch.set(db.collection('order_items').doc(),{
          orderId:orderRef.id, tableNumber, displayLabel, saleType, orderNumber:orderNum, waiterName:user.name,
          itemId:l.itemId||'', itemName:l.posName, category:l.catName, isLibre:!l.known,
          basePrice:l.posPrice, extraCost:l.extraCost,
          extras:l.extrasClean.map(e=>({name:e.name,qty:'poco',cost:e.cost})), price:l.unitPrice,
          notes:l.kitchenNotes, status:'pending', addedAt:FBts(), sentAt:FBts(),
          ...(l.groupName?{groupName:String(l.groupName).slice(0,40), groupIdx:Math.max(0,+l.groupIdx||0)}:{}),
        });
      }
    });
    batch.update(onRef,{
      status:'accepted', orderId:orderRef.id, orderNumber:orderNum,
      deliveryCost:env, ivaApplied:!!ivaApplied,
      finalSubtotal:sub, finalTotal:Math.round((sub+env+iva)*100)/100,
      acceptingBy:'', updatedAt:FBts(), ...onPatch,
    });
    await batch.commit();
    return {orderId:orderRef.id, orderNumber:orderNum};
  }
}

async function rejectOnlineOrder(on, reason, user){
  await db.collection(ONLINE_COL).doc(on.id).update({
    status:'rejected', active:false, rejectReason:reason, rejectedBy:user.name, updatedAt:FBts(),
  });
}

/* Refleja el avance real de cada orden aceptada en `online_orders`.
   Corre en todos los dispositivos con sesión: cada uno escribe solo si el
   estado cambió, así que es seguro aunque varios lo calculen a la vez.        */
function OnlineOrderSync(){
  const active=useActiveOnlineOrders();
  const linked=active.filter(o=>o.orderId&&!['pending','accepting','rejected'].includes(o.status));
  const statusRef=useRef({});
  const payRef=useRef({});   // estado de pago más reciente (el efecto no se reinicia cuando cambia)
  linked.forEach(o=>{ statusRef.current[o.id]=o.status; payRef.current[o.id]=o.payStatus||''; });
  const key=linked.map(o=>o.id+':'+o.orderId).sort().join('|');
  useEffect(()=>{
    if(!USE_FB||!db||!linked.length) return;
    const unsubs=[];
    linked.forEach(on=>{
      let ord=null, items=null;
      const push=()=>{
        if(!ord||!items) return;
        const next=onlineStatusFrom(ord,items);
        if(next==='delivered'&&ord.prepaid&&ord.status!=='closed') closePrepaidOrder(on.orderId,items).catch(e=>console.warn('[Xocoxtly] cierre pagado:',e.message));
        if(next===statusRef.current[on.id]) return;
        statusRef.current[on.id]=next;
        const upd={status:next,updatedAt:FBts()};
        // Entregado con transferencia aún sin confirmar: sigue activo (en la lista del asesor)
        // hasta que se confirme el pago.
        const payOpen=['pending','not_reflected','review'].includes(payRef.current[on.id]);
        if(next==='cancelled') upd.active=false;
        else if(next==='delivered'&&!payOpen){
          // Completado (entregado y pagado): se queda en la lista del asesor para enviar el
          // agradecimiento por WhatsApp. Si la transferencia no llegó, sale sin agradecimiento.
          if(payRef.current[on.id]==='unpaid') upd.active=false; else upd.thanksPending=true;
        }
        db.collection(ONLINE_COL).doc(on.id).update(upd).catch(e=>console.warn('[Xocoxtly] sync en línea:',e.message));
      };
      unsubs.push(db.collection('orders').doc(on.orderId).onSnapshot(s=>{
        if(!s.exists){ if(s.metadata.fromCache) return; ord={status:'cancelled'}; }
        else ord=normDoc(s);
        push();
      },()=>{}));
      unsubs.push(db.collection('order_items').where('orderId','==',on.orderId).onSnapshot(s=>{
        items=s.docs.map(normDoc); push();
      },()=>{}));
    });
    return ()=>unsubs.forEach(u=>{ try{u();}catch(e){} });
  },[key]);
  return null;
}

const olLbl={display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,margin:'10px 0 6px'};

/* ═══ PAGO POR TRANSFERENCIA ═══════════════════════════════════════════════
   El cliente sube su comprobante (imagen comprimida) a payment_proofs/{id}.
   El POS lo lee con OCR (Tesseract.js, se descarga la primera vez) y saca los
   datos de rastreo para copiarlos. El asesor decide:
     ✓ Pago confirmado → a cocina · 🕓 Pago pendiente → a cocina y se vuelve a
     verificar en N min · ✗ No coincide → el cliente sube otro comprobante.     */
const PROOF_COL='payment_proofs';
const transferConcept=on=>`Pago de ${on.code}`;
const ONLINE_MISMATCH_REASONS=['El monto no coincide','No vemos el depósito en la cuenta','El comprobante no se lee bien','El concepto o la cuenta no coinciden'];
function useNowTick(ms=15000){
  const [n,setN]=useState(Date.now());
  useEffect(()=>{ const t=setInterval(()=>setN(Date.now()),ms); return ()=>clearInterval(t); },[ms]);
  return n;
}
const fmtLeft=ms=>{ const m=Math.max(1,Math.round(Math.abs(ms)/60000)); return m+' min'; };
async function copyText(t){
  try{ await navigator.clipboard.writeText(t); return true; }
  catch(e){
    const ta=document.createElement('textarea'); ta.value=t; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select(); let ok=false; try{ ok=document.execCommand('copy'); }catch(_){}
    ta.remove(); return ok;
  }
}
function CopyChip({label,value,tone}){
  const [ok,setOk]=useState(false);
  const col=tone==='bad'?C.red:tone==='good'?C.green:C.text;
  return (
    <button onClick={async()=>{ if(await copyText(value)){ setOk(true); setTimeout(()=>setOk(false),1400); } }}
      title="Copiar" style={{display:'flex',alignItems:'center',gap:8,width:'100%',textAlign:'left',background:'#fff',border:`1.5px solid ${tone==='bad'?C.red+'66':tone==='good'?C.green+'55':C.border}`,borderRadius:10,padding:'7px 10px',minHeight:46,marginTop:6}}>
      <span style={{flex:1,minWidth:0}}>
        <span style={{display:'block',fontSize:10.5,fontWeight:800,letterSpacing:.5,color:C.muted}}>{label}</span>
        <span style={{display:'block',fontSize:14.5,fontWeight:700,color:col,fontFamily:/\d{6,}|[A-Z0-9]{10,}/.test(value)?'ui-monospace,Menlo,Consolas,monospace':'inherit',overflowWrap:'anywhere'}}>{value}</span>
      </span>
      <span style={{fontSize:12,fontWeight:800,color:ok?C.green:C.blue,whiteSpace:'nowrap'}}>{ok?'✓ Copiado':'📋 Copiar'}</span>
    </button>
  );
}

// ── Lectura de comprobantes (OCR) ──
const TESSERACT_URL='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
let _ocrWorker=null;
function loadScriptOnce(src){
  return new Promise((res,rej)=>{
    if(document.querySelector(`script[src="${src}"]`)){ if(window.Tesseract) return res(); }
    const el=document.createElement('script'); el.src=src; el.async=true;
    el.onload=()=>res(); el.onerror=()=>rej(new Error('No se pudo descargar el lector de comprobantes (revisa el internet).'));
    document.head.appendChild(el);
  });
}
async function ocrImage(dataUrl){
  if(!window.Tesseract) await loadScriptOnce(TESSERACT_URL);
  if(!_ocrWorker) _ocrWorker=window.Tesseract.createWorker('spa');
  const w=await _ocrWorker;
  const r=await w.recognize(dataUrl);
  return (r&&r.data&&r.data.text)||'';
}
const BANKS=['BBVA','Bancomer','Banorte','Santander','Banamex','Citibanamex','HSBC','Scotiabank','Inbursa','Banco Azteca','Azteca','BanCoppel','Coppel','Nu México','Nu','Spin by OXXO','Spin','Mercado Pago','STP','Hey Banco','Banregio','Afirme','Albo','Klar','Stori','Bajío','BanBajío','Banjército','Bienestar','Multiva','Monex','Openbank','Ualá','Cuenca','Fondeadora','Vexi','Didi','Revolut'];
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const MESES={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,set:8,oct:9,nov:10,dic:11};
// Fecha y hora del comprobante → milisegundos (hora local). null si no se puede leer.
function receiptDateTime(raw){
  let y,mo,d;
  let m=raw.match(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/);
  if(m){ d=+m[1]; mo=+m[2]-1; y=+m[3]; }
  else if((m=raw.match(/\b(\d{4})-(\d{2})-(\d{2})\b/))){ y=+m[1]; mo=+m[2]-1; d=+m[3]; }
  else if((m=norm(raw).match(/\b(\d{1,2})\s*(?:de\s*)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-z]*\.?\s*(?:de\s*|del\s*)?,?\s*(\d{2,4})\b/))){ d=+m[1]; mo=MESES[m[2]]; y=+m[3]; }
  else return null;
  if(y<100) y+=2000;
  const t=norm(raw).match(/\b(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/);
  let h=0,mi=0,se=0;
  if(t){ h=+t[1]; mi=+t[2]; se=+(t[3]||0); const ap=(t[4]||'').replace(/[\s.]/g,''); if(ap==='pm'&&h<12) h+=12; if(ap==='am'&&h===12) h=0; }
  const dt=new Date(y,mo,d,h,mi,se);
  if(isNaN(dt)||dt.getMonth()!==mo) return null;
  return {ms:dt.getTime(), hasTime:!!t};
}
// Saca los datos útiles para rastrear la transferencia. Pensado para capturas de apps
// bancarias mexicanas (SPEI): clave de rastreo, referencia, monto, fecha, cuentas, folio…
// Devuelve {fields:[{key,label,value,tone?}], meta:{amount,at,hasTime,destEnd,originEnd}}.
// Ojo: Firestore no acepta undefined, así que nada aquí lleva valores undefined.
function parseTransferReceipt(text, expected={}){
  const raw=String(text||'').replace(/\r/g,'');
  const lines=raw.split('\n').map(l=>l.replace(/[|]/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean);
  const nl=lines.map(norm);
  const out=[]; const seen=new Set();
  const add=(key,label,value,tone)=>{
    value=String(value||'').trim().replace(/[.,;:]+$/,''); if(!value||seen.has(key)) return; seen.add(key);
    const f={key,label,value}; if(tone) f.tone=tone; out.push(f);
  };
  // Valor en la misma línea después de la etiqueta, o en las dos líneas siguientes.
  const after=(re,valRe,skip)=>{
    for(let i=0;i<nl.length;i++){
      const m=nl[i].match(re); if(!m) continue;
      if(skip&&skip.test(nl[i])) continue;
      const rest=lines[i].slice(m.index+m[0].length).replace(/^[\s:#.\-]+/,'');
      for(const c of [rest,lines[i+1]||'',lines[i+2]||'']){ const v=c.match(valRe); if(v) return v[1]||v[0]; }
    }
    return null;
  };
  // Los valores deben llevar al menos un dígito (así no se toma "operación" como folio).
  const rastreo=after(/clave\s*de\s*rastreo|rastreo|tracking/, /\b(?=[A-Z0-9]*\d)([A-Z0-9]{8,30})\b/i);
  if(rastreo) add('rastreo','CLAVE DE RASTREO',rastreo.toUpperCase());
  const ref=after(/referencia(\s*numerica)?|ref\.?\s*num/, /\b(\d{1,10})\b/);
  if(ref) add('referencia','REFERENCIA NUMÉRICA',ref);
  const folio=after(/folio|numero\s*de\s*operacion|no\.?\s*de\s*operacion|autorizacion|clave\s*de\s*operacion|id\s*de\s*operacion/, /\b(?=[A-Z0-9-]*\d)([A-Z0-9-]{4,30})\b/i);
  if(folio&&folio!==rastreo&&folio!==ref) add('folio','FOLIO / OPERACIÓN',folio);
  // Monto: el que está junto a importe/monto/total; si no, el mayor con centavos.
  const amounts=[];
  lines.forEach((l,i)=>{ (l.match(/\$\s?\d{1,3}(?:[,\s]\d{3})*(?:\.\d{2})?|\b\d{1,3}(?:,\d{3})*\.\d{2}\b/g)||[]).forEach(a=>{
    const v=parseFloat(a.replace(/[$,\s]/g,'')); if(v>0&&v<1e7) amounts.push({v,lab:/importe|monto|cantidad|total|enviaste|transferiste/.test(nl[i])||/importe|monto|cantidad|total/.test(nl[i-1]||'')});
  }); });
  const amt=(amounts.find(a=>a.lab)||amounts.slice().sort((a,b)=>b.v-a.v)[0]);
  const exp=+expected.total||0;
  if(amt) add('monto','MONTO',amt.v.toFixed(2), exp?(Math.abs(amt.v-exp)<0.5?'good':'bad'):'');
  const dt=receiptDateTime(raw);
  const fecha=raw.match(/\b(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|\d{1,2}\s*(?:de\s*)?(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)[a-z]*\.?\s*(?:de\s*)?,?\s*\d{2,4})\b/i);
  const hora=raw.match(/\b(\d{1,2}:\d{2}(?::\d{2})?\s*(?:[ap]\.?\s*m\.?|hrs?|h)?)/i);
  if(fecha||hora) add('fecha','FECHA Y HORA',[fecha&&fecha[1],hora&&hora[1]].filter(Boolean).join(' · '));
  // Cuentas: destino (la de Xocoxtly) y origen (la del cliente), con o sin asteriscos/puntos.
  const ACC=/(?:[•*·∙x]+\s*|\.{2,}\s*|k{2}\s*)?(\d{3,18})\b/i;
  const clabes=[...new Set((raw.replace(/(\d)\s(?=\d)/g,'$1').match(/\b\d{18}\b/g)||[]))];
  const destRe=/cuenta\s*(de\s*)?(destino|abono|beneficiari\w*|receptora)|clabe\s*(de\s*)?(destino|beneficiari\w*)|tarjeta\s*(de\s*)?destino|a\s*la\s*cuenta|cuenta\s*clabe|^clabe$|^para$|cuenta\s*del\s*beneficiario/;
  const origRe=/cuenta\s*(de\s*)?(origen|cargo|retiro)|cuenta\s*del\s*ordenante|tarjeta\s*(de\s*)?origen|desde\s*la\s*cuenta/;
  let dest=after(destRe,ACC,origRe);
  const orig=after(origRe,ACC);
  if(!dest&&expected.clabe&&clabes.includes(expected.clabe)) dest=expected.clabe;
  if(!dest&&clabes.length===1) dest=clabes[0];
  const destEnd=dest?String(dest).slice(-4):'';
  const endings=expected.endings||[];
  if(dest) add('cuenta',dest.length>=10?'CUENTA DESTINO':'CUENTA DESTINO (TERMINACIÓN)',dest.length>=10?dest:'…'+destEnd,
    endings.length?(endings.includes(destEnd)||(expected.clabe&&dest===expected.clabe)?'good':'bad'):'');
  if(orig) add('origen','CUENTA DE ORIGEN (CLIENTE)','…'+String(orig).slice(-4));
  const conc=after(/concepto|motivo|descripcion/, /(.{2,60})/);
  if(conc){
    const okC=expected.code&&norm(conc).includes(norm(expected.code));
    add('concepto','CONCEPTO',conc, expected.code?(okC?'good':'bad'):'');
  }
  const benef=after(/beneficiario|destinatario|nombre\s*del\s*beneficiario|enviado\s*a|para:|^para$/, /([A-Za-zÁÉÍÓÚÑáéíóúñ .]{4,60})/);
  if(benef) add('beneficiario','BENEFICIARIO',benef);
  const ord=after(/ordenante|remitente|enviado\s*por/, /([A-Za-zÁÉÍÓÚÑáéíóúñ .]{4,60})/);
  if(ord) add('ordenante','ORDENANTE',ord);
  const banks=BANKS.filter(b=>new RegExp('\\b'+b.replace(/ /g,'\\s*')+'\\b','i').test(raw));
  if(banks.length) add('bancos','BANCOS QUE APARECEN',[...new Set(banks)].slice(0,3).join(' · '));
  return {fields:out, meta:{amount:amt?amt.v:null, at:dt?dt.ms:null, hasTime:dt?dt.hasTime:false, destEnd:destEnd||null, originEnd:orig?String(orig).slice(-4):null}};
}
// Terminaciones de la cuenta de Xocoxtly: las de la CLABE (últimos 4 y los 4 de la cuenta
// dentro de la CLABE) más las que se capturen a mano en Tienda (cuenta o tarjeta).
function xocoAccountEndings(cfg){
  const c=String((cfg&&cfg.clabe)||'').replace(/\D/g,'');
  const extra=String((cfg&&cfg.accountEndings)||'').split(/[^0-9]+/).filter(x=>x.length>=4).map(x=>x.slice(-4));
  return [...new Set([c.length===18?c.slice(-4):'', c.length===18?c.slice(13,17):'', ...extra].filter(Boolean))];
}
// Revisión automática del comprobante contra el pedido. ok: true / false / null (no se pudo leer).
function proofChecks(on, proof, cfg){
  const meta=(proof&&proof.ocr&&proof.ocr.meta)||{};
  const fields=(proof&&proof.ocr&&proof.ocr.fields)||[];
  const created=tsD(on.createdAt);
  const endings=xocoAccountEndings(cfg);
  const conc=fields.find(f=>f.key==='concepto');
  const at=+meta.at||0;
  return [
    {k:'cuenta', label:`Terminación de la cuenta de Xocoxtly${endings.length?' ('+endings.map(e=>'…'+e).join(', ')+')':''}`,
      ok: meta.destEnd&&endings.length ? endings.includes(meta.destEnd) : null, got: meta.destEnd?'…'+meta.destEnd:''},
    {k:'hora', label:'Pagado después de hacer el pedido',
      // Los comprobantes suelen traer solo hora y minutos: tolerancia de 2 min.
      ok: at&&created ? (meta.hasTime ? at>=created.getTime()-2*60000 : new Date(at).toDateString()===created.toDateString()) && at<=Date.now()+10*60000 : null,
      got: at?new Date(at).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''},
    {k:'monto', label:`Monto ${$f(on.finalTotal||0)}`, ok: meta.amount!=null ? Math.abs(meta.amount-(+on.finalTotal||0))<0.5 : null, got: meta.amount!=null?$f(meta.amount):''},
    {k:'concepto', label:`Concepto “${transferConcept(on)}”`, ok: conc ? conc.tone==='good' : null, got: conc?conc.value:''},
  ];
}
function usePaymentProof(onId, enabled=true){
  const [p,setP]=useState(null);
  useEffect(()=>{
    if(!enabled||!USE_FB||!db||!onId) return;
    const u=db.collection(PROOF_COL).doc(onId).onSnapshot(s=>setP(s.exists?{id:s.id,...s.data()}:null),()=>{});
    return ()=>{ try{u();}catch(e){} };
  },[onId,enabled]);
  return p;
}
// Lee el comprobante una sola vez por versión (proof.n) y guarda el resultado en el mismo documento.
function useProofOcr(on, proof, cfg){
  const [st,setSt]=useState({busy:false,err:''});
  const running=useRef('');
  const ver=proof?String(proof.n||1):'';
  useEffect(()=>{
    if(!proof||!proof.image) return;
    if(proof.ocr&&String(proof.ocr.n)===ver) return;
    if(running.current===on.id+':'+ver) return;
    running.current=on.id+':'+ver;
    setSt({busy:true,err:''});
    ocrImage(proof.image).then(text=>{
      const r=parseTransferReceipt(text,{total:on.finalTotal,code:on.code,clabe:String((cfg&&cfg.clabe)||'').replace(/\D/g,''),endings:xocoAccountEndings(cfg)});
      // JSON quita cualquier undefined que se cuele: Firestore los rechaza.
      const ocr=JSON.parse(JSON.stringify({n:ver,text:text.slice(0,4000),fields:r.fields,meta:r.meta}));
      return db.collection(PROOF_COL).doc(on.id).set({ocr:{...ocr,at:FBts()}},{merge:true});
    }).then(()=>setSt({busy:false,err:''}))
      .catch(e=>{ running.current=''; console.warn('[Xocoxtly] OCR:',e); setSt({busy:false,err:'No se pudo leer el comprobante automáticamente.'}); });
  },[on.id,ver,st.retry]);
  return {...st, retry:()=>{ running.current=''; setSt(x=>({busy:false,err:'',retry:(x.retry||0)+1})); }};
}

function ProofViewer({src,onClose}){
  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,zIndex:400,background:'rgba(0,0,0,.85)',display:'flex',alignItems:'center',justifyContent:'center',padding:12}}>
      <img src={src} alt="Comprobante de transferencia" style={{maxWidth:'100%',maxHeight:'100%',objectFit:'contain',borderRadius:8,background:'#fff'}}/>
      <button onClick={onClose} style={{position:'absolute',top:12,right:12,background:'#fff',color:C.text,minHeight:40,padding:'6px 14px'}}>✕ Cerrar</button>
    </div>
  );
}

function PaymentReviewCard({on,user,cfg}){
  const proof=usePaymentProof(on.id);
  const ocr=useProofOcr(on,proof,cfg);
  const [busy,setBusy]=useState(false);
  const [view,setView]=useState(false);
  const [rejecting,setRejecting]=useState(false);
  const [reason,setReason]=useState('');
  const [showText,setShowText]=useState(false);
  const cust=on.customer||{};
  const act=async(fn,msg)=>{ if(busy) return; setBusy(true); try{ await fn(); }catch(e){ alert(msg+': '+e.message); } setBusy(false); };
  const fields=(proof&&proof.ocr&&proof.ocr.fields)||[];
  const mins=Math.round(payWindowMs(cfg)/60000);
  const checks=proof&&proof.ocr?proofChecks(on,proof,cfg):[];
  const allOk=checks.length>0&&checks.every(c=>c.ok===true);
  return (
    <div className="fu pulsered" style={{background:'#fff',border:`2px solid ${C.amber}`,borderRadius:14,padding:'12px',marginBottom:12}}>
      <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <b style={{fontSize:16}}>💸 {on.code}</b>
        <Badge txt={`Comprobante${(proof&&proof.n>1)?' #'+proof.n:''}`} color={C.amber} bg={C.amberL}/>
        <span style={{marginLeft:'auto',fontSize:18,fontWeight:800,color:C.green}}>{$f(on.finalTotal||0)}</span>
      </div>
      <div style={{color:C.muted,fontSize:12.5,marginTop:3}}>👤 {cust.name} · 📞 {cust.phone} · {on.type==='delivery'?'🛵 Domicilio':'🛍️ Recoger'}</div>
      <CopyChip label="CONCEPTO ESPERADO" value={transferConcept(on)}/>
      {!proof ? <p style={{color:C.muted,fontSize:13,marginTop:10}}>Cargando comprobante…</p> : (
        <div style={{display:'grid',gridTemplateColumns:'minmax(0,110px) minmax(0,1fr)',gap:10,marginTop:10,alignItems:'start'}}>
          <button onClick={()=>setView(true)} style={{padding:0,background:'#fff',border:`1px solid ${C.border}`,borderRadius:10,overflow:'hidden',minHeight:0}} title="Ver comprobante completo">
            <img src={proof.image} alt="Comprobante" style={{display:'block',width:'100%',maxHeight:220,objectFit:'cover',objectPosition:'top'}}/>
            <span style={{display:'block',fontSize:11.5,fontWeight:700,color:C.blue,padding:'4px 0'}}>🔍 Ampliar</span>
          </button>
          <div style={{minWidth:0}}>
            {proof.rastreo&&<CopyChip label="RASTREO QUE ESCRIBIÓ EL CLIENTE" value={String(proof.rastreo)}/>}
            {ocr.busy&&<p style={{fontSize:13,color:C.blue,fontWeight:700,marginTop:6}}>⏳ Leyendo el comprobante…</p>}
            {ocr.err&&(
              <div style={{marginTop:6}}>
                <p style={{fontSize:12.5,color:C.red}}>{ocr.err} Revisa la imagen a mano.</p>
                <button onClick={ocr.retry} style={{marginTop:6,padding:'6px 10px',minHeight:34,fontSize:12.5,background:C.blueL,color:C.blue}}>↻ Volver a leer</button>
              </div>
            )}
            {checks.length>0&&(
              <div style={{background:allOk?C.greenL:'#fafaf8',border:`1.5px solid ${allOk?C.green+'66':C.border}`,borderRadius:10,padding:'8px 10px',marginTop:6}}>
                <div style={{fontSize:10.5,fontWeight:800,letterSpacing:.5,color:allOk?C.green:C.muted,marginBottom:4}}>REVISIÓN AUTOMÁTICA</div>
                {checks.map(c=>(
                  <div key={c.k} style={{display:'flex',gap:6,fontSize:13,padding:'2px 0',color:c.ok===false?C.red:C.text}}>
                    <span style={{width:16,flex:'none',fontWeight:800,color:c.ok===true?C.green:c.ok===false?C.red:C.muted}}>{c.ok===true?'✓':c.ok===false?'✗':'?'}</span>
                    <span style={{flex:1,minWidth:0}}>{c.label}{c.got?<span style={{color:C.muted}}> · leído: {c.got}</span>:c.ok===null?<span style={{color:C.muted}}> · no se pudo leer</span>:null}</span>
                  </div>
                ))}
              </div>
            )}
            {fields.map(f=><CopyChip key={f.key} label={f.label+(f.tone==='good'?' ✓':f.tone==='bad'?(f.key==='monto'?` ✗ · ESPERADO ${$f(on.finalTotal||0)}`:' ✗'):'')} value={f.value} tone={f.tone}/>)}
            {fields.some(f=>f.key==='rastreo')&&<p style={{fontSize:11.5,color:C.muted,marginTop:4}}>El lector puede confundir O con 0 o I con 1: compara la clave con la imagen antes de buscarla.</p>}
            {!ocr.busy&&proof.ocr&&!fields.length&&<p style={{fontSize:12.5,color:C.muted,marginTop:6}}>No se encontraron datos de rastreo. Revisa la imagen a mano.</p>}
            {proof.ocr&&proof.ocr.text&&(
              <button onClick={()=>setShowText(!showText)} style={{marginTop:6,padding:'4px 8px',minHeight:30,fontSize:12,background:C.grayL,color:C.muted}}>{showText?'Ocultar texto leído':'Ver todo el texto leído'}</button>
            )}
            {showText&&<pre style={{whiteSpace:'pre-wrap',fontSize:11.5,background:'#fafaf8',border:`1px solid ${C.border}`,borderRadius:8,padding:8,marginTop:6,maxHeight:220,overflow:'auto',userSelect:'text'}}>{proof.ocr.text}</pre>}
          </div>
        </div>
      )}
      <div style={{background:C.amberL,color:'#7a4a00',borderRadius:10,padding:'8px 10px',fontSize:12.5,fontWeight:600,marginTop:10}}>
        ⚠️ Confirma el depósito en la app del banco antes de marcarlo pagado: un comprobante se puede falsificar.
        {' '}<a href="https://www.banxico.org.mx/cep/" target="_blank" rel="noopener" style={{color:C.blue}}>Validar en CEP Banxico</a>
      </div>
      {rejecting ? (
        <div style={{marginTop:10}}>
          <label style={olLbl}>¿QUÉ NO COINCIDE? (lo verá el cliente)</label>
          <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
            {ONLINE_MISMATCH_REASONS.map(r=><button key={r} onClick={()=>setReason(r)} style={{padding:'6px 10px',minHeight:36,fontSize:12.5,background:reason===r?C.red:C.redL,color:reason===r?'#fff':C.red}}>{r}</button>)}
          </div>
          <input value={reason} onChange={e=>setReason(e.target.value)} placeholder="O escribe el motivo" maxLength={120} style={{marginTop:8}}/>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <button disabled={!reason.trim()||busy} onClick={()=>act(()=>mismatchOnlinePayment(on,reason.trim(),user),'No se pudo guardar')} style={{flex:2,background:C.red,color:'#fff'}}>Enviar al cliente</button>
            <button onClick={()=>setRejecting(false)} style={{flex:1,background:C.grayL,color:C.muted}}>Volver</button>
          </div>
        </div>
      ) : (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:8,marginTop:10}}>
          <button disabled={busy||!proof} onClick={()=>act(()=>confirmOnlinePayment(on,user),'No se pudo confirmar')} style={{background:C.green,color:'#fff',lineHeight:1.15}}>
            {busy?'Guardando…':'✓ Pago confirmado'}<span style={{display:'block',fontSize:11,fontWeight:600,opacity:.9}}>Ya cayó en la cuenta</span>
          </button>
          <button disabled={busy||!proof} onClick={()=>act(()=>notReflectedOnlinePayment(on,user),'No se pudo guardar')}
            style={{background:allOk?C.blue:C.blueL,color:allOk?'#fff':C.blue,lineHeight:1.15,boxShadow:allOk?`0 0 0 3px ${C.blue}33`:'none'}}>
            🧾 Pago aún no reflejado<span style={{display:'block',fontSize:11,fontWeight:600,opacity:.9}}>Comprobante válido · pasa a cocina</span>
          </button>
          <button disabled={busy||!proof} onClick={()=>act(()=>pendingOnlinePayment(on,user),'No se pudo guardar')} style={{background:C.amber,color:'#fff',lineHeight:1.15}}>
            🕓 Pago pendiente<span style={{display:'block',fontSize:11,fontWeight:600,opacity:.9}}>Pasa a cocina · reviso en {mins} min</span>
          </button>
          <button disabled={busy} onClick={()=>setRejecting(true)} style={{background:C.redL,color:C.red}}>✗ No coincide</button>
        </div>
      )}
      {view&&proof&&<ProofViewer src={proof.image} onClose={()=>setView(false)}/>}
    </div>
  );
}

// Pedidos aceptados que esperan el comprobante del cliente.
function AwaitingPaymentRow({on,user,now}){
  const [busy,setBusy]=useState(false);
  const left=(+on.payDeadline||0)-now;
  const late=left<=0;
  const act=async fn=>{ if(busy) return; setBusy(true); try{ await fn(); }catch(e){ alert(e.message); } setBusy(false); };
  return (
    <div className={late?'fu pulsered':''} style={{background:late?C.redL:'#fff',border:`${late?2:1}px solid ${late?C.red:C.border}`,borderRadius:12,padding:'10px 12px',marginBottom:8}}>
      <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <b>🌐 {on.code}</b>
        <Badge txt={on.payStatus==='mismatch'?'Esperando otro comprobante':'Esperando pago'} color={C.amber} bg={C.amberL}/>
        <span style={{marginLeft:'auto',fontWeight:800}}>{$f(on.finalTotal||0)}</span>
      </div>
      <div style={{color:late?C.red:C.muted,fontSize:12.5,marginTop:3,fontWeight:late?700:500}}>
        👤 {(on.customer||{}).name} · 📞 {(on.customer||{}).phone} · {late?`⏰ Venció hace ${fmtLeft(left)} sin comprobante`:`quedan ${fmtLeft(left)} para pagar`}
        {on.payStatus==='mismatch'&&on.payMismatchReason?` · Motivo: ${on.payMismatchReason}`:''}
      </div>
      {late&&(
        <div style={{display:'flex',gap:8,marginTop:8}}>
          <button disabled={busy} onClick={()=>act(()=>extendOnlinePayment(on,'payDeadline'))} style={{flex:1,background:C.amberL,color:C.amber}}>Esperar más</button>
          <button disabled={busy} onClick={()=>{ if(confirm(`¿Cancelar el pedido ${on.code}? El cliente verá que no recibimos su pago.`)) act(()=>cancelUnpaidOnlineOrder(on,user)); }} style={{flex:1,background:C.red,color:'#fff'}}>Cancelar pedido</button>
        </div>
      )}
    </div>
  );
}

// Ya en cocina con "Pago pendiente": recordatorio para volver a verificar.
function PendingPaymentRow({on,user,now,cfg}){
  const proof=usePaymentProof(on.id);
  const [busy,setBusy]=useState(false);
  const [view,setView]=useState(false);
  const nr=on.payStatus==='not_reflected';   // comprobante válido, sin temporizador
  const done=on.status==='delivered';        // ya se entregó y falta confirmar el pago
  const left=(+on.payPendingUntil||0)-now;
  const late=(!nr&&left<=0)||done;
  const act=async fn=>{ if(busy) return; setBusy(true); try{ await fn(); }catch(e){ alert(e.message); } setBusy(false); };
  // Primero la clave que escribió el cliente; si no hay, la que leyó el OCR.
  const ocrR=proof&&proof.ocr&&(proof.ocr.fields||[]).find(f=>f.key==='rastreo');
  const rastreo=proof&&proof.rastreo?{value:String(proof.rastreo)}:ocrR;
  return (
    <div className={late?'fu pulsered':''} style={{background:late?C.amberL:'#fff',border:`${late?2:1}px solid ${nr?C.blue:C.amber}`,borderRadius:12,padding:'10px 12px',marginBottom:8}}>
      <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <b>{nr?'🧾':'🕓'} {on.code}</b>
        {on.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{on.orderNumber}</span>}
        <Badge txt={nr?'Pago aún no reflejado':'Pago pendiente'} color={nr?C.blue:C.amber} bg={nr?C.blueL:C.amberL}/>
        <span style={{marginLeft:'auto',fontWeight:800}}>{$f(on.finalTotal||0)}</span>
      </div>
      <div style={{color:late?'#7a4a00':C.muted,fontSize:12.5,marginTop:3,fontWeight:late?700:500}}>
        👤 {(on.customer||{}).name} · {done?<b style={{color:C.red}}>✅ Ya entregado · falta confirmar el pago</b>:'Ya está en cocina'} · {nr
          ?`comprobante válido, falta que se refleje el depósito · marcó ${on.payNotReflectedBy||'—'}`
          :<>{late?`⏰ Toca volver a verificar el depósito (hace ${fmtLeft(left)})`:`vuelve a verificar en ${fmtLeft(left)}`} · marcó {on.payPendingBy||'—'}</>}
      </div>
      {rastreo&&<CopyChip label="CLAVE DE RASTREO" value={rastreo.value}/>}
      <div style={{display:'flex',gap:8,marginTop:8,flexWrap:'wrap'}}>
        {proof&&<button onClick={()=>setView(true)} style={{flex:'1 1 100px',background:C.blueL,color:C.blue}}>🔍 Comprobante</button>}
        <button disabled={busy} onClick={()=>act(()=>confirmOnlinePayment(on,user))} style={{flex:'1 1 100px',background:C.green,color:'#fff'}}>✓ Pago confirmado</button>
        {late&&!done&&!nr&&<button disabled={busy} onClick={()=>act(()=>extendOnlinePayment(on,'payPendingUntil'))} style={{flex:'1 1 100px',background:C.amberL,color:C.amber}}>Esperar más</button>}
        <button disabled={busy} onClick={()=>{ if(confirm('¿Marcar que el depósito NO llegó? El pedido sigue su curso; cóbralo al entregar o habla con el cliente.')) act(()=>unpaidOnlinePayment(on,user)); }} style={{flex:'1 1 100px',background:C.redL,color:C.red}}>✗ No llegó</button>
      </div>
      {view&&proof&&<ProofViewer src={proof.image} onClose={()=>setView(false)}/>}
    </div>
  );
}


function OnlineOrderCard({on,user}){
  const isDel=on.type==='delivery';
  const lines=resolveOnlineItems(on);
  const sub=lines.reduce((s,l)=>s+l.unitPrice*l.qty,0);
  const clientSub=+on.subtotal||0;
  const anyChanged=lines.some(l=>l.changed);
  const unknown=lines.filter(l=>!l.known);
  const [cost,setCost]=useState('');
  const [iva,setIva]=useState(!!on.invoice);
  const [busy,setBusy]=useState(false);
  const [rejecting,setRejecting]=useState(false);
  const [reason,setReason]=useState('');
  const env=isDel?(parseFloat(cost)||0):0;
  const ivaAmt=iva?Math.round((sub+env)*IVA_RATE*100)/100:0;
  const cust=on.customer||{}, pay=on.payment||{};
  const stuck=on.status==='accepting';

  const accept=async()=>{
    if(busy) return;
    if(isDel&&cost.trim()===''){ alert('Escribe el costo de envío (0 si no se cobra).'); return; }
    setBusy(true);
    try{
      await acceptOnlineOrder(on,{deliveryCost:env,ivaApplied:iva},user);
    }catch(e){ alert('No se pudo aceptar: '+e.message); }
    setBusy(false);
  };
  const reject=async()=>{
    if(!reason.trim()||busy) return;
    setBusy(true);
    try{ await rejectOnlineOrder(on,reason.trim(),user); }catch(e){ alert('Error: '+e.message); setBusy(false); }
  };
  const release=async()=>{
    try{ await db.collection(ONLINE_COL).doc(on.id).update({status:on.payStatus?'awaiting_payment':'pending',acceptingBy:'',updatedAt:FBts()}); }catch(e){ alert(e.message); }
  };

  return (
    <div className="fu pulsered" style={{background:'#fff',border:`2px solid ${C.red}`,borderRadius:14,padding:'1rem',marginBottom:12}}>
      <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <span style={{fontSize:17,fontWeight:800}}>🌐 {on.code}</span>
        <Badge txt={isDel?'🛵 Domicilio':'🛍️ Para recoger'} color={isDel?C.blue:C.teal} bg={isDel?C.blueL:C.tealL}/>
        {on.invoice&&<Badge txt="🧾 Factura" color={C.purple} bg={C.purpleL}/>}
        <span style={{marginLeft:'auto',color:C.muted,fontSize:13}}>🕐 {fmtT(on.createdAt)} · hace {elapsed(on.createdAt)}</span>
      </div>
      <div style={{marginTop:8,fontSize:15,fontWeight:700}}>👤 {cust.name||'Sin nombre'}
        {cust.phone&&<a href={`tel:${cust.phone}`} style={{marginLeft:10,color:C.blue,fontWeight:600,fontSize:14}}>📞 {cust.phone}</a>}
        {APP_ID_RE.test(cust.id||'')&&<span title="ID único del cliente en la app" style={{marginLeft:10,fontFamily:'ui-monospace,Menlo,Consolas,monospace',fontSize:12.5,fontWeight:700,color:C.muted,background:'#f1efe9',borderRadius:6,padding:'2px 7px'}}>🆔 {fmtAppId(cust.id)}</span>}
      </div>
      {isDel&&<div style={{color:C.text,fontSize:14,marginTop:4}}>📍 {on.address}{on.addressRef&&<span style={{color:C.muted}}> ({on.addressRef})</span>}</div>}
      {isDel&&<div style={{marginTop:6}}>{validLoc(on.location)
        ? <MapsLink loc={on.location}/>
        : <span style={{fontSize:12,color:C.muted}}>Sin ubicación en mapa (solo dirección escrita)</span>}</div>}
      {on.scheduledTime&&<div style={{marginTop:6}}><EntregaBadge hora={on.scheduledTime}/></div>}
      <div style={{color:C.muted,fontSize:13,marginTop:6}}>
        {pay.method==='transferencia'?'📲 Paga por transferencia':`💵 Paga en efectivo${+pay.cashAmount>0?` con ${$f(pay.cashAmount)}`:''}`}
      </div>
      {on.note&&<div style={{background:'#fffbee',color:'#7a4a00',border:`1px solid ${C.amber}40`,borderRadius:8,padding:'6px 10px',fontSize:13,fontWeight:600,marginTop:8}}>🗒 {on.note}</div>}

      <div style={{borderTop:`1px dashed ${C.border}`,marginTop:10,paddingTop:8}}>
        {mapGrouped(lines,(l,i)=>(
          <div key={i} style={{display:'flex',justifyContent:'space-between',gap:10,padding:'4px 0',fontSize:14}}>
            <div style={{flex:1,minWidth:0}}>
              <b>{l.qty}×</b> {l.posName.split(' — ')[0]}
              {l.kitchenNotes&&<div style={{color:'#7a4a00',fontSize:12.5,fontWeight:600}}>↳ {l.kitchenNotes}</div>}
              {l.extrasClean.map((e,k)=>(
                <div key={k} style={{color:C.amber,fontSize:12.5,fontWeight:700}}>+ {e.name} <span style={{fontWeight:600}}>({$f(e.cost)} extra)</span></div>
              ),{compact:true})}
              {!l.known&&<div style={{color:C.red,fontSize:12}}>⚠ No está en el menú del POS: entra como producto libre a {$f(l.posPrice)}</div>}
            </div>
            <div style={{whiteSpace:'nowrap',textAlign:'right'}}>
              {l.changed&&l.known&&<div style={{color:C.muted,fontSize:11,textDecoration:'line-through'}}>{$f(l.price*l.qty)}</div>}
              <span style={{fontWeight:700}}>{$f(l.unitPrice*l.qty)}</span>
              {l.extraCost>0&&<div style={{color:C.muted,fontSize:11}}>base {$f(l.posPrice)} + {$f(l.extraCost)}</div>}
            </div>
          </div>
        ))}
        {anyChanged&&unknown.length===0&&(
          <div style={{background:C.amberL,color:C.amber,borderRadius:8,padding:'6px 10px',fontSize:12.5,fontWeight:600,marginTop:6}}>
            ⚠ El cliente vio otros precios ({$f(clientSub)}). Se cobrará con el menú del POS ({$f(sub)}) y el cliente verá el total corregido.
          </div>
        )}
      </div>

      {stuck ? (
        <div style={{background:C.amberL,borderRadius:10,padding:'10px 12px',marginTop:10,fontSize:13,color:C.amber,fontWeight:600}}>
          {on.acceptingBy||'Otro dispositivo'} lo está aceptando…
          <button onClick={release} style={{marginLeft:10,padding:'6px 10px',minHeight:34,background:'#fff',color:C.amber,border:`1px solid ${C.amber}`,fontSize:13}}>Liberar</button>
        </div>
      ) : rejecting ? (
        <div style={{marginTop:10}}>
          <label style={olLbl}>MOTIVO DEL RECHAZO (lo verá el cliente)</label>
          <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:8}}>
            {ONLINE_REJECT_REASONS.map(r=>(
              <button key={r} onClick={()=>setReason(r)}
                style={{padding:'6px 10px',minHeight:36,fontSize:13,borderRadius:20,background:reason===r?C.red:C.redL,color:reason===r?'#fff':C.red}}>{r}</button>
            ))}
          </div>
          <input value={reason} onChange={e=>setReason(e.target.value)} placeholder="O escribe el motivo" maxLength={140}/>
          <div style={{display:'flex',gap:8,marginTop:10}}>
            <button onClick={reject} disabled={!reason.trim()||busy} style={{flex:1,background:C.red,color:'#fff'}}>{busy?'Rechazando…':'Rechazar pedido'}</button>
            <button onClick={()=>{setRejecting(false);setReason('');}} style={{flex:.5,background:C.grayL,color:C.muted}}>Volver</button>
          </div>
        </div>
      ) : (
        <div style={{marginTop:6}}>
          {isDel&&(
            <>
              <label style={olLbl}>COSTO DE ENVÍO ($)</label>
              <input type="number" value={cost} onChange={e=>setCost(e.target.value)} placeholder="Ej. 30" min="0" step="5"/>
            </>
          )}
          <label style={{display:'flex',alignItems:'center',gap:10,marginTop:10,fontSize:14,cursor:'pointer'}}>
            <input type="checkbox" checked={iva} onChange={e=>setIva(e.target.checked)} style={{width:20,height:20,minHeight:0,padding:0,WebkitAppearance:'auto',accentColor:C.green}}/>
            Aplicar IVA 16% {on.invoice&&<span style={{color:C.purple,fontSize:12,fontWeight:700}}>(el cliente pidió factura)</span>}
          </label>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:10,fontSize:14}}>
            <span style={{color:C.muted}}>Productos {$f(sub)}{isDel?` + envío ${$f(env)}`:''}{ivaAmt?` + IVA ${$f(ivaAmt)}`:''}</span>
            <b style={{fontSize:16,color:C.green}}>{$f(sub+env+ivaAmt)}</b>
          </div>
          <div style={{display:'flex',gap:8,marginTop:10}}>
            <button onClick={accept} disabled={busy} style={{flex:1,background:C.green,color:'#fff'}}>{busy?'Aceptando…':pay.method==='transferencia'?'✓ Aceptar y esperar el pago':'✓ Aceptar y mandar a cocina'}</button>
            <button onClick={()=>setRejecting(true)} disabled={busy} style={{flex:.45,background:C.redL,color:C.red}}>✕ Rechazar</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Agradecimiento por WhatsApp ──
function thanksText(on,cfg){
  const first=String((on.customer||{}).name||'').trim().split(/\s+/)[0]||'';
  return String((cfg&&cfg.thanksMessage)||THANKS_DEFAULT)
    .replace(/\{nombre\}/gi,first).replace(/\{pedido\}/gi,on.code||'')
    .replace(/¡Hola\s+!/,'¡Hola!').replace(/\s{2,}/g,' ').trim();
}
function waUrl(phone,text){
  let d=String(phone||'').replace(/\D/g,'');
  if(d.length===10) d='52'+d;            // número mexicano a 10 dígitos
  return d.length>=11?`https://wa.me/${d}?text=${encodeURIComponent(text)}`:'';
}
async function markThanked(on,user,via){
  await db.collection(ONLINE_COL).doc(on.id).update({thanked:true,thanksPending:false,thankedVia:via,thankedBy:user.name,thankedAt:FBts(),active:false,updatedAt:FBts()});
}
function ThanksRow({on,user,cfg}){
  const [busy,setBusy]=useState(false);
  const cust=on.customer||{};
  const url=waUrl(cust.phone,thanksText(on,cfg));
  const done=async via=>{ if(busy) return; setBusy(true); try{ await markThanked(on,user,via); }catch(e){ alert(e.message); setBusy(false); } };
  return (
    <div style={{background:'#fff',border:`1.5px solid ${C.green}55`,borderRadius:12,padding:'10px 12px',marginBottom:8}}>
      <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
        <b>✅ {on.code}</b>
        {on.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{on.orderNumber}</span>}
        <Badge txt="Entregado y pagado" color={C.green} bg={C.greenL}/>
        <span style={{marginLeft:'auto',fontWeight:800}}>{$f(on.finalTotal||0)}</span>
      </div>
      <div style={{color:C.muted,fontSize:12.5,marginTop:3}}>👤 {cust.name} · 📞 {cust.phone||'sin teléfono'}</div>
      <div style={{background:'#f6f8f2',borderRadius:8,padding:'7px 9px',fontSize:12.5,color:C.text,marginTop:6,lineHeight:1.35}}>{thanksText(on,cfg)}</div>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        {url&&(
          <a href={url} target="_blank" rel="noopener" onClick={()=>{ setTimeout(()=>done('whatsapp'),300); }}
            style={{flex:2,display:'flex',alignItems:'center',justifyContent:'center',gap:6,minHeight:44,borderRadius:10,background:'#25D366',color:'#fff',fontWeight:800,fontSize:14,textDecoration:'none'}}>
            💬 Enviar mensaje
          </a>
        )}
        <button disabled={busy} onClick={()=>done('omitido')} style={{flex:1,background:C.grayL,color:C.muted,minHeight:44}}>{url?'Omitir':'Quitar de la lista'}</button>
      </div>
    </div>
  );
}

function OnlineTrackingRow({on,user}){
  const st=ONLINE_ST[on.status]||ONLINE_ST.accepted;
  const [busy,setBusy]=useState(false);
  const isDel=on.type==='delivery';
  const stopTracking=async()=>{
    if(!confirm(`¿Dejar de seguir el pedido ${on.code}? El cliente ya no verá cambios de estado.`)) return;
    try{ await db.collection(ONLINE_COL).doc(on.id).update({active:false,updatedAt:FBts()}); }catch(e){ alert(e.message); }
  };
  const updOrder=async(patch)=>{
    if(busy||!on.orderId) return;
    setBusy(true);
    try{ await db.collection('orders').doc(on.orderId).update({...patch,updatedAt:FBts()}); }
    catch(e){ alert('No se pudo guardar: '+e.message); }
    setBusy(false);
  };
  const validate=()=>updOrder({qualityStatus:'validated',qualityValidatedBy:user.name,qualityValidatedAt:FBts()});
  const sendOut=()=>updOrder({deliveryStatus:'in_transit',deliveryBy:user.name,deliveryStartedAt:FBts()});
  const qc=on.status==='quality_check';
  const canSend=on.status==='ready'&&isDel;
  return (
    <div className={qc?'fu pulsered':''} style={{background:qc?C.purpleL:'#fff',border:`${qc?2:1}px solid ${qc?C.purple:C.border}`,borderRadius:12,padding:'10px 12px',marginBottom:8}}>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
            <b>🌐 {on.code}</b>
            {on.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{on.orderNumber}</span>}
            <Badge txt={st.txt} color={st.c} bg={st.bg}/>
            {on.payStatus==='confirmed'&&<Badge txt="💸 Transferencia confirmada" color={C.green} bg={C.greenL}/>}
            {on.payStatus==='pending'&&<Badge txt="🕓 Pago pendiente" color={C.amber} bg={C.amberL}/>}
            {on.payStatus==='not_reflected'&&<Badge txt="🧾 Pago aún no reflejado" color={C.blue} bg={C.blueL}/>}
            {['pending','not_reflected'].includes(on.payStatus)&&<ConfirmPaymentButton onlineId={on.id} user={user} small/>}
            {on.payStatus==='unpaid'&&<Badge txt="⚠️ Depósito no llegó · cobrar" color={C.red} bg={C.redL}/>}
            {on.scheduledTime&&<span style={{fontSize:12,color:'#7a4a00',fontWeight:700}}>⏰ Pidió para las {on.scheduledTime}</span>}
          </div>
          <div style={{color:C.muted,fontSize:12.5,marginTop:3}}>
            👤 {(on.customer||{}).name} · {isDel?'🛵 Domicilio':'🛍️ Recoger'} · aceptó {on.acceptedBy||'—'} · {$f(on.finalTotal||0)}
          </div>
        </div>
        {!qc&&!canSend&&<button onClick={stopTracking} title="Dejar de seguir" style={{padding:'6px 10px',minHeight:36,fontSize:12,background:C.grayL,color:C.muted}}>Dejar de seguir</button>}
      </div>
      {qc&&(
        <div style={{marginTop:10}}>
          <div style={{fontSize:13,color:C.purple,fontWeight:700,marginBottom:8}}>🔍 Cocina lo marcó listo. Revisa presentación, cantidades y empaque antes de que salga.</div>
          <button onClick={validate} disabled={busy} style={{width:'100%',background:C.purple,color:'#fff'}}>{busy?'Guardando…':'✓ Validado'}</button>
        </div>
      )}
      {canSend&&(
        <div style={{marginTop:10}}>
          <div style={{fontSize:13,color:C.green,fontWeight:700,marginBottom:8}}>✓ Calidad validada{on.qualityValidatedBy?` por ${on.qualityValidatedBy}`:''}. Cuando salga, márcalo en camino.</div>
          <button onClick={sendOut} disabled={busy} style={{width:'100%',background:C.blue,color:'#fff'}}>{busy?'Guardando…':'🛵 En camino'}</button>
        </div>
      )}
      {on.status==='ready'&&!isDel&&(
        <div style={{marginTop:8,fontSize:13,color:C.green,fontWeight:700}}>✓ Validado · el cliente ve “Listo para recoger”. Se cierra al cobrar.</div>
      )}
    </div>
  );
}

function OnlineStorePanel({cfg}){
  const [form,setForm]=useState(()=>({...cfg,...specialToForm(cfg.special)}));
  const [dirty,setDirty]=useState(false);
  const [saving,setSaving]=useState(false);
  const [q,setQ]=useState('');
  useEffect(()=>{ if(!dirty) setForm({...cfg,...specialToForm(cfg.special)}); },[cfg]);
  const spIngredients=splitList(form.spIng);
  const spExtras=parseSpecialExtras(form.spExtras);
  const spPrice=parseFloat(form.spPrice)||0;
  const spFilled=!!(form.spName||'').trim();
  const set=(k,v)=>{ setForm(f=>({...f,[k]:v})); setDirty(true); };
  const soldOut=cfg.soldOut||[];
  const nowM=new Date().getHours()*60+new Date().getMinutes();
  const toM=s=>{const [h,m]=String(s||'0:0').split(':').map(Number);return (h||0)*60+(m||0);};
  const inHours=nowM>=toM(cfg.opensAt)&&nowM<toM(cfg.closesAt);
  const openNow=cfg.acceptingOrders&&inHours;

  const save=async()=>{
    if(spFilled&&!(spPrice>0)){ alert('Pon el precio del platillo especial; sin precio no aparece en la app.'); return; }
    if(spFilled&&!form.spActive&&!confirm('El platillo especial está marcado como OCULTO y no aparecerá en la app.\n\n¿Guardarlo oculto?')) return;
    if(spExtras.bad.length&&!confirm(`Estos extras no tienen precio y no se guardarán:\n${spExtras.bad.join('\n')}\n\n¿Guardar de todos modos?`)) return;
    setSaving(true);
    try{
      const prev=cfg.special||{};
      const name=(form.spName||'').trim().slice(0,80);
      // Si cambia el nombre es otro platillo: id nuevo (los carritos con el anterior lo pierden).
      const special=name?{
        active:!!form.spActive, name, id:prev.id&&prev.name===name?prev.id:'esp_'+Date.now().toString(36),
        ingredients:spIngredients.slice(0,20).map(x=>(x.charAt(0).toUpperCase()+x.slice(1)).slice(0,40)), price:spPrice, extras:spExtras.ok.slice(0,ONLINE_MAX_EXTRAS),
      }:null;
      const clabe=String(form.clabe||'').replace(/\D/g,'');
      if(clabe&&clabe.length!==18&&!confirm(`La CLABE tiene ${clabe.length} dígitos (deben ser 18). ¿Guardar de todos modos?`)){ setSaving(false); return; }
      await saveOnlineConfig({opensAt:form.opensAt,closesAt:form.closesAt,whatsapp:(form.whatsapp||'').trim(),
        transferInfo:(form.transferInfo||'').trim(),notice:(form.notice||'').trim(),special,
        bankName:(form.bankName||'').trim(),clabe,bankHolder:(form.bankHolder||'').trim(),accountEndings:String(form.accountEndings||'').trim(),
        thanksMessage:String(form.thanksMessage||'').trim().slice(0,500),
        payWindowMin:Math.max(1,Math.min(180,parseInt(form.payWindowMin,10)||ONLINE_PAY_WINDOW_DEFAULT))});
      setDirty(false);
    }catch(e){ alert('No se pudo guardar: '+e.message); }
    setSaving(false);
  };
  const toggleAccepting=()=>saveOnlineConfig({acceptingOrders:!cfg.acceptingOrders}).catch(e=>alert(e.message));
  const [locBusy,setLocBusy]=useState(false);
  const saveStoreLocation=()=>{
    if(!('geolocation' in navigator)){ alert('Este dispositivo no permite obtener la ubicación.'); return; }
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(p=>{
      const mapCenter={lat:Math.round(p.coords.latitude*1e6)/1e6,lng:Math.round(p.coords.longitude*1e6)/1e6};
      saveOnlineConfig({mapCenter}).then(()=>alert(`Ubicación guardada (precisión ±${Math.round(p.coords.accuracy)} m).`)).catch(e=>alert(e.message)).finally(()=>setLocBusy(false));
    },e=>{ alert(e.code===1?'Da permiso de ubicación a esta página e intenta de nuevo.':'No se pudo obtener la ubicación.'); setLocBusy(false); },
    {enableHighAccuracy:true,timeout:15000,maximumAge:0});
  };
  const toggleItem=id=>{
    const FV=firebase.firestore.FieldValue;
    saveOnlineConfig({soldOut:soldOut.includes(id)?FV.arrayRemove(id):FV.arrayUnion(id)}).catch(e=>alert(e.message));
  };
  const resetSoldOut=()=>{ if(confirm('¿Marcar todo el menú como disponible otra vez?')) saveOnlineConfig({soldOut:[]}).catch(e=>alert(e.message)); };

  const words=q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/\s+/).filter(Boolean);
  const items=MENU.filter(c=>!ONLINE_HIDDEN_CATS.includes(c.id))
    .flatMap(c=>c.items.map(i=>({...i,catName:c.name,e:c.e})))
    .filter(i=>{
      if(!words.length) return soldOut.includes(i.id);
      const hay=(i.name+' '+i.catName).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
      return words.every(w=>hay.includes(w));
    })
    .slice(0,60);

  return (
    <div>
      <button onClick={toggleAccepting}
        style={{width:'100%',display:'flex',alignItems:'center',gap:12,padding:'14px 16px',background:cfg.acceptingOrders?C.greenL:C.redL,border:`2px solid ${cfg.acceptingOrders?C.green:C.red}`,borderRadius:14,textAlign:'left'}}>
        <span style={{fontSize:26}}>{cfg.acceptingOrders?'🟢':'🔴'}</span>
        <span style={{flex:1}}>
          <span style={{display:'block',fontSize:16,color:cfg.acceptingOrders?C.green:C.red}}>{cfg.acceptingOrders?'Recibiendo pedidos en línea':'Pedidos en línea pausados'}</span>
          <span style={{display:'block',fontSize:12.5,color:C.muted,fontWeight:500}}>
            {openNow?'La app de clientes está abierta ahora.':cfg.acceptingOrders?`Fuera de horario (${cfg.opensAt}–${cfg.closesAt}): la app muestra cerrado.`:'Toca para volver a recibir pedidos.'}
          </span>
        </span>
        <span style={{fontSize:13,color:C.muted}}>{cfg.acceptingOrders?'Pausar':'Activar'}</span>
      </button>

      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:'1rem',marginTop:12}}>
        <p style={{fontWeight:700,fontSize:15}}>Datos de la tienda</p>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          <div><label style={olLbl}>ABRE</label><input type="time" value={form.opensAt} onChange={e=>set('opensAt',e.target.value)}/></div>
          <div><label style={olLbl}>CIERRA</label><input type="time" value={form.closesAt} onChange={e=>set('closesAt',e.target.value)}/></div>
        </div>
        <label style={olLbl}>WHATSAPP DEL RESTAURANTE (10 dígitos)</label>
        <input value={form.whatsapp||''} onChange={e=>set('whatsapp',e.target.value)} placeholder="Ej. 7771234567" inputMode="tel"/>
        <label style={olLbl}>MENSAJE DE AGRADECIMIENTO POR WHATSAPP · {'{nombre}'} y {'{pedido}'} se reemplazan</label>
        <textarea rows={3} value={form.thanksMessage||''} onChange={e=>set('thanksMessage',e.target.value)} placeholder={THANKS_DEFAULT} maxLength={500}/>
        <p style={{fontWeight:700,fontSize:13.5,marginTop:14}}>💸 Datos para transferencia</p>
        <p style={{color:C.muted,fontSize:12,margin:'2px 0 0'}}>El cliente los ve con botón de copiar después de que aceptas su pedido. Concepto: “Pago de” + código del pedido.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:10}}>
          <div><label style={olLbl}>BANCO</label><input value={form.bankName||''} onChange={e=>set('bankName',e.target.value)} placeholder="Ej. BBVA" maxLength={40}/></div>
          <div><label style={olLbl}>CLABE (18 dígitos)</label><input value={form.clabe||''} onChange={e=>set('clabe',e.target.value.replace(/[^0-9 ]/g,''))} placeholder="000 000 00000000000 0" inputMode="numeric" maxLength={24}/></div>
        </div>
        <label style={olLbl}>A NOMBRE DE</label>
        <input value={form.bankHolder||''} onChange={e=>set('bankHolder',e.target.value)} placeholder="Titular de la cuenta" maxLength={80}/>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:10}}>
          <div><label style={olLbl}>TERMINACIONES DE CUENTA O TARJETA (opcional)</label><input value={form.accountEndings||''} onChange={e=>set('accountEndings',e.target.value.replace(/[^0-9, ]/g,''))} placeholder="Ej. 4567, 8901" inputMode="numeric" maxLength={40}/></div>
          <div><label style={olLbl}>MINUTOS PARA PAGAR / VOLVER A VERIFICAR</label><input type="number" min={1} max={180} value={form.payWindowMin??15} onChange={e=>set('payWindowMin',e.target.value)} inputMode="numeric"/></div>
        </div>
        <label style={olLbl}>NOTA PARA TRANSFERENCIAS (opcional)</label>
        <textarea rows={2} value={form.transferInfo||''} onChange={e=>set('transferInfo',e.target.value)} placeholder={'Ej. También aceptamos depósito en OXXO a la tarjeta …'}/>
        <label style={olLbl}>AVISO EN LA APP (opcional)</label>
        <input value={form.notice||''} onChange={e=>set('notice',e.target.value)} placeholder="Ej. Hoy hay tacos de pastor 🌮" maxLength={140}/>

        <BannerEditor/>

        <div style={{marginTop:16,padding:'12px',borderRadius:12,background:'#fbfaf4',border:`1.5px dashed ${C.green}66`}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
            <span style={{fontWeight:800,fontSize:13,letterSpacing:.5,color:C.green}}>⭐ PLATILLO ESPECIAL</span>
            <label style={{display:'flex',alignItems:'center',gap:6,fontSize:13,fontWeight:700,color:form.spActive?C.green:C.muted}}>
              <input type="checkbox" checked={!!form.spActive} onChange={e=>set('spActive',e.target.checked)} style={{width:22,height:22,minHeight:0,padding:0,margin:0,flex:'none',accentColor:C.green,appearance:'auto',WebkitAppearance:'checkbox',border:'none',borderRadius:4,boxShadow:'none'}}/>
              {form.spActive?'Visible en la app':'Oculto'}
            </label>
          </div>
          <p style={{color:C.muted,fontSize:12,margin:'4px 0 0'}}>Aparece en la app debajo del aviso. Los ingredientes ya van incluidos en el precio y el cliente puede quitarlos.</p>
          {(()=>{ const sp=cfg.special; const live=!!(sp&&sp.active&&sp.name&&+sp.price>0);
            return <div style={{marginTop:8,padding:'7px 10px',borderRadius:9,fontSize:12.5,fontWeight:700,background:live?C.greenL:C.grayL,color:live?C.green:C.muted}}>
              {live?`🟢 En la app ahora: ${sp.name} · ${$f(sp.price)}`:sp&&sp.name?`⚪ Guardado pero oculto: ${sp.name}${+sp.price>0?'':' (sin precio)'}`:'⚪ Sin platillo especial en la app'}
            </div>; })()}
          <label style={olLbl}>NOMBRE DEL PLATILLO</label>
          <input value={form.spName||''} onChange={e=>{ const v=e.target.value; if(!(form.spName||'').trim()&&v.trim()) set('spActive',true); set('spName',v); }} placeholder="Ej. Enfrijoladas de cecina" maxLength={80}/>
          <label style={olLbl}>INGREDIENTES (separados por coma)</label>
          <textarea rows={2} value={form.spIng||''} onChange={e=>set('spIng',e.target.value)} placeholder="Ej. cecina, frijoles, crema, queso, cebolla"/>
          {spIngredients.length>0&&<div style={{display:'flex',flexWrap:'wrap',gap:5,marginTop:6}}>{spIngredients.map((x,i)=><span key={i} style={{background:C.greenL,color:C.green,borderRadius:20,padding:'3px 9px',fontSize:12,fontWeight:600}}>{x}</span>)}</div>}
          <label style={olLbl}>PRECIO ($)</label>
          <input value={form.spPrice||''} onChange={e=>set('spPrice',e.target.value.replace(/[^0-9.]/g,''))} placeholder="Ej. 95" inputMode="decimal"/>
          <label style={olLbl}>EXTRAS CON COSTO (opcional · uno por renglón: nombre y precio)</label>
          <textarea rows={3} value={form.spExtras||''} onChange={e=>set('spExtras',e.target.value)} placeholder={'Aguacate 10\nQuesillo 10\nHuevo 10'}/>
          {spExtras.ok.length>0&&<div style={{display:'flex',flexWrap:'wrap',gap:5,marginTop:6}}>{spExtras.ok.map((x,i)=><span key={i} style={{background:C.amberL,color:C.amber,borderRadius:20,padding:'3px 9px',fontSize:12,fontWeight:700}}>+ {x.name} {$f(x.cost)}</span>)}</div>}
          {spExtras.bad.length>0&&<p style={{color:C.red,fontSize:12,marginTop:6}}>Sin precio: {spExtras.bad.join(', ')}</p>}
          {spFilled&&(
            <button onClick={()=>{ set('spName',''); set('spIng',''); set('spPrice',''); set('spExtras',''); set('spActive',false); }}
              style={{marginTop:10,padding:'6px 10px',minHeight:34,fontSize:12.5,background:C.redL,color:C.red}}>Quitar platillo especial</button>
          )}
        </div>

        <button onClick={save} disabled={!dirty||saving} style={{width:'100%',marginTop:12,background:C.green,color:'#fff'}}>{saving?'Guardando…':dirty?'Guardar cambios':'Guardado ✓'}</button>
      </div>

      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:'1rem',marginTop:12}}>
        <p style={{fontWeight:700,fontSize:15}}>Ubicación del restaurante</p>
        <p style={{color:C.muted,fontSize:12.5,margin:'4px 0 10px'}}>Centra el mapa de la app de clientes cuando no pueden usar su GPS. Hazlo desde un teléfono que esté en el restaurante.</p>
        {validLoc(cfg.mapCenter)&&<div style={{marginBottom:8}}><MapsLink loc={cfg.mapCenter}/></div>}
        <button onClick={saveStoreLocation} disabled={locBusy} style={{width:'100%',background:C.blueL,color:C.blue,border:`1.5px solid ${C.blue}40`}}>
          {locBusy?'Obteniendo ubicación…':validLoc(cfg.mapCenter)?'📍 Actualizar con la ubicación de este dispositivo':'📍 Guardar la ubicación de este dispositivo'}
        </button>
      </div>

      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:'1rem',marginTop:12}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <p style={{fontWeight:700,fontSize:15}}>Agotados hoy ({soldOut.length})</p>
          {soldOut.length>0&&<button onClick={resetSoldOut} style={{padding:'6px 10px',minHeight:34,fontSize:12.5,background:C.grayL,color:C.muted}}>Reactivar todo</button>}
        </div>
        <p style={{color:C.muted,fontSize:12.5,margin:'4px 0 10px'}}>Lo que marques aquí aparece como agotado en la app al instante y se quita de los carritos abiertos.</p>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="🔍 Buscar producto para marcarlo agotado"/>
        <div style={{marginTop:8}}>
          {items.length===0&&<p style={{color:C.muted,fontSize:13,padding:'8px 2px'}}>{words.length?'Sin resultados.':'Nada agotado. Busca un producto para marcarlo.'}</p>}
          {items.map(i=>{
            const off=soldOut.includes(i.id);
            return (
              <button key={i.id} onClick={()=>toggleItem(i.id)}
                style={{display:'flex',alignItems:'center',gap:10,width:'100%',textAlign:'left',background:off?C.redL:'#fafaf8',border:`1px solid ${off?C.red+'55':C.border}`,borderRadius:10,padding:'8px 10px',marginTop:6,minHeight:44,fontWeight:600}}>
                <span>{i.e}</span>
                <span style={{flex:1,minWidth:0,fontSize:13.5,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{i.name.split(' — ')[0]}</span>
                <span style={{fontSize:12,fontWeight:800,color:off?C.red:C.green,whiteSpace:'nowrap'}}>{off?'AGOTADO':'Disponible'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PedidosEnLinea({user,onBack,onLogout}){
  const active=useActiveOnlineOrders();
  const cfg=useOnlineConfig();
  const [tab,setTab]=useState('pedidos');
  const now=useNowTick();
  const pending=active.filter(o=>(o.status==='pending'||o.status==='accepting')&&!(o.status==='accepting'&&o.payStatus));
  const quality=active.filter(o=>o.status==='quality_check');
  // Transferencias: comprobantes por revisar, pedidos esperando pago y pagos pendientes ya en cocina.
  const payReview=active.filter(o=>o.status==='awaiting_payment'&&o.payStatus==='review');
  const payWaiting=active.filter(o=>(o.status==='awaiting_payment'&&o.payStatus!=='review')||(o.status==='accepting'&&o.payStatus));
  const payPending=active.filter(o=>o.orderId&&(o.payStatus==='pending'||o.payStatus==='not_reflected'));
  const tracking=active.filter(o=>!['pending','accepting','quality_check','awaiting_payment','delivered'].includes(o.status)).reverse();
  const thanks=active.filter(o=>o.status==='delivered'&&o.thanksPending&&!o.thanked);
  const attention=pending.length+quality.length+payReview.length;
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',background:C.bg}}>
      <TopBar user={user} back={onBack} onLogout={onLogout} title="Pedidos en línea"
        right={<button onClick={onBack} style={{padding:'8px 14px',background:'#fff',color:C.green,borderRadius:9,fontSize:14,minHeight:40}}>← Pedidos</button>}/>
      <div style={{display:'flex',gap:6,padding:'10px 14px',background:C.card,borderBottom:`1px solid ${C.border}`}}>
        <div style={{flex:1,minHeight:42,fontSize:14,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:9,background:C.green,color:'#fff'}}>
          🌐 Pedidos{attention?` (${attention})`:''}
        </div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:14,paddingBottom:80}}>
        {!USE_FB ? <p style={{color:C.muted,textAlign:'center',padding:'3rem 1rem'}}>Los pedidos en línea solo funcionan con Firebase.</p>
        : (
          <>
            {!cfg.acceptingOrders&&(
              <div style={{background:C.redL,color:C.red,borderRadius:10,padding:'8px 12px',fontSize:13,fontWeight:600,marginBottom:12}}>
                🔴 La app de clientes está pausada. Solo Gerencia puede activarla (Gerencia → 🏪 Tienda).
              </div>
            )}
            {payReview.length>0&&(
              <>
                <p style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:.5,margin:'0 2px 8px'}}>💸 COMPROBANTES POR VERIFICAR ({payReview.length})</p>
                {payReview.map(on=><PaymentReviewCard key={on.id} on={on} user={user} cfg={cfg}/>)}
              </>
            )}
            {payPending.length>0&&(
              <>
                <p style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:.5,margin:'0 2px 8px'}}>🕓 PAGOS POR CONFIRMAR ({payPending.length}) · YA EN COCINA</p>
                {payPending.map(on=><PendingPaymentRow key={on.id} on={on} user={user} now={now} cfg={cfg}/>)}
              </>
            )}
            {quality.length>0&&(
              <>
                <p style={{color:C.purple,fontSize:12,fontWeight:800,letterSpacing:.5,margin:'0 2px 8px'}}>🔍 REVISIÓN DE CALIDAD ({quality.length})</p>
                {quality.map(on=><OnlineTrackingRow key={on.id} on={on} user={user}/>)}
              </>
            )}
            {pending.length===0 ? ((quality.length+payReview.length+payPending.length+payWaiting.length+thanks.length)>0 ? null :
              <div style={{textAlign:'center',padding:'2.5rem 1rem'}}>
                <div style={{fontSize:48,marginBottom:10}}>🌐</div>
                <p style={{color:C.muted,fontSize:16,fontWeight:600}}>Sin pedidos nuevos de la app</p>
                <p style={{color:'#c0bdb5',fontSize:13,marginTop:6}}>Cuando llegue uno sonará un aviso aquí y en “Mis Pedidos”.</p>
              </div>
            ) : pending.map(on=><OnlineOrderCard key={on.id} on={on} user={user}/>)}
            {thanks.length>0&&(
              <>
                <p style={{color:C.green,fontSize:12,fontWeight:800,letterSpacing:.5,margin:'18px 2px 8px'}}>💬 COMPLETADOS · ENVIAR AGRADECIMIENTO ({thanks.length})</p>
                {thanks.map(on=><ThanksRow key={on.id} on={on} user={user} cfg={cfg}/>)}
              </>
            )}
            {payWaiting.length>0&&(
              <>
                <p style={{color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.5,margin:'18px 2px 8px'}}>⏳ ESPERANDO TRANSFERENCIA DEL CLIENTE ({payWaiting.length})</p>
                {payWaiting.map(on=><AwaitingPaymentRow key={on.id} on={on} user={user} now={now}/>)}
              </>
            )}
            {tracking.length>0&&(
              <>
                <p style={{color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.5,margin:'18px 2px 8px'}}>EN CURSO · EL CLIENTE VE ESTE ESTADO</p>
                {tracking.map(on=><OnlineTrackingRow key={on.id} on={on} user={user}/>)}
                <p style={{color:'#b0ada5',fontSize:12,marginTop:6}}>Ya aceptados, se manejan como cualquier pedido en “Mis Pedidos”, Cocina y Repartidor. Cuando cocina los marca listos pasan a revisión de calidad aquí.</p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MeseroApp({user,onLogout,onSwitchRole}) {
  const lastCutTime = useLastCut();
  const [orders,setOrders]=useState([]);
  const [closedOrders,setClosedOrders]=useState([]);
  const [meseroMerma,setMeseroMerma]=useState([]);
  const [dayItems,setDayItems]=useState([]);   // productos de la jornada
  const [activeOrder,setActiveOrder]=useState(null);
  const [showNew,setShowNew]=useState(false);
  const [showMenuConsulta,setShowMenuConsulta]=useState(false);
  const [tableNum,setTableNum]=useState('');
  const [saleType,setSaleType]=useState('mesa');
  const [clientName,setClientName]=useState('');
  const [numPersonas,setNumPersonas]=useState('');
  const [clientAddress,setClientAddress]=useState('');
  const [deliveryCost,setDeliveryCost]=useState('');
  const [billeteCliente,setBilleteCliente]=useState('');
  const [deliveryTime,setDeliveryTime]=useState('');   // 'HH:MM' comprometida
  const [orderNote,setOrderNote]=useState('');          // nota general del pedido
  const [loading,setLoading]=useState(true);
  const [showClosed,setShowClosed]=useState(false);
  const [viewClosedOrder,setViewClosedOrder]=useState(null);
  // Pedidos propios ya anunciados como listos.
  const notifiedReadyIds=React.useRef(new Set());
  const readyBaselineDone=React.useRef(false);
  // Pedidos de la app de clientes: contador, aviso sonoro y pantalla propia.
  const [showOnline,setShowOnline]=useState(false);
  const onlineActive=useActiveOnlineOrders();
  const onlinePending=onlineActive.filter(o=>o.status==='pending');
  const onlineQuality=onlineActive.filter(o=>o.status==='quality_check');
  const meseroNow=useNowTick(20000);
  const onlinePay=onlineActive.filter(o=>o.status==='awaiting_payment'&&o.payStatus==='review');
  // Pagos pendientes cuyo tiempo de verificación ya venció.
  const onlinePayDue=onlineActive.filter(o=>o.orderId&&((o.payStatus==='pending'&&(+o.payPendingUntil||0)<=meseroNow)
    ||(o.status==='delivered'&&['pending','not_reflected'].includes(o.payStatus))));
  const onlineAlert=onlinePending.length+onlineQuality.length+onlinePay.length+onlinePayDue.length;
  const onlineThanks=onlineActive.filter(o=>o.status==='delivered'&&o.thanksPending&&!o.thanked);
  const paySeen=React.useRef(null);
  useEffect(()=>{
    const ids=[...onlinePay.map(o=>o.id+':'+(o.proofCount||1)),...onlinePayDue.map(o=>o.id+':due')];
    if(paySeen.current===null){ paySeen.current=new Set(ids); return; }
    const nuevos=ids.filter(id=>!paySeen.current.has(id));
    ids.forEach(id=>paySeen.current.add(id));
    if(nuevos.length>0) playOnlineOrderSound();
  },[onlinePay.map(o=>o.id+':'+(o.proofCount||1)).join('|')+'#'+onlinePayDue.map(o=>o.id).join('|')]);
  const qualitySeen=React.useRef(null);
  useEffect(()=>{
    const ids=onlineQuality.map(o=>o.id);
    if(qualitySeen.current===null){ qualitySeen.current=new Set(ids); return; }
    const nuevos=ids.filter(id=>!qualitySeen.current.has(id));
    ids.forEach(id=>qualitySeen.current.add(id));
    if(nuevos.length>0) playOnlineOrderSound();
  },[onlineQuality.map(o=>o.id).join('|')]);
  const onlineSeen=React.useRef(null);
  useEffect(()=>{
    const ids=onlinePending.map(o=>o.id);
    if(onlineSeen.current===null){ onlineSeen.current=new Set(ids); return; }
    const nuevos=ids.filter(id=>!onlineSeen.current.has(id));
    ids.forEach(id=>onlineSeen.current.add(id));
    if(nuevos.length>0) playOnlineOrderSound();
  },[onlinePending.map(o=>o.id).join('|')]);

  // Store raw orders; filter by jornada in render so updates to lastCutTime always apply
  useEffect(()=>{
    let unsub;
    const applyOrders=docs=>{ setOrders(docs); setLoading(false); };
    const fallback=()=>{
      unsub=store.collection('orders').where('status','in',['open','payment_pending'])
        .onSnapshot(s=>{
          const sorted=[...s.docs.map(normDoc)].sort((a,b)=>{
            const ai=a.createdAt?._iso||a.createdAt?.seconds||0;
            const bi=b.createdAt?._iso||b.createdAt?.seconds||0;
            return ai>bi?-1:1;
          });
          applyOrders(sorted);
        },()=>setLoading(false));
    };
    try {
      unsub=store.collection('orders')
        .where('status','in',['open','payment_pending'])
        .orderBy('createdAt','desc')
        .onSnapshot(s=>applyOrders(s.docs.map(normDoc)),_err=>{try{unsub();}catch(e){}; fallback();});
    } catch(e){ fallback(); }
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[]);
  const ordersToday = useMemo(
    ()=>orders.filter(o=>isAfterCut(o.createdAt,lastCutTime)),
    [orders,lastCutTime]
  );

  // Productos de la jornada. Sirven para saber si un pedido esta listo sin
  // depender de la bandera itemsReady del documento del pedido.
  // Filtro de un solo campo: no necesita indice compuesto en Firestore.
  useEffect(()=>{
    let unsub;
    try{
      unsub=store.collection('order_items')
        .where('addedAt','>=',jornadaStart(lastCutTime))
        .onSnapshot(s=>setDayItems(s.docs.map(normDoc)),err=>console.error('order_items',err));
    }catch(e){ console.error('order_items',e); }
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[cutKey(lastCutTime)]);

  // id de pedido -> ¿listo? Aplica igual a mesa, mostrador y domicilio.
  const readyByOrder = useMemo(()=>{
    const g={};
    for(const i of dayItems){ const k=i.orderId; if(!k) continue; (g[k]||(g[k]=[])).push(i); }
    const m={};
    for(const k in g) m[k]=pedidoListo(g[k]);
    return m;
  },[dayItems]);

  // Si todavia no tenemos los productos del pedido, caemos a la bandera guardada.
  const isOrderReady = useCallback(
    o=>(o&&o.id&&readyByOrder[o.id]!==undefined)?readyByOrder[o.id]:!!(o&&o.itemsReady),
    [readyByOrder]
  );

  // ── Aviso sonoro: cocina termino un pedido de ESTE asesor ────────────────
  // Solo suenan los pedidos propios; si quieres que suenen los de todos,
  // quita el filtro por waiterName de la linea de abajo.
  useEffect(()=>{
    if(loading) return;
    const listos = ordersToday.filter(o=>isOrderReady(o) && o.waiterName===user.name);
    const listosIds = new Set(listos.map(o=>o.id));
    // Si un pedido deja de estar listo (le agregaron productos), se olvida
    // para que pueda volver a sonar cuando cocina lo termine otra vez.
    [...notifiedReadyIds.current].forEach(id=>{
      if(!listosIds.has(id)) notifiedReadyIds.current.delete(id);
    });
    if(!readyBaselineDone.current){
      listos.forEach(o=>notifiedReadyIds.current.add(o.id));
      readyBaselineDone.current = true;
      return;
    }
    const nuevos = listos.filter(o=>!notifiedReadyIds.current.has(o.id));
    if(nuevos.length>0){
      nuevos.forEach(o=>notifiedReadyIds.current.add(o.id));
      playOrderReadySound();
    }
  },[ordersToday,loading,user.name,isOrderReady]);

  useEffect(()=>{
    // Acotada a la jornada: antes traia TODA la coleccion merma historica.
    const unsub=store.collection('merma')
      .where('addedAt','>=',jornadaStart(lastCutTime))
      .onSnapshot(s=>setMeseroMerma(s.docs.map(normDoc)),err=>console.error('merma',err));
    return ()=>{ try{ unsub(); }catch(e){} };
  },[cutKey(lastCutTime)]);

  // Subscribe once when toggled on; filtering by lastCutTime happens in render
  useEffect(()=>{
    if(!showClosed) return;
    const unsub=store.collection('orders').where('status','==','closed')
      .orderBy('closedAt','desc').limit(50)
      .onSnapshot(snap=>setClosedOrders(snap.docs.map(normDoc)),()=>{});
    return unsub;
  },[showClosed]);
  const closedToday = useMemo(
    ()=>closedOrders.filter(o=>isAfterCut(o.closedAt,lastCutTime)),
    [closedOrders,lastCutTime]
  );

  const [creatingOrder,setCreatingOrder]=useState(false);
  const createOrder=async()=>{
    if(!tableNum.trim()||creatingOrder) return;
    setCreatingOrder(true);
    try {
      const orderNum = await getNextOrderNumber();
      const label = saleType==='mesa'?`Mesa ${tableNum.trim()}`:saleType==='domicilio'?`Dom. ${tableNum.trim()}`:`Mostr. ${tableNum.trim()}`;
      const data = {
        tableNumber:tableNum.trim(),
        displayLabel:label,
        orderNumber:orderNum,
        waiterName:user.name,
        status:'open',total:0,saleType,
        clientName: clientName.trim()||'',
        comensales: saleType==='mesa'?(parseInt(numPersonas,10)||null):null,
        clientAddress: saleType==='domicilio'?clientAddress.trim():'',
        deliveryCost: saleType==='domicilio'?(parseFloat(deliveryCost)||0):0,
        deliveryTime: deliveryTime||'',
        orderNote: orderNote.trim(),
        createdAt:FBts(),updatedAt:FBts(),
      };
      const ref=await store.collection('orders').add(data);
      setTableNum('');setClientName('');setNumPersonas('');setClientAddress('');setDeliveryCost('');setBilleteCliente('');setDeliveryTime('');setOrderNote('');setShowNew(false);
      setActiveOrder({id:ref.id,...data,createdAt:nowTs()});
    } catch(e){ alert('Error al crear orden: '+e.message); }
    setCreatingOrder(false);
  };

  // Modo consulta: mismo navegador de menu, sin pedido asociado.
  if(showOnline) return <PedidosEnLinea user={user} onBack={()=>setShowOnline(false)} onLogout={onLogout}/>;
  if(showMenuConsulta) return <MenuBrowser order={null} user={user} onClose={()=>setShowMenuConsulta(false)}/>;
  if(viewClosedOrder) return <ClosedOrderDetail order={viewClosedOrder} user={user} onBack={()=>setViewClosedOrder(null)} onLogout={onLogout}/>;
  if(activeOrder) return <OrderDetail order={activeOrder} user={user} onBack={()=>setActiveOrder(null)} onLogout={onLogout}/>;

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} onSwitchRole={onSwitchRole} title="Mis Pedidos"
        right={
          <div style={{display:'flex',gap:6}}>
            {USE_FB&&(
              <button onClick={()=>setShowOnline(true)} className={onlineAlert?'pulsered':''} title="Pedidos en línea"
                style={{padding:'8px 12px',background:onlineAlert?(onlinePending.length?C.red:C.purple):'#fff',color:onlineAlert?'#fff':C.green,border:`1.5px solid ${onlineAlert?(onlinePending.length?C.red:C.purple):C.green}`,borderRadius:9,fontSize:14,fontWeight:700,minHeight:40,whiteSpace:'nowrap'}}>
                🌐{onlineAlert>0?` ${onlineAlert}`:''}
              </button>
            )}
            <button onClick={()=>setShowMenuConsulta(true)}
              style={{padding:'8px 14px',background:'#fff',color:C.green,border:`1.5px solid ${C.green}`,borderRadius:9,fontSize:14,fontWeight:700,minHeight:40,whiteSpace:'nowrap'}}>
              📖<span className="lbl-wide"> Menú</span>
            </button>
            <button onClick={()=>setShowNew(v=>!v)} style={{padding:'8px 16px',background:C.green,color:'#fff',borderRadius:9,fontSize:14,minHeight:40,whiteSpace:'nowrap'}}>+ Nuevo<span className="lbl-wide"> Pedido</span></button>
          </div>
        }/>
      <ModeBanner/>
      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:14,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {onlinePending.length>0&&(
          <button onClick={()=>setShowOnline(true)} className="fu pulsered"
            style={{width:'100%',display:'flex',alignItems:'center',gap:12,background:C.redL,border:`2px solid ${C.red}`,borderRadius:14,padding:'12px 14px',marginBottom:12,textAlign:'left'}}>
            <span style={{fontSize:26}}>🌐</span>
            <span style={{flex:1}}>
              <span style={{display:'block',color:C.red,fontSize:15}}>{onlinePending.length===1?'1 pedido nuevo':`${onlinePending.length} pedidos nuevos`} desde la app</span>
              <span style={{display:'block',color:C.muted,fontSize:12.5,fontWeight:500}}>Toca para revisarlo y aceptarlo</span>
            </span>
            <span style={{color:C.red,fontSize:22}}>›</span>
          </button>
        )}
        {onlineThanks.length>0&&(
          <button onClick={()=>setShowOnline(true)}
            style={{width:'100%',display:'flex',alignItems:'center',gap:12,background:C.greenL,border:`1.5px solid ${C.green}66`,borderRadius:14,padding:'10px 14px',marginBottom:12,textAlign:'left'}}>
            <span style={{fontSize:24}}>💬</span>
            <span style={{flex:1}}>
              <span style={{display:'block',color:C.green,fontSize:14.5,fontWeight:800}}>
                {onlineThanks.length===1?'1 pedido completado':`${onlineThanks.length} pedidos completados`} · enviar agradecimiento
              </span>
              <span style={{display:'block',color:C.muted,fontSize:12.5,fontWeight:500}}>Entregados y pagados · toca para mandar el mensaje por WhatsApp</span>
            </span>
            <span style={{color:C.green,fontSize:22}}>›</span>
          </button>
        )}
        {(onlinePay.length+onlinePayDue.length)>0&&(
          <button onClick={()=>setShowOnline(true)} className="fu pulsered"
            style={{width:'100%',display:'flex',alignItems:'center',gap:12,background:C.amberL,border:`2px solid ${C.amber}`,borderRadius:14,padding:'12px 14px',marginBottom:12,textAlign:'left'}}>
            <span style={{fontSize:26}}>💸</span>
            <span style={{flex:1}}>
              <span style={{display:'block',color:'#7a4a00',fontSize:15}}>
                {[onlinePay.length?(onlinePay.length===1?'1 comprobante por verificar':`${onlinePay.length} comprobantes por verificar`):'',
                  onlinePayDue.length?(onlinePayDue.length===1?'1 pago por confirmar':`${onlinePayDue.length} pagos por confirmar`):''].filter(Boolean).join(' · ')}
              </span>
              <span style={{display:'block',color:C.muted,fontSize:12.5,fontWeight:500}}>Transferencias de la app · toca para revisarlas</span>
            </span>
            <span style={{color:C.amber,fontSize:22}}>›</span>
          </button>
        )}
        {onlineQuality.length>0&&(
          <button onClick={()=>setShowOnline(true)} className="fu pulsered"
            style={{width:'100%',display:'flex',alignItems:'center',gap:12,background:C.purpleL,border:`2px solid ${C.purple}`,borderRadius:14,padding:'12px 14px',marginBottom:12,textAlign:'left'}}>
            <span style={{fontSize:26}}>🔍</span>
            <span style={{flex:1}}>
              <span style={{display:'block',color:C.purple,fontSize:15}}>{onlineQuality.length===1?'1 pedido':`${onlineQuality.length} pedidos`} en revisión de calidad</span>
              <span style={{display:'block',color:C.muted,fontSize:12.5,fontWeight:500}}>Cocina ya lo terminó · toca para validarlo</span>
            </span>
            <span style={{color:C.purple,fontSize:22}}>›</span>
          </button>
        )}
        {showNew&&(
          <div className="fu" style={{background:C.card,border:`2px solid ${C.green}`,borderRadius:14,padding:'1.25rem',marginBottom:14,boxShadow:`0 0 0 4px ${C.greenL}`}}>
            <p style={{color:C.green,fontWeight:700,fontSize:15,marginBottom:12}}>Nueva orden</p>
            <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>TIPO DE VENTA</label>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:7,marginBottom:12}}>
              {[{k:'mesa',e:'🍽️',l:'Mesa'},{k:'domicilio',e:'🛵',l:'Domicilio'},{k:'mostrador',e:'🏪',l:'Mostrador'}].map(({k,e,l})=>(
                <button key={k} onClick={()=>setSaleType(k)}
                  style={{padding:'10px 6px',border:`2px solid ${saleType===k?C.green:C.border}`,background:saleType===k?C.greenL:'#fafaf8',borderRadius:10,color:saleType===k?C.green:C.muted,display:'flex',flexDirection:'column',alignItems:'center',gap:4,fontSize:11,fontWeight:700,minHeight:56}}>
                  <span style={{fontSize:20}}>{e}</span>{l}
                </button>
              ))}
            </div>

            {/* Mesa number / reference */}
            <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>
              {saleType==='mesa'?'NÚMERO DE MESA':'REFERENCIA / NÚMERO'}
            </label>
            <input value={tableNum} onChange={e=>setTableNum(e.target.value)}
              placeholder={saleType==='mesa'?'Ej. 5, Terraza-2':saleType==='domicilio'?'Ej. 001, Dom-05':'Ej. 001, Barr-03'}
              style={{marginBottom:12}} onKeyDown={e=>e.key==='Enter'&&tableNum.trim()&&createOrder()} autoFocus/>
            {/* Client name — shown for domicilio and mostrador */}
            <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>
              NOMBRE DEL CLIENTE {saleType==='mesa'&&<span style={{color:'#c0bdb5',fontWeight:400}}>(opcional)</span>}
            </label>
            <input value={clientName} onChange={e=>setClientName(e.target.value)}
              placeholder="Ej. Juan García"
              style={{marginBottom:12}} onKeyDown={e=>e.key==='Enter'&&tableNum.trim()&&createOrder()}/>
            {/* Numero de personas — solo para mesa */}
            {saleType==='mesa'&&(
              <>
                <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>NÚMERO DE PERSONAS <span style={{color:'#c0bdb5',fontWeight:400}}>(opcional)</span></label>
                <input type="number" value={numPersonas} onChange={e=>setNumPersonas(e.target.value)}
                  placeholder="Ej. 4" min="1" step="1"
                  style={{marginBottom:12}} onKeyDown={e=>e.key==='Enter'&&tableNum.trim()&&createOrder()}/>
              </>
            )}
            {/* Address — only for delivery */}
            {saleType==='domicilio'&&(
              <>
                <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>DOMICILIO DE ENTREGA</label>
                <input value={clientAddress} onChange={e=>setClientAddress(e.target.value)}
                  placeholder="Ej. Calle Morelos 24, Col. Centro"
                  style={{marginBottom:12}} onKeyDown={e=>e.key==='Enter'&&tableNum.trim()&&createOrder()}/>
                <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>COSTO DE ENVÍO ($)</label>
                <input type="number" value={deliveryCost} onChange={e=>setDeliveryCost(e.target.value)}
                  placeholder="Ej. 30" min="0" step="5"
                  style={{marginBottom:12}} onKeyDown={e=>e.key==='Enter'&&tableNum.trim()&&createOrder()}/>

              </>
            )}
            {/* Hora comprometida de entrega */}
            <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>
              HORA DE ENTREGA <span style={{color:'#c0bdb5',fontWeight:400}}>(opcional)</span>
            </label>
            <input type="time" value={deliveryTime} onChange={e=>setDeliveryTime(e.target.value)}
              style={{marginBottom:12}}/>
            {/* Nota general del pedido */}
            <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>
              NOTA DEL PEDIDO <span style={{color:'#c0bdb5',fontWeight:400}}>(opcional)</span>
            </label>
            <textarea value={orderNote} onChange={e=>setOrderNote(e.target.value)}
              placeholder="Ej. Cliente alérgico al maní · Empacar todo por separado"
              rows={2} style={{marginBottom:12}}/>
            <div style={{display:'flex',gap:8}}>
              <button onClick={createOrder} disabled={!tableNum.trim()||creatingOrder} style={{flex:1,padding:'13px',background:C.green,color:'#fff',borderRadius:10}}>{creatingOrder?'Creando…':'Crear Orden'}</button>
              <button onClick={()=>{setShowNew(false);setTableNum('');setClientName('');setNumPersonas('');setClientAddress('');setDeliveryCost('');setBilleteCliente('');setDeliveryTime('');setOrderNote('');}} style={{flex:.5,padding:'13px',background:C.grayL,color:C.muted,borderRadius:10}}>✕</button>
            </div>
          </div>
        )}
        {loading ? <div style={{textAlign:'center',padding:'3rem',color:C.muted,fontSize:16}}>Cargando…</div>
        : ordersToday.length===0 ? (
          <div style={{textAlign:'center',padding:'4rem 1rem'}}>
            <div style={{fontSize:56,marginBottom:14}}>🍽️</div>
            <p style={{color:C.muted,fontSize:17,fontWeight:600}}>No hay pedidos activos</p>
            <p style={{color:'#c0bdb5',fontSize:14,marginTop:6}}>Toca "+ Nuevo Pedido" para comenzar</p>
          </div>
        ) : (
          <div style={{display:'grid',gap:10}}>
            {ordersToday.map(o=>{
              const s=SORD[o.status]||SORD.open;
              // Listo aplica a los tres tipos de venta, no solo a domicilio/mostrador.
              const showReady = isOrderReady(o) && o.status==='open';
              return (
                <button key={o.id} onClick={()=>setActiveOrder(o)} className="fu"
                  style={{display:'flex',alignItems:'center',background:showReady?'#f0fdf4':C.card,border:showReady?`2px solid ${C.green}`:`1.5px solid ${C.border}`,borderRadius:14,padding:'1rem 1.25rem',textAlign:'left',width:'100%',boxShadow:showReady?`0 2px 12px ${C.green}30`:'0 1px 5px rgba(0,0,0,.04)'}}>
                  <div style={{width:50,height:50,borderRadius:25,background:showReady?C.green:C.greenL,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,marginRight:14,flexShrink:0}}>
                    {showReady?'✅':'🍽️'}
                  </div>
                  <div style={{flex:1}}>
                    {showReady&&needsQuality(o)&&o.qualityStatus!=='validated'&&(
                      <div style={{background:C.purple,color:'#fff',borderRadius:8,padding:'4px 10px',fontSize:12,fontWeight:800,marginBottom:6,display:'inline-block',letterSpacing:.3}}>
                        🔍 Listo en cocina · falta revisión de calidad
                      </div>
                    )}
                    {showReady&&!(needsQuality(o)&&o.qualityStatus!=='validated')&&(
                      <div style={{background:C.green,color:'#fff',borderRadius:8,padding:'4px 10px',fontSize:12,fontWeight:800,marginBottom:6,display:'inline-block',letterSpacing:.3}}>
                        ✅ ¡Pedido listo para {o.saleType==='domicilio'?'enviar':o.saleType==='mostrador'?'entregar':'servir'}!
                      </div>
                    )}
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:5,flexWrap:'wrap'}}>
                      <span style={{fontSize:17,fontWeight:800}}>{o.displayLabel||`Mesa ${o.tableNumber}`}</span>
                      {o.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{o.orderNumber}</span>}
                      <Badge txt={s.icon+' '+s.txt} color={s.color} bg={s.color+'18'}/>
                      {o.saleType==='domicilio'&&<Badge txt="🛵 Domicilio" color={C.blue} bg={C.blueL}/>}
                      {o.saleType==='mostrador'&&<Badge txt="🏪 Mostrador" color={C.teal} bg={C.tealL}/>}
                      {(o.paymentMethod==='transferencia'||o.paymentMethod==='mixto')&&<Badge txt={o.paymentMethod==='mixto'?'💵📲 Mixto':'📲 Transfer'} color={C.purple} bg={C.purpleL}/>}
                      {(o.status==='closed'||o.prepaid)&&<Badge txt={o.status==='closed'?'✓ Pagado':'✅ PAGADO · en línea'} color={C.green} bg={C.greenL}/>}
                      {!o.prepaid&&o.status!=='closed'&&o.transferStatus==='not_reflected'&&<Badge txt="🧾 Transferencia por reflejarse" color={C.blue} bg={C.blueL}/>}
                      {!o.prepaid&&o.status!=='closed'&&o.transferStatus==='pending'&&<Badge txt="🕓 Transferencia por verificar" color={C.amber} bg={C.amberL}/>}
                      {!o.prepaid&&o.status!=='closed'&&o.transferStatus==='unpaid'&&<Badge txt="⚠️ Cobrar: no llegó la transferencia" color={C.red} bg={C.redL}/>}
                      {o.status==='cancelled'&&<Badge txt="✕ Cancelado" color='#dc2626' bg='#fef2f2'/>}
                    </div>
                    {(o.deliveryTime||o.orderNote)&&(
                      <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginBottom:6}}>
                        <EntregaBadge hora={o.deliveryTime}/>
                        {o.orderNote&&(
                          <span style={{background:'#fffbee',color:'#7a4a00',border:`1px solid ${C.amber}40`,borderRadius:8,padding:'3px 9px',fontSize:12,fontWeight:600}}>
                            🗒 {o.orderNote}
                          </span>
                        )}
                      </div>
                    )}
                    <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
                      <span style={{color:C.muted,fontSize:13}}>🧑‍🍽️ {o.waiterName}</span>
                      <span style={{color:C.muted,fontSize:13}}>🕐 {fmtT(o.createdAt)}</span>
                      {o.clientName&&<span style={{color:C.muted,fontSize:13}}>👤 {o.clientName}</span>}
                      {o.comensales>0&&<span style={{color:C.muted,fontSize:13}}>👥 {o.comensales}</span>}
                      {o.total>0&&<span style={{color:C.green,fontSize:13,fontWeight:700}}>{$f(o.total)}</span>}
                    </div>
                    {o.clientAddress&&<div style={{color:C.muted,fontSize:12,marginTop:3}}>📍 {o.clientAddress}</div>}
                  </div>
                  <span style={{color:'#c0bdb5',fontSize:24,marginLeft:8}}>›</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Closed orders section */}
        <div style={{marginTop:24}}>
          <button onClick={()=>setShowClosed(v=>!v)}
            style={{background:'none',color:C.muted,fontSize:14,padding:'8px 0',display:'flex',alignItems:'center',gap:8,fontWeight:600,minHeight:40,width:'100%'}}>
            <span style={{display:'inline-block',transform:showClosed?'rotate(90deg)':'none',transition:'transform .15s',fontSize:16}}>›</span>
            Mis órdenes cerradas ({closedToday.length})
          </button>
          {(()=>{const mf=meseroMerma.filter(m=>isAfterCut(m.addedAt,lastCutTime));return mf.length>0&&(
            <div style={{background:'#faf5ff',border:'1px solid #ede9fe',borderRadius:12,padding:'12px 14px',marginTop:8}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                <span style={{color:'#7c3aed',fontWeight:700,fontSize:13}}>🗑 Merma del día</span>
                <span style={{color:'#7c3aed',fontWeight:800}}>{$f(mf.reduce((s,m)=>s+(m.price||0),0))}</span>
              </div>
              {mf.map(m=>(
                <div key={m.id} style={{display:'flex',justifyContent:'space-between',padding:'5px 0',borderBottom:'1px solid #f3f0ff',fontSize:12}}>
                  <span style={{color:C.muted}}>{m.itemName} · {m.displayLabel}</span>
                  <span style={{color:'#7c3aed',fontWeight:700,marginLeft:8}}>{$f(m.price)}</span>
                </div>
              ))}
            </div>
          );})()}
          {showClosed&&(
            closedToday.length===0
              ? <p style={{color:C.muted,fontSize:14,padding:'8px 4px'}}>Sin órdenes cerradas aún.</p>
              : closedToday.map(o=>(
                <button key={o.id} onClick={()=>setViewClosedOrder(o)}
                  style={{width:'100%',textAlign:'left',background:C.card,borderRadius:12,marginTop:8,border:`1px solid ${C.border}`,overflow:'hidden',display:'block'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',padding:'12px 14px'}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:3,flexWrap:'wrap'}}>
                        <span style={{fontWeight:700,fontSize:15}}>{o.displayLabel||`Mesa ${o.tableNumber}`}</span>
                        {o.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{o.orderNumber}</span>}
                      </div>
                      <span style={{color:C.muted,fontSize:12}}>{fmtDt(o.closedAt)}</span>
                      <div style={{color:C.muted,fontSize:12,marginTop:2}}>🧑‍🍽️ {o.waiterName}{o.clientName&&` · 👤 ${o.clientName}`}</div>
                      {o.clientAddress&&<div style={{color:'#3b82f6',fontSize:12,marginTop:2}}>📍 {o.clientAddress}</div>}
                      {o.deliveryTime&&<div style={{color:'#7a4a00',fontSize:12,marginTop:2,fontWeight:700}}>⏰ Entrega {o.deliveryTime}</div>}
                      {o.orderNote&&<div style={{color:'#7a4a00',fontSize:12,marginTop:2,fontWeight:600,wordBreak:'break-word'}}>🗒 {o.orderNote}</div>}
                      <div style={{display:'flex',gap:6,marginTop:5,flexWrap:'wrap'}}>
                        <Badge txt="✓ Pagado" color={C.green} bg={C.greenL}/>
                        {o.paymentMethod&&<Badge txt={payLabelE(o.paymentMethod)} color={C.purple} bg={C.purpleL}/>}
                      </div>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:8,flexShrink:0,marginLeft:10}}>
                      <span style={{color:C.green,fontWeight:800,fontSize:15}}>{$f(o.total)}</span>
                      <span style={{color:'#c0bdb5',fontSize:20}}>›</span>
                    </div>
                  </div>
                </button>
              ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══ QUERY HELPER — robust, handles missing Firestore index ═══ */
function useOrderItems(orderId, setItems) {
  useEffect(()=>{
    if(!orderId) return;
    let unsub;
    const applyAndSet = docs => {
      const sorted = [...docs].sort((a,b)=>{
        const ai=a.addedAt?._iso||a.addedAt?.seconds||0;
        const bi=b.addedAt?._iso||b.addedAt?.seconds||0;
        return ai>bi?1:-1;
      });
      setItems(sorted);
    };
    const fallback = () => {
      unsub = store.collection('order_items')
        .where('orderId','==',orderId)
        .onSnapshot(s=>applyAndSet(s.docs.map(normDoc)), err=>console.error('items fallback err',err));
    };
    try {
      unsub = store.collection('order_items')
        .where('orderId','==',orderId)
        .orderBy('addedAt','asc')
        .onSnapshot(s=>applyAndSet(s.docs.map(normDoc)), _err=>{ if(unsub){try{unsub();}catch(e){}} fallback(); });
    } catch(e){ fallback(); }
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[orderId]);
}

/* ═══ EDITAR PRODUCTO DEL PEDIDO ═══════════════════════════════════════════
   Antes, si el cliente pedia un ajuste habia que cancelar el producto y
   volver a capturarlo desde el menu. Este panel permite corregir la nota,
   los ingredientes extra y —en productos libres— el nombre y el precio.

   Si el producto ya se envio a cocina se marca como editado, para que en la
   pantalla de cocina se vea que cambio despues de haberlo recibido.        */
function EditItemModal({item,onClose,onSaved}) {
  const yaEnCocina = item.status!=='cart';
  const enPreparacion = item.status==='in_progress'||item.status==='done';
  const [notes,setNotes]   = useState(item.notes||'');
  const [name,setName]     = useState(item.itemName||'');
  const [base,setBase]     = useState(String(item.basePrice ?? item.price ?? 0));
  const [extras,setExtras] = useState(
    (item.extras&&item.extras.length)
      ? item.extras.map(e=>({name:e.name||'',qty:e.qty||'poco',cost:e.cost===0?'':String(e.cost??'')}))
      : [{name:'',qty:'poco',cost:''}]
  );
  const [busy,setBusy] = useState(false);

  const upd = (idx,campo,val)=>setExtras(prev=>prev.map((e,i)=>i===idx?{...e,[campo]:val}:e));
  const addSlot = ()=>setExtras(prev=>prev.length<4?[...prev,{name:'',qty:'poco',cost:''}]:prev);
  const delSlot = idx=>setExtras(prev=>prev.filter((_,i)=>i!==idx));

  const basePrice   = parseFloat(base)||0;
  const extrasLimpi = extras.filter(e=>e.name.trim());
  const extraCost   = extrasLimpi.reduce((s,e)=>s+(parseFloat(e.cost)||0),0);
  const total       = basePrice + extraCost;

  const guardar = async()=>{
    if(item.isLibre && !name.trim()){ alert('Escribe el nombre del producto'); return; }
    setBusy(true);
    try{
      const cambios = {
        notes: notes.trim(),
        extras: extrasLimpi.map(e=>({name:e.name.trim(),qty:e.qty,cost:parseFloat(e.cost)||0})),
        extraCost,
        basePrice,
        price: total,
        updatedAt: FBts(),
      };
      // Solo los productos libres permiten cambiar el nombre; los del menu
      // conservan el suyo para que sigan casando con el catalogo.
      if(item.isLibre) cambios.itemName = name.trim();
      // Marca visible en cocina si el cambio llego despues del envio.
      if(yaEnCocina){ cambios.edited = true; cambios.editedAt = FBts(); }
      await store.collection('order_items').doc(item.id).update(cambios);
      onSaved && onSaved();
      onClose();
    }catch(e){ alert('Error al guardar: '+e.message); }
    setBusy(false);
  };

  return (
    <div onClick={onClose}
      style={{position:'fixed',inset:0,background:'rgba(0,0,0,.6)',zIndex:210,display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
      <div onClick={e=>e.stopPropagation()} className="su"
        style={{background:C.card,borderRadius:'20px 20px 0 0',width:'100%',maxWidth:520,maxHeight:'92vh',display:'flex',flexDirection:'column',boxShadow:'0 -8px 40px rgba(0,0,0,.35)'}}>

        <div style={{padding:'14px 18px 12px',borderBottom:`1px solid ${C.border}`,flexShrink:0,display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontWeight:800,fontSize:17,color:C.text,flex:1}}>Editar producto</span>
          <button onClick={onClose}
            style={{background:'#f1efe9',color:C.muted,borderRadius:9,padding:'7px 13px',fontSize:14,fontWeight:800,minHeight:40}}>Cerrar</button>
        </div>

        <div style={{flex:1,overflowY:'auto',padding:18,WebkitOverflowScrolling:'touch'}}>
          {enPreparacion&&(
            <div style={{background:C.amberL,border:`1.5px solid ${C.amber}55`,borderRadius:10,padding:'10px 13px',marginBottom:15}}>
              <p style={{color:'#7a4a00',fontSize:13,fontWeight:700}}>
                ⚠️ Cocina ya empezó este producto. Avísales del cambio.
              </p>
            </div>
          )}

          {item.isLibre?(
            <>
              <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>NOMBRE DEL PRODUCTO</label>
              <input value={name} onChange={e=>setName(e.target.value)} style={{marginBottom:12}}/>
              <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>PRECIO BASE ($)</label>
              <input type="number" value={base} onChange={e=>setBase(e.target.value)} min="0" step="5" style={{marginBottom:14}}/>
            </>
          ):(
            <p style={{color:C.text,fontSize:15,fontWeight:700,lineHeight:1.4,marginBottom:14}}>{item.itemName}</p>
          )}

          <label style={{display:'block',color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:6}}>INSTRUCCIONES PARA COCINA</label>
          <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={3}
            placeholder="Ej. Sin cebolla, aderezo aparte" style={{marginBottom:16}}/>

          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <label style={{color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.4}}>INGREDIENTES EXTRA</label>
            {extras.length<4&&<button onClick={addSlot} style={{padding:'4px 10px',background:C.greenL,color:C.green,borderRadius:7,fontSize:12,fontWeight:700,minHeight:30}}>+ Agregar</button>}
          </div>
          {extras.map((ex,idx)=>(
            <div key={idx} style={{background:'#fafaf8',border:`1px solid ${C.border}`,borderRadius:10,padding:10,marginBottom:8}}>
              <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:7}}>
                <input value={ex.name} onChange={e=>upd(idx,'name',e.target.value)}
                  placeholder="Ej. Aguacate, Queso..." style={{flex:1,fontSize:13,minHeight:40}}/>
                {extras.length>1&&<button onClick={()=>delSlot(idx)} style={{padding:'4px 8px',background:C.redL,color:C.red,borderRadius:7,fontSize:12,fontWeight:700,minHeight:36,flexShrink:0}}>✕</button>}
              </div>
              <div style={{display:'flex',gap:6}}>
                {['poco','mucho'].map(q=>(
                  <button key={q} onClick={()=>upd(idx,'qty',q)}
                    style={{flex:1,padding:'9px 6px',border:`2px solid ${ex.qty===q?C.amber:C.border}`,background:ex.qty===q?C.amberL:'#fff',borderRadius:9,color:ex.qty===q?C.amber:C.muted,fontSize:13,fontWeight:700,minHeight:40}}>
                    {q==='poco'?'🤏 Poco':'🤜 Mucho'}
                  </button>
                ))}
                <div style={{display:'flex',alignItems:'center',gap:4,flex:1}}>
                  <span style={{color:C.muted,fontSize:13}}>$</span>
                  <input type="number" value={ex.cost} onChange={e=>upd(idx,'cost',e.target.value)}
                    placeholder="0" style={{flex:1,fontSize:13,minHeight:40}} min="0" step="5"/>
                </div>
              </div>
            </div>
          ))}

          <div style={{background:C.greenL,borderRadius:10,padding:'11px 14px',display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:6}}>
            <span style={{fontSize:13,color:C.muted}}>Nuevo precio:</span>
            <span style={{fontSize:19,fontWeight:800,color:C.green}}>{$f(total)}</span>
          </div>
          {total!==(item.price||0)&&(
            <p style={{color:C.muted,fontSize:12,marginTop:6,textAlign:'right'}}>Antes: {$f(item.price||0)}</p>
          )}
        </div>

        <div className="bottom-bar" style={{padding:'12px 18px',borderTop:`1px solid ${C.border}`,background:C.card}}>
          <button onClick={guardar} disabled={busy}
            style={{width:'100%',padding:'15px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:16,opacity:busy?.5:1}}>
            {busy?'Guardando…':'✓ Guardar cambios'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══ ORDER DETAIL ═══ */
function OrderDetail({order,user,onBack,onLogout}) {
  const [items,setItems]=useState([]);
  const [ord,setOrd]=useState(order);
  const [showMenu,setShowMenu]=useState(false);
  const [confirm,setConfirm]=useState(false);
  const [cancelItem,setCancelItem]=useState(null);
  const [clientPoints,setClientPoints]=useState(null);
  const [changePayMode,setChangePayMode]=useState(false);
  const [editingBillete,setEditingBillete]=useState(false);
  const [billeteInput,setBilleteInput]=useState('');
  const [changePayMethod,setChangePayMethod]=useState('efectivo');
  const [cancelOrder,setCancelOrder]=useState(false);
  // Pedidos de la app pagados por transferencia: el cobro ya sugiere "transferencia".
  const [payMethod,setPayMethod]=useState(order.onlinePayMethod==='transferencia'?'transferencia':'efectivo');
  const [mixtoEfectivo,setMixtoEfectivo]=useState('');
  const [mixtoTransfer,setMixtoTransfer]=useState('');
  const [changingType,setChangingType]=useState(false);
  const [newSaleType,setNewSaleType]=useState('mesa');
  const [newClientName,setNewClientName]=useState('');
  const [newClientAddress,setNewClientAddress]=useState('');
  const [newDeliveryCost,setNewDeliveryCost]=useState('');
  const [busy,setBusy]=useState(false);
  const [sendingToKitchen,setSendingToKitchen]=useState(false);
  const [editItem,setEditItem]=useState(null);   // producto abierto para editar
  const [editingEntrega,setEditingEntrega]=useState(false);
  const [entregaInput,setEntregaInput]=useState('');
  const [notaInput,setNotaInput]=useState('');

  useOrderItems(order.id, setItems);

  useEffect(()=>{
    let unsub;
    try {
      unsub = store.collection('orders').doc(order.id)
        .onSnapshot(s=>{ if(s.exists!==false) setOrd({id:s.id,...(s.data?s.data():s)}); });
    } catch(e){}
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[order.id]);

  useEffect(()=>{
    const cName=(ord.clientName||'').trim();
    if(!cName&&!ord.clientAppId){ setClientPoints(null); return; }
    const ck=clientKeyOf(ord);
    let unsub;
    try{
      unsub=store.collection('clients').doc(ck)
        .onSnapshot(s=>{
          if(s.exists!==false){ const d=s.data?s.data():s; setClientPoints(d.points||0); }
          else setClientPoints(0);
        });
    }catch(e){ setClientPoints(null); }
    return()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[ord.clientName,ord.clientAppId]);

  const cartItems    = items.filter(i=>i.status==='cart');
  const activeItems  = items.filter(i=>i.status!=='cancelled');
  const sentItems    = items.filter(i=>i.status!=='cancelled'&&i.status!=='cart');
  const total        = activeItems.reduce((s,i)=>s+(i.price||0),0);
  const ivaApplied   = !!ord.ivaApplied;
  const ivaAmount    = ivaApplied ? Math.round((total+(ord.deliveryCost||0))*IVA_RATE*100)/100 : 0;
  const deliveryFee  = ord.deliveryCost||0;
  const grandTotal   = total + ivaAmount + deliveryFee;
  const cambio       = Math.max(0,(parseFloat(ord.billeteCliente)||0)-grandTotal);
  const st           = SORD[ord.status]||SORD.open;
  const pending      = items.filter(i=>i.status==='pending').length;
  const inprog       = items.filter(i=>i.status==='in_progress').length;
  const hasCart      = cartItems.length>0;
  // Listo = cocina termino todo lo que se le envio. Mismo criterio para
  // mesa, mostrador y domicilio, calculado de los productos del pedido.
  const todoListo    = pedidoListo(items);

  // Mantiene la bandera itemsReady del pedido alineada con lo que dicen los
  // productos. La usan repartidor, notificaciones y la lista de gerencia, y
  // antes podia quedarse en false para siempre tras una cancelacion.
  useEffect(()=>{
    if(ord.status!=='open') return;
    if(items.length===0) return;
    if(!!ord.itemsReady===todoListo) return;
    const upd={itemsReady:todoListo, updatedAt:FBts()};
    if(todoListo) upd.itemsReadyAt=FBts();
    try{ store.collection('orders').doc(order.id).update(upd).catch(()=>{}); }catch(e){}
  },[todoListo,ord.itemsReady,ord.status,items.length,order.id]);

  const sendToKitchen = async () => {
    if(!hasCart||sendingToKitchen) return;
    setSendingToKitchen(true);
    try {
      await Promise.all(cartItems.map(it =>
        store.collection('order_items').doc(it.id).update({status:'pending', sentAt:FBts()})
      ));
      await store.collection('orders').doc(order.id).update({updatedAt:FBts(), itemsReady:false});
    } catch(e){ alert('Error al enviar: '+e.message); }
    setSendingToKitchen(false);
  };

  const changeOrderType=async()=>{
    if(busy) return;
    setBusy(true);
    try{
      const label = newSaleType==='mesa'?`Mesa ${ord.tableNumber}`:newSaleType==='domicilio'?`Dom. ${ord.tableNumber}`:`Mostr. ${ord.tableNumber}`;
      const upd={
        saleType:newSaleType,
        displayLabel:label,
        clientName:newClientName.trim()||ord.clientName||'',
        clientAddress:newSaleType==='domicilio'?newClientAddress.trim():'',
        deliveryCost:newSaleType==='domicilio'?(parseFloat(newDeliveryCost)||0):0,
        updatedAt:FBts(),
      };
      await store.collection('orders').doc(order.id).update(upd);
      // Also update all order_items with new saleType/displayLabel so Cocina sees it
      const nonCancelled=items.filter(i=>i.status!=='cancelled');
      await Promise.all(nonCancelled.map(it=>
        store.collection('order_items').doc(it.id).update({saleType:newSaleType,displayLabel:label})
      ));
      setOrd(prev=>({...prev,...upd}));
      setChangingType(false);
    }catch(e){alert('Error: '+e.message);}
    setBusy(false);
  };

  // Hora de entrega + nota general. Se guardan juntas desde el mismo panel.
  const saveEntrega=async()=>{
    setBusy(true);
    try{
      const upd={deliveryTime:entregaInput||'', orderNote:notaInput.trim(), updatedAt:FBts()};
      await store.collection('orders').doc(order.id).update(upd);
      setOrd(prev=>({...prev,...upd}));
      setEditingEntrega(false);
    }catch(e){ alert('Error: '+e.message); }
    setBusy(false);
  };

  const saveBillete=async()=>{
    const val=parseFloat(billeteInput)||0;
    try{
      await store.collection('orders').doc(order.id).update({billeteCliente:val,updatedAt:FBts()});
      setOrd(prev=>({...prev,billeteCliente:val}));
      setEditingBillete(false);
    }catch(e){alert('Error: '+e.message);}
  };

  const toggleIva=async()=>{
    const next=!ord.ivaApplied;
    const ivaVal=next?Math.round((total+(ord.deliveryCost||0))*IVA_RATE*100)/100:0;
    try{
      await store.collection('orders').doc(order.id).update({ivaApplied:next,iva:ivaVal,updatedAt:FBts()});
      setOrd(prev=>({...prev,ivaApplied:next,iva:ivaVal}));
    }catch(e){alert('Error: '+e.message);}
  };

  const doCancel=async()=>{
    if(!cancelItem) return;
    const wasPrepared = cancelItem.status==='in_progress'||cancelItem.status==='done';
    await store.collection('order_items').doc(cancelItem.id)
      .update({status:'cancelled',cancelledAt:FBts(),cancelledBy:user.name,cancelledWasPrepared:wasPrepared});
    // Al cancelar, lo que queda puede estar ya todo listo: se recalcula en
    // vez de apagar la bandera a ciegas.
    const restantes = items.map(i=>i.id===cancelItem.id?{...i,status:'cancelled'}:i);
    const listoAhora = pedidoListo(restantes);
    const updOrd={itemsReady:listoAhora, updatedAt:FBts()};
    if(listoAhora) updOrd.itemsReadyAt=FBts();
    await store.collection('orders').doc(order.id).update(updOrd);
    setCancelItem(null);
  };

  const doCancelOrder=async()=>{
    setBusy(true);
    try {
      await store.collection('orders').doc(order.id)
        .update({status:'cancelled',cancelledAt:FBts(),cancelledBy:user.name,updatedAt:FBts()});
      // Cancel all non-cancelled items
      const nonCancelled=items.filter(i=>i.status!=='cancelled');
      await Promise.all(nonCancelled.map(it=>
        store.collection('order_items').doc(it.id)
          .update({status:'cancelled',cancelledAt:FBts(),cancelledBy:user.name})
      ));
      setCancelOrder(false);
      onBack();
    } catch(e){ alert('Error: '+e.message); }
    setBusy(false);
  };

  const requestPayment=async()=>{
    if(hasCart){
      const ok=window.confirm('Hay productos en carrito sin enviar a cocina. ¿Enviarlos ahora y pedir la cuenta?');
      if(!ok) return;
      await sendToKitchen();
    }
    await store.collection('orders').doc(order.id).update({status:'payment_pending',updatedAt:FBts()});
  };

  const closeOrder=async()=>{
    if(busy) return;
    if(payMethod==='mixto'){
      const suma=(parseFloat(mixtoEfectivo)||0)+(parseFloat(mixtoTransfer)||0);
      if(Math.abs(suma-grandTotal)>=0.5){ alert('El pago mixto debe sumar exactamente el total ('+$f(grandTotal)+').'); return; }
    }
    setBusy(true);
    try {
      const closeData={
        status:'closed',total,paymentMethod:ord.prepaid?'transferencia':payMethod,closedAt:FBts(),updatedAt:FBts(),
        ivaApplied,iva:ivaAmount,
      };
      if(payMethod==='mixto'){
        closeData.montoEfectivo=parseFloat(mixtoEfectivo)||0;
        closeData.montoTransferencia=parseFloat(mixtoTransfer)||0;
      }
      await store.collection('orders').doc(order.id).update(closeData);
      // ── Fidelización: earn points for named client
      const cName=(ord.clientName||'').trim();
      if(cName){
        const ck=clientKeyOf(ord);
        const earnedPts=activeItems.reduce((s,i)=>s+earnPoints(i.price||0),0);
        if(earnedPts>0){
          const cRef=store.collection('clients').doc(ck);
          const cSnap=await cRef.get();
          if(cSnap.exists){
            const prev=cSnap.data?cSnap.data():{};
            await cRef.update({
              points:(prev.points||0)+earnedPts,
              totalOrders:(prev.totalOrders||0)+1,
              totalSpent:(prev.totalSpent||0)+total,
              lastVisit:FBts(),updatedAt:FBts(),
              name:cName,...appClientFields(ord),
            });
          } else {
            await cRef.set({
              name:cName,key:ck,points:earnedPts,
              totalOrders:1,totalSpent:total,
              createdAt:FBts(),lastVisit:FBts(),updatedAt:FBts(),...appClientFields(ord),
            });
          }
          await store.collection('point_transactions').add({
            clientId:ck,clientName:cName,type:'earn',
            points:earnedPts,orderId:order.id,
            orderTotal:total,createdAt:FBts(),createdBy:user.name,
          });
        }
      }
      await genPDF({...ord,status:'closed',total,paymentMethod:ord.prepaid?'transferencia':payMethod,ivaApplied,iva:ivaAmount,montoEfectivo:parseFloat(mixtoEfectivo)||0,montoTransferencia:parseFloat(mixtoTransfer)||0,closedAt:nowTs()});
      onBack();
    } catch(e){ alert('Error: '+e.message); }
    setBusy(false);
  };

  if(showMenu) return <MenuBrowser order={ord} user={user} onClose={()=>setShowMenu(false)}/>;

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} back={onBack}
        title={`${ord.displayLabel||'Mesa '+ord.tableNumber}${ord.orderNumber?' #'+ord.orderNumber:''}`}/>
      <ModeBanner/>

      {/* Client info strip + change type button */}
      <div style={{background:'#f0f8ff',borderBottom:`1px solid ${C.blue}20`,padding:'8px 16px',flexShrink:0}}>
        {changingType?(
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <p style={{fontSize:12,fontWeight:700,color:C.blue,letterSpacing:.4,marginBottom:2}}>CAMBIAR TIPO DE PEDIDO</p>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:6}}>
              {[{k:'mesa',e:'🍽️',l:'Mesa'},{k:'domicilio',e:'🛵',l:'Domicilio'},{k:'mostrador',e:'🏪',l:'Mostrador'}].map(({k,e,l})=>(
                <button key={k} onClick={()=>setNewSaleType(k)}
                  style={{padding:'8px 4px',border:`2px solid ${newSaleType===k?C.blue:C.border}`,background:newSaleType===k?C.blueL:'#fff',borderRadius:9,color:newSaleType===k?C.blue:C.muted,fontSize:11,fontWeight:700,display:'flex',flexDirection:'column',alignItems:'center',gap:3,minHeight:48}}>
                  <span style={{fontSize:18}}>{e}</span>{l}
                </button>
              ))}
            </div>
            {newSaleType!=='mesa'&&(
              <input value={newClientName} onChange={e=>setNewClientName(e.target.value)}
                placeholder="Nombre del cliente" style={{fontSize:13}}/>
            )}
            {newSaleType==='domicilio'&&(
              <>
                <input value={newClientAddress} onChange={e=>setNewClientAddress(e.target.value)}
                  placeholder="Domicilio de entrega" style={{fontSize:13}}/>
                <input type="number" value={newDeliveryCost} onChange={e=>setNewDeliveryCost(e.target.value)}
                  placeholder="Costo de envío ($)" style={{fontSize:13}} min="0" step="5"/>
              </>
            )}
            <div style={{display:'flex',gap:7}}>
              <button onClick={()=>setChangingType(false)} style={{flex:.5,padding:'10px',background:C.grayL,color:C.muted,borderRadius:9,fontSize:13}}>Cancelar</button>
              <button onClick={changeOrderType} disabled={busy}
                style={{flex:1,padding:'10px',background:C.blue,color:'#fff',borderRadius:9,fontWeight:700,fontSize:13}}>
                {busy?'Guardando…':'✓ Cambiar tipo'}
              </button>
            </div>
          </div>
        ):(
          <div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}}>
            <Badge txt={ord.saleType==='domicilio'?'🛵 Domicilio':ord.saleType==='mostrador'?'🏪 Mostrador':'🍽️ Mesa'} color={C.blue} bg={C.blueL}/>
            {ord.clientName&&<span style={{color:C.blue,fontSize:13,fontWeight:700}}>👤 {ord.clientName}</span>}
            {ord.comensales>0&&<span style={{color:C.blue,fontSize:13,fontWeight:700}}>👥 {ord.comensales} pers.</span>}
            {ord.clientAddress&&<span style={{color:'#3b82f6',fontSize:13}}>📍 {ord.clientAddress}</span>}
            <MapsLink loc={ord.clientLocation}/>
            {ord.billeteCliente>0&&(
              <span style={{background:'#ecfdf5',color:'#065f46',borderRadius:20,padding:'3px 10px',fontSize:12,fontWeight:700}}>
                💵 Billete ${ord.billeteCliente} → cambio ${$n(cambio)}
              </span>
            )}
            {ord.clientName&&clientPoints!==null&&(
              <span style={{background:'#fef3c7',color:'#92400e',borderRadius:20,padding:'3px 10px',fontSize:12,fontWeight:700}}>
                ⭐ {clientPoints} pts
              </span>
            )}
            {ord.status!=='closed'&&ord.status!=='cancelled'&&(
              <button onClick={()=>{setChangingType(true);setNewSaleType(ord.saleType||'mesa');setNewClientName(ord.clientName||'');setNewClientAddress(ord.clientAddress||'');setNewDeliveryCost(ord.deliveryCost||'');}}
                style={{marginLeft:'auto',padding:'5px 10px',background:'rgba(37,99,235,.1)',color:C.blue,borderRadius:7,fontSize:12,fontWeight:700,border:`1px solid ${C.blue}30`}}>
                ✏️ Cambiar tipo
              </button>
            )}
          </div>
        )}
      </div>

      {/* Hora de entrega y nota del pedido.
          Se muestran tambien en pedidos cerrados o cancelados: los datos
          siguen guardados y sirven de registro. Solo se oculta el boton
          de editar cuando el pedido ya no esta abierto. */}
      {(ord.status!=='closed'&&ord.status!=='cancelled')||ord.deliveryTime||ord.orderNote?(
        <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,padding:'10px 16px',flexShrink:0}}>
          {editingEntrega?(
            <div style={{display:'grid',gap:9}}>
              <label style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5}}>HORA DE ENTREGA</label>
              <input type="time" value={entregaInput} onChange={e=>setEntregaInput(e.target.value)} style={{fontSize:15}}/>
              <label style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5}}>NOTA DEL PEDIDO</label>
              <textarea value={notaInput} onChange={e=>setNotaInput(e.target.value)} rows={2}
                placeholder="Ej. Cliente alérgico al maní · Empacar por separado" style={{fontSize:14}}/>
              <div style={{display:'flex',gap:7}}>
                <button onClick={()=>setEditingEntrega(false)}
                  style={{flex:.5,padding:'10px',background:C.grayL,color:C.muted,borderRadius:9,fontSize:13}}>Cancelar</button>
                <button onClick={saveEntrega} disabled={busy}
                  style={{flex:1,padding:'10px',background:C.blue,color:'#fff',borderRadius:9,fontWeight:700,fontSize:13}}>
                  {busy?'Guardando…':'✓ Guardar'}
                </button>
              </div>
            </div>
          ):(
            <div style={{display:'flex',alignItems:'center',gap:9,flexWrap:'wrap'}}>
              {ord.deliveryTime
                ? <EntregaBadge hora={ord.deliveryTime}/>
                : <span style={{color:C.muted,fontSize:13}}>⏰ Sin hora de entrega</span>}
              {ord.orderNote&&(
                <span style={{background:'#fffbee',color:'#7a4a00',border:`1px solid ${C.amber}40`,borderRadius:8,padding:'4px 10px',fontSize:13,fontWeight:600}}>
                  🗒 {ord.orderNote}
                </span>
              )}
              {ord.status!=='closed'&&ord.status!=='cancelled'&&(
                <button onClick={()=>{setEntregaInput(ord.deliveryTime||'');setNotaInput(ord.orderNote||'');setEditingEntrega(true);}}
                  style={{marginLeft:'auto',padding:'5px 10px',background:'rgba(37,99,235,.1)',color:C.blue,borderRadius:7,fontSize:12,fontWeight:700,border:`1px solid ${C.blue}30`}}>
                  {ord.deliveryTime||ord.orderNote?'✏️ Editar':'+ Hora / nota'}
                </button>
              )}
            </div>
          )}
        </div>
      ):null}

      {/* Status strip */}
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,padding:'10px 16px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:6}}>
          <Badge txt={st.icon+' '+st.txt} color={st.color} bg={st.color+'18'}/>
          {hasCart&&<Badge txt={`${cartItems.length} en carrito`} color={C.blue} bg={C.blueL}/>}
          {pending>0&&<Badge txt={`${pending} en cocina`} color={C.red} bg={C.redL}/>}
          {inprog>0&&<Badge txt={`${inprog} preparando`} color={C.amber} bg={C.amberL}/>}
          {ord.status==='cancelled'&&<Badge txt="🗑 Pedido Cancelado" color='#dc2626' bg='#fef2f2'/>}
        </div>
        <div style={{display:'flex',alignItems:'center',gap:14,flexWrap:'wrap',marginBottom:8}}>
          <span style={{color:C.muted,fontSize:13}}>🧑‍🍽️ {ord.waiterName}</span>
          <span style={{color:C.muted,fontSize:13}}>🕐 {fmtT(ord.createdAt)}</span>
          {ord.orderNumber&&<span style={{color:C.green,fontSize:13,fontWeight:700}}>Pedido #{ord.orderNumber}</span>}
        </div>
        {/* Total + payment status bar */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 12px',background:ord.status==='closed'?C.greenL:C.grayL,borderRadius:10}}>
          <div style={{display:'flex',alignItems:'center',gap:7,flexWrap:'wrap'}}>
            {ord.status==='closed'?(
              <>
                <Badge txt="✓ Pagado" color={C.green} bg={'#c6f6d5'}/>
                {ord.paymentMethod&&<Badge txt={payLabelE(ord.paymentMethod)} color={C.purple} bg={C.purpleL}/>}
              </>
            ):(
              ord.prepaid?<Badge txt="✅ Pagado en línea" color={C.green} bg={C.greenL}/>:<Badge txt="⏳ Sin cobrar" color={C.amber} bg={C.amberL}/>
            )}
          </div>
          <div style={{textAlign:'right'}}>
            <span style={{color:C.green,fontWeight:900,fontSize:18}}>{$f(grandTotal)}</span>
            {(ivaApplied||ord.deliveryCost>0)&&(
              <div style={{color:C.muted,fontSize:11,marginTop:2}}>
                {$f(total)}{ivaApplied?` + IVA ${$f(ivaAmount)}`:''}{ord.deliveryCost>0?` + envío ${$f(ord.deliveryCost)}`:''}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Aviso de pedido listo — mesa, mostrador y domicilio */}
      {todoListo&&ord.status==='open'&&!hasCart&&(
        <div style={{background:C.green,padding:'10px 16px',display:'flex',alignItems:'center',gap:12,flexShrink:0}}>
          <span style={{fontSize:22}}>✅</span>
          <div style={{flex:1}}>
            <p style={{fontSize:14,fontWeight:800,color:'#fff'}}>
              ¡Todos los productos están listos!
            </p>
            <p style={{fontSize:12,color:'rgba(255,255,255,.85)',marginTop:1}}>
              {ord.saleType==='domicilio'?'Listo para enviar al repartidor':ord.saleType==='mostrador'?'Listo para entregar en mostrador':'Listo para llevar a la mesa'}
            </p>
          </div>
        </div>
      )}

      {/* Send to kitchen banner — only shows when there are cart items */}
      {hasCart&&ord.status!=='closed'&&(
        <div style={{background:'#eff6ff',borderBottom:`1.5px solid ${C.blue}30`,padding:'10px 16px',display:'flex',alignItems:'center',gap:12,flexShrink:0}}>
          <div style={{flex:1}}>
            <p style={{fontSize:14,fontWeight:700,color:C.blue}}>
              {cartItems.length} producto{cartItems.length>1?'s':''} listo{cartItems.length>1?'s':''} para enviar
            </p>
            <p style={{fontSize:12,color:'#3b82f6',marginTop:2}}>Toma el pedido completo y confirma cuando estés listo</p>
          </div>
          <button onClick={sendToKitchen} disabled={sendingToKitchen}
            style={{flexShrink:0,padding:'12px 18px',background:C.blue,color:'#fff',borderRadius:11,fontWeight:800,fontSize:14,boxShadow:'0 3px 10px rgba(37,99,235,.3)'}}>
            {sendingToKitchen?'Enviando…':'🔥 Enviar a Cocina'}
          </button>
        </div>
      )}

      {/* Items list */}
      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:12,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {items.length===0 ? (
          <div style={{textAlign:'center',padding:'3.5rem 1rem'}}>
            <div style={{fontSize:46,marginBottom:12}}>📋</div>
            <p style={{color:C.muted,fontSize:16}}>Sin productos todavía</p>
            <p style={{color:'#c0bdb5',fontSize:13,marginTop:6}}>Toca "+ Agregar productos" para comenzar</p>
          </div>
        ) : (
          <>
            {/* Cart items section */}
            {cartItems.length>0&&(
              <div style={{marginBottom:16}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                  <div style={{width:8,height:8,borderRadius:4,background:C.blue}}/>
                  <span style={{fontSize:13,fontWeight:700,color:C.blue,letterSpacing:.5}}>EN CARRITO — pendientes de enviar a cocina</span>
                </div>
                <div style={{display:'grid',gap:7}}>
                  {cartItems.map(it=>(
                    <div key={it.id} className="fu" style={{background:'#f0f8ff',border:`1.5px solid ${C.blue}40`,borderLeft:`4px solid ${C.blue}`,borderRadius:12,padding:'12px 14px'}}>
                      <div style={{display:'flex',alignItems:'flex-start',gap:10}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                            <span style={{color:C.text,fontSize:14,fontWeight:600,lineHeight:1.4}}>{it.itemName}</span>
                            <span style={{color:C.green,fontWeight:700,fontSize:14,flexShrink:0}}>{$f(it.price)}</span>
                          </div>
                          {it.notes&&<p style={{color:'#8a7a60',fontSize:12,marginTop:4,fontStyle:'italic'}}>📝 {it.notes}</p>}
                          {it.extras&&it.extras.length>0&&it.extras.map((e,i)=>(
                            <p key={i} style={{color:C.amber,fontSize:12,marginTop:2}}>
                              {e.qty==='poco'?'🤏':'🤜'} {e.name}{e.cost>0?` — ${$f(e.cost)}`:''}</p>
                          ))}
                          {!it.extras&&it.extraCost>0&&<p style={{color:C.amber,fontSize:12,marginTop:3}}>+{$f(it.extraCost)} extra</p>}
                          <div style={{marginTop:6}}><Badge txt="En carrito" color={C.blue} bg={C.blueL}/></div>
                        </div>
                        <div style={{flexShrink:0,display:'flex',flexDirection:'column',gap:5,marginLeft:4}}>
                          <button onClick={()=>setEditItem(it)}
                            style={{padding:'6px 10px',background:C.blueL,color:C.blue,borderRadius:8,fontSize:13,fontWeight:700,minHeight:36}}>
                            ✏️
                          </button>
                          <button onClick={()=>setCancelItem(it)}
                            style={{padding:'6px 10px',background:C.redL,color:C.red,borderRadius:8,fontSize:13,fontWeight:700,minHeight:36}}>
                            ✕
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sent items section */}
            {sentItems.length>0&&(
              <div>
                {cartItems.length>0&&(
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                    <div style={{width:8,height:8,borderRadius:4,background:C.green}}/>
                    <span style={{fontSize:13,fontWeight:700,color:C.muted,letterSpacing:.5}}>YA ENVIADOS A COCINA</span>
                  </div>
                )}
                <div style={{display:'grid',gap:7}}>
                  {mapGrouped(sentItems,it=>{
                    const s=SITEM[it.status]||SITEM.pending;
                    const isCancelled=it.status==='cancelled';
                    return (
                      <div key={it.id} className="fu" style={{background:isCancelled?'#fafaf8':C.card,border:`1.5px solid ${s.dot}30`,borderLeft:`4px solid ${s.dot}`,borderRadius:12,padding:'12px 14px',opacity:isCancelled?.5:1}}>
                        <div style={{display:'flex',alignItems:'flex-start',gap:10}}>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                              <span style={{color:isCancelled?C.muted:C.text,fontSize:14,fontWeight:600,lineHeight:1.4,textDecoration:isCancelled?'line-through':'none'}}>{it.itemName}</span>
                              <div style={{textAlign:'right',flexShrink:0}}>
                                {it.extraCost>0&&<div style={{fontSize:11,color:C.amber}}>base {$f(it.basePrice)}</div>}
                                <span style={{color:isCancelled?C.muted:C.green,fontWeight:700,fontSize:14}}>{$f(it.price)}</span>
                                {it.extraCost>0&&<div style={{fontSize:11,color:C.amber}}>+{$f(it.extraCost)} extra</div>}
                              </div>
                            </div>
                            {it.notes&&<p style={{color:'#8a7a60',fontSize:12,marginTop:4,fontStyle:'italic'}}>📝 {it.notes}</p>}
                            {it.extras&&it.extras.length>0&&it.extras.map((e,i)=>(
                              <p key={i} style={{color:C.amber,fontSize:12,marginTop:2}}>{e.qty==='poco'?'🤏':'🤜'} {e.name}{e.cost>0?` — ${$f(e.cost)}`:''}</p>
                            ))}
                            {!it.extras&&it.extraCost>0&&<p style={{color:C.amber,fontSize:12,marginTop:2}}>+{$f(it.extraCost)} extra</p>}
                            <div style={{display:'flex',alignItems:'center',gap:8,marginTop:6,flexWrap:'wrap'}}>
                              <Badge txt={s.txt} color={s.tc} bg={s.bg}/>
                              {it.edited&&<Badge txt="✏️ Modificado" color={C.blue} bg={C.blueL}/>}
                            {it.groupName&&<Badge txt={'👤 '+it.groupName} color={groupColor(it.groupIdx)} bg={groupColor(it.groupIdx)+'18'}/>}
                              <span style={{color:'#c0bdb5',fontSize:11}}>{fmtT(it.addedAt)}</span>
                              {it.claimedBy&&<span style={{color:'#c0bdb5',fontSize:11}}>👨‍🍳 {it.claimedBy}</span>}
                            </div>
                          </div>
                          {!isCancelled&&ord.status!=='closed'&&(
                            <div style={{flexShrink:0,display:'flex',flexDirection:'column',gap:5,marginLeft:4}}>
                              <button onClick={()=>setEditItem(it)}
                                style={{padding:'6px 10px',background:C.blueL,color:C.blue,borderRadius:8,fontSize:13,fontWeight:700,minHeight:36}}>
                                ✏️
                              </button>
                              <button onClick={()=>setCancelItem(it)}
                                style={{padding:'6px 10px',background:C.redL,color:C.red,borderRadius:8,fontSize:13,fontWeight:700,minHeight:36}}>
                                ✕
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          {/* Cancelled items list */}
          {items.filter(i=>i.status==='cancelled').length>0&&(
            <div style={{marginTop:16}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                <div style={{width:8,height:8,borderRadius:4,background:'#9ca3af'}}/>
                <span style={{fontSize:13,fontWeight:700,color:'#9ca3af',letterSpacing:.5}}>CANCELADOS</span>
              </div>
              <div style={{display:'grid',gap:6}}>
                {items.filter(i=>i.status==='cancelled').map(it=>(
                  <div key={it.id} style={{background:'#f9fafb',border:'1px solid #e5e7eb',borderLeft:'4px solid #9ca3af',borderRadius:10,padding:'10px 14px',opacity:.7}}>
                    <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                      <span style={{color:'#6b7280',fontSize:13,textDecoration:'line-through'}}>{it.itemName}</span>
                      <span style={{color:'#9ca3af',fontSize:12}}>{$f(it.price)}</span>
                    </div>
                    {it.cancelledBy&&<p style={{color:'#9ca3af',fontSize:11,marginTop:3}}>Cancelado por {it.cancelledBy}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
          </>
        )}
      </div>

      {/* Bottom action bar */}
      {(ord.status!=='closed'&&ord.status!=='cancelled') ? (
        <div className="bottom-bar" style={{background:C.card,borderTop:`1px solid ${C.border}`,padding:'12px 14px',display:'flex',flexDirection:'column',gap:8,flexShrink:0,boxShadow:'0 -2px 10px rgba(0,0,0,.05)'}}>
          {ord.prepaid&&(
            <div style={{background:C.greenL,border:`1.5px solid ${C.green}66`,borderRadius:10,padding:'8px 12px',color:C.green,fontWeight:800,fontSize:13.5}}>
              ✅ PAGADO por transferencia en la app · no se cobra.{ord.saleType==='domicilio'?' Se cierra solo cuando el repartidor lo entrega.':''}
            </div>
          )}
          {!ord.prepaid&&['pending','not_reflected'].includes(ord.transferStatus)&&(
            <div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',background:C.blueL,borderRadius:10,padding:'8px 12px'}}>
              <span style={{flex:'1 1 200px',color:C.blue,fontWeight:700,fontSize:13}}>
                🧾 Transferencia de la app {ord.transferStatus==='not_reflected'?'aún no reflejada':'pendiente de verificar'}. Cuando ya aparezca en la cuenta, confírmala aquí.
              </span>
              <ConfirmPaymentButton onlineId={ord.onlineOrderId} user={user}/>
            </div>
          )}
          {/* Payment method selector — only shown when closing */}
          {confirm&&(
            <div style={{background:'#f5f3ff',border:`1.5px solid ${C.purple}30`,borderRadius:12,padding:'12px 14px'}}>
              <p style={{fontSize:12,fontWeight:700,color:C.purple,marginBottom:10,letterSpacing:.4}}>FORMA DE PAGO</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8}}>
                {[{k:'efectivo',e:'💵',l:'Efectivo'},{k:'transferencia',e:'📲',l:'Transferencia'},{k:'mixto',e:'💵📲',l:'Mixto'}].map(({k,e,l})=>(
                  <button key={k} onClick={()=>{setPayMethod(k); if(k==='mixto'&&!mixtoEfectivo&&!mixtoTransfer){setMixtoEfectivo(String(grandTotal));setMixtoTransfer('0');}}}
                    style={{padding:'11px 6px',border:`2px solid ${payMethod===k?C.purple:C.border}`,background:payMethod===k?C.purpleL:'#fff',borderRadius:10,color:payMethod===k?C.purple:C.muted,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4,fontSize:12,fontWeight:700,minHeight:56}}>
                    <span style={{fontSize:18}}>{e}</span>{l}
                  </button>
                ))}
              </div>
              {payMethod==='mixto'&&(()=>{
                const ef=parseFloat(mixtoEfectivo)||0;
                const tr=parseFloat(mixtoTransfer)||0;
                const suma=ef+tr;
                const ok=Math.abs(suma-grandTotal)<0.5;
                return (
                  <div style={{marginTop:10,display:'flex',flexDirection:'column',gap:8}}>
                    <div style={{display:'flex',gap:8}}>
                      <div style={{flex:1}}>
                        <label style={{display:'block',fontSize:10,fontWeight:700,color:'#065f46',marginBottom:4}}>💵 EFECTIVO</label>
                        <input type="number" value={mixtoEfectivo} min="0" step="1"
                          onChange={e=>{const v=e.target.value;setMixtoEfectivo(v);const r=grandTotal-(parseFloat(v)||0);setMixtoTransfer(r>0?String(Math.round(r)):'0');}}
                          placeholder="0" style={{fontSize:14}}/>
                      </div>
                      <div style={{flex:1}}>
                        <label style={{display:'block',fontSize:10,fontWeight:700,color:C.purple,marginBottom:4}}>📲 TRANSFERENCIA</label>
                        <input type="number" value={mixtoTransfer} min="0" step="1"
                          onChange={e=>{const v=e.target.value;setMixtoTransfer(v);const r=grandTotal-(parseFloat(v)||0);setMixtoEfectivo(r>0?String(Math.round(r)):'0');}}
                          placeholder="0" style={{fontSize:14}}/>
                      </div>
                    </div>
                    <div style={{fontSize:12,fontWeight:700,textAlign:'center',color:ok?'#059669':C.red}}>
                      {ok?`✓ Suma correcta: ${$f(suma)}`:`⚠ Suma ${$f(suma)} ≠ total ${$f(grandTotal)}`}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
          {/* Acciones secundarias en 2 columnas: menos alto en teléfonos */}
          {(ord.saleType==='domicilio'||activeItems.length>0)&&(
          <div className="act-grid">
          {/* Billete del cliente — only for domicilio */}
          {ord.saleType==='domicilio'&&(
            editingBillete?(
              <div className="span2" style={{background:'#ecfdf5',border:'1px solid #6ee7b7',borderRadius:10,padding:'10px 12px'}}>
                <p style={{fontSize:11,fontWeight:700,color:'#065f46',marginBottom:8,letterSpacing:.4}}>💵 BILLETE DEL CLIENTE</p>
                <div style={{display:'flex',gap:7}}>
                  <input type="number" value={billeteInput} onChange={e=>setBilleteInput(e.target.value)}
                    placeholder="Denominación del billete (ej. 500)"
                    min="0" step="50" style={{flex:1,fontSize:13}}
                    onKeyDown={e=>e.key==='Enter'&&saveBillete()} autoFocus/>
                  <button onClick={saveBillete} style={{padding:'10px 14px',background:'#059669',color:'#fff',borderRadius:9,fontWeight:700,fontSize:13}}>✓</button>
                  <button onClick={()=>setEditingBillete(false)} style={{padding:'10px 12px',background:C.grayL,color:C.muted,borderRadius:9,fontSize:13}}>✕</button>
                </div>
              </div>
            ):(
              <button onClick={()=>{setEditingBillete(true);setBilleteInput(ord.billeteCliente||'');}}
                style={{width:'100%',padding:'10px',background:'#ecfdf5',color:'#065f46',border:'1px solid #6ee7b7',borderRadius:10,fontWeight:700,fontSize:13,textAlign:'left',minHeight:44}}>
                💵 {ord.billeteCliente>0
                  ? <>Billete ${ord.billeteCliente}<span className="lbl-wide"> →</span> cambio ${$n(cambio)}</>
                  : <><span className="lbl-wide">Indicar billete del cliente (cambio)</span><span className="lbl-narrow">Billete / cambio</span></>}
              </button>
            )
          )}

          {activeItems.length>0&&(
            <button onClick={toggleIva}
              style={{width:'100%',padding:'10px',background:ivaApplied?'#fffbeb':'#f8fafc',color:ivaApplied?'#92400e':C.muted,border:`1.5px solid ${ivaApplied?'#fcd34d':C.border}`,borderRadius:10,fontWeight:700,fontSize:13,textAlign:'left',minHeight:44}}>
              {ivaApplied
                ? <>🧾 IVA {$f(ivaAmount)}<span className="lbl-wide"> aplicado — toca para quitar</span><span className="lbl-narrow"> ✕</span></>
                : <>🧾 <span className="lbl-wide">Agregar IVA (16%) a la cuenta</span><span className="lbl-narrow">+ IVA 16%</span></>}
            </button>
          )}
          {activeItems.length>0&&(
              <button onClick={()=>genPreviewPDF(ord)}
                style={{padding:'10px',background:'#eff6ff',color:C.blue,border:`1px solid ${C.blue}30`,borderRadius:10,fontWeight:700,fontSize:13,minHeight:44}}>
                👁 <span className="lbl-wide">Vista Previa </span>PDF
              </button>
          )}
          {activeItems.length>0&&(
              <button onClick={()=>genTicket(ord)}
                style={{padding:'10px',background:'#ede9fe',color:'#5b21b6',border:'1px solid #a78bfa40',borderRadius:10,fontWeight:700,fontSize:13,minHeight:44}}>
                🧾 Ticket
              </button>
          )}
          </div>
          )}
          <div style={{display:'flex',gap:8}}>
            <button onClick={()=>setShowMenu(true)} style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:15}}>
              + Agregar productos
            </button>
            <button onClick={()=>setCancelOrder(true)}
              style={{padding:'14px 12px',background:C.redL,color:C.red,border:`1px solid ${C.red}30`,borderRadius:11,fontWeight:700,fontSize:13,flexShrink:0}} title="Cancelar pedido">
              🗑<span className="lbl-wide"> Cancelar</span>
            </button>
            {ord.prepaid&&activeItems.length>0&&!hasCart&&(
              <button onClick={()=>{ if(window.confirm('Este pedido ya está PAGADO por transferencia en la app. ¿Marcarlo como entregado y cerrarlo?')) closeOrder(); }} disabled={busy}
                style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:14}}>{busy?'Cerrando…':'✅ Entregado (ya pagado)'}</button>
            )}
            {!ord.prepaid&&!ord.pickedUp&&ord.saleType!=='domicilio'&&['pending','not_reflected'].includes(ord.transferStatus)&&activeItems.length>0&&!hasCart&&(
              <button onClick={async()=>{ if(!window.confirm('¿Marcar como entregado? El pedido queda pendiente hasta que confirmes la transferencia en “Pedidos en línea”.')) return;
                  try{ await store.collection('orders').doc(order.id).update({pickedUp:true,deliveryCompletedAt:FBts(),updatedAt:FBts()}); }catch(e){ alert(e.message); } }}
                style={{flex:1,padding:'14px',background:C.blueL,color:C.blue,border:`1.5px solid ${C.blue}40`,borderRadius:11,fontWeight:800,fontSize:13.5}}>✅ Entregado (pago por confirmar)</button>
            )}
            {!ord.prepaid&&ord.status==='open'&&activeItems.length>0&&!hasCart&&!['pending','not_reflected'].includes(ord.transferStatus)&&(
              <button onClick={requestPayment} style={{flex:1,padding:'14px',background:C.purpleL,color:C.purple,border:`1.5px solid ${C.purple}30`,borderRadius:11,fontWeight:700,fontSize:14}}>💳 Pedir Cuenta</button>
            )}
            {!ord.prepaid&&ord.status==='payment_pending'&&!confirm&&(
              <button onClick={()=>setConfirm(true)} style={{flex:1,padding:'14px',background:C.greenL,color:C.green,border:`1.5px solid ${C.greenM}`,borderRadius:11,fontWeight:700,fontSize:14}}>📄 Cerrar y Cobrar</button>
            )}
            {confirm&&(
              <button onClick={closeOrder} disabled={busy} style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:14}}>{busy?'Generando…':`✓ Cobrar ${payMethod==='efectivo'?'💵 Efectivo':payMethod==='transferencia'?'📲 Transferencia':'💵📲 Mixto'}`}</button>
            )}
          </div>
        </div>
      ) : ord.status==='cancelled' ? (
        <div className="bottom-bar" style={{background:'#fef2f2',borderTop:'1px solid #fca5a5',padding:'12px 14px',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
          <span style={{color:'#dc2626',fontWeight:700,fontSize:14}}>🗑 Pedido cancelado por {ord.cancelledBy||'asesor'}</span>
        </div>
      ) : (
        <div className="bottom-bar" style={{background:C.greenL,borderTop:`1px solid ${C.greenM}`,padding:'12px 14px',flexShrink:0,display:'flex',flexDirection:'column',gap:8}}>
          {changePayMode?(
            <>
              <p style={{fontSize:12,fontWeight:700,color:C.purple,letterSpacing:.4}}>CAMBIAR FORMA DE PAGO</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
                {[{k:'efectivo',e:'💵',l:'Efectivo'},{k:'transferencia',e:'📲',l:'Transferencia'}].map(({k,e,l})=>(
                  <button key={k} onClick={()=>setChangePayMethod(k)}
                    style={{padding:'10px',border:`2px solid ${changePayMethod===k?C.purple:C.border}`,background:changePayMethod===k?C.purpleL:'#fff',borderRadius:10,color:changePayMethod===k?C.purple:C.muted,display:'flex',alignItems:'center',justifyContent:'center',gap:8,fontSize:14,fontWeight:700,minHeight:46}}>
                    <span style={{fontSize:20}}>{e}</span>{l}
                  </button>
                ))}
              </div>
              <div style={{display:'flex',gap:8}}>
                <button onClick={()=>setChangePayMode(false)} style={{flex:.5,padding:'12px',background:C.grayL,color:C.muted,borderRadius:10}}>Cancelar</button>
                <button onClick={async()=>{
                  setBusy(true);
                  try{
                    await store.collection('orders').doc(order.id).update({paymentMethod:changePayMethod,updatedAt:FBts()});
                    setOrd(prev=>({...prev,paymentMethod:changePayMethod}));
                    setChangePayMode(false);
                    setTimeout(()=>genPDF({...ord,paymentMethod:changePayMethod}),300);
                  }catch(e){alert('Error: '+e.message);}
                  setBusy(false);
                }} disabled={busy} style={{flex:1,padding:'12px',background:C.green,color:'#fff',borderRadius:10,fontWeight:800}}>
                  {busy?'Guardando…':'✓ Guardar y reimprimir'}
                </button>
              </div>
            </>
          ):(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>genPDF(ord)} style={{flex:1,padding:'13px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:14}}>📄 Reimprimir PDF</button>
              <button onClick={()=>genTicket(ord)} style={{flex:1,padding:'13px',background:'#1d4ed8',color:'#fff',borderRadius:11,fontWeight:700,fontSize:14}}>🧾 Ticket</button>
              <button onClick={()=>{setChangePayMode(true);setChangePayMethod(ord.paymentMethod||'efectivo');}}
                style={{flex:1,padding:'13px',background:C.purpleL,color:C.purple,border:`1px solid ${C.purple}30`,borderRadius:11,fontWeight:700,fontSize:13}}>
                💳 Cambiar pago
              </button>
            </div>
          )}
        </div>
      )}

      {editItem&&(
        <EditItemModal
          item={items.find(i=>i.id===editItem.id)||editItem}
          onClose={()=>setEditItem(null)}
        />
      )}
      {cancelItem&&(
        <ConfirmModal
          msg={`¿Cancelar "${cancelItem.itemName}"? Esta acción no se puede deshacer.`}
          onConfirm={doCancel} onCancel={()=>setCancelItem(null)}
          confirmLabel="Sí, cancelar" confirmColor={C.red}/>
      )}
      {cancelOrder&&(
        <ConfirmModal
          msg={`¿Cancelar el pedido completo?

Se cancelarán todos los productos y el pedido quedará marcado como cancelado.`}
          onConfirm={doCancelOrder} onCancel={()=>setCancelOrder(false)}
          confirmLabel={busy?'Cancelando…':'🗑 Sí, cancelar pedido'} confirmColor={C.red}/>
      )}
    </div>
  );
}

/* ═══ MENU BROWSER ═══ */
// Sin `order` el menu entra en MODO CONSULTA: se puede navegar y buscar, pero
// no se agrega nada. Sirve para responder dudas del cliente sin abrir un pedido.
function MenuBrowser({order,user,onClose}) {
  const consulta = !order;
  const [search,setSearch]=useState('');
  const [cat,setCat]=useState('all');
  const [sel,setSel]=useState(null);
  const [notes,setNotes]=useState('');
  // Multi-slot extras: [{name:'', qty:'poco', cost:''}]
  const [extras,setExtras]=useState([{name:'',qty:'poco',cost:''}]);
  const [freeItemName,setFreeItemName]=useState('');
  const [freeItemPrice,setFreeItemPrice]=useState('');
  const [selSize,setSelSize]=useState(null);
  const [gustoSel,setGustoSel]=useState({});
  const [busy,setBusy]=useState(false);
  const [toast,setToast]=useState('');

  const updateExtra=(idx,field,val)=>{
    setExtras(prev=>prev.map((e,i)=>i===idx?{...e,[field]:val}:e));
  };
  const addExtraSlot=()=>{
    if(extras.length<4) setExtras(prev=>[...prev,{name:'',qty:'poco',cost:''}]);
  };
  const removeExtraSlot=(idx)=>{
    setExtras(prev=>prev.filter((_,i)=>i!==idx));
  };
  const totalExtraCost=extras.reduce((s,e)=>s+(parseFloat(e.cost)||0),0);

  // ── Normaliza texto: minúsculas + sin acentos
  const normalize = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();

  const filtered=useMemo(()=>{
    const raw = search.trim();
    if(!raw) {
      return MENU.flatMap(c=>{
        if(cat!=='all'&&c.id!==cat) return [];
        return c.items.map(i=>({...i,catName:c.name}));
      });
    }
    // Divide en tokens, normaliza cada uno
    const tokens = normalize(raw).split(/\s+/).filter(Boolean);
    const hits = MENU.flatMap(c=>{
      if(cat!=='all'&&c.id!==cat) return [];
      return c.items.filter(i=>{
        const haystack = normalize(i.name);
        // Todos los tokens deben aparecer en el nombre (en cualquier orden)
        return tokens.every(token => haystack.includes(token));
      }).map(i=>({...i,catName:c.name}));
    });
    // ── Orden por relevancia ────────────────────────────────────────────
    // Manda lo que empieza con lo buscado. Buscar "chilaquiles" debe mostrar
    // primero los Chilaquiles y despues las Tortas de Chilaquiles; sin esto
    // salian en el orden del MENU, donde Tortas va antes que Maíz.
    //   inicio → posicion del primer termino en el nombre (0 = arranca ahi)
    //   suma   → posicion de todos los terminos, para desempatar
    //   orden  → posicion original en el MENU, ultimo desempate (orden estable)
    return hits
      .map((it,orden)=>{
        const h = normalize(it.name);
        const pos = tokens.map(t=>h.indexOf(t));
        return { it, inicio:pos[0], suma:pos.reduce((a,b)=>a+b,0), orden };
      })
      .sort((a,b)=> a.inicio-b.inicio || a.suma-b.suma || a.orden-b.orden)
      .map(x=>x.it);
  },[search,cat]);

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(''),2200);};

  const addItem=async()=>{
    if(!sel||busy) return;
    if(sel.esLibre&&!freeItemName.trim()){ alert('Escribe el nombre del producto'); return; }
    setBusy(true);
    try {
      let itemName, basePrice, extraCost, finalPrice, extrasData;
      if(sel.esLibre){
        itemName=freeItemName.trim();
        basePrice=parseFloat(freeItemPrice)||0;
        extraCost=0; finalPrice=basePrice; extrasData=[];
      } else {
        itemName=sel.name;
        basePrice=sel.p;
        extrasData=extras.filter(e=>e.name.trim()).map(e=>({name:e.name.trim(),qty:e.qty,cost:parseFloat(e.cost)||0}));
        extraCost=extrasData.reduce((s,e)=>s+e.cost,0);
        finalPrice=basePrice+extraCost;
      }
      await store.collection('order_items').add({
        orderId:order.id,tableNumber:order.tableNumber,displayLabel:order.displayLabel||'',saleType:order.saleType||'mesa',orderNumber:order.orderNumber||'',waiterName:user.name,
        itemId:sel.id,itemName,category:sel.catName,isLibre:!!sel.esLibre,
        basePrice,extraCost,extras:extrasData,price:finalPrice,
        notes:notes.trim(),status:'cart',addedAt:FBts(),
      });
      await store.collection('orders').doc(order.id).update({updatedAt:FBts()});
      showToast(`+ ${itemName.split(' — ')[0]} al carrito`);
      setSel(null);setNotes('');setExtras([{name:'',qty:'poco',cost:''}]);setFreeItemName('');setFreeItemPrice('');setSelSize(null);setGustoSel({});
    } catch(e){ alert('Error: '+e.message); }
    setBusy(false);
  };

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} back={onClose} title={consulta?'Menú — Consulta':`Menú — Mesa ${order.tableNumber}`} onLogout={()=>{}}/>
      <ModeBanner/>
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,padding:'10px 14px',flexShrink:0}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Buscar producto..." style={{marginBottom:10}} autoFocus/>
        <div style={{display:'flex',gap:6,overflowX:'auto',paddingBottom:2}}>
          {[{id:'all',name:'Todo',e:'🍽️'},...MENU].map(c=>(
            <button key={c.id} onClick={()=>setCat(c.id)}
              style={{flexShrink:0,padding:'7px 14px',borderRadius:20,background:cat===c.id?C.green:'#eeecea',color:cat===c.id?'#fff':C.muted,fontSize:13,fontWeight:600,whiteSpace:'nowrap',border:`1.5px solid ${cat===c.id?C.green:'transparent'}`,minHeight:40}}>
              {c.e} {c.name}
            </button>
          ))}
        </div>
      </div>
      <div style={{flex:1,overflowY:'auto',overflowX:'hidden',padding:'10px 12px',WebkitOverflowScrolling:'touch'}}>
        {filtered.length===0 ? (
          <div style={{textAlign:'center',padding:'3rem',color:C.muted}}>
            <div style={{fontSize:38,marginBottom:10}}>🔍</div>
            <p style={{fontSize:16}}>Sin resultados {search&&`para "${search}"`}</p>
          </div>
        ) : (
          <div style={{display:'grid',gap:7}}>
            {filtered.map(item=>(
              <button key={item.id} onClick={()=>{setSel(item);setNotes('');setExtras([{name:'',qty:'poco',cost:''}]);setFreeItemName('');setFreeItemPrice('');setSelSize(null);setGustoSel({}); }}
                style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:C.card,border:`1.5px solid ${C.border}`,borderRadius:12,padding:'13px 15px',textAlign:'left',width:'100%'}}>
                <div style={{flex:1,minWidth:0,marginRight:12}}>
                  <p style={{color:C.text,fontSize:14,fontWeight:600,lineHeight:1.4}}>{item.name}</p>
                  <p style={{color:'#b0ada5',fontSize:12,marginTop:2}}>{item.catName}</p>
                </div>
                <span style={{color:C.green,fontWeight:800,fontSize:16,flexShrink:0}}>{item.p>0?$f(item.p):'—'}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {sel&&(
        <div onClick={e=>{if(e.target===e.currentTarget)setSel(null);}}
          style={{position:'fixed',inset:0,background:'rgba(20,24,18,.55)',display:'flex',alignItems:'flex-end',zIndex:50}}>
          <div className="su" style={{width:'100%',maxWidth:540,margin:'0 auto',background:C.card,borderRadius:'20px 20px 0 0',padding:'1.5rem',maxHeight:'80vh',overflow:'auto'}}
            onClick={e=>e.stopPropagation()}>
            <div style={{width:44,height:4,background:C.border,borderRadius:2,margin:'0 auto 1.25rem'}}/>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
              <div style={{flex:1,paddingRight:14}}>
                <p style={{color:C.text,fontWeight:700,fontSize:16,lineHeight:1.4}}>{sel.esLibre?'Producto libre':''+sel.name}</p>
                <p style={{color:C.muted,fontSize:13,marginTop:3}}>{sel.catName}</p>
              </div>
              {!sel.esLibre&&<span style={{color:C.green,fontWeight:900,fontSize:22,flexShrink:0}}>{sel.p>0?$f(sel.p):'—'}</span>}
            </div>
            {sel.esLibre&&(
              <>
                <label style={{display:'block',color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.4,marginBottom:7}}>NOMBRE DEL PRODUCTO</label>
                <input value={freeItemName} onChange={e=>setFreeItemName(e.target.value)}
                  placeholder="Ej. Chilaquiles con machaca" style={{marginBottom:12}}/>
                <label style={{display:'block',color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.4,marginBottom:7}}>PRECIO ($)</label>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                  <input type="number" value={freeItemPrice} onChange={e=>setFreeItemPrice(e.target.value)}
                    placeholder="0" style={{width:140,flexShrink:0}} min="0" step="5"/>
                  <div style={{flex:1,background:C.greenL,borderRadius:10,padding:'10px 14px'}}>
                    <p style={{fontSize:12,color:C.muted}}>Total a cobrar</p>
                    <p style={{fontSize:18,fontWeight:800,color:C.green}}>{$f(parseFloat(freeItemPrice)||0)}</p>
                  </div>
                </div>
              </>
            )}
            <label style={{display:'block',color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.4,marginBottom:7}}>INSTRUCCIONES / DETALLES (opcional)</label>
            <textarea value={notes} onChange={e=>setNotes(e.target.value)}
              placeholder="Ej. Sin cebolla, extra aguacate, indicaciones especiales..." rows={2} style={{marginBottom:12}}/>
            {consulta?(
              <>
                <div style={{background:C.blueL,borderRadius:10,padding:'11px 14px',marginBottom:14}}>
                  <p style={{color:C.blue,fontSize:13,fontWeight:700}}>
                    👁️ Modo consulta — para agregarlo, ábrelo desde un pedido
                  </p>
                </div>
                <button onClick={()=>setSel(null)}
                  style={{width:'100%',padding:'15px',background:C.grayL,color:C.muted,borderRadius:11,fontWeight:700,fontSize:15}}>
                  Cerrar
                </button>
              </>
            ):(<>
            {!sel.esLibre&&(
              <div style={{marginBottom:16}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                  <label style={{color:C.muted,fontSize:12,fontWeight:700,letterSpacing:.4}}>INGREDIENTES EXTRA</label>
                  {extras.length<4&&<button onClick={addExtraSlot} style={{padding:'4px 10px',background:C.greenL,color:C.green,borderRadius:7,fontSize:12,fontWeight:700,minHeight:30}}>+ Agregar</button>}
                </div>
                {extras.map((ex,idx)=>(
                  <div key={idx} style={{background:'#fafaf8',border:`1px solid ${C.border}`,borderRadius:10,padding:'10px',marginBottom:8}}>
                    <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:7}}>
                      <input value={ex.name} onChange={e=>updateExtra(idx,'name',e.target.value)}
                        placeholder="Ej. Aguacate, Queso..." style={{flex:1,fontSize:13,minHeight:40}}/>
                      {extras.length>1&&<button onClick={()=>removeExtraSlot(idx)} style={{padding:'4px 8px',background:C.redL,color:C.red,borderRadius:7,fontSize:12,fontWeight:700,minHeight:36,flexShrink:0}}>✕</button>}
                    </div>
                    <div style={{display:'flex',gap:6}}>
                      {['poco','mucho'].map(q=>(
                        <button key={q} onClick={()=>updateExtra(idx,'qty',q)}
                          style={{flex:1,padding:'9px 6px',border:`2px solid ${ex.qty===q?C.amber:C.border}`,background:ex.qty===q?C.amberL:'#fff',borderRadius:9,color:ex.qty===q?C.amber:C.muted,fontSize:13,fontWeight:700,minHeight:40}}>
                          {q==='poco'?'🤏 Poco':'🤜 Mucho'}
                        </button>
                      ))}
                      <div style={{display:'flex',alignItems:'center',gap:4,flex:1}}>
                        <span style={{color:C.muted,fontSize:13}}>$</span>
                        <input type="number" value={ex.cost} onChange={e=>updateExtra(idx,'cost',e.target.value)}
                          placeholder="0" style={{flex:1,fontSize:13,minHeight:40}} min="0" step="5"/>
                      </div>
                    </div>
                  </div>
                ))}
                {totalExtraCost>0&&(
                  <div style={{background:C.greenL,borderRadius:10,padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span style={{fontSize:13,color:C.muted}}>Total con extras:</span>
                    <span style={{fontSize:17,fontWeight:800,color:C.green}}>{$f(sel.p+totalExtraCost)}</span>
                  </div>
                )}
              </div>
            )}
            <div style={{display:'flex',gap:8}}>
              <button onClick={addItem} disabled={busy} style={{flex:1,padding:'15px',background:C.green,color:'#fff',borderRadius:11,fontWeight:700,fontSize:16}}>
                {busy?'Agregando…':'+ Agregar al Pedido'}
              </button>
              <button onClick={()=>setSel(null)} style={{padding:'15px 18px',background:C.grayL,color:C.muted,borderRadius:11,fontWeight:600}}>✕</button>
            </div>
            </>)}
          </div>
        </div>
      )}
      {toast&&(
        <div className="fu" style={{position:'fixed',bottom:30,left:'50%',transform:'translateX(-50%)',background:C.green,color:'#fff',padding:'11px 24px',borderRadius:24,fontWeight:700,fontSize:14,whiteSpace:'nowrap',zIndex:60,boxShadow:'0 4px 16px rgba(74,154,53,.3)'}}>
          {toast}
        </div>
      )}
    </div>
  );
}

/* ═══ DETALLE DE PRODUCTO (Cocina) ═══════════════════════════════════════
   Vista ampliada de un producto: nombre grande y las indicaciones que dejo
   el asesor gastronomico, legibles a distancia desde la barra.            */
function ItemDetailModal({item,order,onClose,onAdvance,busy}) {
  if(!item) return null;
  const s = SITEM[item.status] || SITEM.pending;
  const isPend = item.status==='pending';
  const label = item.displayLabel || (item.saleType==='mesa'?`Mesa ${item.tableNumber}`:item.tableNumber) || '';
  const sIcon = item.saleType==='domicilio'?'🛵':item.saleType==='mostrador'?'🏪':'🍽️';
  const validExtras = (item.extras||[]).filter(e=>e.name&&e.name.trim());
  const catId = itemCatId(item);
  const catName = (MENU.find(c=>c.id===catId)||{}).name || item.category || '';
  // El nombre trae "Producto — ingredientes": separamos para dar jerarquia.
  const parts = (item.itemName||'').split(' — ');
  const titulo = parts[0];
  const desc = parts.slice(1).join(' — ');

  return (
    <div onClick={onClose}
      style={{position:'fixed',inset:0,background:'rgba(0,0,0,.62)',zIndex:200,display:'flex',alignItems:'flex-end',justifyContent:'center',padding:0}}>
      <div onClick={e=>e.stopPropagation()} className="su"
        style={{background:C.card,borderRadius:'20px 20px 0 0',width:'100%',maxWidth:560,maxHeight:'92vh',display:'flex',flexDirection:'column',boxShadow:'0 -8px 40px rgba(0,0,0,.35)'}}>

        {/* Cabecera: de que pedido viene */}
        <div style={{padding:'14px 18px 12px',borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:9}}>
            <span style={{fontSize:22}}>{sIcon}</span>
            <span style={{fontWeight:900,fontSize:19,color:C.text}}>{label}</span>
            {item.orderNumber&&<span style={{fontSize:13,color:C.muted,fontWeight:700}}>#{item.orderNumber}</span>}
            {item.groupName&&<Badge txt={'👤 '+item.groupName} color={groupColor(item.groupIdx)} bg={groupColor(item.groupIdx)+'18'}/>}
            <div style={{flex:1}}/>
            <button onClick={onClose}
              style={{background:'#f1efe9',color:C.muted,borderRadius:9,padding:'7px 13px',fontSize:14,fontWeight:800,minHeight:40}}>Cerrar</button>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:9,alignItems:'center'}}>
            <Badge txt={s.txt} color={s.tc} bg={s.bg}/>
            {item.edited&&<Badge txt="✏️ Modificado" color={C.blue} bg={C.blueL}/>}
            {catName&&<Badge txt={catName} color={C.muted} bg="#f1efe9"/>}
            <span style={{color:'#b0ada5',fontSize:12}}>⏱ {elapsed(item.addedAt)}</span>
            {item.waiterName&&<span style={{color:C.muted,fontSize:12}}>· 🧑‍🍽️ {item.waiterName}</span>}
          </div>
          {item.deliveryTime&&(
            <div style={{marginTop:9}}><EntregaBadge hora={item.deliveryTime} size="big"/></div>
          )}
        </div>

        {/* Cuerpo */}
        <div style={{flex:1,overflowY:'auto',padding:'18px',WebkitOverflowScrolling:'touch'}}>
          <p style={{color:C.text,fontSize:30,fontWeight:900,lineHeight:1.2,letterSpacing:'-.5px'}}>{titulo}</p>
          {desc&&<p style={{color:C.muted,fontSize:17,lineHeight:1.5,marginTop:9}}>{desc}</p>}

          {/* Indicaciones del asesor */}
          {(item.notes||validExtras.length>0||item.extraCost>0)?(
            <div style={{background:'#fffbee',border:`2px solid ${C.amber}55`,borderLeft:`6px solid ${C.amber}`,borderRadius:12,padding:'15px 17px',marginTop:20}}>
              <p style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:1,marginBottom:10}}>INDICACIONES DEL ASESOR</p>
              {item.notes&&(
                <p style={{color:'#7a4a00',fontSize:22,lineHeight:1.45,fontWeight:700}}>📝 {item.notes}</p>
              )}
              {validExtras.map((e,i)=>(
                <p key={i} style={{color:'#8a5a00',fontSize:21,marginTop:10,fontWeight:800}}>
                  {e.qty==='poco'?'🤏 Poco':'🤜 Mucho'}: {e.name}
                  {e.cost>0?<span style={{fontSize:15,fontWeight:700}}> ({$f(e.cost)})</span>:null}
                </p>
              ))}
              {validExtras.length===0&&item.extraCost>0&&(
                <p style={{color:C.amber,fontSize:16,marginTop:8,fontWeight:700}}>💰 Ingrediente extra: {$f(item.extraCost)}</p>
              )}
            </div>
          ):(
            <p style={{color:C.muted,fontSize:15,marginTop:20,fontStyle:'italic'}}>Sin indicaciones especiales.</p>
          )}

          {/* Nota general del pedido (aplica a todos sus productos) */}
          {item.orderNote&&(
            <div style={{background:'#f0f8ff',border:`2px solid ${C.blue}40`,borderLeft:`6px solid ${C.blue}`,borderRadius:12,padding:'14px 17px',marginTop:14}}>
              <p style={{color:C.blue,fontSize:12,fontWeight:800,letterSpacing:1,marginBottom:8}}>NOTA DEL PEDIDO COMPLETO</p>
              <p style={{color:'#1e3a5f',fontSize:19,lineHeight:1.45,fontWeight:700}}>🗒 {item.orderNote}</p>
            </div>
          )}

          {item.claimedBy&&item.status==='in_progress'&&(
            <p style={{color:C.muted,fontSize:15,marginTop:16}}>👨‍🍳 Tomado por <strong>{item.claimedBy}</strong></p>
          )}
        </div>

        {/* Accion */}
        {s.btn&&(
          <div className="bottom-bar" style={{padding:'12px 18px',borderTop:`1px solid ${C.border}`,background:C.card}}>
            <button onClick={()=>{ onAdvance(item,[item.id]); onClose(); }} disabled={!!busy}
              style={{width:'100%',padding:'17px',background:isPend?C.red:C.green,color:'#fff',borderRadius:12,fontWeight:900,fontSize:18,opacity:busy?.5:1,boxShadow:`0 4px 14px ${isPend?C.red:C.green}40`}}>
              {busy?'…':s.btn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══ COCINA APP ═══ */
function CocinaApp({user,onLogout,onSwitchRole}) {
  const lastCutTime = useLastCut();
  // Categorias que este cocinero puede ver. null = todas (comportamiento normal).
  // Se define por usuario en USERS.cocinaCats.
  const allowedCats = useMemo(()=>{
    const u = USERS.find(x=>x.id===user.userId);
    return (u && Array.isArray(u.cocinaCats) && u.cocinaCats.length) ? u.cocinaCats : null;
  },[user.userId]);
  const allowedCatNames = useMemo(()=>
    allowedCats ? MENU.filter(c=>allowedCats.includes(c.id)).map(c=>c.name) : null
  ,[allowedCats]);
  const [detailItem,setDetailItem]=useState(null); // producto abierto en el modal
  const [items,setItems]=useState([]);
  const [itemsLoaded,setItemsLoaded]=useState(false);
  // Ids ya anunciados, para no repetir el sonido en cada snapshot.
  const notifiedItemIds=React.useRef(new Set());
  const soundBaselineDone=React.useRef(false);
  const [ordersMap,setOrdersMap]=useState({}); // orderId → order doc
  const [closedOrders,setClosedOrders]=useState([]);
  const [mermaItems,setMermaItems]=useState([]);
  // Memoizado: antes se filtraba inline dentro del JSX en cada render.
  const mermaToday = useMemo(
    ()=>mermaItems
      .filter(m=>isAfterCut(m.addedAt,lastCutTime))
      .filter(m=>!allowedCatNames || !m.category || allowedCatNames.includes(m.category)),
    [mermaItems,lastCutTime,allowedCatNames]
  );
  const [filter,setFilter]=useState('active');
  const [busy,setBusy]=useState({});
  const [,setTick]=useState(0);

  useEffect(()=>{
    // ── CONSULTA CRITICA ──────────────────────────────────────────────────
    // Antes: sin cota inferior. Como 'done' y 'cancelled' son estados
    // terminales, la consulta descargaba TODOS los productos vendidos desde
    // el inicio del POS para mostrar los ~30 de la jornada. Por eso la
    // pantalla se degradaba mes a mes.
    // Ahora: acotada al inicio de la jornada (ultimo corte, o 00:00 de hoy).
    // Indice compuesto requerido: order_items (status ASC, addedAt ASC)
    // — es el mismo que ya usaba el orderBy anterior.
    const desde = jornadaStart(lastCutTime);
    let unsub;
    const applyItems=docs=>{
      const sorted=[...docs].sort((a,b)=>{
        const ai=a.addedAt?._iso||a.addedAt?.seconds||0;
        const bi=b.addedAt?._iso||b.addedAt?.seconds||0;
        return ai>bi?1:-1;
      });
      setItems(sorted);
      setItemsLoaded(true);
    };
    const fallback=()=>{
      // Si falta el indice compuesto (status, addedAt), caemos a un filtro de
      // rango sobre UN solo campo — ese indice Firestore lo crea solo — y
      // descartamos 'cart' en memoria. Sigue acotado a la jornada, que es lo
      // que importa: nunca volvemos a descargar el historico completo.
      unsub=store.collection('order_items')
        .where('addedAt','>=',desde)
        .onSnapshot(
          s=>applyItems(s.docs.map(normDoc).filter(i=>i.status!=='cart')),
          err=>console.error('order_items fallback',err)
        );
    };
    try {
      unsub=store.collection('order_items')
        .where('status','in',['pending','in_progress','done','cancelled'])
        .where('addedAt','>=',desde)
        .orderBy('addedAt','asc')
        .onSnapshot(s=>applyItems(s.docs.map(normDoc)),_err=>{try{unsub();}catch(e){}; fallback();});
    } catch(e){ fallback(); }
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[cutKey(lastCutTime)]);

  // Listen to active orders to get saleType/displayLabel for each item
  useEffect(()=>{
    const unsub=store.collection('orders')
      .where('status','in',['open','payment_pending'])
      .onSnapshot(s=>{
        const m={};
        s.docs.map(normDoc).forEach(o=>{ m[o.id]=o; });
        setOrdersMap(m);
      },err=>console.error(err));
    return ()=>{ try{ unsub(); }catch(e){} };
  },[]);

  useEffect(()=>{
    if(filter!=='cerrados') return;
    let unsub;
    const fallback2=()=>{
      unsub=store.collection('orders').where('status','==','closed')
        .onSnapshot(s=>setClosedOrders(s.docs.map(normDoc)));
    };
    try {
      unsub=store.collection('orders').where('status','==','closed')
        .orderBy('closedAt','desc').limit(50)
        .onSnapshot(s=>setClosedOrders(s.docs.map(normDoc)),_err=>{try{unsub();}catch(e){}; fallback2();});
    } catch(e){ fallback2(); }
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[filter]);
  const closedToday = useMemo(
    ()=>closedOrders.filter(o=>isAfterCut(o.closedAt,lastCutTime)),
    [closedOrders,lastCutTime]
  );

  useEffect(()=>{const t=setInterval(()=>setTick(v=>v+1),30000);return()=>clearInterval(t);},[]);

  // "Listo" pide confirmación: un toque accidental no debe sacar el producto de la pantalla.
  const [confirmDone,setConfirmDone]=useState(null);   // {item, ids}
  const requestAdvance=(item, allIds=[])=>{
    if(item.status==='in_progress'){ setConfirmDone({item, ids:allIds}); return; }
    advance(item, allIds);
  };
  const advance=async(item, allIds=[])=>{
    const s=SITEM[item.status];
    if(!s?.next||busy[item.id]) return;
    const ids = allIds.length>0 ? allIds : [item.id];
    setBusy(p=>({...p,[item.id]:true}));
    try {
      const upd={status:s.next,updatedAt:FBts()};
      if(s.next==='in_progress'){upd.claimedBy=user.name;upd.startedAt=FBts();}
      if(s.next==='done'){upd.completedAt=FBts();}
      await Promise.all(ids.map(id=>store.collection('order_items').doc(id).update(upd)));
      // If marking as done, check if all non-cancelled items for this order are now done
      if(s.next==='done'&&item.orderId){
        const orderItemsSnap = await store.collection('order_items')
          .where('orderId','==',item.orderId).get();
        const orderItems = orderItemsSnap.docs.map(normDoc).filter(i=>i.status!=='cancelled');
        const doneIds = new Set([...orderItems.filter(i=>i.status==='done').map(i=>i.id), ...ids]);
        const allNowDone = orderItems.every(i=>i.status==='done'||ids.includes(i.id));
        if(allNowDone && orderItems.length>0){
          await store.collection('orders').doc(item.orderId).update({
            itemsReady:true, itemsReadyAt:FBts(), updatedAt:FBts()
          });
        } else {
          // Aun falta algo: la bandera no puede quedarse encendida de antes.
          await store.collection('orders').doc(item.orderId)
            .update({itemsReady:false, updatedAt:FBts()}).catch(()=>{});
        }
      }
      // If un-doing (going back from done won't happen, but cancelling resets it)
    } catch(e){alert('Error: '+e.message);}
    setBusy(p=>{const n={...p};delete n[item.id];return n;});
  };

  // Listen to today's merma
  useEffect(()=>{
    // Acotada a la jornada: antes traia TODA la coleccion merma historica.
    const unsub=store.collection('merma')
      .where('addedAt','>=',jornadaStart(lastCutTime))
      .onSnapshot(s=>setMermaItems(s.docs.map(normDoc)),err=>console.error('merma',err));
    return ()=>{ try{ unsub(); }catch(e){} };
  },[cutKey(lastCutTime)]);

  const sendToMerma=async(it)=>{
    if(busy[it.id]) return;
    setBusy(p=>({...p,[it.id]:true}));
    try{
      await store.collection('merma').add({
        itemId:it.id,
        menuItemId:it.itemId||'',      // id del producto en el MENU
        category:it.category||'',      // permite filtrar la merma por cocinero
        orderId:it.orderId||'',
        itemName:it.itemName,
        price:it.price||0,
        displayLabel:it.displayLabel||`Mesa ${it.tableNumber}`,
        waiterName:it.waiterName||'',
        cancelledBy:it.cancelledBy||'',
        addedAt:FBts(),
        addedBy:user.name,
      });
      // Mark item as merma so it won't show the button again
      await store.collection('order_items').doc(it.id).update({merma:true,mermaAt:FBts(),mermaBy:user.name});
    }catch(e){alert('Error: '+e.message);}
    setBusy(p=>{const n={...p};delete n[it.id];return n;});
  };

  // Enrich items with saleType/displayLabel from parent order.
  // MEMOIZADO: antes se recreaba en cada render (incluido el tick de 30 s),
  // lo que invalidaba los useMemo de `visible` y `byOrder` y obligaba a
  // recorrer el arreglo completo ~20 veces por render.
  const todayItems = useMemo(()=>
    items
      .filter(i=>isAfterCut(i.addedAt,lastCutTime))
      // Cocinero con categorias restringidas: solo ve lo suyo.
      .filter(i=>!allowedCats || allowedCats.includes(itemCatId(i)))
      .map(i=>{
        const ord=ordersMap[i.orderId];
        if(!ord) return i;
        // La hora de entrega y la nota viven en el pedido, no en el producto:
        // se heredan siempre para que cocina las vea en cada tarjeta.
        const heredado={ deliveryTime:ord.deliveryTime||'', orderNote:ord.orderNote||'' };
        if(!i.saleType){
          return {...i, ...heredado, saleType:ord.saleType||'mesa', displayLabel:ord.displayLabel||i.displayLabel||'', orderNumber:ord.orderNumber||i.orderNumber||''};
        }
        return {...i, ...heredado};
      })
  ,[items,ordersMap,lastCutTime,allowedCats]);

  // Un solo recorrido para todos los contadores (antes eran 7 pasadas).
  const counts = useMemo(()=>{
    const c={pending:0,in_progress:0,done:0};
    for(const i of todayItems) if(c[i.status]!==undefined) c[i.status]++;
    return c;
  },[todayItems]);
  const activeItems = useMemo(
    ()=>todayItems.filter(i=>i.status!=='cancelled'&&i.status!=='done'),
    [todayItems]
  ); // for counts
  // Unique orders (by orderId) from today's items.
  // MEMOIZADO y en una sola pasada (antes: 4 recorridos + 4 Sets por render).
  const orderCounts = useMemo(()=>{
    const a=new Set(), p=new Set(), ip=new Set(), d=new Set();
    for(const i of todayItems){
      if(i.status==='pending'){ p.add(i.orderId); a.add(i.orderId); }
      else if(i.status==='in_progress'){ ip.add(i.orderId); a.add(i.orderId); }
      else if(i.status==='done'){ d.add(i.orderId); }
    }
    return {active:a.size, pending:p.size, in_progress:ip.size, done:d.size};
  },[todayItems]);

  // ── Aviso sonoro: entro un producto nuevo a la cola ──────────────────────
  // La primera tanda solo sirve de linea base: al abrir la pantalla no suena
  // por los pedidos que ya estaban.
  useEffect(()=>{
    if(!itemsLoaded) return;
    const pendientes = todayItems.filter(i=>i.status==='pending');
    if(!soundBaselineDone.current){
      pendientes.forEach(i=>notifiedItemIds.current.add(i.id));
      soundBaselineDone.current = true;
      return;
    }
    const nuevos = pendientes.filter(i=>!notifiedItemIds.current.has(i.id));
    if(nuevos.length>0){
      nuevos.forEach(i=>notifiedItemIds.current.add(i.id));
      playNewItemSound();
    }
  },[todayItems,itemsLoaded]);

  const visible=useMemo(()=>{
    if(filter==='active') return todayItems.filter(i=>i.status==='pending'||i.status==='in_progress');
    if(filter==='done')   return todayItems.filter(i=>i.status==='done');
    if(filter==='all')    return todayItems.filter(i=>i.status!=='cancelled');
    return [];
  },[todayItems,filter]);

  const byOrder=useMemo(()=>{
    const m={};
    if(filter==='done'){
      todayItems.filter(i=>i.status==='done').forEach(i=>{
        const k=i.orderId||i.tableNumber||'?'; if(!m[k])m[k]=[]; m[k].push(i);
      });
    } else if(filter==='active'||filter==='pending'||filter==='all'){
      const activeStatuses = filter==='active'?['pending','in_progress']:
                             filter==='pending'?['pending']:['in_progress'];

      // Orders with at least one matching active item
      const activeOrderIds = new Set(
        todayItems.filter(i=>activeStatuses.includes(i.status)).map(i=>i.orderId||i.tableNumber||'?')
      );
      // Also include orders that have cancelled-AND-prepared-but-not-yet-merma items
      // (cancelledWasPrepared=true means cocina had started it → it needs merma)
      const cancelledPendingMermaIds = new Set(
        todayItems
          .filter(i=>i.status==='cancelled'&&i.cancelledWasPrepared&&!i.merma)
          .map(i=>i.orderId||i.tableNumber||'?')
      );
      const allRelevantIds = new Set([...activeOrderIds, ...cancelledPendingMermaIds]);

      todayItems
        .filter(i=>allRelevantIds.has(i.orderId||i.tableNumber||'?'))
        .forEach(i=>{
          // In 'active'/'pending'/'all' filters, skip done items to keep view clean
          if(i.status==='done') return;
          const k=i.orderId||i.tableNumber||'?'; if(!m[k])m[k]=[]; m[k].push(i);
        });
    }
    return m;
  },[todayItems,filter]);

  // El item del modal se relee de todayItems para que refleje cambios en vivo
  // (si otro cocinero lo toma, el boton se actualiza solo).
  const detailLive = detailItem ? (todayItems.find(i=>i.id===detailItem.id) || detailItem) : null;

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} onSwitchRole={onSwitchRole} title="Pantalla de Cocina"/>
      <ModeBanner/>
      {confirmDone&&(
        <div role="dialog" aria-modal="true" aria-labelledby="cd-t" onClick={()=>setConfirmDone(null)}
          style={{position:'fixed',inset:0,zIndex:300,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:16,padding:'20px 18px',width:'100%',maxWidth:420,boxShadow:'0 10px 40px rgba(0,0,0,.25)'}}>
            <p id="cd-t" style={{fontSize:18,fontWeight:800,color:C.text,textAlign:'center'}}>¿Estás seguro de que el producto está listo?</p>
            <p style={{fontSize:15,color:C.muted,textAlign:'center',marginTop:8,lineHeight:1.35}}>
              {(confirmDone.item.itemName||'').split(' — ')[0]}
              {confirmDone.item.groupName?` · 👤 ${confirmDone.item.groupName}`:''}
              {confirmDone.item.displayLabel?<><br/>{confirmDone.item.displayLabel}</>:null}
            </p>
            <div style={{display:'flex',gap:10,marginTop:18}}>
              <button autoFocus onClick={()=>{ const c=confirmDone; setConfirmDone(null); advance(c.item,c.ids); }}
                style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:16,minHeight:52}}>Confirmar</button>
              <button onClick={()=>setConfirmDone(null)}
                style={{flex:1,padding:'14px',background:C.grayL,color:C.text,borderRadius:11,fontWeight:800,fontSize:16,minHeight:52}}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
      {detailLive&&(
        <ItemDetailModal
          item={detailLive}
          onClose={()=>setDetailItem(null)}
          onAdvance={requestAdvance}
          busy={!!busy[detailLive.id]}
        />
      )}
      {allowedCatNames&&(
        <div style={{background:'#eff6ff',borderBottom:'1px solid #bfdbfe',padding:'7px 14px',flexShrink:0}}>
          <p style={{color:'#1d4ed8',fontSize:12,fontWeight:700,textAlign:'center'}}>
            Vista filtrada · Solo {allowedCatNames.join(' y ')}
          </p>
        </div>
      )}
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,padding:'10px 14px',display:'flex',gap:7,flexShrink:0,overflowX:'auto'}}>
        {[
          {k:'active',  lbl:'Activos',    prods:counts.pending+counts.in_progress, ords:orderCounts.active,      color:C.text},
          {k:'pending', lbl:'Pendientes', prods:counts.pending,                    ords:orderCounts.pending,     color:C.red},
          {k:'all',     lbl:'En Proceso', prods:counts.in_progress,                ords:orderCounts.in_progress, color:C.amber},
          {k:'done',    lbl:'Listos hoy', prods:counts.done,                       ords:orderCounts.done,        color:C.green},
          {k:'cerrados',lbl:'Cerrados',   prods:null,                              ords:null,                    color:C.purple},
          {k:'merma',   lbl:'Merma',      prods:mermaToday.length,                 ords:null,                    color:'#7c3aed'},
        ].map(({k,lbl,prods,ords,color})=>(
          <button key={k} onClick={()=>setFilter(k)}
            style={{flex:'none',padding:'7px 12px',background:filter===k?color+'18':'transparent',border:`1.5px solid ${filter===k?color:C.border}`,borderRadius:10,textAlign:'center',transition:'all .15s',minHeight:52}}>
            {prods!==null?(
              <div style={{display:'flex',alignItems:'baseline',justifyContent:'center',gap:5}}>
                <span style={{color,fontWeight:900,fontSize:20,lineHeight:1}}>{ords}</span>
                <span style={{color:C.muted,fontSize:11}}>ped</span>
                <span style={{color:color+'aa',fontSize:13,fontWeight:700}}>{prods}</span>
                <span style={{color:C.muted,fontSize:10}}>prod</span>
              </div>
            ):(
              <div style={{color,fontWeight:800,fontSize:15,lineHeight:1.4}}>📋</div>
            )}
            <div style={{color:C.muted,fontSize:10,marginTop:2}}>{lbl}</div>
          </button>
        ))}
      </div>

      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:12,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {filter==='merma' ? (
          (()=>{
            const mci=mermaToday;
            // Show cancelled items that were already being prepared (merma real)
            const cancelledItems=todayItems.filter(i=>i.status==='cancelled'&&i.cancelledWasPrepared&&isAfterCut(i.addedAt,lastCutTime));
            const totalMermaValue=mci.reduce((s,m)=>s+(m.price||0),0);
            const totalCancelledValue=cancelledItems.reduce((s,i)=>s+(i.price||0),0);
            const hasAny=mci.length>0||cancelledItems.length>0;
            return !hasAny
            ? <div style={{textAlign:'center',padding:'3rem',color:C.muted,fontSize:16}}>Sin cancelaciones ni merma hoy</div>
            : <>
              {/* Summary header */}
              <div style={{background:'#f5f3ff',border:'1px solid #ddd6fe',borderRadius:10,padding:'10px 14px',marginBottom:12}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                  <span style={{color:'#7c3aed',fontWeight:700,fontSize:14}}>Merma preparada</span>
                  <span style={{color:'#7c3aed',fontWeight:800,fontSize:15}}>{$f(totalMermaValue)}</span>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span style={{color:'#dc2626',fontWeight:700,fontSize:14}}>Cancelaciones del asesor</span>
                  <span style={{color:'#dc2626',fontWeight:800,fontSize:15}}>{$f(totalCancelledValue)}</span>
                </div>
              </div>
              {/* Merma prepared items */}
              {mci.length>0&&<p style={{fontSize:11,fontWeight:700,color:'#7c3aed',letterSpacing:.5,marginBottom:6}}>PRODUCTOS ENVIADOS A MERMA</p>}
              {mci.map(m=>(
                <div key={m.id} style={{background:C.card,border:'1px solid #ede9fe',borderLeft:'4px solid #7c3aed',borderRadius:12,padding:'12px 14px',marginBottom:8}}>
                  <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                    <div>
                      <p style={{fontWeight:700,fontSize:14,color:C.text}}>{m.itemName}</p>
                      <p style={{color:C.muted,fontSize:12,marginTop:3}}>{m.displayLabel} · Canceló: {m.cancelledBy||'—'} · Merma: {m.addedBy}</p>
                      <p style={{color:C.muted,fontSize:11,marginTop:2}}>{fmtT(m.addedAt)}</p>
                    </div>
                    <span style={{color:'#7c3aed',fontWeight:800,fontSize:14,flexShrink:0}}>{$f(m.price)}</span>
                  </div>
                </div>
              ))}
              {/* All cancelled items from asesor */}
              {cancelledItems.length>0&&<p style={{fontSize:11,fontWeight:700,color:'#dc2626',letterSpacing:.5,marginBottom:6,marginTop:mci.length>0?12:0}}>CANCELADOS POR ASESOR</p>}
              {cancelledItems.map(it=>(
                <div key={it.id} style={{background:'#fef2f2',border:'1px solid #fecaca',borderLeft:'4px solid #dc2626',borderRadius:12,padding:'12px 14px',marginBottom:8}}>
                  <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                    <div>
                      <p style={{fontWeight:700,fontSize:14,color:'#7f1d1d',textDecoration:'line-through'}}>{it.itemName}</p>
                      <p style={{color:'#ef4444',fontSize:12,marginTop:3}}>
                        {it.displayLabel||`Mesa ${it.tableNumber}`} · Canceló: {it.cancelledBy||'—'}
                        {it.cancelledWasPrepared?' · Ya preparado':''}
                      </p>
                      <p style={{color:'#fca5a5',fontSize:11,marginTop:2}}>{fmtT(it.cancelledAt||it.addedAt)}</p>
                    </div>
                    <span style={{color:'#dc2626',fontWeight:800,fontSize:14,flexShrink:0}}>{$f(it.price)}</span>
                  </div>
                </div>
              ))}
              </>
          ;})()
        ) : filter==='cerrados' ? (
          closedToday.length===0
            ? <div style={{textAlign:'center',padding:'3rem',color:C.muted,fontSize:16}}>Sin pedidos cerrados hoy</div>
            : closedToday.map(o=>(
              <div key={o.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:'13px 15px',marginBottom:10}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
                  <div style={{display:'flex',alignItems:'center',gap:10}}>
                    <span style={{fontSize:16,fontWeight:800}}>{o.displayLabel||`Mesa ${o.tableNumber}`}</span>
                    <Badge txt="Pagado ✓" color={C.green} bg={C.greenL}/>
                  </div>
                  <span style={{color:C.green,fontWeight:800,fontSize:15}}>{$f(o.total)}</span>
                </div>
                <div style={{color:C.muted,fontSize:12}}>🧑‍🍽️ {o.waiterName} · {fmtDt(o.closedAt)}</div>
                {o.deliveryTime&&<div style={{color:'#7a4a00',fontSize:12,marginTop:3,fontWeight:700}}>⏰ Entrega {o.deliveryTime}</div>}
                {o.orderNote&&<div style={{color:'#7a4a00',fontSize:12,marginTop:3,fontWeight:600,wordBreak:'break-word'}}>🗒 {o.orderNote}</div>}
              </div>
            ))
        ) : (visible.length===0 && Object.keys(byOrder).length===0) ? (
          <div style={{textAlign:'center',padding:'4rem',color:C.muted}}>
            <div style={{fontSize:56,marginBottom:14}}>✅</div>
            <p style={{fontSize:17,fontWeight:600,color:'#555'}}>{filter==='done'?'Aún no hay ítems listos':'Todo despachado'}</p>
          </div>
        ) : (
          <>
          {/* Cancelled-but-prepared alert in Cocina */}
          {todayItems.filter(i=>i.status==='cancelled'&&(i.cancelledWasPrepared||false)).length>0&&(
            <div style={{background:'#fef2f2',border:'1px solid #fca5a5',borderRadius:10,padding:'12px 14px',marginBottom:14}}>
              <p style={{color:C.red,fontWeight:700,fontSize:13,marginBottom:8}}>⚠️ Productos cancelados ya preparados</p>
              {todayItems.filter(i=>i.status==='cancelled'&&i.cancelledWasPrepared).map(it=>(
                <div key={it.id} style={{fontSize:13,color:'#7f1d1d',marginBottom:4}}>
                  • {it.itemName} — {it.displayLabel||`Mesa ${it.tableNumber}`} (cancelado por {it.cancelledBy||'asesor'})
                </div>
              ))}
            </div>
          )}
          {Object.entries(byOrder).sort(([_a,a],[_b,b])=>{
              const at=a[0]?.addedAt?._iso||a[0]?.addedAt?.seconds||0;
              const bt=b[0]?.addedAt?._iso||b[0]?.addedAt?.seconds||0;
              return at>bt?1:-1;
            }).map(([orderId,tItems])=>{
            const fi=tItems[0];
            const sType=fi?.saleType||'mesa';
            const sIcon=sType==='domicilio'?'🛵':sType==='mostrador'?'🏪':'🍽️';
            const label=fi?.displayLabel||(sType==='mesa'?`Mesa ${fi?.tableNumber}`:fi?.tableNumber)||orderId.slice(-4);
            const orderNum=fi?.orderNumber;
            const pendCount=tItems.filter(i=>i.status==='pending').length;
            const inprogCount=tItems.filter(i=>i.status==='in_progress').length;
            return (
            <div key={orderId} style={{marginBottom:20}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8,padding:'8px 12px',background:sType==='domicilio'?C.blueL:sType==='mostrador'?C.tealL:C.greenL,borderRadius:10,border:`1px solid ${sType==='domicilio'?C.blue:sType==='mostrador'?C.teal:C.green}30`}}>
                <span style={{fontSize:18}}>{sIcon}</span>
                <span style={{fontWeight:800,fontSize:15,color:sType==='domicilio'?C.blue:sType==='mostrador'?C.teal:C.green}}>{label}</span>
                {orderNum&&<span style={{fontSize:11,color:C.muted,fontWeight:600}}>#{orderNum}</span>}
                <span style={{color:C.muted,fontSize:12}}>— {fi?.waiterName}</span>
                <div style={{flex:1}}/>
                {pendCount>0&&<Badge txt={`${pendCount} pend.`} color={C.red} bg={C.redL}/>}
                {inprogCount>0&&<Badge txt={`${inprogCount} prep.`} color={C.amber} bg={C.amberL}/>}
              </div>
              {(fi?.deliveryTime||fi?.orderNote)&&(
                <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginBottom:8,paddingLeft:2}}>
                  <EntregaBadge hora={fi?.deliveryTime} size="big"/>
                  {fi?.orderNote&&(
                    <span style={{background:'#fffbee',color:'#7a4a00',border:`1.5px solid ${C.amber}55`,borderRadius:9,padding:'6px 11px',fontSize:14,fontWeight:700}}>
                      🗒 {fi.orderNote}
                    </span>
                  )}
                </div>
              )}
              <div style={{display:'grid',gap:8}}>
                {mapGrouped(tItems,it=>{
                  const s=SITEM[it.status]||SITEM.pending;
                  const isPend=it.status==='pending';
                  const isCancelledIt=it.status==='cancelled';
                  if(isCancelledIt) return (
                    <div key={it.id}
                      style={{background:'#fef2f2',border:'1.5px dashed #fca5a5',borderLeft:'4px solid #dc2626',borderRadius:13,padding:'10px 14px',opacity:.9}}>
                      <div style={{display:'flex',alignItems:'center',gap:10}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:4}}>
                            <Badge txt="✕ Cancelado" color='#dc2626' bg='#fef2f2'/>
                            {it.merma&&<Badge txt="→ Merma" color='#7c3aed' bg='#f5f3ff'/>}
                            {!it.cancelledWasPrepared&&<Badge txt="No tomado" color='#6b7280' bg='#f3f4f6'/>}
                            <span style={{color:'#b0ada5',fontSize:11,alignSelf:'center'}}>⏱ {elapsed(it.addedAt)}</span>
                          </div>
                          <p style={{color:'#9ca3af',fontSize:14,fontWeight:600,lineHeight:1.3,textDecoration:'line-through'}}>{it.itemName}</p>
                          {it.cancelledBy&&<p style={{color:'#f87171',fontSize:11,marginTop:3}}>Cancelado por {it.cancelledBy}</p>}
                        </div>
                        {it.cancelledWasPrepared&&!it.merma&&(
                          <button onClick={()=>sendToMerma(it)} disabled={!!busy[it.id]}
                            style={{flexShrink:0,padding:'8px 10px',background:'#f5f3ff',color:'#7c3aed',border:'1px solid #ddd6fe',borderRadius:9,fontSize:12,fontWeight:700,minHeight:40,whiteSpace:'nowrap',opacity:busy[it.id]?.5:1}}>
                            {busy[it.id]?'…':'→ Merma'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                  return (
                    <div key={it.id} className={`fu${isPend?' pulsered':''}`}
                      onClick={()=>setDetailItem(it)}
                      role="button"
                      title="Ver detalle del producto"
                      style={{background:C.card,border:`2px solid ${s.dot}35`,borderLeft:`5px solid ${s.dot}`,borderRadius:13,padding:'13px 15px',boxShadow:isPend?`0 2px 12px ${C.red}15`:'0 1px 4px rgba(0,0,0,.04)',cursor:'pointer'}}>
                      <div style={{display:'flex',alignItems:'flex-start',gap:10}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:6}}>
                            <Badge txt={s.txt} color={s.tc} bg={s.bg}/>
                            {it.edited&&<Badge txt="✏️ Modificado" color={C.blue} bg={C.blueL}/>}
                            {it.groupName&&<Badge txt={'👤 '+it.groupName} color={groupColor(it.groupIdx)} bg={groupColor(it.groupIdx)+'18'}/>}
                            <Badge txt={it.saleType==='domicilio'?'🛵 Dom':it.saleType==='mostrador'?'🏪 Mostr':'🍽️ Mesa'} color={it.saleType==='domicilio'?C.blue:it.saleType==='mostrador'?C.teal:C.green} bg={it.saleType==='domicilio'?C.blueL:it.saleType==='mostrador'?C.tealL:C.greenL}/>
                            <span style={{color:'#b0ada5',fontSize:11,alignSelf:'center'}}>⏱ {elapsed(it.addedAt)}</span>
                          </div>
                          <p style={{color:C.text,fontSize:15,fontWeight:700,lineHeight:1.35}}>{it.itemName}</p>
                          {(it.notes||(it.extras&&it.extras.length>0)||it.extraCost>0)&&(
                            <div style={{background:'#fffbee',border:`1px solid ${C.amber}40`,borderLeft:`3px solid ${C.amber}`,borderRadius:8,padding:'7px 11px',marginTop:8}}>
                              {it.notes&&<p style={{color:'#7a4a00',fontSize:13,lineHeight:1.4,fontStyle:'italic'}}>📝 {it.notes}</p>}
                              {it.extras&&it.extras.length>0?it.extras.map((e,i)=>(
                                <p key={i} style={{color:'#8a5a00',fontSize:13,marginTop:3,fontWeight:700}}>
                                  {e.qty==='poco'?'🤏 Poco':'🤜 Mucho'}: {e.name}
                                </p>
                              )):(it.extraCost>0&&<p style={{color:C.amber,fontSize:12,marginTop:3,fontWeight:700}}>💰 Ingrediente extra: {$f(it.extraCost)}</p>)}
                            </div>
                          )}
                          {it.claimedBy&&it.status==='in_progress'&&(
                            <p style={{color:C.muted,fontSize:12,marginTop:6}}>👨‍🍳 Tomado por <strong>{it.claimedBy}</strong></p>
                          )}
                        </div>
                        {s.btn&&(
                          <button onClick={e=>{e.stopPropagation(); requestAdvance(it,[it.id]);}} disabled={!!busy[it.id]}
                            style={{flexShrink:0,padding:'11px 15px',background:isPend?C.red:C.green,color:'#fff',borderRadius:10,fontWeight:800,fontSize:14,minWidth:80,opacity:busy[it.id]?.5:1,boxShadow:isPend?`0 3px 10px ${C.red}35`:`0 3px 10px ${C.green}35`}}>
                            {busy[it.id]?'…':s.btn}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );})}
          </>
        )}
      </div>
    </div>
  );
}

/* ═══ GERENCIA APP ═══ */
function GerenciaApp({user,onLogout,onSwitchRole}) {
  const [orders,setOrders]=useState([]);
  const [allItems,setAllItems]=useState([]);
  const [cuts,setCuts]=useState([]);
  const [tab,setTab]=useState('dashboard');
  const [showCutConfirm,setShowCutConfirm]=useState(false);
  const [cutBusy,setCutBusy]=useState(false);
  const todayStr = new Date().toISOString().slice(0,10);
  const [dateFrom,setDateFrom]=useState('');
  const [dateTo,setDateTo]=useState('');
  const [showCodeGen,setShowCodeGen]=useState(false);
  const [genBusy,setGenBusy]=useState(false);
  const [generatedCode,setGeneratedCode]=useState('');
  const [clients,setClients]=useState([]);
  const [selClient,setSelClient]=useState(null);
  const [redeemProduct,setRedeemProduct]=useState('');
  const [redeemPrice,setRedeemPrice]=useState('');
  const [redeemBusy,setRedeemBusy]=useState(false);
  const [clientTx,setClientTx]=useState([]);
  const [showResetConfirm,setShowResetConfirm]=useState(false);
  const [resetBusy,setResetBusy]=useState(false);
  const onlineCfg=useOnlineConfig(); // Tienda y agotados: solo Gerencia

  const handleGenerateCode=async()=>{
    setGenBusy(true);
    try {
      const r=await generateDeviceCode(user.name);
      if(r.ok) setGeneratedCode(r.code);
      else alert('Error: '+r.msg);
    } catch(e){ alert('Error: '+e.message); }
    setGenBusy(false);
  };

  const [mermaList,setMermaList]=useState([]);
  useEffect(()=>{
    const u1=store.collection('orders').orderBy('createdAt','desc').onSnapshot(s=>setOrders(s.docs.map(normDoc)));
    store.collection('clients').orderBy('points','desc').onSnapshot(s=>setClients(s.docs.map(normDoc)));
    const u2=store.collection('order_items').orderBy('addedAt','desc').onSnapshot(s=>setAllItems(s.docs.map(normDoc)));
    const u3=store.collection('daily_cuts').orderBy('cutAt','desc').onSnapshot(s=>setCuts(s.docs.map(normDoc)));
    const u4=store.collection('merma').onSnapshot(s=>setMermaList(s.docs.map(normDoc)));
    return()=>{u1();u2();u3();u4();};
  },[]);

  const lastCut = cuts[0]||null;
  const lastCutTime = lastCut ? tsD(lastCut.cutAt) : null;
  const mermaListFiltered = mermaList.filter(m=>isAfterCut(m.addedAt,lastCutTime));

  const [showingDate,setShowingDate]=useState('today'); // 'today' | 'all' | 'YYYY-MM-DD'
  const todayDateStr = new Date().toISOString().slice(0,10);

  const filterByDate = arr => {
    if(showingDate==='today') return arr.filter(x=>isToday(x.createdAt||x.addedAt));
    if(showingDate==='all') return arr;
    return arr.filter(x=>{
      const d=tsD(x.createdAt||x.addedAt);
      return d&&d.toISOString().slice(0,10)===showingDate;
    });
  };

  const filterSince = arr => {
    const dated = filterByDate(arr);
    if(!lastCutTime||showingDate!=='today') return dated;
    return dated.filter(x=>{ const d=tsD(x.createdAt||x.addedAt); return d&&d>=lastCutTime; });
  };

  const stats = useMemo(()=>{
    const fOrders = filterSince(orders);
    const fItems  = filterSince(allItems).filter(i=>i.status!=='cancelled');
    const closed  = fOrders.filter(o=>o.status==='closed');
    const open    = fOrders.filter(o=>o.status==='open'||o.status==='payment_pending');
    const revenue = closed.reduce((s,o)=>s+(o.total||0),0);
    const byWaiter={};
    fOrders.forEach(o=>{
      if(!byWaiter[o.waiterName]) byWaiter[o.waiterName]={name:o.waiterName,total:0,closed:0,revenue:0,pending:0};
      byWaiter[o.waiterName].total++;
      if(o.status==='closed'){byWaiter[o.waiterName].closed++;byWaiter[o.waiterName].revenue+=(o.total||0);}
      if(o.status==='open'||o.status==='payment_pending') byWaiter[o.waiterName].pending++;
    });
    const prodCount={};
    fItems.forEach(i=>{
      if(!prodCount[i.itemName]) prodCount[i.itemName]={name:i.itemName,count:0,revenue:0};
      prodCount[i.itemName].count++;
      prodCount[i.itemName].revenue+=(i.price||0);
    });
    const topProducts=Object.values(prodCount).sort((a,b)=>b.count-a.count).slice(0,10);
    const domicilioOrders=fOrders.filter(o=>o.saleType==='domicilio');
    const inTransit=domicilioOrders.filter(o=>o.deliveryStatus==='in_transit').length;
    const delivered=domicilioOrders.filter(o=>o.deliveryStatus==='delivered').length;
    const arrived=domicilioOrders.filter(o=>o.deliveryStatus==='arrived').length;
    const pendingPickup=domicilioOrders.filter(o=>!o.deliveryStatus||o.deliveryStatus==='pending').length;
    // Acumulado de costo de envío por repartidor
    const byRepartidor={};
    domicilioOrders.forEach(o=>{
      const rep=o.deliveryBy||'(sin asignar)';
      if(!byRepartidor[rep]) byRepartidor[rep]={name:rep,pedidos:0,entregados:0,deliveryCost:0};
      byRepartidor[rep].pedidos++;
      if(o.deliveryStatus==='delivered') byRepartidor[rep].entregados++;
      byRepartidor[rep].deliveryCost+=(o.deliveryCost||0);
    });
    return {fOrders,closed:closed.length,open:open.length,revenue,byWaiter:Object.values(byWaiter).sort((a,b)=>b.revenue-a.revenue),topProducts,itemsSold:fItems.length,domicilioOrders,inTransit,delivered,arrived,pendingPickup,byRepartidor:Object.values(byRepartidor).sort((a,b)=>b.deliveryCost-a.deliveryCost)};
  },[orders,allItems,lastCut]);

  // ── Historial enriquecido: combina cortes reales + días con operaciones sin corte ──
  // ── Historial: un registro por día con operaciones, con o sin corte ──
  // Usa el mismo criterio de fecha que el tab Pedidos: toISOString().slice(0,10) (UTC)
  const historialEntries = useMemo(()=>{
    // Extrae YYYY-MM-DD en UTC — mismo criterio que tab Pedidos
    const utcDs = d => d.toISOString().slice(0,10);

    // Cortes reales indexados por fecha UTC (el más reciente si hay varios en el día)
    const cutsByDate = {};
    cuts.forEach(c=>{
      const d=tsD(c.cutAt); if(!d) return;
      const ds=utcDs(d);
      if(!cutsByDate[ds]||d>tsD(cutsByDate[ds].cutAt))
        cutsByDate[ds]={...c,_type:'real',_ds:ds};
    });

    // Todos los pedidos de `orders` (idéntico a lo que ve el tab Pedidos) agrupados por fecha UTC
    const ordersByDate = {};
    orders.forEach(o=>{
      const d=tsD(o.createdAt); if(!d) return;
      const ds=utcDs(d);
      if(!ordersByDate[ds]) ordersByDate[ds]=[];
      ordersByDate[ds].push(o);
    });

    // Unión de fechas con actividad
    const allDates=new Set([...Object.keys(cutsByDate),...Object.keys(ordersByDate)]);

    const entries=[];
    allDates.forEach(ds=>{
      if(cutsByDate[ds]){
        // Corte real — se usa tal cual, pero enriquecemos con conteo live de ese día
        const dayOrders=ordersByDate[ds]||[];
        const closed=dayOrders.filter(o=>o.status==='closed');
        const revenue=closed.reduce((s,o)=>s+(o.total||0),0);
        const byWaiter={};
        dayOrders.forEach(o=>{
          if(!byWaiter[o.waiterName]) byWaiter[o.waiterName]={name:o.waiterName,total:0,closed:0,revenue:0};
          byWaiter[o.waiterName].total++;
          if(o.status==='closed'){byWaiter[o.waiterName].closed++;byWaiter[o.waiterName].revenue+=(o.total||0);}
        });
        const liveStats={
          totalOrders:dayOrders.length,
          closedOrders:closed.length,
          totalRevenue:revenue,
          itemsSold:(cutsByDate[ds].stats?.itemsSold??0),
          byWaiter:Object.values(byWaiter).sort((a,b)=>b.revenue-a.revenue),
        };
        entries.push({...cutsByDate[ds], stats:liveStats});
      } else {
        // Día sin corte — calcular stats directo de los pedidos
        const dayOrders=ordersByDate[ds]||[];
        const closed=dayOrders.filter(o=>o.status==='closed');
        const revenue=closed.reduce((s,o)=>s+(o.total||0),0);
        const byWaiter={};
        dayOrders.forEach(o=>{
          if(!byWaiter[o.waiterName]) byWaiter[o.waiterName]={name:o.waiterName,total:0,closed:0,revenue:0};
          byWaiter[o.waiterName].total++;
          if(o.status==='closed'){byWaiter[o.waiterName].closed++;byWaiter[o.waiterName].revenue+=(o.total||0);}
        });
        entries.push({
          _type:'virtual',
          _ds:ds,
          stats:{
            totalOrders:dayOrders.length,
            closedOrders:closed.length,
            totalRevenue:revenue,
            byWaiter:Object.values(byWaiter).sort((a,b)=>b.revenue-a.revenue),
          }
        });
      }
    });

    return entries.sort((a,b)=>(b._ds>a._ds?1:-1));
  },[cuts,orders]);

  const doCut=async()=>{
    setCutBusy(true);
    try {
      await store.collection('daily_cuts').add({
        cutAt:FBts(),cutBy:user.name,
        stats:{
          totalOrders:stats.fOrders.length,totalRevenue:stats.revenue,
          closedOrders:stats.closed,itemsSold:stats.itemsSold,
          byWaiter:stats.byWaiter,topProducts:stats.topProducts,
        }
      });
      setShowCutConfirm(false);
    } catch(e){alert('Error: '+e.message);}
    setCutBusy(false);
  };

  // ── Refs para evitar closures estancados en el setTimeout ──
  const cutsRef  = useRef(cuts);
  const statsRef = useRef(stats);
  useEffect(()=>{ cutsRef.current  = cuts;  },[cuts]);
  useEffect(()=>{ statsRef.current = stats; },[stats]);

  // ── Auto-corte a las 4:00 PM hora Ciudad de México ──────────────────────────
  // Mejoras vs. versión anterior:
  //   1. setTimeout preciso en lugar de setInterval con check de minuto exacto.
  //   2. Comparación de fecha en timezone Mexico_City (no UTC ni local del browser).
  //   3. Lógica "catch-up": si la app abre después de las 4 PM y no hubo corte hoy,
  //      ejecuta el corte de inmediato.
  //   4. Lock en localStorage para evitar doble corte entre pestañas/dispositivos.
  useEffect(()=>{
    let timer = null;

    // Devuelve la fecha YYYY-MM-DD en zona horaria Mexico City para un Date dado
    const mxDateStr = (d) =>
      d.toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'}); // 'YYYY-MM-DD'

    // ¿Ya se hizo corte hoy (según Mexico City)?
    const alreadyCutToday = () => {
      const todayMx = mxDateStr(new Date());
      return cutsRef.current.some(cut => {
        const cd = tsD(cut.cutAt);
        return cd && mxDateStr(cd) === todayMx;
      });
    };

    // Ejecuta el corte automático con lock anti-duplicado por pestaña
    const runAutoCut = async () => {
      const lockKey = 'xocotl_autocut_lock';
      const lockVal = localStorage.getItem(lockKey);
      const todayMx = mxDateStr(new Date());
      if(lockVal === todayMx) return;           // esta pestaña ya lo hizo hoy
      if(alreadyCutToday()) return;             // ya hay un corte en Firestore/local
      localStorage.setItem(lockKey, todayMx);  // adquirir lock
      try{
        console.log('[Xocoxtly] Auto-corte 4PM ejecutado');
        const s = statsRef.current;
        await store.collection('daily_cuts').add({
          cutAt:FBts(), cutBy:'Sistema (automático 4 PM)',
          stats:{
            totalOrders:s.fOrders.length, totalRevenue:s.revenue,
            closedOrders:s.closed, itemsSold:s.itemsSold,
            byWaiter:s.byWaiter, topProducts:s.topProducts,
          }
        });
      }catch(e){
        localStorage.removeItem(lockKey); // liberar lock si falla
        console.error('[Xocoxtly] Auto-cut error:',e);
      }
    };

    // Calcula los ms hasta la próxima 4:00:00 PM Mexico City
    const msUntilNext4PM = () => {
      const now = new Date();
      // Representación de la hora actual en Mexico City
      const mxStr = now.toLocaleString('en-US',{timeZone:'America/Mexico_City',
        year:'numeric',month:'2-digit',day:'2-digit',
        hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
      // Parsear: "MM/DD/YYYY, HH:mm:ss"
      const [datePart,timePart] = mxStr.split(', ');
      const [mon,day,yr] = datePart.split('/');
      const [hh,mm,ss] = timePart.split(':');
      const mxNow = new Date(`${yr}-${mon}-${day}T${hh}:${mm}:${ss}`);

      const mx4PM = new Date(mxNow);
      mx4PM.setHours(16,0,0,0);
      if(mxNow >= mx4PM) mx4PM.setDate(mx4PM.getDate()+1); // ya pasó → mañana

      // Convertir diferencia de milisegundos (mxNow y mx4PM son "falsas" fechas locales
      // con la misma diferencia relativa que las reales)
      return mx4PM - mxNow; // ms hasta las 4PM MX
    };

    // Programar el próximo corte automático
    const scheduleNext = () => {
      const ms = msUntilNext4PM();
      console.log(`[Xocoxtly] Próximo auto-corte en ${Math.round(ms/60000)} min`);
      timer = setTimeout(async ()=>{
        await runAutoCut();
        scheduleNext(); // volver a programar para el día siguiente
      }, ms);
    };

    // ── Catch-up: si ya son después de las 4PM y no hubo corte hoy, hacerlo ya ──
    const catchUp = async () => {
      const now = new Date();
      const mxStr = now.toLocaleString('en-US',{timeZone:'America/Mexico_City',
        hour:'2-digit',minute:'2-digit',hour12:false});
      const [hh] = mxStr.split(':');
      if(parseInt(hh,10) >= 16 && !alreadyCutToday()){
        console.log('[Xocoxtly] Catch-up: corte pendiente de las 4PM detectado');
        await runAutoCut();
      }
    };

    catchUp();
    scheduleNext();
    return ()=>{ if(timer) clearTimeout(timer); };
  },[]);  // eslint-disable-line react-hooks/exhaustive-deps — usa refs para cuts/stats

  const doRedeem=async()=>{
    if(!selClient||!redeemProduct.trim()||!redeemPrice||redeemBusy) return;
    const price=parseFloat(redeemPrice)||0;
    const cost=redeemPoints(price);
    if((selClient.points||0)<cost){ alert(`Puntos insuficientes. Necesita ${cost} pts, tiene ${selClient.points||0}.`); return; }
    setRedeemBusy(true);
    try{
      await store.collection('clients').doc(selClient.id).update({
        points:(selClient.points||0)-cost, updatedAt:FBts(),
      });
      await store.collection('point_transactions').add({
        clientId:selClient.id,clientName:selClient.name,type:'redeem',
        points:-cost,productName:redeemProduct.trim(),productPrice:price,
        createdAt:FBts(),createdBy:user.name,
      });
      setSelClient(prev=>({...prev,points:(prev.points||0)-cost}));
      setRedeemProduct('');setRedeemPrice('');
      alert(`Canje exitoso. Se descontaron ${cost} puntos de ${selClient.name}.`);
    }catch(e){alert('Error: '+e.message);}
    setRedeemBusy(false);
  };

  const doResetPoints=async()=>{
    setResetBusy(true);
    try{
      const snap=await store.collection('clients').get();
      await Promise.all(snap.docs.map(d=>store.collection('clients').doc(d.id).update({points:0,updatedAt:FBts()})));
      await store.collection('point_transactions').add({
        type:'reset',createdAt:FBts(),createdBy:user.name,note:'Reinicio anual diciembre',
      });
      setShowResetConfirm(false);
      alert('Puntos reiniciados correctamente.');
    }catch(e){alert('Error: '+e.message);}
    setResetBusy(false);
  };

  // Auto-reset in December (day 31 at midnight Mexico City)
  useEffect(()=>{
    const checkAutoReset=async()=>{
      try{
        const mxNow=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Mexico_City'}));
        if(mxNow.getMonth()!==11||mxNow.getDate()!==31) return; // only Dec 31
        if(mxNow.getHours()!==0||mxNow.getMinutes()!==0) return; // only at midnight
        const today=new Date(mxNow); today.setHours(0,0,0,0);
        const alreadyReset=await store.collection('point_transactions')
          .where('type','==','reset').get()
          .then(s=>s.docs.some(d=>{const dt=tsD(d.data().createdAt);return dt&&dt>=today;}));
        if(alreadyReset) return;
        await doResetPoints();
      }catch(e){console.error('Auto-reset error:',e);}
    };
    checkAutoReset();
    const t=setInterval(checkAutoReset,60000);
    return()=>clearInterval(t);
  },[]);

  const Stat=({icon,label,value,color=C.green,sub})=>(
    <div style={{background:C.card,border:`1.5px solid ${C.border}`,borderRadius:14,padding:'1rem 1.25rem',flex:1,minWidth:140}}>
      <div style={{fontSize:22,marginBottom:4}}>{icon}</div>
      <div style={{fontSize:26,fontWeight:900,color,lineHeight:1}}>{value}</div>
      <div style={{color:C.muted,fontSize:13,marginTop:4,fontWeight:600}}>{label}</div>
      {sub&&<div style={{color:'#b0ada5',fontSize:11,marginTop:2}}>{sub}</div>}
    </div>
  );

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} onSwitchRole={onSwitchRole} title="Gerencia"
        right={<div style={{display:'flex',gap:8}}><button onClick={()=>setShowCodeGen(true)} style={{padding:'7px 11px',background:'rgba(255,255,255,.12)',color:'#fff',borderRadius:9,fontSize:12,minHeight:40,fontWeight:700}}>📱 Activar</button><button onClick={()=>setShowCutConfirm(true)} style={{padding:'7px 12px',background:'#7c3aed',color:'#fff',borderRadius:9,fontSize:12,minHeight:40}}>✂️ Corte</button></div>}/>
      <ModeBanner/>

      {/* Tabs */}
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,display:'flex',flexShrink:0}}>
        {[['dashboard','📊 Dashboard'],['pedidos','🍽️ Pedidos'],['historial','📋 Historial'],['fidelizacion','⭐ Clientes'],['tienda','🏪 Tienda']].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)}
            style={{flex:1,padding:'13px 8px',background:'none',color:tab===k?C.green:C.muted,borderBottom:`2.5px solid ${tab===k?C.green:'transparent'}`,borderRadius:0,fontSize:14,minHeight:50,fontWeight:tab===k?700:500}}>
            {l}
          </button>
        ))}
      </div>

      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:14,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {tab==='tienda'&&(USE_FB?<OnlineStorePanel cfg={onlineCfg}/>:<p style={{color:C.muted,textAlign:'center',padding:'3rem 1rem'}}>La tienda en línea solo funciona con Firebase.</p>)}
        {tab!=='tienda'&&(<>
        {/* Date selector */}
        <div style={{display:'flex',gap:7,marginBottom:12,flexWrap:'wrap',alignItems:'center'}}>
          {[{k:'today',l:'Hoy'},{k:'all',l:'Todo'}].map(({k,l})=>(
            <button key={k} onClick={()=>setShowingDate(k)}
              style={{padding:'7px 14px',borderRadius:20,background:showingDate===k?C.green:'#eeecea',color:showingDate===k?'#fff':C.muted,fontSize:13,fontWeight:600,border:'none',minHeight:36}}>
              {l}
            </button>
          ))}
          <input type="date" value={showingDate!=='today'&&showingDate!=='all'?showingDate:''} max={todayDateStr}
            onChange={e=>e.target.value?setShowingDate(e.target.value):setShowingDate('today')}
            style={{fontSize:13,minHeight:36,padding:'6px 10px',flex:1,minWidth:140}}/>
        </div>
        {(()=>{
        // ── Cálculo timezone-safe usando en-CA para YYYY-MM-DD ──
        const now = new Date();
        const todayMxStr = now.toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'});
        const cutDoneToday = cuts.some(cut=>{
          const d=tsD(cut.cutAt);
          return d && d.toLocaleDateString('en-CA',{timeZone:'America/Mexico_City'})===todayMxStr;
        });
        // Hora actual en Mexico City (sólo para calcular minutos hasta 4PM)
        const nowMxParts = now.toLocaleString('en-US',{timeZone:'America/Mexico_City',
          hour:'2-digit',minute:'2-digit',hour12:false}).split(':');
        const h=parseInt(nowMxParts[0],10), m=parseInt(nowMxParts[1],10);
        const minutesTo4PM=(16-h)*60-m;
        const approaching=minutesTo4PM>0&&minutesTo4PM<=30&&!cutDoneToday;
        const justPast = minutesTo4PM<=0 && minutesTo4PM>-5 && !cutDoneToday;
        return (approaching||justPast)?(
          <div style={{background:'#fffbeb',border:'1px solid #fde68a',borderRadius:10,padding:'10px 14px',marginBottom:10,display:'flex',alignItems:'center',gap:8}}>
            <span style={{fontSize:18}}>⏰</span>
            <span style={{color:'#92400e',fontSize:13,fontWeight:600}}>
              {approaching
                ? `Auto-corte automático en ${minutesTo4PM} min (4:00 PM). Puedes adelantarlo con ✂️ Corte.`
                : 'Ejecutando auto-corte de las 4:00 PM…'}
            </span>
          </div>
        ):null;
      })()}
      {showingDate==='today'&&lastCutTime&&(
          <div style={{background:C.amberL,border:`1px solid ${C.amberM}`,borderRadius:10,padding:'8px 14px',marginBottom:12,fontSize:13,color:'#7a4a00'}}>
            📊 Datos desde el último corte: <strong>{fmtDt(lastCut.cutAt)}</strong>
          </div>
        )}
        {showingDate!=='today'&&(
          <div style={{background:C.blueL,border:`1px solid ${C.blue}20`,borderRadius:10,padding:'8px 14px',marginBottom:12,fontSize:13,color:C.blue}}>
            📅 Mostrando: {showingDate==='all'?'todos los registros':showingDate}
          </div>
        )}
        </>)}

        {tab==='dashboard'&&(
          <div>
            <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:16}}>
              <Stat icon="🍽️" label="Pedidos totales" value={stats.fOrders.length} color={C.blue}/>
              <Stat icon="✅" label="Pedidos cerrados" value={stats.closed} color={C.green}/>
            </div>
            <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
              <Stat icon="⏳" label="Pedidos activos" value={stats.open} color={C.amber}/>
              <Stat icon="💰" label="Ingresos totales" value={$f(stats.revenue)} color={C.green} sub="solo pedidos cerrados"/>
            </div>
            <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:24}}>
              <Stat icon="🍴" label="Productos vendidos" value={stats.itemsSold} color={C.teal}/>
            </div>

            {/* By waiter */}
            <h3 style={{fontSize:15,fontWeight:700,color:C.text,marginBottom:10}}>Desempeño por asesor/a</h3>
            {stats.byWaiter.length===0
              ? <p style={{color:C.muted,fontSize:14,marginBottom:20}}>Sin datos aún</p>
              : stats.byWaiter.map(w=>(
                <div key={w.name} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:'12px 15px',marginBottom:8,display:'flex',alignItems:'center',gap:12}}>
                  <div style={{width:42,height:42,borderRadius:21,background:C.greenL,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,flexShrink:0}}>🧑‍🍽️</div>
                  <div style={{flex:1}}>
                    <p style={{fontWeight:700,fontSize:15}}>{w.name}</p>
                    <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:3}}>
                      <span style={{color:C.muted,fontSize:13}}>{w.total} pedidos</span>
                      <span style={{color:C.green,fontSize:13}}>✅ {w.closed} cerrados</span>
                      {w.pending>0&&<span style={{color:C.amber,fontSize:13}}>⏳ {w.pending} activos</span>}
                    </div>
                  </div>
                  <span style={{color:C.green,fontWeight:900,fontSize:16,flexShrink:0}}>{$f(w.revenue)}</span>
                </div>
              ))
            }

            {/* Costo de envío por repartidor */}
            {stats.byRepartidor&&stats.byRepartidor.length>0&&(
              <div style={{marginBottom:20}}>
                <h3 style={{fontSize:15,fontWeight:700,color:C.text,marginBottom:10}}>🛵 Costo de envío por repartidor</h3>
                <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:'hidden',marginBottom:8}}>
                  {/* Header */}
                  <div style={{display:'grid',gridTemplateColumns:'1fr auto auto auto',gap:0,background:C.grayL,padding:'8px 14px',borderBottom:`1px solid ${C.border}`}}>
                    <span style={{fontSize:11,fontWeight:700,color:C.muted,letterSpacing:.5}}>REPARTIDOR</span>
                    <span style={{fontSize:11,fontWeight:700,color:C.muted,textAlign:'right',minWidth:60}}>PEDIDOS</span>
                    <span style={{fontSize:11,fontWeight:700,color:C.muted,textAlign:'right',minWidth:72}}>ENTREGADOS</span>
                    <span style={{fontSize:11,fontWeight:700,color:C.muted,textAlign:'right',minWidth:80}}>ENVÍOS</span>
                  </div>
                  {stats.byRepartidor.map((r,i)=>(
                    <div key={r.name} style={{display:'grid',gridTemplateColumns:'1fr auto auto auto',gap:0,padding:'11px 14px',borderBottom:i<stats.byRepartidor.length-1?`1px solid ${C.border}`:'none',alignItems:'center'}}>
                      <div style={{display:'flex',alignItems:'center',gap:8}}>
                        <span style={{fontSize:18}}>🛵</span>
                        <span style={{fontWeight:700,fontSize:14,color:C.text}}>{r.name}</span>
                      </div>
                      <span style={{fontSize:13,color:C.muted,textAlign:'right',minWidth:60}}>{r.pedidos}</span>
                      <span style={{fontSize:13,color:C.green,fontWeight:600,textAlign:'right',minWidth:72}}>{r.entregados} ✓</span>
                      <span style={{fontSize:15,fontWeight:900,color:C.blue,textAlign:'right',minWidth:80}}>{$f(r.deliveryCost)}</span>
                    </div>
                  ))}
                  {/* Total row */}
                  <div style={{display:'grid',gridTemplateColumns:'1fr auto auto auto',gap:0,padding:'10px 14px',background:C.blueL,borderTop:`1.5px solid ${C.blue}30`,alignItems:'center'}}>
                    <span style={{fontWeight:700,fontSize:13,color:C.blue}}>Total acumulado</span>
                    <span style={{minWidth:60}}/>
                    <span style={{minWidth:72}}/>
                    <span style={{fontSize:16,fontWeight:900,color:C.blue,textAlign:'right',minWidth:80}}>
                      {$f(stats.byRepartidor.reduce((s,r)=>s+r.deliveryCost,0))}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Merma del día */}
          {mermaListFiltered.length>0&&(
            <div style={{background:C.card,border:'1px solid #ede9fe',borderRadius:14,padding:'1rem',marginBottom:14}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                <h3 style={{fontSize:14,fontWeight:800,color:'#7c3aed'}}>🗑 Merma del día</h3>
                <span style={{color:'#7c3aed',fontWeight:800,fontSize:16}}>{$f(mermaListFiltered.reduce((s,m)=>s+(m.price||0),0))}</span>
              </div>
              {mermaListFiltered.map(m=>(
                <div key={m.id} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f3f0ff',fontSize:13}}>
                  <div>
                    <span style={{fontWeight:600,color:C.text}}>{m.itemName}</span>
                    <span style={{color:C.muted,fontSize:11,marginLeft:8}}>{m.displayLabel} · {fmtT(m.addedAt)}</span>
                  </div>
                  <span style={{color:'#7c3aed',fontWeight:700,flexShrink:0,marginLeft:10}}>{$f(m.price)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Domicilios en tiempo real */}
            {stats.domicilioOrders&&stats.domicilioOrders.length>0&&(
              <div style={{marginBottom:20}}>
                <h3 style={{fontSize:15,fontWeight:700,color:C.text,marginBottom:10}}>Domicilios</h3>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:12}}>
                  {[['🛵','En camino',stats.inTransit,C.blue],['📍','En domicilio',stats.arrived,C.amber],['✅','Entregados',stats.delivered,C.green]].map(([e,l,v,col])=>(
                    <div key={l} style={{background:C.card,border:`1.5px solid ${C.border}`,borderRadius:12,padding:'10px 14px',flex:1,minWidth:100,textAlign:'center'}}>
                      <div style={{fontSize:20,marginBottom:2}}>{e}</div>
                      <div style={{fontSize:22,fontWeight:900,color:col,lineHeight:1}}>{v}</div>
                      <div style={{color:C.muted,fontSize:11,marginTop:3}}>{l}</div>
                    </div>
                  ))}
                </div>
                {stats.inTransit>0&&stats.domicilioOrders.filter(o=>o.deliveryStatus==='in_transit').map(o=>(
                  <div key={o.id} style={{background:C.blueL,border:`1px solid #bfdbfe`,borderRadius:10,padding:'10px 14px',marginBottom:7,display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                    <div>
                      <p style={{fontWeight:700,fontSize:14,color:C.blue}}>{o.displayLabel||'Dom.'}{o.orderNumber&&` #${o.orderNumber}`}</p>
                      {o.clientName&&<p style={{color:'#1d4ed8',fontSize:12,marginTop:2}}>👤 {o.clientName}</p>}
                      {o.clientAddress&&<p style={{color:'#3b82f6',fontSize:12,marginTop:1}}>📍 {o.clientAddress}</p>}
                      {o.deliveryBy&&<p style={{color:C.blue,fontSize:11,marginTop:3}}>🛵 {o.deliveryBy} · salida {fmtT(o.deliveryStartedAt)}</p>}
                      <NotaPedido orden={o} size="compact"/>
                    </div>
                    <span style={{color:C.green,fontWeight:800,fontSize:14,flexShrink:0,marginLeft:10}}>{o.total>0?$f(orderGrandTotal(o)):'—'}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Top products */}
            {stats.topProducts.length>0&&(
              <>
                <h3 style={{fontSize:15,fontWeight:700,color:C.text,margin:'20px 0 10px'}}>Productos más vendidos</h3>
                {stats.topProducts.map((p,i)=>(
                  <div key={p.name} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 14px',background:C.card,border:`1px solid ${C.border}`,borderRadius:11,marginBottom:7}}>
                    <span style={{width:28,height:28,borderRadius:14,background:i<3?C.greenL:C.grayL,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:800,color:i<3?C.green:C.muted,flexShrink:0}}>{i+1}</span>
                    <p style={{flex:1,fontSize:13,fontWeight:600,lineHeight:1.4}}>{p.name}</p>
                    <div style={{textAlign:'right',flexShrink:0}}>
                      <p style={{fontSize:14,fontWeight:700,color:C.teal}}>{p.count}x</p>
                      <p style={{fontSize:12,color:C.muted}}>{$f(p.revenue)}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {tab==='pedidos'&&(
          <div>
            {/* Date filter */}
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:'12px 14px',marginBottom:14}}>
              <p style={{fontSize:13,fontWeight:700,color:C.muted,marginBottom:10}}>FILTRAR POR FECHA</p>
              <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
                <div style={{flex:1,minWidth:130}}>
                  <label style={{fontSize:11,color:C.muted,display:'block',marginBottom:4}}>DESDE</label>
                  <input type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)} style={{fontSize:14}}/>
                </div>
                <div style={{flex:1,minWidth:130}}>
                  <label style={{fontSize:11,color:C.muted,display:'block',marginBottom:4}}>HASTA</label>
                  <input type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)} style={{fontSize:14}}/>
                </div>
                {(dateFrom||dateTo)&&(
                  <button onClick={()=>{setDateFrom('');setDateTo('');}} style={{padding:'10px 14px',background:C.grayL,color:C.muted,borderRadius:9,fontSize:13,alignSelf:'flex-end',minHeight:48}}>
                    ✕ Limpiar
                  </button>
                )}
              </div>
            </div>
            {(()=>{
              const filtered=orders.filter(o=>{
                if(!dateFrom&&!dateTo) return true;
                const d=tsD(o.createdAt);
                if(!d) return false;
                const ds=d.toISOString().slice(0,10);
                if(dateFrom&&ds<dateFrom) return false;
                if(dateTo&&ds>dateTo) return false;
                return true;
              });
              const filtRevenue=filtered.filter(o=>o.status==='closed').reduce((s,o)=>s+(o.total||0),0);
              return (<>
                {(dateFrom||dateTo)&&(
                  <div style={{display:'flex',gap:10,marginBottom:12,flexWrap:'wrap'}}>
                    <div style={{background:C.greenL,borderRadius:10,padding:'8px 14px',fontSize:13}}>
                      <span style={{color:C.muted}}>Pedidos: </span><strong style={{color:C.green}}>{filtered.length}</strong>
                    </div>
                    <div style={{background:C.greenL,borderRadius:10,padding:'8px 14px',fontSize:13}}>
                      <span style={{color:C.muted}}>Ingresos: </span><strong style={{color:C.green}}>{$f(filtRevenue)}</strong>
                    </div>
                  </div>
                )}
                {filtered.length===0
                  ? <div style={{textAlign:'center',padding:'3rem',color:C.muted,fontSize:16}}>Sin pedidos en ese rango</div>
                  : filtered.map(o=>{
                    const s=SORD[o.status]||SORD.open;
                    return (
                      <div key={o.id} style={{background:C.card,border:`1.5px solid ${C.border}`,borderRadius:12,padding:'12px 15px',marginBottom:8}}>
                        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                          <div>
                            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4,flexWrap:'wrap'}}>
                              <span style={{fontSize:16,fontWeight:800}}>{o.displayLabel||`Mesa ${o.tableNumber}`}</span>
                              {o.orderNumber&&<span style={{fontSize:12,color:'#b0ada5',fontWeight:600}}>#{o.orderNumber}</span>}
                              <Badge txt={s.icon+' '+s.txt} color={s.color} bg={s.color+'18'}/>
                              {o.saleType==='domicilio'&&<Badge txt="🛵" color={C.blue} bg={C.blueL}/>}
                              {o.saleType==='mostrador'&&<Badge txt="🏪" color={C.teal} bg={C.tealL}/>}
                              {o.paymentMethod&&<Badge txt={payLabelE(o.paymentMethod)} color={C.purple} bg={C.purpleL}/>}
                              {o.status==='closed'&&<Badge txt="✓ Pagado" color={C.green} bg={C.greenL}/>}
                            </div>
                            <div style={{color:C.muted,fontSize:13}}>🧑‍🍽️ {o.waiterName} · {fmtDt(o.createdAt)}</div>
                            {o.clientName&&<div style={{color:C.muted,fontSize:12,marginTop:2}}>👤 {o.clientName}{o.clientAddress&&` · 📍 ${o.clientAddress}`}</div>}
                            {o.closedAt&&<div style={{color:C.muted,fontSize:12,marginTop:2}}>Cierre: {fmtDt(o.closedAt)}</div>}
                            <NotaPedido orden={o} size="compact"/>
                            {o.saleType==='domicilio'&&o.deliveryStatus&&(()=>{const ds=SDELIVERY[o.deliveryStatus]||SDELIVERY.pending;return <div style={{marginTop:4}}><Badge txt={'🛵 '+ds.txt} color={ds.tc} bg={ds.bg}/>{o.deliveryBy&&<span style={{color:C.muted,fontSize:11,marginLeft:6}}>{o.deliveryBy}</span>}</div>;})()}
                            <div style={{display:'flex',gap:6,marginTop:6,flexWrap:'wrap',padding:'6px 10px',background:o.status==='closed'?C.greenL:'#fffbeb',borderRadius:8,alignItems:'center'}}>
                              {(o.status==='closed'||o.prepaid)?<><Badge txt={o.status==='closed'?'✓ Pagado':'✓ Pagado en línea · por entregar'} color={C.green} bg={'#c6f6d5'}/>{o.paymentMethod&&<Badge txt={payLabelE(o.paymentMethod)} color={C.purple} bg={C.purpleL}/>}</>:o.status==='cancelled'?<Badge txt="✕ Cancelado" color='#dc2626' bg='#fef2f2'/>:<Badge txt="⏳ Sin cobrar" color={C.amber} bg={C.amberL}/>}
                            </div>
                          </div>
                          <div style={{textAlign:'right'}}>
                            {o.total>0&&<p style={{color:C.green,fontWeight:800,fontSize:16}}>{$f(orderGrandTotal(o))}</p>}
                            {o.status==='closed'&&<div style={{display:'flex',gap:4,marginTop:4}}><button onClick={()=>genPDF(o)} style={{padding:'6px 10px',background:C.greenL,color:C.green,fontSize:12,borderRadius:7,fontWeight:700,minHeight:36}}>📄 PDF</button><button onClick={()=>genTicket(o)} style={{padding:'6px 10px',background:'#ede9fe',color:'#5b21b6',fontSize:12,borderRadius:7,fontWeight:700,minHeight:36}}>🧾 Ticket</button></div>}
                          </div>
                        </div>
                      </div>
                    );
                  })
                }
              </>);
            })()}
          </div>
        )}

        {tab==='fidelizacion'&&(
          <div>
            {/* Header */}
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
              <div>
                <h3 style={{fontSize:16,fontWeight:800,color:C.text}}>⭐ Programa de Fidelización</h3>
                <p style={{color:C.muted,fontSize:12,marginTop:2}}>Puntos acumulan de enero a diciembre</p>
              </div>
              <button onClick={()=>setShowResetConfirm(true)}
                style={{padding:'8px 12px',background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:9,fontSize:12,fontWeight:700}}>
                🔄 Reiniciar puntos
              </button>
            </div>

            {/* Puntos scale reference */}
            <div style={{background:'#fffbeb',border:'1px solid #fde68a',borderRadius:10,padding:'10px 14px',marginBottom:14}}>
              <p style={{fontSize:12,fontWeight:700,color:'#92400e',marginBottom:6}}>Tabla de puntos (Propuesta B)</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:4,fontSize:11,color:'#78350f'}}>
                <span>≤$40 → gana 1 pt / canje 60 pts</span>
                <span>$41–$70 → gana 2 pts / canje 120 pts</span>
                <span>$71–$100 → gana 3 pts / canje 180 pts</span>
                <span>&gt;$100 → gana 4 pts / canje 280 pts</span>
              </div>
            </div>

            {/* Client list */}
            {clients.length===0?(
              <div style={{textAlign:'center',padding:'3rem',color:C.muted}}>
                <div style={{fontSize:40,marginBottom:10}}>⭐</div>
                <p style={{fontSize:15,fontWeight:600}}>Sin clientes registrados aún</p>
                <p style={{fontSize:13,marginTop:4}}>Los clientes aparecen al cerrar pedidos con nombre</p>
              </div>
            ):(
              <div style={{display:'grid',gap:8,marginBottom:20}}>
                {clients.map(cl=>(
                  <div key={cl.id} style={{background:C.card,border:`1.5px solid ${selClient?.id===cl.id?'#f59e0b':C.border}`,borderRadius:12,padding:'12px 14px',cursor:'pointer'}}
                    onClick={()=>setSelClient(selClient?.id===cl.id?null:cl)}>
                    <div style={{display:'flex',alignItems:'center',gap:10}}>
                      <div style={{width:42,height:42,borderRadius:21,background:'#fef3c7',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>👤</div>
                      <div style={{flex:1}}>
                        <p style={{fontWeight:700,fontSize:15,color:C.text}}>{cl.name}</p>
                        {cl.appId&&<p style={{fontFamily:'ui-monospace,Menlo,Consolas,monospace',fontSize:12,color:C.muted,marginTop:2}}>📱 App · 🆔 {fmtAppId(cl.appId)}{cl.phone?` · 📞 ${cl.phone}`:''}</p>}
                        <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:3}}>
                          <span style={{color:C.muted,fontSize:12}}>{cl.totalOrders||0} visitas</span>
                          <span style={{color:C.green,fontSize:12}}>${(cl.totalSpent||0).toFixed(0)} consumido</span>
                        </div>
                      </div>
                      <div style={{textAlign:'right',flexShrink:0}}>
                        <p style={{fontSize:20,fontWeight:900,color:'#d97706'}}>{cl.points||0}</p>
                        <p style={{fontSize:10,color:C.muted}}>puntos</p>
                      </div>
                    </div>

                    {/* Expanded: redeem panel */}
                    {selClient?.id===cl.id&&(
                      <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.border}`}} onClick={e=>e.stopPropagation()}>
                        <p style={{fontSize:13,fontWeight:700,color:'#92400e',marginBottom:8}}>💰 Registrar canje</p>
                        <input value={redeemProduct} onChange={e=>setRedeemProduct(e.target.value)}
                          placeholder="Nombre del producto a canjear"
                          style={{width:'100%',marginBottom:8,fontSize:13}}/>
                        <input type="number" value={redeemPrice} onChange={e=>setRedeemPrice(e.target.value)}
                          placeholder="Precio del producto ($)"
                          style={{width:'100%',marginBottom:8,fontSize:13}} min="1" step="5"/>
                        {redeemPrice&&(
                          <div style={{background:'#fffbeb',borderRadius:8,padding:'8px 12px',marginBottom:8,fontSize:12,color:'#92400e'}}>
                            Costo del canje: <strong>{redeemPoints(parseFloat(redeemPrice)||0)} puntos</strong>
                            {' · '}Disponibles: <strong>{cl.points||0} puntos</strong>
                            {(cl.points||0)<redeemPoints(parseFloat(redeemPrice)||0)&&(
                              <span style={{color:'#dc2626',fontWeight:700}}> — Insuficientes</span>
                            )}
                          </div>
                        )}
                        <div style={{display:'flex',gap:8}}>
                          <button onClick={()=>{setSelClient(null);setRedeemProduct('');setRedeemPrice('');}}
                            style={{flex:.4,padding:'10px',background:C.grayL,color:C.muted,borderRadius:9,fontSize:13}}>Cancelar</button>
                          <button onClick={doRedeem} disabled={redeemBusy||!redeemProduct.trim()||!redeemPrice||(cl.points||0)<redeemPoints(parseFloat(redeemPrice)||0)}
                            style={{flex:1,padding:'10px',background:'#f59e0b',color:'#fff',borderRadius:9,fontWeight:700,fontSize:13,opacity:(redeemBusy||!redeemProduct.trim()||!redeemPrice)?.5:1}}>
                            {redeemBusy?'Procesando…':'✓ Confirmar canje'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Reset confirm modal */}
            {showResetConfirm&&(
              <ConfirmModal
                msg={`¿Reiniciar los puntos de TODOS los clientes?\n\nEsta acción no se puede deshacer. Se recomienda hacerla en diciembre al cierre del año.`}
                onConfirm={doResetPoints} onCancel={()=>setShowResetConfirm(false)}
                confirmLabel={resetBusy?'Reiniciando…':'🔄 Sí, reiniciar puntos'} confirmColor='#dc2626'/>
            )}
          </div>
        )}

        {tab==='historial'&&(
          <div>
            <p style={{color:C.muted,fontSize:14,marginBottom:16}}>
              Historial de jornadas — incluye días con operaciones aunque no se haya registrado corte.
            </p>
            {historialEntries.length===0
              ? <div style={{textAlign:'center',padding:'3rem',color:C.muted,fontSize:16}}>
                  <div style={{fontSize:48,marginBottom:12}}>📋</div>
                  <p>No hay operaciones ni cortes registrados todavía</p>
                </div>
              : historialEntries.map((entry,idx)=>{
                  const isReal    = entry._type==='real';
                  // Para entradas virtuales: mediodía UTC garantiza que la fecha mostrada
                  // coincida siempre con _ds sin importar el timezone del browser
                  const dateLabel = isReal ? fmtDate(entry.cutAt) : (()=>{
                    const d=new Date(entry._ds+'T12:00:00Z');
                    return d.toLocaleDateString('es-MX',{weekday:'short',day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});
                  })();
                  const st = entry.stats||{};
                  const borderColor = isReal ? C.green : C.amber;
                  const bgHeader    = isReal ? C.greenL : C.amberL;
                  return (
                    <div key={entry.id||entry._ds} className="fu"
                      style={{background:C.card,border:`1.5px solid ${borderColor}40`,borderRadius:14,padding:'1.25rem',marginBottom:12,overflow:'hidden'}}>
                      {/* Header de color según tipo */}
                      <div style={{background:bgHeader,margin:'-1.25rem -1.25rem 12px -1.25rem',padding:'10px 14px',
                        display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:`1px solid ${borderColor}30`}}>
                        <div>
                          <p style={{fontWeight:700,fontSize:15,color:C.text}}>{dateLabel}</p>
                          <p style={{color:isReal?C.green:C.amber,fontSize:12,marginTop:2,fontWeight:600}}>
                            {isReal
                              ? `✂️ Corte · ${entry.cutBy} · ${fmtT(entry.cutAt)}`
                              : '📅 Sin corte registrado — estadísticas del día'}
                          </p>
                        </div>
                        <div style={{display:'flex',gap:6,flexWrap:'wrap',justifyContent:'flex-end'}}>
                          {idx===0&&isReal&&<Badge txt="Último corte" color={C.green} bg={C.greenL}/>}
                          {!isReal&&<Badge txt="Sin corte" color={C.amber} bg={C.amberL}/>}
                        </div>
                      </div>
                      {/* Stats grid */}
                      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:st?.byWaiter?.length>0?12:0}}>
                        {[['🍽️',st.totalOrders??'-','Pedidos'],
                          ['✅',st.closedOrders??'-','Cerrados'],
                          ['💰',$f(st.totalRevenue??0),'Ingresos']].map(([e,v,l])=>(
                          <div key={l} style={{background:C.grayL,borderRadius:10,padding:'10px',textAlign:'center'}}>
                            <div style={{fontSize:18}}>{e}</div>
                            <div style={{fontWeight:800,fontSize:15,color:C.text}}>{v}</div>
                            <div style={{color:C.muted,fontSize:11}}>{l}</div>
                          </div>
                        ))}
                      </div>
                      {/* Por asesor/a */}
                      {st?.byWaiter?.length>0&&(
                        <div style={{borderTop:`1px solid ${C.border}`,paddingTop:10}}>
                          <p style={{fontSize:12,fontWeight:700,color:C.muted,marginBottom:8}}>POR ASESOR/A</p>
                          {st.byWaiter.map(w=>(
                            <div key={w.name} style={{display:'flex',justifyContent:'space-between',fontSize:13,
                              padding:'4px 0',borderBottom:`1px solid ${C.border}`}}>
                              <span style={{color:C.text}}>{w.name}</span>
                              <span style={{color:C.green,fontWeight:700}}>{$f(w.revenue)} · {w.closed} cerrados</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
            }
          </div>
        )}
      </div>

      {showCodeGen&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100,padding:20}}>
          <div className="fu" style={{background:C.card,borderRadius:16,padding:'1.5rem',maxWidth:340,width:'100%',boxShadow:'0 8px 32px rgba(0,0,0,.25)',maxHeight:'80vh',overflowY:'auto'}}>
            <div style={{textAlign:'center',marginBottom:16}}>
              <div style={{fontSize:32,marginBottom:6}}>📱</div>
              <p style={{fontWeight:800,fontSize:16}}>Activar Dispositivo</p>
              <p style={{color:C.muted,fontSize:12,marginTop:4,lineHeight:1.5}}>Cada dispositivo necesita su propio código. Genera uno por dispositivo.</p>
            </div>
            <div style={{background:'#fffbeb',border:`1px solid ${C.amberM}`,borderRadius:10,padding:'10px 12px',marginBottom:14,fontSize:12,color:'#7a4a00'}}>
              ⚠️ <strong>Un código = un dispositivo.</strong> Si Chris usa compu y celular, necesita dos códigos distintos.
            </div>
            {generatedCode&&(
              <div style={{textAlign:'center',marginBottom:14}}>
                <p style={{fontSize:11,color:C.muted,marginBottom:6,letterSpacing:.5}}>NUEVO CÓDIGO GENERADO</p>
                <div style={{background:C.blueL,border:`2px solid ${C.blue}`,borderRadius:12,padding:'14px',marginBottom:8}}>
                  <p style={{fontSize:38,fontWeight:900,color:C.blue,letterSpacing:12,fontFamily:'monospace'}}>{generatedCode}</p>
                  <p style={{fontSize:11,color:C.muted,marginTop:4}}>Escribe exactamente estas letras y números</p>
                </div>
                <p style={{fontSize:11,color:C.muted}}>Copia este código — desaparecerá al generar el siguiente.</p>
              </div>
            )}
            <button onClick={handleGenerateCode} disabled={genBusy}
              style={{width:'100%',padding:'14px',background:C.blue,color:'#fff',borderRadius:11,fontWeight:700,fontSize:15,marginBottom:10}}>
              {genBusy?'Generando…':generatedCode?'🔑 Generar otro código':'🔑 Generar Código'}
            </button>
            <button onClick={()=>{setShowCodeGen(false);setGeneratedCode('');}} style={{width:'100%',padding:'12px',background:C.grayL,color:C.muted,borderRadius:10,fontSize:14}}>
              Cerrar
            </button>
          </div>
        </div>
      )}

      {showCutConfirm&&(
        <ConfirmModal
          msg={`¿Hacer corte del día ahora?\n\nSe guardarán las estadísticas actuales y los paneles de asesor gastronómicos, cocina y gerencia mostrarán datos frescos a partir de este momento.`}
          onConfirm={doCut} onCancel={()=>setShowCutConfirm(false)}
          confirmLabel={cutBusy?'Guardando…':'✂️ Confirmar Corte'} confirmColor="#7c3aed"/>
      )}
    </div>
  );
}

/* ═══ REPARTIDOR APP ═══ */
// Play notification sound using Web Audio API
/* ═══ SONIDOS DE NOTIFICACION ══════════════════════════════════════════════
   Tres avisos claramente distintos entre si, para que cada rol reconozca el
   suyo sin mirar la pantalla:

     COCINA      doble golpe grave (onda cuadrada)  — llego un producto nuevo
     ASESOR      campanilla ding-dong descendente   — su pedido esta listo
     REPARTIDOR  triada ascendente (sonido original) — hay pedido que entregar

   Se sintetizan con WebAudio, sin archivos que descargar.                   */

let __audioCtx = null;
function getAudioCtx(){
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return null;
    if(!__audioCtx) __audioCtx = new AC();
    // Los navegadores moviles suspenden el contexto hasta que hay un gesto.
    if(__audioCtx.state === 'suspended') __audioCtx.resume().catch(()=>{});
    return __audioCtx;
  }catch(e){ return null; }
}

// Desbloqueo: el primer toque del usuario habilita el audio para toda la sesion.
// Sin esto los avisos quedan mudos en Android hasta que alguien interactua.
if(typeof window !== 'undefined'){
  const __unlockAudio = () => {
    getAudioCtx();
    ['pointerdown','keydown','touchstart'].forEach(ev =>
      window.removeEventListener(ev, __unlockAudio));
  };
  ['pointerdown','keydown','touchstart'].forEach(ev =>
    window.addEventListener(ev, __unlockAudio, {passive:true}));
}

// seq: [inicio(s), duracion(s), frecuencia(Hz), tipo de onda, volumen]
function playTones(seq){
  try{
    const ctx = getAudioCtx();
    if(!ctx) return;
    const t0 = ctx.currentTime;
    seq.forEach(([start,dur,freq,type='sine',vol=.4])=>{
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = freq; o.type = type;
      g.gain.setValueAtTime(0, t0+start);
      g.gain.linearRampToValueAtTime(vol, t0+start+.02);
      g.gain.linearRampToValueAtTime(0, t0+start+dur);
      o.start(t0+start);
      o.stop(t0+start+dur+.05);
    });
  }catch(e){}
}

// REPARTIDOR — triada ascendente. Es el sonido que ya existia; no se cambia
// para no reeducar a quien ya lo tiene identificado.
function playReadySound(){
  playTones([[0,.18,880,'sine',.4],[.2,.18,1100,'sine',.4],[.4,.25,1320,'sine',.4]]);
}

// COCINA — doble golpe grave. Onda cuadrada y frecuencias bajas: timbre
// aspero que corta el ruido de la cocina y no se confunde con las campanillas.
function playNewItemSound(){
  playTones([
    [0,  .13,523,'square',.20],[.16,.13,392,'square',.20],
    [.38,.13,523,'square',.20],[.54,.18,392,'square',.20],
  ]);
}

// ASESOR — campanilla ding-dong DESCENDENTE. Al ir hacia abajo se distingue
// de inmediato de la triada ascendente del repartidor.
function playOrderReadySound(){
  playTones([[0,.30,1318,'triangle',.35],[.26,.45,988,'triangle',.35]]);
}

function RepartidorApp({user,onLogout,onSwitchRole}) {
  const lastCutTime = useLastCut();
  const [orders,setOrders]=useState([]);
  const [selOrder,setSelOrder]=useState(null);
  const [items,setItems]=useState([]);
  const [busy,setBusy]=useState(false);
  const [,setTick]=useState(0);
  // Track orders we have already notified so we never double-sound
  const notifiedIds=React.useRef(new Set());
  const initialLoadDone=React.useRef(false);

  useEffect(()=>{
    // Listen to all domicilio orders that are not just 'open' with no items yet
    // Show: open with items sent, payment_pending, closed but not yet delivered
    let unsub;
    const applyOrders = docs => {
      const sorted = [...docs].sort((a,b)=>{
        const ai=a.createdAt?._iso||a.createdAt?.seconds||0;
        const bi=b.createdAt?._iso||b.createdAt?.seconds||0;
        return ai>bi?1:-1;
      });
      setOrders(sorted);
      // Detect orders that just became ready (itemsReady newly true)
      // Orders ready to deliver (itemsReady=true and not yet picked up)
      const readyNow=sorted.filter(o=>readyForDelivery(o)&&(!o.deliveryStatus||o.deliveryStatus==='pending'));
      // Orders that were previously ready but are no longer (remove from notified so they can re-notify if ready again later)
      const readyNowIds=new Set(readyNow.map(o=>o.id));
      [...notifiedIds.current].forEach(id=>{ if(!readyNowIds.has(id)) notifiedIds.current.delete(id); });
      // Always update badge count (works even when app is open)
      if('setAppBadge' in navigator){
        if(readyNow.length>0) navigator.setAppBadge(readyNow.length).catch(()=>{});
        else navigator.clearAppBadge().catch(()=>{});
      }

      if(initialLoadDone.current){
        // Find orders that are newly ready and we haven't notified yet
        const newlyReady=readyNow.filter(o=>!notifiedIds.current.has(o.id));
        if(newlyReady.length>0){
          newlyReady.forEach(o=>notifiedIds.current.add(o.id));
          playReadySound();
          // Local notification (works when app is open or in background)
          if('Notification' in window&&Notification.permission==='granted'){
            newlyReady.forEach(o=>{
              const label=o.displayLabel||('Dom. '+(o.tableNumber||''));
              const client=o.clientName?` · ${o.clientName}`:'';
              new Notification('🛵 Pedido listo para entregar',{
                body:`${label}${client} — ya puedes salir`,
                icon:'/icon-192.png',
                badge:'/icon-192.png',
                tag:`xocoxtly-ready-${o.id}`,
                renotify:true,
                requireInteraction:true,
                vibrate:[200,100,200],
              });
            });
          }
          // FCM push via service worker (works when app is closed)
          if('serviceWorker' in navigator&&navigator.serviceWorker.controller){
            navigator.serviceWorker.controller.postMessage({
              type:'NOTIFY_READY',
              orders:newlyReady.map(o=>({
                id:o.id,
                label:o.displayLabel||('Dom. '+(o.tableNumber||'')),
                client:o.clientName||'',
              })),
            });
          }
        }
      } else {
        // First load: register already-ready orders as notified (no sound)
        readyNow.forEach(o=>notifiedIds.current.add(o.id));
        initialLoadDone.current=true;
        // Set badge for already-ready orders on app open
        if('setAppBadge' in navigator&&readyNow.length>0){
          navigator.setAppBadge(readyNow.length).catch(()=>{});
        }
      }
    };
    const desde = jornadaStart(lastCutTime);
    // Respaldo: filtra por UN solo campo (rango de fecha, que Firestore indexa
    // solo) y descarta lo que no es domicilio en memoria. Sigue acotado a la
    // jornada y no necesita ningun indice nuevo.
    const fallback = () => {
      unsub = store.collection('orders')
        .where('createdAt','>=',desde)
        .onSnapshot(
          s=>applyOrders(s.docs.map(normDoc).filter(o=>o.saleType==='domicilio')),
          err=>console.error('repartidor fallback',err)
        );
    };
    const run = () => {
      // Acotado a la jornada: antes traia TODOS los domicilios historicos y
      // luego los filtraba en JS con isAfterCut (ver todayOrders mas abajo).
      // Requiere el indice compuesto orders (saleType ASC, createdAt ASC);
      // si falta, cae al respaldo de arriba en vez de quedarse en blanco.
      try {
        unsub = store.collection('orders')
          .where('saleType','==','domicilio')
          .where('createdAt','>=',desde)
          .onSnapshot(
            s=>applyOrders(s.docs.map(normDoc)),
            _err=>{
              console.warn('[Xocoxtly] Falta el indice orders(saleType,createdAt); usando respaldo.');
              try{ if(unsub) unsub(); }catch(e){}
              fallback();
            }
          );
      } catch(e){ fallback(); }
    };
    run();
    return ()=>{ try{ if(unsub) unsub(); }catch(e){} };
  },[cutKey(lastCutTime)]);

  useEffect(()=>{
    if(!selOrder) return;
    const unsub = store.collection('order_items')
      .where('orderId','==',selOrder.id)
      .onSnapshot(s=>{
        const sorted=[...s.docs.map(normDoc)]
          .filter(i=>i.status!=='cancelled')
          .sort((a,b)=>(a.addedAt?._iso||0)>(b.addedAt?._iso||0)?1:-1);
        setItems(sorted);
      },err=>console.error(err));
    return ()=>{ try{ unsub(); }catch(e){} };
  },[selOrder?.id]);

  useEffect(()=>{ const t=setInterval(()=>setTick(v=>v+1),30000); return()=>clearInterval(t); },[]);

  useEffect(()=>{
    const go=async()=>{
      if('Notification' in window&&Notification.permission==='default'){
        await Notification.requestPermission();
      }
      // El login entrega el campo userId, no un campo llamado id. Al leer el
      // campo equivocado esta condicion nunca se cumplia y los repartidores
      // jamas registraban su token de notificaciones push.
      if(user&&user.userId) { try{ saveFCMToken(user.userId,'repartidor'); }catch(e){ console.warn('FCM:',e); } }
    };
    go();
  },[]);

  // Request notification permissions and save FCM token
  useEffect(()=>{
    const requestPerms=async()=>{
      if('Notification' in window&&Notification.permission==='default'){
        const perm=await Notification.requestPermission();
        console.log('[Xocoxtly] Notificaciones:', perm);
      }
      // Save FCM token so Cloud Function can reach this device
      if(user?.userId && user?.role==='repartidor'){
        saveFCMToken(user.userId, 'repartidor');
      }
    };
    requestPerms();
    return()=>{ /* token stays until explicit logout */ };
  },[]);

  const [repPayMethod,setRepPayMethod]=useState('efectivo');
  const [repMixtoEf,setRepMixtoEf]=useState('');
  const [repMixtoTr,setRepMixtoTr]=useState('');
  const [repConfirm,setRepConfirm]=useState(false);
  const [repPayBusy,setRepPayBusy]=useState(false);
  const [editingRepBillete,setEditingRepBillete]=useState(false);
  const [repBilleteInput,setRepBilleteInput]=useState('');

  const closeOrderFromDelivery=async()=>{
    if(!selOrder||repPayBusy) return;
    const total=items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0);
    const ivaAmt=selOrder.ivaApplied?Math.round((total+(selOrder.deliveryCost||0))*IVA_RATE*100)/100:0;
    const grand=total+ivaAmt+(selOrder.deliveryCost||0);
    if(repPayMethod==='mixto'){
      const suma=(parseFloat(repMixtoEf)||0)+(parseFloat(repMixtoTr)||0);
      if(Math.abs(suma-grand)>=0.5){ alert('El pago mixto debe sumar exactamente el total ('+$f(grand)+').'); return; }
    }
    setRepPayBusy(true);
    try {
      const upd={
        status:'closed',total,paymentMethod:repPayMethod,
        ivaApplied:!!selOrder.ivaApplied,iva:ivaAmt,
        closedAt:FBts(),updatedAt:FBts(),
      };
      if(repPayMethod==='mixto'){
        upd.montoEfectivo=parseFloat(repMixtoEf)||0;
        upd.montoTransferencia=parseFloat(repMixtoTr)||0;
      }
      await store.collection('orders').doc(selOrder.id).update(upd);
      setSelOrder(prev=>({...prev,...upd,closedAt:nowTs()}));
      setRepConfirm(false);
    } catch(e){ alert('Error: '+e.message); }
    setRepPayBusy(false);
  };

  const saveRepBillete=async()=>{
    if(!selOrder) return;
    const val=parseFloat(repBilleteInput)||0;
    try{
      await store.collection('orders').doc(selOrder.id).update({billeteCliente:val,updatedAt:FBts()});
      setSelOrder(prev=>({...prev,billeteCliente:val}));
      setEditingRepBillete(false);
    }catch(e){alert('Error: '+e.message);}
  };

  const updateDelivery = async (deliveryStatus, extraFields={}) => {
    if(!selOrder||busy) return;
    setBusy(true);
    try {
      const upd = { deliveryStatus, deliveryBy:user.name, updatedAt:FBts(), ...extraFields };
      await store.collection('orders').doc(selOrder.id).update(upd);
      setSelOrder(prev=>({...prev,...upd}));
      // Remove this order's notification when repartidor takes action
      if('Notification' in window){
        // Close any notification for this order
        if(navigator.serviceWorker.controller){
          navigator.serviceWorker.controller.postMessage({
            type:'CLOSE_NOTIFICATION',
            orderId:selOrder.id,
          });
        }
      }
    } catch(e){ alert('Error: '+e.message); }
    setBusy(false);
  };

  // Filter orders for display: hide already-delivered unless recent
  const todayOrders = orders.filter(o=>isAfterCut(o.createdAt,lastCutTime));
  const activeOrders = todayOrders.filter(o=>o.deliveryStatus!=='delivered');
  const deliveredOrders = todayOrders.filter(o=>o.deliveryStatus==='delivered');

  const [showDelivered,setShowDelivered]=useState(false);

  if(selOrder) {
    const ds = SDELIVERY[selOrder.deliveryStatus||'pending']||SDELIVERY.pending;
    const allReady = items.length>0 && items.every(i=>i.status==='done');
    const ordStatus = SORD[selOrder.status]||SORD.open;
    return (
      <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
        <TopBar user={user} onLogout={onLogout} back={()=>setSelOrder(null)}
          title={`${selOrder.displayLabel||'Dom. '+selOrder.tableNumber}${selOrder.orderNumber?' #'+selOrder.orderNumber:''}`}/>
        {/* Client strip */}
        <div style={{background:'#f0f8ff',borderBottom:`1px solid #bfdbfe`,padding:'10px 16px',flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}>
            {selOrder.clientName&&<span style={{color:C.blue,fontSize:14,fontWeight:700}}>👤 {selOrder.clientName}</span>}
            <Badge txt={ds.txt} color={ds.tc} bg={ds.bg}/>
            <Badge txt={ordStatus.icon+' '+ordStatus.txt} color={ordStatus.color} bg={ordStatus.color+'18'}/>
          </div>
          {selOrder.clientAddress&&(
            <div style={{color:'#1d4ed8',fontSize:13,marginTop:6,display:'flex',alignItems:'center',gap:6}}>
              <span>📍</span>
              <span style={{fontWeight:600}}>{selOrder.clientAddress}</span>
            </div>
          )}
          <MapsLink loc={selOrder.clientLocation} big/>
          {selOrder.deliveryCost>0&&(
            <div style={{color:C.green,fontSize:13,marginTop:4,fontWeight:700}}>
              🛵 Costo de envío: ${selOrder.deliveryCost}
            </div>
          )}
          <NotaPedido orden={selOrder}/>
          {/* Billete / cambio */}
          {editingRepBillete?(
            <div style={{marginTop:8,background:'#ecfdf5',border:'1px solid #6ee7b7',borderRadius:9,padding:'8px 10px'}}>
              <p style={{fontSize:11,fontWeight:700,color:'#065f46',marginBottom:6}}>💵 BILLETE DEL CLIENTE</p>
              <div style={{display:'flex',gap:6}}>
                <input type="number" value={repBilleteInput} onChange={e=>setRepBilleteInput(e.target.value)}
                  placeholder="Denominación (ej. 500)" min="0" step="50"
                  style={{flex:1,fontSize:13}} autoFocus
                  onKeyDown={e=>e.key==='Enter'&&saveRepBillete()}/>
                <button onClick={saveRepBillete} style={{padding:'8px 12px',background:'#059669',color:'#fff',borderRadius:8,fontWeight:700,fontSize:13}}>✓</button>
                <button onClick={()=>setEditingRepBillete(false)} style={{padding:'8px 10px',background:C.grayL,color:C.muted,borderRadius:8,fontSize:13}}>✕</button>
              </div>
            </div>
          ):(
            <button onClick={()=>{setEditingRepBillete(true);setRepBilleteInput(selOrder.billeteCliente||'');}}
              style={{marginTop:8,width:'100%',padding:'10px 12px',background:selOrder.billeteCliente>0?'#ecfdf5':'#f0f8ff',border:selOrder.billeteCliente>0?'1.5px solid #6ee7b7':`1.5px solid ${C.blue}30`,borderRadius:9,textAlign:'left',fontSize:13,fontWeight:700,color:selOrder.billeteCliente>0?'#065f46':C.blue}}>
              {selOrder.billeteCliente>0
                ? (()=>{const t=items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0);const iv=selOrder.ivaApplied?Math.round((t+(selOrder.deliveryCost||0))*IVA_RATE*100)/100:0;const g=t+iv+(selOrder.deliveryCost||0);return `💵 Billete $${selOrder.billeteCliente} → llevar cambio $${$n(Math.max(0,(selOrder.billeteCliente-g)))}`;})()
                : '💵 Registrar billete del cliente'}
            </button>
          )}
          <div style={{display:'flex',gap:14,marginTop:6,flexWrap:'wrap'}}>
            <span style={{color:C.muted,fontSize:12}}>🧑‍🍽️ {selOrder.waiterName}</span>
            <span style={{color:C.muted,fontSize:12}}>🕐 {fmtT(selOrder.createdAt)}</span>
            {selOrder.orderNumber&&<span style={{color:C.green,fontSize:12,fontWeight:700}}>Pedido #{selOrder.orderNumber}</span>}
          </div>
          {selOrder.deliveryBy&&<div style={{color:C.muted,fontSize:12,marginTop:4}}>🛵 Repartidor: {selOrder.deliveryBy}</div>}
        </div>
        {/* Timestamps */}
        {(selOrder.deliveryStartedAt||selOrder.deliveryArrivedAt||selOrder.deliveryCompletedAt)&&(
          <div style={{background:'#fafffe',borderBottom:`1px solid ${C.border}`,padding:'8px 16px',display:'flex',gap:16,flexWrap:'wrap',flexShrink:0}}>
            {selOrder.deliveryStartedAt&&<span style={{fontSize:12,color:C.blue}}>🚀 Salida: {fmtT(selOrder.deliveryStartedAt)}</span>}
            {selOrder.deliveryArrivedAt&&<span style={{fontSize:12,color:C.amber}}>📍 Llegada: {fmtT(selOrder.deliveryArrivedAt)}</span>}
            {selOrder.deliveryCompletedAt&&<span style={{fontSize:12,color:C.green}}>✅ Entregado: {fmtT(selOrder.deliveryCompletedAt)}</span>}
          </div>
        )}
        {/* Items list */}
        <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:12,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
          {items.length===0
            ? <div style={{textAlign:'center',padding:'3rem',color:C.muted}}>Sin productos aún</div>
            : (
              <>
                {!allReady&&(
                  <div style={{background:C.amberL,border:`1px solid ${C.amberM}`,borderRadius:10,padding:'10px 14px',marginBottom:12,fontSize:13,color:'#7a4a00'}}>
                    ⏳ Cocina aún está preparando este pedido
                  </div>
                )}
                {allReady&&(!selOrder.deliveryStatus||selOrder.deliveryStatus==='pending')&&(
                  <div style={{background:C.greenL,border:`1px solid ${C.greenM}`,borderRadius:10,padding:'10px 14px',marginBottom:12,fontSize:13,color:'#1a5c0a',fontWeight:600}}>
                    ✅ Todo listo para entregar
                  </div>
                )}
                <div style={{display:'grid',gap:7}}>
                  {mapGrouped(items,it=>{
                    const s=SITEM[it.status]||SITEM.pending;
                    return (
                      <div key={it.id} style={{background:C.card,border:`1px solid ${C.border}`,borderLeft:`4px solid ${s.dot}`,borderRadius:12,padding:'11px 14px'}}>
                        <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
                          <span style={{color:C.text,fontSize:14,fontWeight:600,lineHeight:1.4,flex:1}}>{it.itemName}</span>
                          <div style={{textAlign:'right',flexShrink:0}}>
                            <Badge txt={s.txt} color={s.tc} bg={s.bg}/>
                          </div>
                        </div>
                        {it.notes&&<p style={{color:'#8a7a60',fontSize:12,marginTop:4,fontStyle:'italic'}}>📝 {it.notes}</p>}
                      </div>
                    );
                  })}
                </div>
              </>
            )
          }
        </div>
        {/* Delivery action bar */}
        <div className="bottom-bar" style={{background:C.card,borderTop:`1px solid ${C.border}`,padding:'12px 14px',display:'flex',flexDirection:'column',gap:8,flexShrink:0,boxShadow:'0 -2px 10px rgba(0,0,0,.05)'}}>
          {/* Total + pago status */}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 12px',background:C.greenL,borderRadius:10}}>
            <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
              <span style={{color:C.muted,fontSize:13}}>Total del pedido</span>
              {selOrder.status==='closed'&&(
                <Badge txt={payLabelE(selOrder.paymentMethod)} color={C.purple} bg={C.purpleL}/>
              )}
              {selOrder.status==='closed'&&<Badge txt="✓ Pagado" color={C.green} bg={C.greenL}/>}
              {selOrder.status!=='closed'&&(selOrder.prepaid?<Badge txt="✅ Pagado en línea" color={C.green} bg={C.greenL}/>:<Badge txt="⏳ Sin cobrar" color={C.amber} bg={C.amberL}/>)}
            </div>
            <div style={{textAlign:'right'}}>
                {selOrder.deliveryCost>0&&(
                  <div style={{fontSize:11,color:C.muted}}>
                    productos {$f(selOrder.total||items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0))} + envío {$f(selOrder.deliveryCost)}
                  </div>
                )}
                <span style={{color:C.green,fontWeight:900,fontSize:18}}>
                  {(()=>{const t=(selOrder.total||items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0));const iv=selOrder.ivaApplied?Math.round((t+(selOrder.deliveryCost||0))*IVA_RATE*100)/100:0;return $f(t+iv+(selOrder.deliveryCost||0));})()}
                </span>
              </div>
          </div>

          {/* Payment selector — shown when repartidor wants to collect */}
          {repConfirm&&selOrder.status!=='closed'&&(
            <div style={{background:'#f5f3ff',border:`1.5px solid ${C.purple}30`,borderRadius:12,padding:'10px 12px'}}>
              <p style={{fontSize:12,fontWeight:700,color:C.purple,marginBottom:8,letterSpacing:.4}}>FORMA DE PAGO</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:7}}>
                {[{k:'efectivo',e:'💵',l:'Efectivo'},{k:'transferencia',e:'📲',l:'Transferencia'},{k:'mixto',e:'💵📲',l:'Mixto'}].map(({k,e,l})=>(
                  <button key={k} onClick={()=>{setRepPayMethod(k); if(k==='mixto'&&!repMixtoEf&&!repMixtoTr){const t=items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0);const iv=selOrder.ivaApplied?Math.round((t+(selOrder.deliveryCost||0))*IVA_RATE*100)/100:0;const g=t+iv+(selOrder.deliveryCost||0);setRepMixtoEf(String(g));setRepMixtoTr('0');}}}
                    style={{padding:'10px 4px',border:`2px solid ${repPayMethod===k?C.purple:C.border}`,background:repPayMethod===k?C.purpleL:'#fff',borderRadius:10,color:repPayMethod===k?C.purple:C.muted,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:3,fontSize:12,fontWeight:700,minHeight:52}}>
                    <span style={{fontSize:16}}>{e}</span>{l}
                  </button>
                ))}
              </div>
              {repPayMethod==='mixto'&&(()=>{
                const t=items.filter(i=>i.status!=='cancelled').reduce((s,i)=>s+(i.price||0),0);
                const iv=selOrder.ivaApplied?Math.round((t+(selOrder.deliveryCost||0))*IVA_RATE*100)/100:0;
                const g=t+iv+(selOrder.deliveryCost||0);
                const ef=parseFloat(repMixtoEf)||0,tr=parseFloat(repMixtoTr)||0,suma=ef+tr;
                const ok=Math.abs(suma-g)<0.5;
                return (
                  <div style={{marginTop:8,display:'flex',flexDirection:'column',gap:7}}>
                    <div style={{display:'flex',gap:7}}>
                      <div style={{flex:1}}>
                        <label style={{display:'block',fontSize:10,fontWeight:700,color:'#065f46',marginBottom:3}}>💵 EFECTIVO</label>
                        <input type="number" value={repMixtoEf} min="0" step="1"
                          onChange={e=>{const v=e.target.value;setRepMixtoEf(v);const r=g-(parseFloat(v)||0);setRepMixtoTr(r>0?String(Math.round(r)):'0');}}
                          placeholder="0" style={{fontSize:13}}/>
                      </div>
                      <div style={{flex:1}}>
                        <label style={{display:'block',fontSize:10,fontWeight:700,color:C.purple,marginBottom:3}}>📲 TRANSFER.</label>
                        <input type="number" value={repMixtoTr} min="0" step="1"
                          onChange={e=>{const v=e.target.value;setRepMixtoTr(v);const r=g-(parseFloat(v)||0);setRepMixtoEf(r>0?String(Math.round(r)):'0');}}
                          placeholder="0" style={{fontSize:13}}/>
                      </div>
                    </div>
                    <div style={{fontSize:11,fontWeight:700,textAlign:'center',color:ok?'#059669':C.red}}>
                      {ok?`✓ Suma correcta: ${$f(suma)}`:`⚠ Suma ${$f(suma)} ≠ total ${$f(g)}`}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Delivery buttons */}
          {(!selOrder.deliveryStatus||selOrder.deliveryStatus==='pending')&&needsQuality(selOrder)&&selOrder.qualityStatus!=='validated'&&(
            <div style={{width:'100%',padding:'12px 14px',background:C.purpleL,color:C.purple,border:`1.5px solid ${C.purple}40`,borderRadius:11,fontWeight:700,fontSize:14,textAlign:'center'}}>
              🔍 Pedido de la app: espera a que el asesor valide la calidad
            </div>
          )}
          {selOrder.prepaid&&selOrder.status!=='closed'&&(
            <div style={{width:'100%',padding:'12px 14px',background:C.greenL,color:C.green,border:`2px solid ${C.green}`,borderRadius:11,fontWeight:800,fontSize:15,textAlign:'center'}}>
              ✅ PAGADO por transferencia · NO cobres al entregar
            </div>
          )}
          {!selOrder.prepaid&&selOrder.status!=='closed'&&['pending','not_reflected'].includes(selOrder.transferStatus)&&(
            <div style={{width:'100%',padding:'12px 14px',background:C.blueL,color:C.blue,border:`2px solid ${C.blue}66`,borderRadius:11,fontWeight:800,fontSize:14.5,textAlign:'center'}}>
              🧾 El cliente ya transfirió · NO cobres (el asesor confirma el pago)
            </div>
          )}
          {!selOrder.prepaid&&selOrder.status!=='closed'&&selOrder.transferStatus==='unpaid'&&(
            <div style={{width:'100%',padding:'10px 14px',background:C.redL,color:C.red,borderRadius:11,fontWeight:800,fontSize:14,textAlign:'center'}}>
              ⚠️ La transferencia no llegó: cobra al entregar
            </div>
          )}
          {(!selOrder.deliveryStatus||selOrder.deliveryStatus==='pending')&&(!needsQuality(selOrder)||selOrder.qualityStatus==='validated')&&(
            <button onClick={()=>updateDelivery('in_transit',{deliveryStartedAt:FBts()})}
              disabled={busy}
              style={{width:'100%',padding:'14px',background:C.blue,color:'#fff',borderRadius:11,fontWeight:800,fontSize:15,boxShadow:`0 3px 10px ${C.blue}40`}}>
              {busy?'Guardando…':'🛵 Iniciar Reparto'}
            </button>
          )}
          {selOrder.deliveryStatus==='in_transit'&&(
            <button onClick={()=>updateDelivery('arrived',{deliveryArrivedAt:FBts()})}
              disabled={busy}
              style={{width:'100%',padding:'14px',background:C.amber,color:'#fff',borderRadius:11,fontWeight:800,fontSize:15,boxShadow:`0 3px 10px ${C.amber}40`}}>
              {busy?'Guardando…':'📍 Llegué al Domicilio'}
            </button>
          )}
          {selOrder.deliveryStatus==='arrived'&&(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>updateDelivery('delivered',{deliveryCompletedAt:FBts()})}
                disabled={busy}
                style={{flex:1,padding:'14px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:15,boxShadow:`0 3px 10px ${C.green}40`}}>
                {busy?'Guardando…':'✅ Entregado'}
              </button>
              {selOrder.status!=='closed'&&!selOrder.prepaid&&!['pending','not_reflected'].includes(selOrder.transferStatus)&&!repConfirm&&(
                <button onClick={()=>setRepConfirm(true)}
                  style={{flex:1,padding:'14px',background:C.purpleL,color:C.purple,border:`1.5px solid ${C.purple}30`,borderRadius:11,fontWeight:700,fontSize:14}}>
                  💳 Cobrar
                </button>
              )}
            </div>
          )}
          {selOrder.deliveryStatus==='delivered'&&(
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <div style={{flex:1,textAlign:'center',padding:'10px',color:C.green,fontWeight:700,fontSize:14}}>
                ✅ Entregado — {fmtT(selOrder.deliveryCompletedAt)}
              </div>
              {selOrder.status!=='closed'&&!selOrder.prepaid&&!['pending','not_reflected'].includes(selOrder.transferStatus)&&!repConfirm&&(
                <button onClick={()=>setRepConfirm(true)}
                  style={{flex:1,padding:'14px',background:C.purpleL,color:C.purple,border:`1.5px solid ${C.purple}30`,borderRadius:11,fontWeight:700,fontSize:14}}>
                  💳 Cobrar
                </button>
              )}
            </div>
          )}
          {repConfirm&&selOrder.status!=='closed'&&(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>setRepConfirm(false)} style={{flex:.5,padding:'13px',background:C.grayL,color:C.muted,borderRadius:10}}>Cancelar</button>
              <button onClick={closeOrderFromDelivery} disabled={repPayBusy}
                style={{flex:1,padding:'13px',background:C.green,color:'#fff',borderRadius:11,fontWeight:800,fontSize:14}}>
                {repPayBusy?'Guardando…':`✓ Cobrar ${repPayMethod==='efectivo'?'💵 Efectivo':repPayMethod==='transferencia'?'📲 Transferencia':'💵📲 Mixto'}`}
              </button>
            </div>
          )}
          {/* PDF siempre disponible una vez que hay productos */}
          {items.length>0&&(
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>genPDF(selOrder)}
                style={{flex:1,padding:'11px',background:'rgba(74,154,53,.15)',color:C.green,border:`1px solid ${C.green}40`,borderRadius:10,fontWeight:700,fontSize:13}}>
                📄 PDF cuenta
              </button>
              <button onClick={()=>genTicket(selOrder)}
                style={{flex:1,padding:'11px',background:'rgba(29,78,216,.12)',color:'#1d4ed8',border:'1px solid #1d4ed830',borderRadius:10,fontWeight:700,fontSize:13}}>
                🧾 Ticket
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100%',overflow:'visible',background:C.bg}}>
      <TopBar user={user} onLogout={onLogout} onSwitchRole={onSwitchRole} title="Mis Repartos"/>
      <ModeBanner/>
      <div style={{flex:1,overflowY:'auto',overflowX:'auto',padding:14,paddingBottom:80,WebkitOverflowScrolling:'touch'}}>
        {activeOrders.length===0&&deliveredOrders.length===0 ? (
          <div style={{textAlign:'center',padding:'4rem 1rem'}}>
            <div style={{fontSize:56,marginBottom:14}}>🛵</div>
            <p style={{color:C.muted,fontSize:17,fontWeight:600}}>Sin pedidos a domicilio</p>
            <p style={{color:'#c0bdb5',fontSize:14,marginTop:6}}>Aquí verás los domicilios asignados</p>
          </div>
        ) : (
          <div style={{display:'grid',gap:10}}>
            {activeOrders.map(o=>{
              const ds=SDELIVERY[o.deliveryStatus||'pending']||SDELIVERY.pending;
              const os=SORD[o.status]||SORD.open;
              const repReady = readyForDelivery(o) && (!o.deliveryStatus||o.deliveryStatus==='pending');
              const repQC = needsQuality(o) && o.itemsReady && o.qualityStatus!=='validated' && (!o.deliveryStatus||o.deliveryStatus==='pending');
              return (
                <button key={o.id} onClick={()=>setSelOrder(o)} className="fu"
                  style={{display:'flex',alignItems:'flex-start',background:repReady?'#f0fdf4':C.card,border:repReady?`2px solid ${C.green}`:`2px solid ${ds.dot}40`,borderLeft:`5px solid ${repReady?C.green:ds.dot}`,borderRadius:14,padding:'1rem 1.25rem',textAlign:'left',width:'100%',boxShadow:repReady?`0 2px 12px ${C.green}30`:'0 1px 6px rgba(0,0,0,.05)'}}>
                  <div style={{flex:1,minWidth:0}}>
                    {repReady&&(
                      <div style={{background:C.green,color:'#fff',borderRadius:7,padding:'3px 10px',fontSize:12,fontWeight:800,marginBottom:6,display:'inline-block'}}>
                        ✅ Listo para enviar
                      </div>
                    )}
                    {repQC&&(
                      <div style={{background:C.purpleL,color:C.purple,borderRadius:7,padding:'3px 10px',fontSize:12,fontWeight:800,marginBottom:6,display:'inline-block'}}>
                        🔍 En revisión de calidad
                      </div>
                    )}
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:5,flexWrap:'wrap'}}>
                      <span style={{fontSize:16,fontWeight:800}}>{o.displayLabel||`Dom. ${o.tableNumber}`}</span>
                      {o.orderNumber&&<span style={{fontSize:11,color:'#b0ada5',fontWeight:600}}>#{o.orderNumber}</span>}
                      <Badge txt={ds.txt} color={ds.tc} bg={ds.bg}/>
                      <Badge txt={os.icon+' '+os.txt} color={os.color} bg={os.color+'18'}/>
                    </div>
                    {o.clientName&&<p style={{color:C.blue,fontSize:13,fontWeight:700,marginBottom:3}}>👤 {o.clientName}</p>}
                    {o.clientAddress&&<p style={{color:'#3b82f6',fontSize:13,marginBottom:5}}>📍 {o.clientAddress}</p>}
                    {validLoc(o.clientLocation)&&<p style={{color:C.blue,fontSize:12,fontWeight:700,marginBottom:5}}>🗺️ Con ubicación en mapa</p>}
                    <NotaPedido orden={o} size="compact"/>
                    {o.billeteCliente>0&&(
                      <div style={{background:'#ecfdf5',border:'1px solid #6ee7b7',borderRadius:8,padding:'5px 10px',marginBottom:5,fontSize:12,fontWeight:700,color:'#065f46'}}>
                        💵 Billete ${o.billeteCliente}{o.status==='closed'?` → cambio $${$n(Math.max(0,(o.billeteCliente-(o.total||0)-(o.iva||0)-(o.deliveryCost||0))))}`:''}
                      </div>
                    )}
                    <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                      <span style={{color:C.muted,fontSize:12}}>🧑‍🍽️ {o.waiterName}</span>
                      <span style={{color:C.muted,fontSize:12}}>🕐 {fmtT(o.createdAt)}</span>
                      {o.total>0&&<span style={{color:C.green,fontSize:12,fontWeight:700}}>{$f(o.total)}</span>}
                    </div>
                    {o.deliveryStartedAt&&<p style={{color:C.blue,fontSize:11,marginTop:4}}>🚀 Salida: {fmtT(o.deliveryStartedAt)}</p>}
                  </div>
                  <span style={{color:'#c0bdb5',fontSize:22,marginLeft:8,flexShrink:0}}>›</span>
                </button>
              );
            })}
          </div>
        )}
        {/* Delivered today */}
        {deliveredOrders.length>0&&(
          <div style={{marginTop:20}}>
            <button onClick={()=>setShowDelivered(v=>!v)}
              style={{background:'none',color:C.muted,fontSize:14,padding:'8px 0',display:'flex',alignItems:'center',gap:8,fontWeight:600,minHeight:40,width:'100%'}}>
              <span style={{display:'inline-block',transform:showDelivered?'rotate(90deg)':'none',transition:'transform .15s',fontSize:16}}>›</span>
              Entregados hoy ({deliveredOrders.length})
            </button>
            {showDelivered&&deliveredOrders.map(o=>(
              <button key={o.id} onClick={()=>setSelOrder(o)}
                style={{display:'flex',justifyContent:'space-between',alignItems:'center',width:'100%',padding:'10px 14px',background:C.card,borderRadius:10,marginTop:7,border:`1px solid ${C.border}`,textAlign:'left'}}>
                <div>
                  <p style={{fontWeight:700,fontSize:14}}>{o.displayLabel||`Dom. ${o.tableNumber}`}{o.orderNumber&&` #${o.orderNumber}`}</p>
                  {o.clientName&&<p style={{color:C.muted,fontSize:12}}>👤 {o.clientName}</p>}
                  <NotaPedido orden={o} size="compact"/>
                  <p style={{color:C.green,fontSize:12,marginTop:2}}>✅ Entregado {fmtT(o.deliveryCompletedAt)}</p>
                </div>
                <span style={{color:C.green,fontWeight:800,fontSize:14,flexShrink:0,marginLeft:10}}>{$f(o.total)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══ PDF MODAL ═══ */
function PDFModal({pdfUrl,fileName,onClose}) {
  if(!pdfUrl) return null;
  const isAndroid = /android/i.test(navigator.userAgent);
  const download=()=>{
    const a=document.createElement('a');a.href=pdfUrl;a.download=fileName;a.click();
  };
  const share=async()=>{
    try{
      const blob=await fetch(pdfUrl).then(r=>r.blob());
      const file=new File([blob],fileName,{type:'application/pdf'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({files:[file],title:'Cuenta Xocoxtly'});
      } else {
        window.open(pdfUrl,'_blank');
      }
    }catch(e){window.open(pdfUrl,'_blank');}
  };
  const openNew=()=>window.open(pdfUrl,'_blank');
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.82)',zIndex:200,display:'flex',flexDirection:'column'}}>
      {/* Header with close always visible */}
      <div style={{background:'#1a2416',padding:'10px 14px',display:'flex',alignItems:'center',gap:8,flexShrink:0,boxShadow:'0 2px 8px rgba(0,0,0,.4)'}}>
        <span style={{color:C.green,fontWeight:700,fontSize:13,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>📄 {fileName}</span>
        <button onClick={onClose}
          style={{padding:'8px 16px',background:C.red,color:'#fff',borderRadius:9,fontSize:14,fontWeight:800,minHeight:42,flexShrink:0,boxShadow:'0 2px 8px rgba(220,38,38,.4)'}}>
          ✕ Cerrar
        </button>
      </div>
      {/* Action buttons row */}
      <div style={{padding:'12px 14px',display:'flex',gap:8,flexShrink:0,background:'#0b2d35'}}>
        <button onClick={share} style={{flex:1,padding:'12px 8px',background:C.blue,color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44}}>📤 Compartir</button>
        <button onClick={download} style={{flex:1,padding:'12px 8px',background:'#059669',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44}}>⬇ Descargar</button>
        <button onClick={openNew} style={{flex:1,padding:'12px 8px',background:'#4a5568',color:'#fff',borderRadius:10,fontSize:13,fontWeight:700,minHeight:44}}>🔗 Abrir</button>
      </div>
      {/* PDF view — iframe on desktop, big open button on Android */}
      {isAndroid ? (
        <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:24,gap:16}}>
          <div style={{fontSize:64}}>📄</div>
          <p style={{color:'#fff',fontSize:16,fontWeight:700,textAlign:'center'}}>{fileName}</p>
          <p style={{color:'rgba(255,255,255,.6)',fontSize:13,textAlign:'center',lineHeight:1.5}}>El PDF está listo. Toca el botón para verlo o compártelo directamente.</p>
          <button onClick={openNew}
            style={{padding:'16px 32px',background:C.green,color:'#fff',borderRadius:12,fontSize:16,fontWeight:800,boxShadow:'0 4px 16px rgba(74,154,53,.4)',marginTop:8}}>
            📄 Ver PDF completo
          </button>
          <button onClick={share}
            style={{padding:'14px 32px',background:C.blue,color:'#fff',borderRadius:12,fontSize:15,fontWeight:700,boxShadow:'0 4px 16px rgba(37,99,235,.3)'}}>
            📤 Compartir por WhatsApp u otra app
          </button>
        </div>
      ) : (
        <iframe src={pdfUrl} style={{flex:1,border:'none',width:'100%'}} title="PDF"/>
      )}
    </div>
  );
}

/* ═══ ROOT ═══ */
function App() {
  const [user,setUser]=useState(()=>{try{const s=sessionStorage.getItem('xocotl_u');return s?JSON.parse(s):null;}catch{return null;}});
  const [currentRole,setCurrentRole]=useState(null);
  const [pdfModal,setPdfModal]=useState(null); // {url, fileName}
  const [ticketModal,setTicketModal]=useState(null); // {html, order}
  useEffect(()=>{
    window.__showPDFModal=(url,fileName)=>setPdfModal({url,fileName});
    window.__showTicketModal=(html,order)=>setTicketModal({html,order});
    return()=>{delete window.__showPDFModal; delete window.__showTicketModal;};
  },[]);

  const login=u=>{
    sessionStorage.setItem('xocotl_u',JSON.stringify(u));
    setUser(u);
    setCurrentRole(u.role);
  };
  const logout=()=>{sessionStorage.removeItem('xocotl_u');setUser(null);setCurrentRole(null);};
  const switchRole=(role)=>{
    const updated={...user,role};
    sessionStorage.setItem('xocotl_u',JSON.stringify(updated));
    setUser(updated);
    setCurrentRole(role);
  };

  if(!user) return <>
    {pdfModal&&<PDFModal pdfUrl={pdfModal.url} fileName={pdfModal.fileName} onClose={()=>{URL.revokeObjectURL(pdfModal.url);setPdfModal(null);}}/>}
    {ticketModal&&<TicketModal ticketHtml={ticketModal.html} order={ticketModal.order} onClose={()=>setTicketModal(null)}/>}
    <LoginScreen onLogin={login}/>
  </>;

  const activeRole = user.role;
  const props={user,onLogout:logout,onSwitchRole:user.roles&&user.roles.length>1?()=>{
    setUser(prev=>({...prev,role:null}));
    setCurrentRole(null);
  }:undefined};
  const pdfOverlay = pdfModal ? <PDFModal pdfUrl={pdfModal.url} fileName={pdfModal.fileName} onClose={()=>{URL.revokeObjectURL(pdfModal.url);setPdfModal(null);}}/> : null;
  const ticketOverlay = ticketModal ? <TicketModal ticketHtml={ticketModal.html} order={ticketModal.order} onClose={()=>setTicketModal(null)}/> : null;

  // If no role selected yet (after login for multi-role), show inline role picker
  if(!activeRole||activeRole===null) {
    return (
      <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'1.5rem',background:'#0b2d35'}}>
        <div style={{maxWidth:380,width:'100%',background:'rgba(255,255,255,0.04)',borderRadius:20,padding:'1.5rem',boxShadow:'0 12px 40px rgba(0,0,0,.4)'}}>
          <div style={{textAlign:'center',marginBottom:'1.5rem'}}>
            <img src={LOGO_URL} alt="Xocoxtly" style={{width:80,height:80,borderRadius:'50%',objectFit:'cover',margin:'0 auto 12px',display:'block'}}/>
            <h2 style={{color:'#7dd8e8',fontSize:22,fontWeight:800}}>Hola, {user.name}</h2>
            <p style={{color:'#8abfc8',fontSize:13,marginTop:4}}>¿Con qué rol vas a trabajar?</p>
          </div>
          <div style={{display:'grid',gap:10}}>
            {user.roles.map(r=>(
              <button key={r} onClick={()=>switchRole(r)}
                style={{padding:'16px',background:'#fff',border:`2px solid ${(ROLE_COLORS[r]||C.green)}30`,borderRadius:14,display:'flex',alignItems:'center',gap:14,textAlign:'left',boxShadow:'0 2px 10px rgba(0,0,0,.15)'}}>
                <span style={{width:44,height:44,borderRadius:22,background:ROLE_COLORS[r]||C.green,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,flexShrink:0}}>{ROLE_ICONS[r]||'👤'}</span>
                <div style={{flex:1}}>
                  <p style={{fontWeight:700,fontSize:16,color:C.text}}>{ROLE_LABELS[r]||r}</p>
                  <p style={{color:C.muted,fontSize:12,marginTop:2}}>Entrar como {ROLE_LABELS[r]}</p>
                </div>
                <span style={{color:C.muted,fontSize:20}}>›</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Refleja en la app de clientes el avance de sus pedidos, sin importar el rol activo.
  const onlineSync = USE_FB ? <OnlineOrderSync/> : null;
  if(activeRole==='cocina')     return <>{pdfOverlay}{ticketOverlay}{onlineSync}<CocinaApp     {...props}/></>;
  if(activeRole==='gerencia')   return <>{pdfOverlay}{ticketOverlay}{onlineSync}<GerenciaApp   {...props}/></>;
  if(activeRole==='repartidor') return <>{pdfOverlay}{ticketOverlay}{onlineSync}<RepartidorApp {...props}/></>;
  return <>{pdfOverlay}{ticketOverlay}{onlineSync}<MeseroApp {...props}/></>;
}

const splashEl=document.getElementById('splash');
  if(splashEl){splashEl.style.opacity='0';setTimeout(()=>splashEl.remove(),350);}
  ReactDOM.createRoot(document.getElementById('root')).render(<App/>);