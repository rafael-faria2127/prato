/* Busca no banco de alimentos. JS puro (navegador e node). banco = [{n,ap,k,p,c,f,un,m,fonte,liq}] */
(function(raiz){
'use strict';
const conj=s=>new Set(s.split(' '));
const PREP=conj('frito assado grelhado cozido refogado empanado ensopado cru mexido poche airfryer defumado milanesa gratinado vapor chapa parmegiana acebolado');
const MARCA=conj('tang trink mid clight frisco maguary dafruta kapo ades sufresh natural_one coca pepsi fanta sprite sukita kuat dolly antarctica schweppes h2oh gatorade powerade redbull monster sadia perdigao seara aurora friboi nestle italac piracanjuba vigor danone itambe parmalat nescau toddy skol brahma heineken itaipava amstel bauducco marilan piraque nissin qualy doriana yoki camil valle del');
const GENERICO=conj('suco refrigerante bebida po caixinha lata garrafa pronto tipo sabor comum tradicional');
const CAT_MARCA={coca:'refrigerante',pepsi:'refrigerante',fanta:'refrigerante',sprite:'refrigerante',sukita:'refrigerante',kuat:'refrigerante',dolly:'refrigerante',schweppes:'refrigerante',tang:'suco',trink:'suco',mid:'suco',clight:'suco',frisco:'suco',maguary:'suco',dafruta:'suco',kapo:'suco',sufresh:'suco',valle:'suco'};
const SINON={refri:'refrigerante',refresco:'suco',nectar:'suco',strogonoff:'estrogonofe',strogonof:'estrogonofe',stroganoff:'estrogonofe',strogonofe:'estrogonofe',estrogonoff:'estrogonofe',mucarela:'mussarela',mozarela:'mussarela',muzarela:'mussarela',calabreza:'calabresa',think:'trink',tink:'trink',bolacha:'biscoito',aipim:'mandioca',macaxeira:'mandioca',mexerica:'tangerina',hamburger:'hamburguer',kibe:'quibe',paozinho:'pao',paezinho:'pao',omelet:'omelete',espaguete:'macarrao',espageti:'macarrao',
 frita:'frito',assada:'assado',grelhada:'grelhado',cozida:'cozido',refogada:'refogado',empanada:'empanado',ensopada:'ensopado',crua:'cru',mexida:'mexido',defumada:'defumado',recheada:'recheado',acebolada:'acebolado'};
const PARADA=conj('de da do das dos com e o a os as um uma uns umas no na nos nas em para pra ao mais meu minha comi tomei bebi almocei jantei hoje tambem so pouco muito grande pequeno medio cheio foi sem acucarado adocado bem');
const COMPAT={airfryer:['assado','grelhado'],grelhado:['chapa','assado'],chapa:['grelhado'],assado:['grelhado','airfryer'],frito:['empanado'],milanesa:['empanado'],empanado:['milanesa','frito'],cozido:['vapor','ensopado'],vapor:['cozido'],ensopado:['cozido'],refogado:['cozido']};
const PADRAO={cozido:.05,grelhado:.045,assado:.04,refogado:.03,frito:.02};

const semAcento=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function singular(w){if(w.length<4||w==='mais'||w==='ananas')return w;
 if(/(oes|aes)$/.test(w))return w.slice(0,-3)+'ao';if(/ais$/.test(w))return w.slice(0,-3)+'al';if(/eis$/.test(w))return w.slice(0,-3)+'el';
 if(/[rz]es$/.test(w))return w.slice(0,-2);if(/ns$/.test(w))return w.slice(0,-2)+'m';return w.endsWith('s')?w.slice(0,-1):w}
const UNID='kg|g|gr|gramas?|ml|l|litros?|copos?|xicaras?|canecas?|colher(?:es)?(?: de (?:sopa|cha|sobremesa))?|cs|cc|conchas?|escumadeiras?|pegador(?:es)?|fatias?|rodelas?|pedacos?|unidades?|latas?|latinhas?|garrafas?|pratos?|potes?|doses?|porcao|porcoes';
const RE_QTD=new RegExp('\\b(?:\\d+(?:[.,]\\d+)?|um|uma|dois|duas|tres|quatro|cinco|seis|meio|meia)\\s*(?:(?:'+UNID+')\\b)?(?:\\s+e\\s+mei[oa]\\b)?','g');
function tokens(texto){let s=' '+semAcento(texto).replace(/[^a-z0-9.,%\/]+/g,' ')+' ';
 s=s.replace(/\bsem (lactose|alcool|gluten|pele|gordura)\b/g,'sem$1')
  .replace(/\b(sem|zero)( adicao de)? acucar(es)?\b|\bs\/ ?acucar\b|\bdiet\b/g,' zero ')
  .replace(/\bair ?fryer\b/g,'airfryer').replace(/\bred ?bull\b/g,'redbull').replace(/\bcoca cola\b/g,'coca').replace(/\ba milanesa\b/g,' empanado ').replace(/\ba parmegiana\b/g,' parmegiana ').replace(/\bna chapa\b/g,' chapa ').replace(/\bem po\b/g,' po ')
  .replace(/\bsem (?!zero\b)\w+/g,' ')
  .replace(RE_QTD,' ').replace(/\b(?:copos?|colher(?:es)?|conchas?|fatias?|pedacos?|pratos?|unidades?)\b/g,' ').replace(/[.,%\/]/g,' ');
 const out=[];for(let w of s.split(' ')){if(!w)continue;w=singular(SINON[w]||w);w=SINON[w]||w;if(!PARADA.has(w)&&w.length>1&&!out.includes(w))out.push(w)}
 return out}
const tipo=t=>PREP.has(t)?'prep':MARCA.has(t)?'marca':GENERICO.has(t)?'gen':t==='zero'?'zero':'comida';
const PESO={comida:3,prep:2.5,marca:3,zero:3,gen:1};

function dist(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p2=[],p=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const c=[i];let min=i;for(let j=1;j<=b.length;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<min)min=v}
  if(min>max)return max+1;p2=p;p=c}return p[b.length]}

