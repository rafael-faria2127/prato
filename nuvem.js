/* Login Google + Firestore (mesmo projeto Firebase dos seus outros apps). Vale o que foi alterado por último. */
const FB={apiKey:'AIzaSyDIO55YRJNBz5513cVov6cXyLOM5uiB8cE',authDomain:'meu-treino-6b5ee.firebaseapp.com',projectId:'meu-treino-6b5ee',storageBucket:'meu-treino-6b5ee.firebasestorage.app',messagingSenderId:'658784412242',appId:'1:658784412242:web:2c5631e66b817dbf3d358b'};
let app=null,user=null,msg='',timer,unsub;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const doc=()=>app.firestore().collection('usuarios').doc(user.uid).collection('partes').doc('dieta');
const pinta=()=>{if(tela==='conta')render()};
/* ajuda quando a conta Google não aparece (comum em app instalado pelo Samsung Internet) */
function ajudaLogin(){return /Android/.test(navigator.userAgent)?'<details style="margin-top:10px;font-size:14px;text-align:left"><summary>Sua conta Google não aparece?</summary><p>1. Abra o Chrome, entre em gmail.com e ative a sua conta do celular.</p><p>2. Abra este app no Chrome e toque em Entrar com Google.</p><p>3. Se funcionar, instale o app pelo Chrome.</p><p><a style="color:inherit;text-decoration:underline" href="intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end">Abrir no Chrome</a></p></details>':''}
window.contaHtml=()=>user?`<p>${esc(user.email||'')}<br><span class="m">${msg||'Sincronizando…'}</span></p><button data-acao="sair">Sair</button>`:`<p class="m">Entre para salvar na nuvem e usar no celular e no PC.${msg?'<br>'+msg:''}</p><button class="pri" data-acao="entrar">Entrar com Google</button>${ajudaLogin()}`;
const gravar=()=>doc().set({json:JSON.stringify(S),t:S.t}).then(()=>{msg='Salvo na nuvem às '+new Date().toLocaleTimeString('pt-BR').slice(0,5);pinta()}).catch(e=>{msg=e.code==='permission-denied'?'A nuvem recusou o acesso.':'Sem conexão; envia depois.';pinta()});
let pronto=false;/* só envia depois de ler o que já está na nuvem */
window.enviar=()=>{clearTimeout(timer);if(user&&pronto)timer=setTimeout(gravar,1200)};
function ouvir(){unsub=doc().onSnapshot({includeMetadataChanges:true},d=>{if(d.metadata.fromCache||d.metadata.hasPendingWrites)return;
const r=d.exists?d.data():null,primeira=!pronto;pronto=true;
if(r&&r.t>S.t){try{const o=JSON.parse(r.json);if(valido(o)){localStorage.setItem(KEY+'_anterior',JSON.stringify(S));const meu=S;S=limpa(o);S.diarioX=[...new Set([...meu.diarioX,...S.diarioX])].slice(-500);S.diario=juntaDiario(meu.diario,S.diario,S.diarioX);guarda();if(JSON.stringify(S.diario)!==JSON.stringify(o.diario||{}))gravar();msg='Dados recebidos da nuvem.';if(!$('#dlg').open&&!/INPUT|SELECT/.test(document.activeElement?.tagName||''))render()}}catch(e){}}
else if(!r||S.t>r.t){if(r)try{const o=JSON.parse(r.json),x=[...new Set([...S.diarioX,...(o.diarioX||[])])].slice(-500),j=juntaDiario(S.diario,o.diario,x);if(JSON.stringify(j)!==JSON.stringify(S.diario)){S.diarioX=x;S.diario=j;S.t=Date.now();guarda()}}catch(e){}if(primeira||S.t)gravar()}else{msg='Tudo sincronizado.';pinta()}},()=>{msg='A nuvem recusou o acesso.';pinta()})}
acoes.entrar=()=>{if(!app)return alert('Sem conexão com o login. Verifique a internet e reabra o app.');app.auth().signInWithPopup((()=>{const g=new firebase.auth.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return g})()).catch(e=>{if(!/popup-closed|cancelled-popup/.test(e.code))alert('Não foi possível entrar ('+e.code+').')})};
acoes.sair=()=>app.auth().signOut();
const carrega=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
(async()=>{if(!location.protocol.startsWith('http')){msg='O login só funciona no app publicado na internet.';return pinta()}
try{for(const m of['app','auth','firestore'])await carrega(`https://www.gstatic.com/firebasejs/13.5.1/firebase-${m}-compat.js`);
app=firebase.initializeApp(FB,'dieta');app.auth().onAuthStateChanged(u=>{unsub?.();pronto=false;clearTimeout(timer);user=u;msg='';if(u)ouvir();pinta()})}catch(e){msg='Sem internet: o login volta quando reconectar.';pinta()}})();
