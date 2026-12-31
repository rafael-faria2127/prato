const KEY='dieta_v1',DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
/* pratos e itens criados pelo usuário entram junto com os de fábrica */
const ING0={...ING},R0={...R},SLOT_IDS=SLOTS.map(x=>x[0]);
/* café e lanche trocam pratos entre si; almoço e jantar também */
const GRUPO={cafe:['cafe','lanche'],lanche:['lanche','cafe'],almoco:['almoco','jantar'],jantar:['jantar','almoco']},serve=(p,s)=>!!p&&GRUPO[SLOT_IDS[s]].includes(p.s);
const txt=(v,n=80)=>String(v??'').replace(/[<>"&]/g,'').trim().slice(0,n);
const meus=o=>{const itens={},pratos={},comidas={};
for(const[k,v]of Object.entries(o?.comidas||{}))if(/^z\w+$/.test(k)&&v&&txt(v.n)&&+v.k>=0)comidas[k]={n:txt(v.n),k:+v.k||0,p:Math.max(0,+v.p||0),c:Math.max(0,+v.c||0),f:Math.max(0,+v.f||0),un:+v.un>0?+v.un:100,med:{},compra:null};
for(const[k,v]of Object.entries(o?.itens||{}))if(/^x\w+$/.test(k)&&v&&txt(v.n)&&+v.preco>0&&+v.tam>0&&['g','ml','un'].includes(v.u))itens[k]={n:txt(v.n),preco:+v.preco,tam:+v.tam,u:v.u,kcal:Math.max(0,+v.kcal||0),prot:Math.max(0,+v.prot||0)};
for(const[k,v]of Object.entries(o?.pratos||{})){if(!/^p\w+$/.test(k)||!v||!txt(v.n)||!SLOT_IDS.includes(v.s))continue;if(Array.isArray(v.livre)){const livre=v.livre.filter(a=>Array.isArray(a)&&(COMIDAS0[a[0]]||comidas[a[0]])&&+a[1]>0).map(a=>[a[0],Math.min(5000,+a[1])]);if(livre.length)pratos[k]={id:k,s:v.s,n:txt(v.n),min:Math.max(1,+v.min||5),livre,ing:{},passos:[]};continue}
const ing={};for(const[i,q]of Object.entries(v.ing||{}))if((ING0[i]||itens[i])&&+q>0)ing[i]=+q;
if(Object.keys(ing).length)pratos[k]={id:k,s:v.s,n:txt(v.n),min:Math.max(1,+v.min||1),ing,passos:(v.passos||[]).map(p=>txt(p,300)).filter(Boolean)}}
return{itens,pratos,comidas}};
const COMIDAS0={...COMIDAS};
/* prato livre: calcula calorias e macros e o que ele pede na lista de compras */
function deriva(p,porcao){const macro=[0,0,0,0],ing={};let parcial=false;for(const[id,g]of p.livre){const c=COMIDAS[id];['k','p','c','f'].forEach((x,i)=>macro[i]+=c[x]*g/100);
if(c.compra){const[i,fator]=c.compra;ing[i]=(ing[i]||0)+g*fator/porcao}else if(!['agua','cha','refrizero'].includes(id))parcial=true}return Object.assign(p,{macro,ing,parcial})}
let EXTRAS_R=[];
const aplica=({itens,pratos,comidas={},porcao=1,add={}})=>{for(const k of EXTRAS_R)delete R[k];EXTRAS_R=[];for(const k in COMIDAS)if(!COMIDAS0[k])delete COMIDAS[k];Object.assign(COMIDAS,comidas);for(const k in ING)if(!ING0[k])delete ING[k];for(const k in R)if(!R0[k])delete R[k];
for(const[k,v]of Object.entries(itens))ING[k]=[v.n,v.preco,v.tam,v.u,v.kcal,v.prot,'M','Meus itens'];for(const p of Object.values(pratos))if(p.livre)deriva(p,porcao);Object.assign(R,pratos);
/* acréscimos por refeição: ficam fora das listas de receitas, mas contam no custo e nas compras */
for(const[k,l]of Object.entries(add)){const livre=l.filter(a=>COMIDAS[a[0]]);if(!livre.length)continue;Object.defineProperty(R,'add-'+k,{value:deriva({id:'add-'+k,n:'Acréscimos',min:0,livre,passos:[]},porcao),configurable:true,enumerable:false,writable:true});EXTRAS_R.push('add-'+k)}};
const novo=()=>({t:0,semana:PADRAO.map(d=>[...d]),precos:{},casa:{},ok:{},porcao:1,facul:false,meta:150,itens:{},pratos:{},comidas:{},add:{},perfil:null,empresa:true,diario:{},diarioX:[],qtd:{},extras:[],off:{},fav:{}});
const valido=o=>{if(!o||!Array.isArray(o.semana)||o.semana.length!==7)return false;const p=meus(o).pratos;return o.semana.every(d=>Array.isArray(d)&&d.length===4&&d.every((id,i)=>serve(R0[id]||p[id],i)))};
/* só aceita campos conhecidos e com o tipo certo (backup de arquivo ou nuvem) */
const limpa=o=>{const n=novo();n.empresa=o?.empresa!==false;n.diarioX=(Array.isArray(o?.diarioX)?o.diarioX:[]).filter(x=>/^r\w+$/.test(x)).slice(-500);n.diario=juntaDiario(o?.diario,{},n.diarioX);if(!valido(o)){aplica(n);return n}n.porcao=[.85,1,1.15].includes(o.porcao)?o.porcao:1;Object.assign(n,meus(o));aplica(n);n.semana=o.semana.map(d=>[...d]);n.t=+o.t||0;n.facul=!!o.facul;n.meta=+o.meta>0?+o.meta:150;
for(const i in ING){const v=+(o.precos||{})[i];if(v>0)n.precos[i]=v;if((o.casa||{})[i])n.casa[i]=1;if((o.ok||{})[i])n.ok[i]=1;const q=(o.qtd||{})[i];if(q!=null&&+q>=0)n.qtd[i]=+q}
for(const x of Array.isArray(o.extras)?o.extras:[])if(x&&/^e\w+$/.test(x.id)&&txt(x.n))n.extras.push({id:x.id,n:txt(x.n),q:+x.q>=0?+x.q:1,p:+x.p>=0?+x.p:0,ok:!!x.ok});for(const[k,l]of Object.entries(o.add||{}))if(/^[0-6]-[0-3]$/.test(k)&&Array.isArray(l)){const v=l.filter(a=>Array.isArray(a)&&COMIDAS[a[0]]&&+a[1]>0).map(a=>[a[0],Math.min(5000,+a[1])]);if(v.length)n.add[k]=v}
const pf=o.perfil;if(pf&&+pf.peso>=30&&+pf.peso<=300&&+pf.alt>=120&&+pf.alt<=230&&+pf.idade>=18&&+pf.idade<=100)n.perfil={peso:+pf.peso,alt:+pf.alt,idade:+pf.idade,sexo:pf.sexo==='f'?'f':'m',ativ:[1.2,1.375,1.55,1.725].includes(+pf.ativ)?+pf.ativ:1.55,obj:['manter','ganhar','perder'].includes(pf.obj)?pf.obj:'manter'};aplica(n);
for(const k in o.off||{})if(/^[0-6]-[0-3]$/.test(k)&&o.off[k])n.off[k]=1;for(const k in o.fav||{})if(R[k]&&o.fav[k])n.fav[k]=1;return n};
let S;try{S=limpa(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=novo()}
let tela='compras',pick=null,busca='',filtroRef='',filtros={},limite=30,tenho={},porcoes=1,dia=(new Date().getDay()+6)%7;
const $=s=>document.querySelector(s),money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),num=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1});
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}resumoRitmo()};
const salva=()=>{S.t=Date.now();guarda();window.enviar&&enviar()};
const custoR=id=>custo(S.precos,id)*S.porcao;
const parcial=ids=>ids.some(id=>R[id].parcial);
/* de segunda a sexta o almoço pode ser na empresa: fica fora do cardápio, do custo e das compras */
const noEmpresa=(d,s)=>S.empresa&&d<5&&s===1,usa=(d,s)=>!S.off[d+'-'+s]&&!noEmpresa(d,s);
const ativos=()=>S.semana.map((d,i)=>d.flatMap((id,s)=>usa(i,s)?(S.add[i+'-'+s]?[id,'add-'+i+'-'+s]:[id]):[]));
const somaDia=(d,i)=>d.flatMap((id,s)=>usa(i,s)?(S.add[i+'-'+s]?[id,'add-'+i+'-'+s]:[id]):[]).reduce((a,id)=>{const n=nutri(id,S.porcao);return{c:a.c+custoR(id),k:a.k+n[0],p:a.p+n[1],cb:a.cb+n[2],g:a.g+n[3],min:a.min+R[id].min}},{c:0,k:0,p:0,cb:0,g:0,min:0});
const lista=()=>compras(ativos(),S.precos,{}).map(x=>{const f=S.porcao,sug=x.solto?Math.ceil(x.emb*f*20-1e-9)/20:Math.ceil(x.q*f/ING[x.i][2]-1e-9),emb=S.qtd[x.i]??sug,preco=S.precos[x.i]??ING[x.i][1];return{...x,q:x.q*f,uso:x.uso*f,sug,emb,preco,semPreco:preco==null,caixa:S.casa[x.i]?0:emb*(preco??0)}});
/* ofertas ainda válidas, por mercado */
let OFERTAS=[],ultima='';
const hoje=()=>new Date().toLocaleDateString('sv');
const ofertas=()=>{const at=OFERTAS.filter(o=>o.ate>=hoje());
if(!at.length)return`<section class="card"><h2>Ofertas nos mercados</h2><p class="m">Nenhuma oferta válida hoje nos preços verificados.${ultima?' Última: '+ultima+'.':''}</p></section>`;
return`<section class="card aviso"><h2>🔔 Ofertas válidas agora</h2>${[...new Set(at.map(o=>o.mercado))].map(m=>`<p><b>${m}</b></p><ul>${at.filter(o=>o.mercado===m).map(o=>`<li>${ING[o.i][0].split(' (')[0]}: <b>${money(o.preco)}</b> até ${o.ate.split('-').reverse().slice(0,2).join('/')}${S.precos[o.i]>o.preco?' · abaixo do seu preço':''}</li>`).join('')}</ul>`).join('')}</section>`};
const soma=(l,k)=>l.reduce((s,x)=>s+x[k],0);
const semPreco=ids=>falta(S.precos,ids);
const custoTxt=id=>{const n=semPreco([id]).length;return n?`${money(custoR(id))} + ${n} sem preço`:money(custoR(id))};
const fonte=i=>{const f=S.precos[i]?'M':ING[i][1]==null?'F':ING[i][6];return`<span class="tag ${f}">${FONTES[f]}</span>`};
const qtd=(i,q)=>{const u=ING[i][3];if(u==='un')return Math.ceil(q)+' un';q=Math.round(q);return q>=1000?num(q/1000)+(u==='g'?' kg':' L'):q+' '+u};
const nomeSlot=i=>i===1&&!S.empresa?SLOTS[1][1]:i===1&&dia>4?'Almoço':S.facul&&i===3?'Jantar (marmita na faculdade)':SLOTS[i][1];