const CACHE=new WeakMap();
function indice(banco){let x=CACHE.get(banco);if(x&&x.len===banco.length)return x;
 const vocab=new Map(),inv=new Map(),itens=banco.map((item,i)=>{
  const nomes=[item.n,...(item.ap||[])].map(tokens).filter(t=>t.length);
  const todos=new Set(nomes.flat());for(const t of todos){vocab.set(t,(vocab.get(t)||0)+1);(inv.get(t)||inv.set(t,[]).get(t)).push(i)}
  const tn=tokens(item.n);
  const cat=tn.find(t=>t==='suco'||t==='refrigerante')||CAT_MARCA[tn.find(t=>CAT_MARCA[t])]||null;
  let fam=tn.find(t=>tipo(t)==='comida')||tn[0];if(fam==='omelete')fam='ovo';
  return{item,i,nomes,tn,todos,cat,fam}});
 x={len:banco.length,itens,vocab,inv};CACHE.set(banco,x);return x}

function corrige(t,vocab){if(vocab.has(t)||t.length<4||PREP.has(t)||/\d/.test(t))return t;
 const max=t.length>=8?2:1;let melhor=t,d=max+1,freq=0;
 for(const[v,n]of vocab){if(v[0]!==t[0])continue;const e=dist(t,v,max);if(e<d||(e===d&&n>freq)){melhor=v;d=e;freq=n}}
 return d<=max?melhor:t}

function pontua(q,nome,it){
 const N=new Set(nome),Q=new Set(q);let s=0,achou=0,total=0;const faltou=[];
 for(const t of q){const w=PESO[tipo(t)];total+=w;
  if(N.has(t)){s+=w;achou+=w}
  else if(PREP.has(t)&&(COMPAT[t]||[]).some(c=>N.has(c))){s+=w*.3;faltou.push(t)}
  else{s-=w*.8;faltou.push(t)}}
 for(const t of nome)if(!Q.has(t)){const k=tipo(t);s-=k==='marca'?1.2:k==='zero'?3:k==='prep'?.35-(PADRAO[t]||0):k==='gen'?.1:.9}
 const qp=q.filter(t=>PREP.has(t));if(qp.length&&nome.some(t=>PREP.has(t))&&!qp.some(t=>N.has(t)))s-=2;
 const cq=q.find(t=>t==='suco'||t==='refrigerante')||CAT_MARCA[q.find(t=>CAT_MARCA[t])];
 if(cq&&it.cat&&cq!==it.cat)s-=5;if(cq&&!it.cat)s-=2.5;if(!cq&&it.cat)s-=1.5;
 const cabeca=nome[0];if(Q.has(cabeca))s+=.5;else if(tipo(cabeca)==='comida')s-=1.5;
 if(q.find(t=>tipo(t)!=='prep')===cabeca)s+=.5;
 if(q.length===nome.length&&!faltou.length)s+=2;
 return{s,cobertura:total?achou/total:0,faltou,nome}}

/* devolve {item,pontos,cobertura,faltou,corrigido} ou null */
function acharDetalhe(trecho,banco){const x=indice(banco),orig=tokens(trecho);if(!orig.length)return null;
 const q=orig.map(t=>corrige(t,x.vocab));
 /* o alimento principal (1ª palavra que não é preparo/categoria) precisa existir no achado */
 const cab=q.find(t=>tipo(t)==='comida'||tipo(t)==='marca');
 const cand=new Set();for(const t of cab?[cab]:q)for(const i of x.inv.get(t)||[])cand.add(i);
 let melhor=null;
 for(const i of cand){const it=x.itens[i];for(const nome of it.nomes){if(cab&&!nome.includes(cab)&&!it.todos.has(cab))continue;
   const r=pontua(q,nome,it);if(cab&&!nome.includes(cab))r.s-=1;
   r.s+=it.tn.reduce((a,t)=>a+(PADRAO[t]||0),0)*.5-it.tn.filter(t=>!q.includes(t)).length*.15;
   if(!melhor||r.s>melhor.pontos+1e-9||(Math.abs(r.s-melhor.pontos)<1e-9&&it.item.n.length<melhor.item.n.length))melhor={item:it.item,pontos:r.s,cobertura:r.cobertura,faltou:r.faltou,corrigido:q.join(' ')!==orig.join(' ')}}}
 return melhor&&melhor.pontos>0?melhor:null}
const acharNoBanco=(trecho,banco)=>{const r=acharDetalhe(trecho,banco);return r?r.item:null};

/* outros preparos/tipos/marcas do mesmo alimento */
function variantes(item,banco,max=12){const x=indice(banco),base=x.itens.find(i=>i.item===item)||x.itens.find(i=>i.item.n===item.n);if(!base)return[];
 const chave=n=>tokens(n).sort().join(' ')||semAcento(n),vistos=new Set([chave(base.item.n)]),l=[];
 for(const it of x.itens){if(it===base||it.cat!==base.cat)continue;
  if(!base.cat&&it.fam!==base.fam)continue;
  let s=0;for(const t of it.tn){const k=tipo(t);if(base.tn.includes(t))s+=k==='comida'?4:k==='marca'?2:k==='zero'?1.5:k==='prep'?.5:0;else s-=k==='comida'?.3:.05}
  if(base.cat&&it.fam===base.fam)s+=2;
  l.push({it,s})}
 l.sort((a,b)=>b.s-a.s||a.it.item.n.localeCompare(b.it.item.n,'pt'));
 const out=[];for(const{it}of l){const k=chave(it.item.n);if(vistos.has(k))continue;vistos.add(k);out.push(it.item);if(out.length===max)break}
 return out}