const grafico=()=>{const t=S.semana.map(somaDia),max=Math.max(...t.map(x=>x.c),.01);
return`<div class="graf" role="img" aria-label="Custo por dia">${t.map((x,i)=>`<button data-ir="${i}" title="${DIAS[i]}: ${money(x.c)}"><small>${Math.round(x.c)}</small><i style="height:${Math.max(3,x.c/max*70)}px"></i><span>${DIAS[i]}</span></button>`).join('')}</div>`};
const resumo=()=>{const l=lista(),sp=semPreco(ativos().flat()).length,falta=l.filter(x=>!S.casa[x.i]&&!S.ok[x.i]).length;
return`<section class="card"><div class="row"><h2>Sua semana</h2><span class="m">${money(soma(l,'uso'))}${sp?' (parcial)':''}</span></div>${grafico()}
<div class="row prox"><span><b>Próximo passo:</b> ${sp?`preencher ${sp} preços.`:falta?`comprar ${falta} itens.`:'preparar as marmitas.'}</span><button data-tela="${sp?'precos':falta?'compras':'preparo'}">${sp?'Abrir preços':falta?'Abrir lista':'Ver preparo'}</button></div></section>`};
/* biblioteca de receitas */
const CARNES=['frango','peito','coxa','pernil','moida','linguica','presunto','sardinha','atum','tilapia','bife','acem','costelinha','bacon','salsicha'];
const limpaTxt=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const temFogo=/panela|frigideira|forno|cozinh|ferv|doure|dourar|refog|grelh|aqueça|frit|asse|airfryer|micro|toste|chapa|vapor|estoure|escalde|mexa os ovos/i;
const TAGS={fav:['★ Favoritas',(x)=>S.fav[x.id]],rapido:['Até 15 min',x=>x.min<=15],prot:['Muita proteína',x=>nutri(x.id)[1]>=30],frio:['Sem fogão',x=>x.passos.length>0&&!temFogo.test(x.passos.join(' '))&&!Object.keys(x.ing).some(i=>['ovo','moida','linguica','tapioca'].includes(i))],veg:['Sem carne',x=>!Object.keys(x.ing).some(i=>CARNES.includes(i))],air:['Airfryer',x=>/airfryer/i.test(x.n+x.passos.join(' '))],forno:['Forno',x=>/forno|asse /i.test(x.n+x.passos.join(' '))],preco:['Com preço completo',x=>!semPreco([x.id]).length],meu:['Minhas receitas',x=>S.pratos[x.id]]};
const icone=x=>{const t=limpaTxt(x.n),m=[[/vitamina|suco/,'🥤'],[/iogurte|creme de abacate|sorvete/,'🍨'],[/sopa|caldo|canja|creme de/,'🍲'],[/salada/,'🥗'],[/macarrao|lasanha|nhoque/,'🍝'],[/tilapia|peixe|atum|sardinha|moqueca/,'🐟'],[/pizza/,'🍕'],[/hamburguer/,'🍔'],[/sanduiche|pao|misto|wrap|cachorro|torrada|tostex/,'🥪'],[/panqueca|crepioca|tapioca|waffle|cuscuz/,'🥞'],[/omelete|ovo|fritada/,'🍳'],[/bolo|cookie|barrinha|bolinh|muffin|doce/,'🧁'],[/mingau|aveia|granola|canjica/,'🥣'],[/banana|fruta|maca|mamao|melancia/,'🍌'],[/frango|galinhada|coxa/,'🍗'],[/carne|bife|pernil|costelinha|linguica|kibe|feijoada/,'🥩']].find(a=>a[0].test(t));return m?m[1]:'🍛'};
const meta=id=>{const n=nutri(id,S.porcao);return`${R[id].livre?'Do meu jeito':R[id].min+' min'} · ${Math.round(n[0])} kcal · P ${Math.round(n[1])} · C ${Math.round(n[2])} · G ${Math.round(n[3])}`};
const ingredientes=(x,f)=>x.livre?x.livre.map(([i,g])=>[COMIDAS[i].n,Math.round(g)+' g/ml']):Object.entries(x.ing).map(([i,q])=>[ING[i][0].split(' (')[0],i==='sal'?'a gosto':qtd(i,q*f)]);
const preco=id=>semPreco([id]).length||R[id].parcial?'<span class="tag F">preço incompleto</span>':`<span class="tag">${money(custoR(id))}</span>`;
function achar(){const q=limpaTxt(busca.trim()),ref=pick?pick.s:filtroRef===''?null:+filtroRef,meus_=Object.keys(tenho);
let l=Object.values(R).filter(x=>(ref===null||serve(x,ref))&&Object.keys(filtros).every(f=>TAGS[f][1](x))&&(!q||q.split(/\s+/).every(p=>limpaTxt(x.n+' '+Object.keys(x.ing).map(i=>ING[i][0]).join(' ')).includes(p))));
if(meus_.length){const fal=x=>Object.keys(x.ing).filter(i=>!tenho[i]&&!['sal','oleo'].includes(i));l=l.filter(x=>fal(x).length<=1&&Object.keys(x.ing).some(i=>tenho[i])).sort((a,b)=>fal(a).length-fal(b).length)}
else l.sort((a,b)=>(S.fav[b.id]?1:0)-(S.fav[a.id]?1:0)||(ref!==null?(b.s===SLOT_IDS[ref])-(a.s===SLOT_IDS[ref]):0)||a.n.localeCompare(b.n,'pt-BR'));return l}
const cartao=x=>`<article class="rec"><button class="abre" data-ver="${x.id}"><span class="ico">${icone(x)}</span><span class="nome"><b>${x.n}</b><span class="m">${meta(x.id)}</span>${preco(x.id)}${Object.keys(tenho).length?(f=>f.length?` <span class="tag F">falta ${f.map(i=>ING[i][0].split(/ \(|,/)[0]).join(', ')}</span>`:' <span class="tag">você tem tudo</span>')(Object.keys(x.ing).filter(i=>!tenho[i]&&!['sal','oleo'].includes(i))):''}</span></button><button class="fav ${S.fav[x.id]?'on':''}" data-fav="${x.id}" aria-label="Favoritar">${S.fav[x.id]?'★':'☆'}</button>${pick?`<button class="pri esc" data-escolher="${x.id}">Escolher</button>`:''}</article>`;
const resultados=()=>{const l=achar();return`<p class="m conta-rec">${l.length} receita${l.length===1?'':'s'}</p><div class="recs">${l.slice(0,limite).map(cartao).join('')}</div>${l.length>limite?'<button class="largo" data-acao="mais">Mostrar mais</button>':''}${l.length?'':'<div class="card vazio">Nada encontrado. Tire um filtro ou busque outra palavra.</div>'}`};
const atualizaBusca=()=>{const r=$('#res');if(r)r.innerHTML=resultados()};
const CURTO=['Café','Almoço','Lanche','Jantar'];
const chip=(on,attr,t)=>`<button class="chip ${on?'on':''}" ${attr} aria-pressed="${!!on}">${t}</button>`;
function verReceita(id){const x=R[id];if(!x)return;const n=nutri(id,S.porcao),sp=semPreco([id]),d=dlg(),ref=pick?pick.s:SLOT_IDS.indexOf(x.s);
d.innerHTML=`<div class="topo"><span class="ico g">${icone(x)}</span><div><h2>${x.n}</h2><span class="m">${x.min} min · ${sp.length?`faltam ${sp.length} preços`:money(custoR(id)*porcoes)}</span></div><button class="x" data-fecha="1" aria-label="Fechar">✕</button></div>
<div class="kpis quatro-k"><div><b>${Math.round(n[0])}</b><span>kcal</span></div><div><b>${Math.round(n[1])} g</b><span>proteína</span></div><div><b>${Math.round(n[2])} g</b><span>carbo.</span></div><div><b>${Math.round(n[3])} g</b><span>gordura</span></div></div>
<div class="row"><h3>${x.livre?'O que entra':'Ingredientes'}</h3><div class="passo" ${x.livre?'hidden':''}><button data-porc="-1" aria-label="Menos porções">−</button><b>${porcoes} porç${porcoes>1?'ões':'ão'}</b><button data-porc="1" aria-label="Mais porções">+</button></div></div>
<ul class="ing">${ingredientes(x,S.porcao*porcoes).map(([n,q])=>`<li><span>${n}</span><b>${q}</b></li>`).join('')}</ul>
<h3 ${x.livre?'hidden':''}>Modo de fazer</h3><ol class="passos">${x.passos.map(p=>`<li><label><input type="checkbox"><span>${p}</span></label></li>`).join('')}</ol><p class="m" ${x.livre?'hidden':''}>Toque no passo para marcar. Pesos crus; os passos citam uma porção.</p>
<div class="poe"><select id="pd" aria-label="Dia">${DIAS.map((n,i)=>`<option value="${i}" ${i===dia?'selected':''}>${n}</option>`).join('')}</select><select id="ps" aria-label="Refeição">${CURTO.map((n,i)=>serve(x,i)?`<option value="${i}" ${i===ref?'selected':''}>${n}</option>`:'').join('')}</select><button class="pri" data-usar="${id}">Pôr no cardápio</button></div>
<div class="row fim"><button data-fav="${id}" data-re="1">${S.fav[id]?'★ Favorita':'☆ Favoritar'}</button>${S.pratos[id]?`<button ${x.livre?`data-editalivre="${id}"`:`data-prato="${id}"`}>Editar</button><button data-apaga="${id}">Excluir</button>`:`<button data-copia="${id}">Copiar e editar</button>`}</div>`;
if(!d.open){d.showModal();d.scrollTop=0}}
function poe(id,d,sl){if(noEmpresa(d,sl))return alert('Nesse dia o almoço é na empresa. Mude em Conta, Ajustes, se for almoçar em casa.');S.semana[d][sl]=id;delete S.off[d+'-'+sl];salva()}
const sorteia=(sl,evita=[])=>{const p=Object.values(R).filter(x=>!x.livre&&x.s===SLOT_IDS[sl]&&!evita.includes(x.id));return(p[Math.random()*p.length|0]||R[PADRAO[0][sl]]).id};
function gera(cond,nome){const nova=S.semana.map(d=>[...d]),usados=[];for(let sl=0;sl<4;sl++){const vale=x=>cond(x)&&(!x.livre||nome.startsWith('só de favoritas'));let base=Object.values(R).filter(x=>x.s===SLOT_IDS[sl]&&vale(x));if(base.length<7)base=Object.values(R).filter(x=>serve(x,sl)&&vale(x));if(!base.length)return alert('Não há receitas suficientes para "'+nome+'".');let fila=[];for(let d=0;d<7;d++){if(!fila.length)fila=[...base].sort(()=>Math.random()-.5);nova[d][sl]=fila.pop().id}}S.semana=nova;S.add={};aplica(S);salva();alert('Semana '+nome+' montada.')}
const agora=()=>{const h=new Date().getHours();return h<10?0:h<14?1:h<18?2:3};
const telas={
hoje(){const d=S.semana[dia],t=somaDia(d,dia),hojeI=(new Date().getDay()+6)%7,p=dia===hojeI?[0,1,2,3].find(s=>s>=agora()&&usa(dia,s)):undefined,h=new Date().getHours();
return`<div class="ola"><h2>${h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}!</h2><span class="m">${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</span></div>
${cartaoDiario()}
${p===undefined?'':`<button class="destaque" data-ver="${d[p]}"><span class="ico g">${icone(R[d[p]])}</span><span><small>Próxima refeição · ${nomeSlot(p)}</small><b>${R[d[p]].n}</b><em>${meta(d[p])}</em></span></button>`}
<div class="days">${DIAS.map((n,i)=>`<button class="${i===dia?'on':''}" data-dia="${i}">${n}</button>`).join('')}</div>
<div class="kpis"><div><b>${money(t.c)}</b><span>${semPreco(ativos()[dia]).length?'parcial: faltam '+semPreco(ativos()[dia]).length+' preços':parcial(ativos()[dia])?'custo parcial':'custo do dia'}</span></div><div><b>${Math.round(t.k)}</b><span>kcal (aprox.)</span></div><div><b>${Math.round(t.p)} g</b><span>proteína</span></div><div><b>${t.min} min</b><span>preparo</span></div></div>
${cartaoMetas(t)}
${S.facul?'<div class="card m">Modo faculdade: monte o jantar antes de sair e leve em bolsa térmica com gelo; sem geladeira, comida pronta não deve passar de 2 horas.</div>':''}
<section class="card"><div class="row"><h2>O que entra neste dia?</h2><span class="m">${d.filter((_,s)=>usa(dia,s)).length} de ${noEmpresa(dia,1)?'3 refeições em casa':'4 refeições'}</span></div><div class="quatro">${CURTO.map((n,s)=>chip(usa(dia,s),`data-inclui="${s}"`,noEmpresa(dia,s)?'Empresa':(usa(dia,s)?'✓ ':'')+n)).join('')}</div>
<div class="dois"><button data-acao="diatodo">Dia completo</button><button data-acao="semanatoda">Repetir na semana</button><button data-acao="abrir">Ver todos os preparos</button><button data-acao="variar">Sortear o dia</button></div></section>
<div class="grid">${d.map((id,s)=>{if(noEmpresa(dia,s))return`<section class="card slot-card"><h2 class="slot">Almoço na empresa</h2><p class="m">O cardápio muda a cada dia: depois de comer, escreva o que foi.</p><button class="largo pri" data-registrar="almoco">Registrar o almoço</button></section>`;if(!usa(dia,s))return'';const x=R[id];
return`<section class="card slot-card"><div class="row"><h2 class="slot">${nomeSlot(s)}</h2>${preco(id)}</div><button class="abre" data-ver="${id}"><span class="ico">${icone(x)}</span><span class="nome"><b>${x.n}</b><span class="m">${meta(id)}</span></span></button>
${resumoRef(s)}<div class="tres-b"><button class="pri" data-trocar="${s}">Trocar prato</button><button data-sortear="${s}">Sortear</button><button data-ver="${id}">${x.livre?'Detalhes':'Receita'}</button></div><button class="largo escreve" data-livre="${s}">✎ Escrever o que vou comer</button>${dia===hojeI?`<button class="largo" data-comi="${s}">✓ Comi isso hoje</button>`:''}
<details><summary>${x.livre?'O que entra':'Ingredientes e modo de fazer'}</summary><ul>${ingredientes(x,S.porcao).map(([n,q])=>`<li>${n}: ${q}</li>`).join('')}</ul><ol>${x.passos.map(p=>`<li>${p}</li>`).join('')}</ol></details></section>`}).join('')}</div>
<div class="days" style="margin-top:14px;grid-template-columns:1fr 1fr"><button data-tela="preparo">Preparo da semana</button><button data-tela="compras">Lista de compras</button></div>${resumo()}`},
receitas(){const n=Object.keys(R).length,tn=Object.keys(tenho).length,usados=[...new Set(Object.values(R).flatMap(x=>Object.keys(x.ing)))].filter(i=>!['sal','oleo'].includes(i)).sort((a,b)=>ING[a][0].localeCompare(ING[b][0],'pt-BR'));
return`${pick?`<div class="card aviso row"><span>Escolhendo o <b>${CURTO[pick.s].toLowerCase()}</b> de <b>${DIAS[pick.d]}</b></span><button data-acao="cancela">Cancelar</button></div>`:`<div class="row cab"><h2>${n} receitas</h2><button class="pri" data-novo="${SLOT_IDS[filtroRef===''?1:+filtroRef]}">+ Nova receita</button></div>`}
<input type="search" id="busca" placeholder="Buscar por nome ou ingrediente" value="${txt(busca,60)}" aria-label="Buscar receita">
${pick?'':`<div class="rolo">${chip(filtroRef==='','data-m=""','Todas')}${CURTO.map((t,i)=>chip(filtroRef===String(i),`data-m="${i}"`,t)).join('')}</div>`}
<div class="rolo">${Object.entries(TAGS).map(([k,[t]])=>chip(filtros[k],`data-f="${k}"`,t)).join('')}</div>
<details class="card tenho" ${tn?'open':''}><summary>O que tenho em casa${tn?` (${tn})`:''}</summary><p class="m">Toque no que você tem: aparecem as receitas que dá para fazer, faltando no máximo 1 item.</p><div class="nuvem">${usados.map(i=>chip(tenho[i],`data-tenho="${i}"`,ING[i][0].split(/ \(|,/)[0])).join('')}</div>${tn?'<button data-acao="limpatenho">Limpar</button>':''}</details>
<div id="res">${resultados()}</div>`},
semana(){const t=S.semana.map(somaDia),uso=soma(t,'c'),sp=semPreco(ativos().flat()).length;
return`<div class="card"><div class="row"><h2>Semana: ${money(uso)}${sp?' (parcial)':''}</h2><span class="m">${money(uso/7)} por dia</span></div><p>${sp?`Faltam ${sp} preços de Jacutinga (aba Preços) para fechar o total.`:(uso<=S.meta?'Dentro da meta de ':'Acima da meta de ')+money(S.meta)+'.'}</p>
<h3>Montar a semana</h3><div class="dois"><button class="pri" data-gera="variada">Variada</button><button data-gera="rapida">Rápida</button><button data-gera="prot">Mais proteína</button><button data-gera="veg">Sem carne</button><button data-gera="fav">Só favoritas</button><button data-acao="barato">Mais barata</button></div><button class="largo" data-acao="padrao">Voltar ao cardápio original</button></div>
<div class="card"><h2>Custo por dia (R$)</h2>${grafico()}</div>
<div class="grid">${S.semana.map((d,i)=>`<section class="card"><div class="row"><h2>${DIAS[i]}</h2><button data-ir="${i}">Abrir · ${money(t[i].c)}</button></div>${d.map((id,s)=>usa(i,s)?`<button class="linha" data-ver="${id}"><span>${icone(R[id])}</span><span><small>${CURTO[s]}</small>${R[id].n}</span></button>`:'').join('')||'<p class="m">Nada incluído</p>'}</section>`).join('')}</div>
<button class="largo pri" data-tela="preparo">Ver preparo da semana</button>`},
compras(){const l=lista(),dentro=l.filter(x=>!S.casa[x.i]),ex=S.extras,
total=soma(dentro,'caixa')+ex.reduce((s,x)=>s+x.q*x.p,0),carrinho=soma(dentro.filter(x=>S.ok[x.i]),'caixa')+ex.filter(x=>x.ok).reduce((s,x)=>s+x.q*x.p,0),
feitos=dentro.filter(x=>S.ok[x.i]).length+ex.filter(x=>x.ok).length,n=dentro.length+ex.length,sp=dentro.filter(x=>x.semPreco).length,fora=l.filter(x=>S.casa[x.i]);
const num_=(attr,v,rot,passo)=>`<label>${rot}<input type="number" min="0" step="${passo}" inputmode="decimal" ${attr} value="${v??''}" placeholder="—"></label>`;
const item=(marca,nome,sub,campos,valor,feito,tirar)=>`<div class="item ${feito?'feito':''}">${marca}<div class="nome"><b>${nome}</b><span class="m">${sub}</span></div><button class="x" ${tirar} aria-label="Tirar da lista">✕</button><div class="campos">${campos}<strong>${valor}</strong></div></div>`;
return`<div class="total"><div><span>Total da lista${sp?' (parcial)':''}</span><b>${money(total)}</b></div><div><span>No carrinho · ${feitos} de ${n}</span><b>${money(carrinho)}</b></div><i style="width:${n?feitos/n*100:0}%"></i></div>
${ofertas()}<h2>Lista sugerida para a semana</h2><p class="m">Marque o que pegar. Altere quantidade e preço como vir na prateleira.${sp?` Faltam ${sp} preços.`:''}</p>
<div class="row acoes"><button class="pri" data-item-extra="1">+ Adicionar item</button><button data-acao="zap">WhatsApp</button><button data-acao="limpar">Refazer sugestão</button></div>
<div class="grid">${[...new Set(dentro.map(x=>x.setor))].map(s=>`<section class="card"><h2>${s}</h2>${dentro.filter(x=>x.setor===s).map(x=>item(`<input type="checkbox" data-ok="${x.i}" ${S.ok[x.i]?'checked':''} aria-label="Peguei ${x.n}">`,x.n,`a semana usa ${qtd(x.i,x.q)}`,num_(`data-qtd="${x.i}"`,x.emb,x.solto?'kg':'qtd','any')+num_(`data-preco="${x.i}"`,x.preco?.toFixed(2),x.solto?'R$/kg':'R$ cada','0.01'),x.semPreco?'—':money(x.caixa),S.ok[x.i],`data-fora="${x.i}"`)).join('')}</section>`).join('')}
${ex.length?`<section class="card"><h2>Adicionados por você</h2>${ex.map(x=>item(`<input type="checkbox" data-exok="${x.id}" ${x.ok?'checked':''} aria-label="Peguei ${x.n}">`,x.n,'item extra',num_(`data-exq="${x.id}"`,x.q,'qtd','any')+num_(`data-exp="${x.id}"`,x.p.toFixed(2),'R$ cada','0.01'),money(x.q*x.p),x.ok,`data-exfora="${x.id}"`)).join('')}</section>`:''}</div>
${fora.length?`<section class="card"><h2>Fora da lista (já tenho)</h2><div class="row chips">${fora.map(x=>`<button data-volta="${x.i}">+ ${x.n.split(' (')[0]}</button>`).join('')}</div></section>`:''}`},
preparo(){const bloco=(nome,dias)=>{const t=compras(dias,{}),q=i=>(t.find(x=>x.i===i)?.q||0)*S.porcao,f=q('frango')+q('peito');
return`<section class="card"><h2>${nome}</h2><ul>${q('feijao')?`<li>Feijão cru: <b>${qtd('feijao',q('feijao'))}</b></li>`:''}${q('arroz')?`<li>Arroz cru: <b>${qtd('arroz',q('arroz'))}</b></li>`:''}${f?`<li>Frango da semana nesse bloco: <b>${qtd('frango',f)}</b></li>`:''}${t.filter(x=>['moida','bife','acem','pernil','linguica','tilapia','costelinha','coxa','lentilha','grao'].includes(x.i)).map(x=>`<li>${x.n.split(/ \(|,/)[0]}: <b>${qtd(x.i,x.q*S.porcao)}</b></li>`).join('')}</ul><h3>Pratos</h3><ul>${[...new Set(dias.flat())].map(id=>`<li><button class="link" data-ver="${id}">${R[id].n}</button></li>`).join('')}</ul></section>`};
return`<div class="card"><h2>Preparo da semana: cerca de 1h30, duas vezes</h2><p>Domingo (para seg–qua) e quarta à noite (para qui–dom). Nas férias, ou depois das 17h.</p></div>
<div class="grid">${bloco('Domingo → seg, ter, qua',ativos().slice(0,3))}${bloco('Quarta → qui a dom',ativos().slice(3))}
<section class="card"><h2>Ordem na cozinha</h2><ol><li><b>0 min:</b> feijão (deixado de molho 8 h, água descartada) na pressão com água 3 dedos acima; 30 min após pegar pressão. Só abra depois de sair todo o vapor.</li><li><b>5 min:</b> frango na outra panela com sal, alho e cebola.</li><li><b>15 min:</b> arroz: refogue alho no óleo, junte o arroz e o dobro de água, fogo baixo e tampa por 18 min.</li><li><b>40 min:</b> tempere o feijão com alho refogado; desfie o frango.</li><li><b>55 min:</b> lave e corte os legumes.</li><li><b>70 min:</b> monte os potes, espere parar o vapor e guarde.</li></ol></section>
<section class="card"><h2>Guardar com segurança</h2><ul><li>Geladeira em até 2 horas depois de pronto.</li><li>Na geladeira: até 3 dias. O que for para o 4º dia vai ao congelador.</li><li>Reaqueça até sair vapor. Salada vai em pote separado.</li></ul></section></div>`},
precos(){return`<div class="card row"><span>Falta um ingrediente?</span><button class="pri" data-item="">+ Novo ingrediente</button></div><div class="card"><p>Só há preços de Jacutinga aqui${verificado?' (ofertas verificadas em '+verificado+')':''}. Ofertas têm validade curta: confira a data de cada preço. Os campos vazios aparecem primeiro: preencha com o que vir no mercado. O encarte do Antonelli valeu só em 21 e 22/12, e a página de ofertas do Serra Azul Jacutinga estava vazia em 28/12.</p></div>
<div class="card"><table><tr><th>Item</th><th>R$</th></tr>${Object.entries(ING).sort((a,b)=>(a[1][1]!=null)-(b[1][1]!=null)).map(([i,v])=>`<tr><td>${v[0]}<div>${fonte(i)}</div>${S.itens[i]?`<button data-item="${i}">Editar</button> <button data-tira="${i}">Excluir</button>`:''}</td><td><input type="number" step="0.01" min="0" inputmode="decimal" data-preco="${i}" value="${(S.precos[i]??v[1])?.toFixed(2)??''}" aria-label="${v[0]}"></td></tr>`).join('')}</table><button data-acao="precos">Restaurar preços originais</button></div>`},
conta(){return`<div class="grid"><section class="card"><h2>Conta Google</h2>${window.contaHtml?contaHtml():'<p class="m">Carregando…</p>'}</section>
<section class="card"><h2>Backup em arquivo</h2><div class="row"><button class="pri" data-acao="exportar">Baixar backup</button><button data-acao="importar">Restaurar backup</button></div><input type="file" id="arq" accept=".json" hidden></section>
<section class="card"><h2>Ajustes</h2><label>Tamanho das porções<select data-cfg="porcao">${[[.85,'Menor'],[1,'Padrão'],[1.15,'Maior']].map(([v,n])=>`<option value="${v}" ${S.porcao===v?'selected':''}>${n}</option>`).join('')}</select></label>
<label class="row">Meta de gasto na semana (R$)<input type="number" min="1" data-cfg="meta" value="${S.meta}"></label><label class="row" style="margin-top:10px">Almoço de seg. a sex. na empresa<input type="checkbox" id="empresa" ${S.empresa?'checked':''}></label><label class="row" style="margin-top:10px">Modo faculdade (a partir de fevereiro)<input type="checkbox" data-cfg="facul" ${S.facul?'checked':''}></label></section>
${cartaoIA()}<section class="card"><h2>Sobre os números</h2><p class="m">Calorias e proteínas são estimativas e o cardápio não substitui um nutricionista. Se tiver alergia, problema de saúde ou o peso mudar sem você querer, procure um.</p></section></div>`}};
telas.ajuda=()=>`<div class="card"><h2>Como usar</h2><ol><li><b>O que eu comi:</b> no Início, toque em Registrar o que comi e escreva o dia ou a refeição. Confira os gramas e salve. Diga o preparo e a marca (linguiça toscana assada, Tang de uva, Coca zero). Use ⇄ para trocar o tipo e a busca para acrescentar. Itens marcados como valor estimado não vieram de tabela ou rótulo. Com a chave de IA (em Conta) também dá para mandar foto.</li><li><b>Almoço na empresa:</b> de segunda a sexta ele fica fora do cardápio e das compras. Dá para mudar em Conta.</li><li><b>Início:</b> a próxima refeição, o resumo do dia e os botões Trocar, Sortear e Receita.</li><li><b>O que entra no dia:</b> toque em Café, Almoço, Lanche ou Jantar para incluir ou tirar. Custo e lista acompanham.</li><li><b>Escrever o que vou comer:</b> digite, por exemplo, "2 ovos em um omelete e um copo de café com leite de 400ml", toque em Calcular, confira as quantidades e salve na refeição. Calorias e macros são aproximados.</li><li><b>Meta do dia:</b> toque em "Calcular minha meta". As barras mostram o % de calorias, proteína, carboidrato e gordura. Em cada refeição, "Completar 100%" sugere o que somar ou trocar.</li><li><b>Receitas:</b> busque por nome ou ingrediente, filtre, marque favoritas com ☆ e use "O que tenho em casa". Toque na receita para ver o passo a passo, mudar as porções e pôr no cardápio.</li><li><b>+ Nova receita:</b> crie a sua, ou use "Copiar e editar" em uma pronta.</li><li><b>Semana:</b> monte a semana variada, rápida, com mais proteína, sem carne, só favoritas ou a mais barata.</li><li><b>Compras:</b> é a primeira tela. Marque o que pegar, ajuste quantidade e preço e use ✕ no que já tem.</li><li><b>Preços:</b> corrija o que viu no mercado e cadastre ingredientes novos.</li><li><b>Preparo:</b> (botão no Início e na Semana) quanto cozinhar no domingo e na quarta.</li><li><b>Conta:</b> entre com o Google para usar no celular e no PC, baixe backups e ajuste porções.</li></ol><p><b>Instalar no celular:</b> no Chrome, toque nos três pontos e em "Adicionar à tela inicial".</p></div>`;
/* metas do dia e de cada refeição */
const NUTRI=[['Calorias','kcal'],['Proteína','g'],['Carboidrato','g'],['Gordura','g']],PARTE=[.25,.35,.15,.25];
function calcAlvo(p){if(!p)return[2000,100,250,67];const basal=10*p.peso+6.25*p.alt-5*p.idade+(p.sexo==='f'?-161:5),gasto=basal*p.ativ,k=Math.round(Math.max(basal,gasto+(p.obj==='ganhar'?300:p.obj==='perder'?-350:0))/10)*10,prot=Math.round(p.peso*(p.obj==='manter'?1.6:1.8)),gord=Math.round(p.peso*.9);return[k,prot,Math.max(0,Math.round((k-prot*4-gord*9)/4)),gord]}
const alvoRef=sl=>calcAlvo(S.perfil).map(v=>v*PARTE[sl]);
const nutriRef=(d,sl)=>{const a=nutri(S.semana[d][sl],S.porcao),x=S.add[d+'-'+sl]?R['add-'+d+'-'+sl].macro:[0,0,0,0];return a.map((v,i)=>v+x[i])};
const pct=(v,a)=>a?Math.round(v/a*100):0;
const barras=(v,a)=>NUTRI.map(([n,u],i)=>{const p=pct(v[i],a[i]),d=Math.round(a[i]-v[i]),est=p<90?'falta':p>110?'passou':'ok';return`<div class="meta ${est}"><div class="row"><b>${n} · ${p}%</b><span class="m">${Math.round(v[i])} de ${Math.round(a[i])} ${u} · ${est==='ok'?'✓ na meta':d>0?'faltam '+d+' '+u:'passou '+-d+' '+u}</span></div><i><s style="width:${Math.min(100,p)}%"></s></i></div>`}).join('');
function cartaoMetas(t){const emp=noEmpresa(dia,1),v=[t.k,t.p,t.cb,t.g],a=calcAlvo(S.perfil).map(x=>emp?Math.round(x*(1-PARTE[1])):x),ok=v.filter((x,i)=>pct(x,a[i])>=90&&pct(x,a[i])<=110).length,falta=NUTRI.filter((_,i)=>pct(v[i],a[i])<90).map(x=>x[0].toLowerCase());
return`<section class="card metas"><div class="row"><h2>Cardápio de casa x meta</h2><span class="m">${ok} de 4 na meta</span></div>${emp?'<p class="m">Reservei 35% da meta para o almoço na empresa.</p>':''}${barras(v,a)}<p class="m">${falta.length?'Falta completar: <b>'+falta.join(', ')+'</b>. Toque em "Completar 100%" numa refeição.':'Nada abaixo da meta hoje.'}${S.perfil?'':' Meta padrão de 2.000 kcal: calcule a sua.'}</p><div class="dois"><button data-metas="1">${S.perfil?'Ajustar minha meta':'Calcular minha meta'}</button><button class="pri" data-livre="">✎ Escrever o que vou comer</button></div></section>`}
function resumoRef(sl){const v=nutriRef(dia,sl),a=alvoRef(sl),ex=S.add[dia+'-'+sl]||[];
return`${ex.length?`<div class="extras">${ex.map(([i,g],n)=>`<button class="chip" data-tiraadd="${sl}-${n}" aria-label="Tirar ${COMIDAS[i].n}">+ ${COMIDAS[i].n} ${Math.round(g)} ✕</button>`).join('')}</div>`:''}<p class="m resumo-ref">Da meta desta refeição: <b>${pct(v[0],a[0])}%</b> kcal · <b>${pct(v[1],a[1])}%</b> proteína</p><button class="largo completar" data-completar="${sl}">Completar 100%</button>`}
/* erro em relação à meta: passar pesa mais que faltar */
const erro=(v,a)=>v.reduce((s,x,i)=>{const d=(x-a[i])/(a[i]||1);return s+[2,2,1,1][i]*(d>0?d*1.5:-d)},0);
const ACRESCIMOS=[['ovo',100],['leite',200],['banana',80],['pao',50],['arroz',100],['feijao',100],['frango',100],['aveia',30],['pasta',20],['amendoim',30],['iogurte',170],['mussarela',30],['atum',60],['batatadoce',150],['macarrao',100],['mandioca',100],['tapioca',70],['maca',130],['abacate',100],['oleo',8],['bife',100],['sardinha',60],['salada',100],['cuscuz',135]];
function sugestoes(sl){const v=nutriRef(dia,sl),a=alvoRef(sl),e=erro(v,a);
const leve=['ovo','leite','banana','pao','aveia','pasta','amendoim','iogurte','mussarela','tapioca','maca','cuscuz','abacate'],prato=['arroz','feijao','frango','bife','ovo','atum','sardinha','macarrao','mandioca','batatadoce','salada','oleo','banana'],cabe=SLOT_IDS[sl]==='cafe'||SLOT_IDS[sl]==='lanche'?leve:prato;
const somar=ACRESCIMOS.filter(x=>cabe.includes(x[0])).map(([id,g])=>{const c=COMIDAS[id],n=[v[0]+c.k*g/100,v[1]+c.p*g/100,v[2]+c.c*g/100,v[3]+c.f*g/100];return{id,g,n,ganho:e-erro(n,a)}}).filter(x=>x.ganho>.02).sort((x,y)=>y.ganho-x.ganho).slice(0,5);
const x=S.add[dia+'-'+sl]?R['add-'+dia+'-'+sl].macro:[0,0,0,0],atual=S.semana[dia][sl];
const trocar=Object.values(R).filter(r=>!r.livre&&r.id!==atual&&serve(r,sl)&&r.s===SLOT_IDS[sl]).map(r=>({r,e:erro(nutri(r.id,S.porcao).map((q,i)=>q+x[i]),a)})).filter(o=>o.e<e-.15).sort((p,q)=>p.e-q.e).slice(0,4);
return{v,a,somar,trocar}}
let completando=0;
function abreCompletar(sl){completando=sl;const{v,a,somar,trocar}=sugestoes(sl),d=dlg(),y=d.scrollTop;
d.innerHTML=`<div class="topo"><span class="ico">🎯</span><div><h2>Completar ${CURTO[sl].toLowerCase()}</h2><span class="m">${DIAS[dia]} · ${Math.round(PARTE[sl]*100)}% da meta do dia</span></div><button class="x" data-fecha="1" aria-label="Fechar">✕</button></div>${barras(v,a)}
<h3>Acrescentar nesta refeição</h3>${somar.map(o=>{const c=COMIDAS[o.id],dk=Math.round(c.k*o.g/100),dp=Math.round(c.p*o.g/100);return`<div class="lin"><span class="ln"><b>${c.n} · ${o.g} g/ml</b><small class="m">+${dk} kcal · +${dp} g prot. → ${pct(o.n[0],a[0])}% kcal, ${pct(o.n[1],a[1])}% prot.</small></span><button class="pri" data-acrescenta="${o.id}:${o.g}">+ Somar</button></div>`}).join('')||(v.every((x,i)=>x>=a[i]*.9)?'<p class="m">✓ Esta refeição já cobre a meta.</p>':'<p class="m">Somar mais passaria da meta em outro item. Veja as trocas abaixo ou reduza a porção.</p>')}
<h3>Ou trocar o prato</h3>${trocar.map(({r})=>{const n=nutri(r.id,S.porcao);return`<div class="lin"><span class="ln"><b>${r.n}</b><small class="m">${Math.round(n[0])} kcal · P ${Math.round(n[1])} · C ${Math.round(n[2])} · G ${Math.round(n[3])}</small></span><button data-troca="${r.id}">Trocar</button></div>`}).join('')||'<p class="m">O prato atual já é um dos mais próximos da meta.</p>'}`;
if(!d.open)d.showModal();d.scrollTop=y}
function abreMetas(){const p=S.perfil||{sexo:'m',ativ:1.55,obj:'manter'},num=(n,r,v)=>`<label>${r}<input name="${n}" type="number" step="any" inputmode="decimal" required value="${v??''}"></label>`,sel=(n,r,ops,v)=>`<label>${r}<select name="${n}">${ops.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
abre(`<h2>Minha meta diária</h2>${num('peso','Peso (kg)',p.peso)}${num('alt','Altura (cm)',p.alt)}${num('idade','Idade (18 ou mais)',p.idade)}${sel('sexo','Sexo',[['m','Masculino'],['f','Feminino']],p.sexo)}${sel('ativ','Atividade',[[1.2,'Parado'],[1.375,'Leve (1–2 treinos)'],[1.55,'Moderada (3–5 treinos)'],[1.725,'Intensa (6–7 treinos)']],p.ativ)}${sel('obj','Objetivo',[['manter','Manter o peso'],['ganhar','Ganhar massa'],['perder','Perder gordura']],p.obj)}<p class="m">Estimativa pela fórmula de Mifflin-St Jeor. Não substitui um nutricionista.</p>`,f=>{const o=Object.fromEntries(new FormData(f));if(!(+o.idade>=18&&+o.peso>=30&&+o.peso<=300&&+o.alt>=120&&+o.alt<=230)){alert('Confira os valores: idade a partir de 18, peso em kg e altura em centímetros.');return false}S.perfil={peso:+o.peso,alt:+o.alt,idade:+o.idade,sexo:o.sexo,ativ:+o.ativ,obj:o.obj}})}
/* escrever o que vou comer */
let livre=null;
const somaLivre=()=>livre.itens.reduce((a,[id,g])=>{const c=COMIDAS[id];return[a[0]+c.k*g/100,a[1]+c.p*g/100,a[2]+c.c*g/100,a[3]+c.f*g/100]},[0,0,0,0]);
const totalLivre=()=>somaLivre().map((v,i)=>`<div><b>${Math.round(v)}${i?' g':''}</b><span>${['kcal','proteína','carbo.','gordura'][i]}</span></div>`).join('');
function abreLivre(sl,id){const p=id&&S.pratos[id];if(!p&&noEmpresa(dia,sl===''?agora():+sl))return abreRegistro(1);livre={id:id||'',d:dia,s:p?SLOT_IDS.indexOf(p.s):sl===''?agora():+sl,texto:'',itens:p?p.livre.map(a=>[...a]):[],sobras:[],semana:false,novo:false};
if(!p){const atual=R[S.semana[dia][livre.s]];if(atual.livre){livre.id=atual.id;livre.itens=atual.livre.map(a=>[...a])}}pintaLivre()}
function pintaLivre(){const d=dlg(),y=d.scrollTop,l=livre;
d.innerHTML=`<div class="topo"><span class="ico">✎</span><div><h2>O que você vai comer?</h2><span class="m">${DIAS[l.d]} · escreva do seu jeito</span></div><button class="x" data-fecha="1" aria-label="Fechar">✕</button></div>
<div class="quatro">${CURTO.map((n,i)=>chip(l.s===i,`data-lref="${i}"`,n)).join('')}</div>
<textarea id="ltexto" rows="3" placeholder="Ex.: 2 ovos em um omelete e um copo de café com leite de 400ml" aria-label="O que vai comer">${txt(l.texto,300)}</textarea>
<button class="pri largo" data-lcalc="1">Calcular</button>
${l.sobras.length?`<div class="card aviso">Não reconheci: <b>${l.sobras.map(x=>txt(x,60)).join(', ')}</b>. Escolha na lista abaixo ou cadastre o alimento.</div>`:''}
${l.itens.length?`<div class="kpis quatro-k" id="ltot">${totalLivre()}</div>${l.itens.map(([id,g],i)=>`<div class="lin"><span class="ln"><b>${COMIDAS[id].n}</b><small class="m" id="lk${i}">${Math.round(COMIDAS[id].k*g/100)} kcal</small></span><input type="number" min="0" step="any" inputmode="decimal" value="${g}" data-lg="${i}" aria-label="Quantidade de ${COMIDAS[id].n} em gramas ou ml"><span class="m">g/ml</span><button class="x" data-ltira="${i}" aria-label="Remover">✕</button></div>`).join('')}<p class="m">Confira as quantidades. Café com leite conta metade de cada, sem açúcar; o omelete leva um fio de óleo.</p>`:''}
<input type="search" id="lbusca" placeholder="Buscar alimento, prato ou bebida" aria-label="Buscar alimento"><div id="lres" class="achados"></div>
<button class="link" data-lnovo="1">Não achei: cadastrar alimento</button>
${l.novo?`<div class="card" id="lform"><label>Nome<input id="zn"></label><p class="m">Valores por 100 g ou 100 ml (estão no rótulo).</p><div class="dois"><label>kcal<input id="zk" type="number" min="0" step="any"></label><label>Proteína (g)<input id="zp" type="number" min="0" step="any"></label><label>Carboidrato (g)<input id="zc" type="number" min="0" step="any"></label><label>Gordura (g)<input id="zf" type="number" min="0" step="any"></label></div><button class="largo" data-lcria="1">Guardar alimento</button></div>`:''}
<label class="row"><span>Repetir nos 7 dias</span><input type="checkbox" id="lsem" ${l.semana?'checked':''}></label>
<button class="pri largo" data-lsalva="1">Salvar no ${CURTO[l.s].toLowerCase()}</button>`;
if(!d.open)d.showModal();d.scrollTop=y}
function salvaLivre(){const l=livre;l.itens=l.itens.filter(a=>a[1]>0);if(!l.itens.length)return alert('Escreva o que vai comer e toque em Calcular.');
/* reaproveita o prato só se ele não estiver em outro dia */
const usado=S.semana.some((d,i)=>d.some((x,s)=>x===l.id&&!(i===l.d&&s===l.s))),k=l.id&&!usado?l.id:novoId('p');
const nome=l.itens.map(([i])=>COMIDAS[i].n.replace(/ (cozid[oa]|grelhad[oa]|assad[oa]|sem açúcar|integral|em flocos)$/i,'')).filter((n,i,a)=>a.indexOf(n)===i&&n!=='Óleo ou azeite');
S.pratos[k]={id:k,s:SLOT_IDS[l.s],n:txt(nome.join(', '))||'Meu prato',min:5,livre:l.itens,ing:{},passos:[]};aplica(S);
for(let d=0;d<7;d++)if(l.semana||d===l.d){S.semana[d][l.s]=k;delete S.off[d+'-'+l.s];delete S.add[d+'-'+l.s]}
aplica(S);
dia=l.d;salva();dlg().close();tela='hoje';render()}
/* cadastro de ingredientes e pratos */
const dlg=()=>$('#dlg'),novoId=l=>l+Date.now().toString(36);
const campo=(n,r,v,a='')=>`<label>${r}<input name="${n}" value="${v??''}" ${a}></label>`;
function abre(html,ok){const d=dlg();d.innerHTML=`<form>${html}<div class="row"><button type="button" id="fecha">Cancelar</button><button class="pri">Salvar</button></div></form>`;d.querySelector('#fecha').onclick=()=>d.close();
d.querySelector('form').onsubmit=e=>{e.preventDefault();if(ok(e.target)!==false){d.close();salva();render()}};d.showModal()}
function formItem(id){const v=S.itens[id]||{u:'g'},dec='type="number" step="any" min="0" inputmode="decimal"';
abre(`<h2>${id?'Editar':'Novo'} ingrediente</h2>${campo('n','Nome',v.n,'required')}${campo('preco','Preço da embalagem (R$)',v.preco,dec+' required')}${campo('tam','Tamanho da embalagem',v.tam,dec+' required')}<label>Unidade<select name="u">${[['g','gramas'],['ml','mililitros'],['un','unidades']].map(([a,b])=>`<option value="${a}" ${v.u===a?'selected':''}>${b}</option>`).join('')}</select></label>${campo('kcal','Calorias por 100 g/ml ou por unidade (opcional)',v.kcal,dec)}${campo('prot','Proteína (g) na mesma medida (opcional)',v.prot,dec)}`,f=>{
const k=id||novoId('x'),o=meus({itens:{[k]:Object.fromEntries(new FormData(f))}}).itens[k];if(!o){alert('Preencha nome, preço e tamanho maiores que zero.');return false}
S.itens[k]=o;delete S.precos[k];aplica(S)})}
function formPrato(id,slot,base){const v=base||{s:slot,n:'',min:15,ing:{},passos:[]};
const linha=(i,q)=>`<div class="lin"><select name="i" aria-label="Ingrediente">${Object.entries(ING).map(([k,x])=>`<option value="${k}" ${k===i?'selected':''}>${x[0].split(' (')[0]} (${x[3]})</option>`).join('')}</select><input name="q" type="number" step="any" min="0" value="${q??''}" placeholder="qtd" aria-label="Quantidade"><button type="button" class="x" aria-label="Remover">✕</button></div>`;
abre(`<h2>${id?'Editar':'Novo'} prato</h2>${campo('n','Nome do prato',v.n,'required')}<label>Refeição<select name="s">${SLOTS.map(([k,n])=>`<option value="${k}" ${k===v.s?'selected':''}>${n}</option>`).join('')}</select></label>${campo('min','Tempo (minutos)',v.min,'type="number" min="1" required')}<p>Ingredientes por porção</p><div id="linhas">${(Object.entries(v.ing).length?Object.entries(v.ing):[['arroz','']]).map(([i,q])=>linha(i,q)).join('')}</div><button type="button" id="mais">+ Ingrediente</button><label>Modo de fazer (um passo por linha)<textarea name="passos" rows="5">${v.passos.join('\n')}</textarea></label>`,f=>{
const ing={};f.querySelectorAll('.lin').forEach(l=>{const i=l.querySelector('select').value,q=+l.querySelector('input').value;if(q>0)ing[i]=(ing[i]||0)+q});
const k=id||novoId('p'),o=meus({itens:S.itens,pratos:{[k]:{s:f.elements.s.value,n:f.elements.n.value,min:f.elements.min.value,ing,passos:f.elements.passos.value.split('\n')}}}).pratos[k];
if(!o){alert('Informe o nome e pelo menos um ingrediente com quantidade.');return false}
S.pratos[k]=o;aplica(S);S.semana.forEach((d,i)=>d.forEach((x,sl)=>{if(x===k&&!serve(o,sl))d[sl]=PADRAO[i][sl]}));if(!id)S.semana[dia][SLOT_IDS.indexOf(o.s)]=k});
dlg().querySelector('#mais').onclick=()=>dlg().querySelector('#linhas').insertAdjacentHTML('beforeend',linha('arroz',''));
dlg().querySelector('#linhas').onclick=e=>{if(e.target.classList.contains('x'))e.target.parentNode.remove()}}
function apagaPrato(id){if(!confirm('Excluir o prato "'+R[id].n+'"?'))return;S.semana.forEach((d,i)=>d.forEach((x,s)=>{if(x===id)d[s]=PADRAO[i][s]}));delete S.pratos[id];delete S.fav[id];aplica(S);salva()}
function apagaItem(id){const usa=Object.values(S.pratos).filter(p=>p.ing[id]);if(usa.length)return alert('Tire este ingrediente destes pratos primeiro: '+usa.map(p=>p.n).join(', '));if(!confirm('Excluir este ingrediente?'))return;for(const k of['itens','precos','casa','ok'])delete S[k][id];aplica(S);salva()}
const ABAS=[['hoje','Início'],['receitas','Receitas'],['semana','Semana'],['compras','Compras'],['precos','Preços'],['conta','Conta']];
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ICONES={receitas:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',hoje:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',semana:'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',compras:'M3 4h2l2.5 11h10l2-8H6M9 20h.01M17 20h.01',preparo:'M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM3 10h18M9 6V4M15 6V4',precos:'M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01',conta:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6'};
/* redesenha depois que o toque termina e devolve o foco ao campo que a pessoa escolheu */
function redesenha(){setTimeout(()=>{const a=document.activeElement,k=a&&['qtd','preco','exq','exp','ok','exok'].find(n=>a.dataset&&a.dataset[n]!==undefined),v=k&&a.dataset[k];render();if(k)document.querySelector(`[data-${k}="${v}"]`)?.focus({preventScroll:true})},0)}
function render(){$('#app').innerHTML=telas[tela]();$('#nav').innerHTML=ABAS.map(([k,n])=>`<button class="${k===tela?'on':''}" data-tela="${k}">${ic(ICONES[k])}<span>${n}</span></button>`).join('')}

const acoes={
diatodo(){for(let s=0;s<4;s++)delete S.off[dia+'-'+s];salva()},
semanatoda(){for(let d=0;d<7;d++)for(let s=0;s<4;s++){if(noEmpresa(dia,s))continue;S.off[dia+'-'+s]?S.off[d+'-'+s]=1:delete S.off[d+'-'+s]}salva();alert('Escolha aplicada aos 7 dias.')},
abrir(){setTimeout(()=>{const l=[...document.querySelectorAll('#app details')],abre=l.some(x=>!x.open);l.forEach(x=>x.open=abre)},50)},
variar(){const d=S.semana[dia];for(let sl=0;sl<4;sl++)if(usa(dia,sl))d[sl]=sorteia(sl,d);salva()},
mais(){limite+=30},
cancela(){pick=null;tela='hoje';scrollTo(0,0)},
limpatenho(){tenho={};limite=30},
barato(){const L=SLOTS.map((_,sl)=>Object.values(R).filter(x=>!x.livre&&x.s===SLOT_IDS[sl]&&!semPreco([x.id]).length).sort((a,b)=>custoR(a.id)-custoR(b.id)));
if(L.some(l=>l.length<2)){const falt=semPreco(Object.keys(R0).filter(k=>/^[a-z]\d+$/.test(k)));return alert('Para comparar de verdade, preencha mais preços na aba Preços:\n'+falt.map(i=>ING[i][0].split(' (')[0]).join(', '))}S.semana=DIAS.map((_,d)=>L.map(l=>l[d%Math.min(3,l.length)].id));salva()},
padrao(){S.semana=PADRAO.map(d=>[...d]);S.add={};aplica(S);salva()},
limpar(){if(!confirm('Voltar à lista sugerida? As marcações e quantidades alteradas serão apagadas.'))return;S.ok={};S.casa={};S.qtd={};S.extras.forEach(x=>x.ok=false);salva()},
precos(){if(confirm('Apagar os preços que você digitou?')){S.precos={};salva()}},
zap(){const l=lista().filter(x=>!S.casa[x.i]&&!S.ok[x.i]),ex=S.extras.filter(x=>!x.ok);open('https://wa.me/?text='+encodeURIComponent('Lista da semana\n'+l.map(x=>'• '+x.n.split(' (')[0]+': '+num(x.emb)+(x.solto?' kg':' un')).concat(ex.map(x=>'• '+x.n+': '+num(x.q))).join('\n')+'\nTotal'+(l.some(x=>x.semPreco)?' parcial':'')+': '+money(soma(l,'caixa')+ex.reduce((s,x)=>s+x.q*x.p,0))),'_blank')},
exportar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='backup-dieta-'+new Date().toLocaleDateString('sv')+'.json';a.click()},
importar(){$('#arq').click()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.fecha){dlg().close();return}
if(d.metas)return abreMetas();if(d.completar!==undefined)return abreCompletar(+d.completar);
if(d.acrescenta){const[i,g]=d.acrescenta.split(':'),k=dia+'-'+completando;(S.add[k]=S.add[k]||[]).push([i,+g]);aplica(S);salva();render();return abreCompletar(completando)}
if(d.tiraadd){const[sl,n]=d.tiraadd.split('-').map(Number),k=dia+'-'+sl;S.add[k].splice(n,1);if(!S.add[k].length)delete S.add[k];aplica(S);salva();render();return}
if(d.troca){S.semana[dia][completando]=d.troca;salva();render();return abreCompletar(completando)}
if(d.livre!==undefined)return abreLivre(d.livre);if(d.editalivre){dlg().close();return abreLivre('',d.editalivre)}
if(d.lref!==undefined){livre.s=+d.lref;livre.id='';return pintaLivre()}
if(d.lcalc){const r=interpretar(livre.texto);if(!r.itens.length&&!r.sobras.length)return;livre.itens.push(...r.itens);livre.sobras=r.sobras;livre.texto='';return pintaLivre()}
if(d.ltira!==undefined){livre.itens.splice(+d.ltira,1);return pintaLivre()}
if(d.lnovo){livre.novo=!livre.novo;return pintaLivre()}
if(d.lcria){const v=i=>$('#'+i).value,id=novoId('z'),c=meus({comidas:{[id]:{n:v('zn'),k:v('zk'),p:v('zp'),c:v('zc'),f:v('zf')}}}).comidas[id];if(!c||v('zk')==='')return alert('Informe pelo menos o nome e as calorias.');S.comidas[id]=c;COMIDAS[id]=c;livre.itens.push([id,100]);livre.novo=false;salva();return pintaLivre()}
if(d.lsalva)return salvaLivre();
if(d.lpoe){livre.itens.push([d.lpoe,COMIDAS[d.lpoe].un]);return pintaLivre()}
if(d.porc){porcoes=Math.min(12,Math.max(1,porcoes+ +d.porc));const id=dlg().querySelector('[data-usar]').dataset.usar;return verReceita(id)}
if(d.ver){porcoes=1;return verReceita(d.ver)}
if(d.fav){S.fav[d.fav]?delete S.fav[d.fav]:S.fav[d.fav]=1;salva();if(d.re){verReceita(d.fav);render()}else if(tela==='receitas')atualizaBusca();else render();return}
if(d.usar){const q=$('#ps'),dd=+$('#pd').value,sl=+q.value;poe(d.usar,dd,sl);dia=dd;pick=null;dlg().close();tela='hoje';render();scrollTo(0,0);return}
if(d.escolher){poe(d.escolher,pick.d,pick.s);dia=pick.d;pick=null;tela='hoje';render();scrollTo(0,0);return}
if(d.trocar!==undefined){pick={d:dia,s:+d.trocar};busca='';filtros={};tenho={};limite=30;tela='receitas';render();scrollTo(0,0);return}
if(d.sortear!==undefined){const sl=+d.sortear;S.semana[dia][sl]=sorteia(sl,S.semana[dia]);salva();render();return}
if(d.m!==undefined){filtroRef=d.m;limite=30;render();return}
if(d.f){filtros[d.f]?delete filtros[d.f]:filtros[d.f]=1;limite=30;render();return}
if(d.tenho){tenho[d.tenho]?delete tenho[d.tenho]:tenho[d.tenho]=1;limite=30;const y=scrollY,n=document.querySelector('.nuvem')?.scrollTop;render();const u=document.querySelector('.nuvem');if(u)u.scrollTop=n;scrollTo(0,y);return}
if(d.gera){const G={variada:[()=>true,'variada'],rapida:[x=>x.min<=20,'rápida'],prot:[x=>nutri(x.id)[1]>=(x.s==='almoco'||x.s==='jantar'?35:18),'com mais proteína'],veg:[TAGS.veg[1],'sem carne'],fav:[x=>S.fav[x.id],'só de favoritas (marque ao menos uma de cada refeição)']}[d.gera];gera(...G);render();return}
if(d.apaga||d.prato||d.copia)dlg().open&&dlg().close();
if(d.itemExtra){const n=txt(prompt('Nome do item:'));if(n){S.extras.push({id:novoId('e'),n,q:1,p:0,ok:false});salva();render()}return}
if(d.fora){S.casa[d.fora]=1;salva();render();return}if(d.volta){delete S.casa[d.volta];salva();render();return}if(d.exfora){S.extras=S.extras.filter(x=>x.id!==d.exfora);salva();render();return}
if(d.acao==='mais'){limite+=30;atualizaBusca();return}
if(d.item!==undefined)return formItem(d.item);if(d.novo)return formPrato('',d.novo);if(d.prato)return formPrato(d.prato,'',S.pratos[d.prato]);if(d.copia){const x=R[d.copia];return formPrato('','',{...x,n:x.n+' (meu)'})}
if(d.apaga)apagaPrato(d.apaga);else if(d.tira)apagaItem(d.tira);else if(d.tela){tela=d.tela;pick=null;limite=30;scrollTo(0,0)}else if(d.dia)dia=+d.dia;else if(d.ir){dia=+d.ir;tela='hoje'}else if(d.inclui!==undefined){const k=dia+'-'+d.inclui;S.off[k]?delete S.off[k]:S.off[k]=1;salva()}else if(d.acao)acoes[d.acao]?.();else return;if(d.acao!=='importar'&&d.acao!=='abrir')render()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='ltexto')livre.texto=t.value;
if(t.dataset.lg!==undefined){const a=livre.itens[+t.dataset.lg];a[1]=Math.max(0,+t.value||0);$('#lk'+t.dataset.lg).textContent=Math.round(COMIDAS[a[0]].k*a[1]/100)+' kcal';$('#ltot').innerHTML=totalLivre()}if(e.target.id==='busca'){busca=e.target.value;limite=30;atualizaBusca()}});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;if(el.id==='lsem'){livre.semana=el.checked;return}if(el.closest('dialog'))return;
if(el.id==='arq'){const f=el.files[0];if(f)f.text().then(t=>{const o=JSON.parse(t);if(!valido(o))throw 0;S=limpa(o);salva();render();alert('Backup restaurado.')}).catch(()=>alert('Esse arquivo não é um backup válido.'));return}
if(d.ok)el.checked?S.ok[d.ok]=1:delete S.ok[d.ok];
else if(d.qtd)el.value!==''&&+el.value>=0?S.qtd[d.qtd]=+el.value:delete S.qtd[d.qtd];
else if(d.exok||d.exq||d.exp){const x=S.extras.find(y=>y.id===(d.exok||d.exq||d.exp));if(x){if(d.exok)x.ok=el.checked;else x[d.exq?'q':'p']=Math.max(0,+el.value||0)}}
else if(d.preco){const v=+el.value;v>0&&v!==ING[d.preco][1]?S.precos[d.preco]=v:delete S.precos[d.preco]}
else if(d.cfg){S[d.cfg]=d.cfg==='facul'?el.checked:+el.value>0?+el.value:150;aplica(S)}
else return;salva();redesenha()});
render();
/* preços dos mercados de Jacutinga: relidos sempre que o app abre ou volta para a tela. Preço digitado pelo usuário continua valendo. */
let verificado='';
async function precosMercado(){if(!location.protocol.startsWith('http'))return;
try{const j=await(await fetch('precos.json',{cache:'no-store'})).json();
OFERTAS=[];for(const[i,v]of Object.entries(j.itens)){if(!ING0[i]||!(+v.preco>0))continue;const ate=txt(v.ate,10);OFERTAS.push({i,preco:+v.preco,mercado:txt(v.mercado,30),ate});ultima=txt(v.mercado,30)+', '+ate.split('-').reverse().slice(0,2).join('/');const k='j_'+i;FONTES[k]=txt(v.mercado,30)+' Jacutinga '+txt(v.data,10).split('-').reverse().slice(0,2).join('/');
ING0[i][1]=+v.preco*(+v.tam>0?ING0[i][2]/v.tam:1);ING0[i][6]=k}
verificado=txt(j.verificado,10).split('-').reverse().join('/');if(!$('#dlg').open&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||''))render()}catch(e){}}
precosMercado();if(location.hash==='#registrar'){tela='hoje';render();abreRegistro(null);history.replaceState(null,'',location.pathname)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)precosMercado()});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
const sc=document.createElement('script');sc.src='nuvem.js';document.body.appendChild(sc);

/* resumo para o app Ritmo mostrar a dieta (mesmo endereço, mesmo aparelho) */
function resumoRitmo(){try{
const r=v=>Math.round(v),semana=S.semana.map((d,i)=>{const t=somaDia(d,i);return{k:r(t.k),p:r(t.p),c:r(t.cb),g:r(t.g),ref:d.map((id,sl)=>{if(!usa(i,sl))return null;const l=S.add[i+'-'+sl]?[id,'add-'+i+'-'+sl]:[id],v=l.reduce((a,x)=>nutri(x,S.porcao).map((n,j)=>a[j]+n),[0,0,0,0]);return{hora:SLOTS[sl][1],nome:R[id].n,k:r(v[0]),p:r(v[1]),c:r(v[2]),g:r(v[3])}}).filter(Boolean)}});
const dias={};for(const d of Object.keys(S.diario).sort().slice(-14)){const t=somaData(d);dias[d]={k:r(t.k),p:r(t.p),c:r(t.c),g:r(t.f),ref:S.diario[d].map(x=>{const v=somaItens(x.itens);return{hora:nomeRef[x.s],nome:x.itens.map(i=>i.n).join(', ').slice(0,120),k:r(v.k),p:r(v.p),c:r(v.c),g:r(v.f)}})}}
localStorage.setItem('resumo-dieta',JSON.stringify({t:Date.now(),dias,empresa:!!S.empresa,alvo:S.perfil?calcAlvo(S.perfil):null,peso:S.perfil?S.perfil.peso:0,semana}))}catch(e){}}
setTimeout(resumoRitmo,1500);