/* caixa de busca: todas as palavras precisam aparecer (começo de palavra ou erro de digitação) */
function buscar(texto,banco,max=30){const x=indice(banco);let q=tokens(texto);
 const bruto=semAcento(texto).trim().split(/\s+/).pop()||'';
 if(!q.length){if(bruto.length!==1)return[];q=[bruto]}
 const alvo=q.map((t,i)=>{if(x.vocab.has(t))return{t,pref:i===q.length-1};if([...x.vocab.keys()].some(v=>v.startsWith(t)))return{t,pref:true};return{t:corrige(t,x.vocab),pref:false}});
 const l=[];
 for(const it of x.itens){let s=0,ok=true;
  for(const{t,pref}of alvo){if(it.todos.has(t))s+=it.tn.includes(t)?3:2;else if(pref&&[...it.todos].some(v=>v.startsWith(t)))s+=1;else{ok=false;break}}
  if(!ok)continue;
  if(alvo.some(a=>it.tn[0]===a.t||(a.pref&&it.tn[0]&&it.tn[0].startsWith(a.t))))s+=1.5;
  s-=it.tn.filter(t=>!q.includes(t)).length*.3;s+=it.tn.reduce((a,t)=>a+(PADRAO[t]||0),0);
  l.push({it,s})}
 return l.sort((a,b)=>b.s-a.s||a.it.item.n.length-b.it.item.n.length).slice(0,max).map(a=>a.it.item)}

/* apelidos + plural (linguiças de frango fritas) + "sem açúcar/diet" para os zero */
function formas(x){const base=[x.n,...(x.ap||[])].map(a=>semAcento(a).replace(/[-,()]/g,' ').replace(/\s+/g,' ').trim()),out=new Set(base);
 for(const a of base){if(/\bzero\b/.test(a))for(const z of['sem acucar','diet'])out.add(a.replace(/\bzero\b/,z))}
 for(const a of[...out])out.add(a.replace(/ (no forno|na churrasqueira|na chapa|de churrasco)$/,''));
 const pl=w=>/s$/.test(w)?w:/ao$/.test(w)?w.slice(0,-2)+'oes':/[rz]$/.test(w)?w+'es':/l$/.test(w)?w.slice(0,-1)+'is':w+'s';
 for(const a of[...out]){const w=a.split(' ');if(!w[0])continue;const p=[pl(w[0]),...w.slice(1)];out.add(p.join(' '));
  out.add(p.map((t,i)=>i&&PREP.has(SINON[t]||t)?pl(t):t).join(' '))}
 return[...out]}

const MARCA_FORTE=/\b(coca|pepsi|fanta|sprite|sukita|kuat|antarctica|dolly|tang|mid|frisco|clight|del valle|maguary|sadia|perdigao|seara|aurora|toddy|nescau)\b/;
/* põe os apelidos do banco no interpretador (comidas.js). preparar = mesma limpeza da frase; só acrescenta, nunca troca apelido já existente */
function ligarBanco(banco,COMIDAS,APELIDOS,preparar){const tem=new Set(APELIDOS.map(a=>a[0]));
 banco.forEach((x,i)=>{const id='b_'+semAcento(x.n).replace(/[^a-z0-9]+/g,'_'),m=x.m||{};
  COMIDAS[id]={n:x.n,k:x.k,p:x.p,c:x.c,f:x.f,un:x.un||100,med:m,compra:null,liq:x.liq,o:x.o};
  for(const a of formas(x))  {const t=preparar(a).replace(/\s+/g,' ').trim();
   if(!t||/[,\d]/.test(t)&&!/\d/.test(a))continue;
   if(tem.has(t)){/* nome com marca: o item da marca vale mais que o genérico do app */
    if(MARCA_FORTE.test(t)){const v=APELIDOS.find(z=>z[0]===t);if(v&&!v[1].startsWith('b_'))v[1]=id}continue}
   tem.add(t);APELIDOS.push([t,id])}});
 APELIDOS.sort((a,b)=>b[0].length-a[0].length)}

const api={ligarBanco,formas,acharNoBanco,acharDetalhe,variantes,buscar,tokens};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else Object.assign(raiz,api);
})(typeof globalThis!=='undefined'?globalThis:this);
