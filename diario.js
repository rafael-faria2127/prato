/* Diário do que foi realmente comido, por data. Os valores ficam gravados em cada registro. */
const dataLocal=(d=new Date())=>d.toLocaleDateString('sv');
const num0=v=>Math.max(0,Math.round((+v||0)*10)/10);
function limpaDiario(o){const n={};for(const[d,l]of Object.entries(o||{}).sort().slice(-180)){if(!/^\d{4}-\d\d-\d\d$/.test(d)||!Array.isArray(l))continue;
const v=l.filter(r=>r&&/^r\w+$/.test(r.id)&&Array.isArray(r.itens)).slice(0,30).map(r=>({id:r.id,s:[0,1,2,3].includes(r.s)?r.s:1,fonte:['ia','local','plano'].includes(r.fonte)?r.fonte:'local',
itens:r.itens.filter(i=>i&&txt(i.n)).slice(0,40).map(i=>({...(i.o==='e'?{o:'e'}:{}),n:txt(i.n,60),g:num0(i.g),k:num0(i.k),p:num0(i.p),c:num0(i.c),f:num0(i.f)}))})).filter(r=>r.itens.length);if(v.length)n[d]=v}return n}
/* junta dois diários sem perder registros; o que foi apagado continua apagado */
function juntaDiario(a,b,apagados){const fora=new Set(apagados||[]),n={};for(const o of[a,b])for(const[d,l]of Object.entries(o||{}))for(const r of l)if(!fora.has(r.id)){n[d]=n[d]||[];if(!n[d].some(x=>x.id===r.id))n[d].push(r)}return limpaDiario(n)}
const somaItens=l=>l.reduce((a,i)=>({k:a.k+i.k,p:a.p+i.p,c:a.c+i.c,f:a.f+i.f}),{k:0,p:0,c:0,f:0});
const somaData=d=>somaItens((S.diario[d]||[]).flatMap(r=>r.itens));

/* cálculo sem internet, com a tabela de alimentos do app */
function estimaLocal(texto,refPadrao){const refs=[],duvidas=[];
const x=separarTexto(texto);
for(const p of['cafe','almoco','lanche','jantar','sem'].map((k,i)=>({s:i<4?i:null,texto:x[k]})).filter(p=>p.texto)){const r=interpretar(p.texto);if(r.sobras.length)duvidas.push('Não reconheci: '+r.sobras.join(', '));
const itens=r.itens.filter(a=>a[1]>0).map(([id,g])=>{const c=COMIDAS[id];return{...(c.o==='e'?{o:'e'}:{}),n:c.n,g,k:num0(c.k*g/100),p:num0(c.p*g/100),c:num0(c.c*g/100),f:num0(c.f*g/100)}});
if(itens.length)refs.push({s:p.s??refPadrao,itens,fonte:'local'})}
return{refs,duvidas}}

let diaD=dataLocal(),reg=null;
const nomeRef=['Café da manhã','Almoço','Lanche','Jantar'];
const textoItem=it=>`${it.o==='e'?'valor estimado · ':''}${Math.round(it.k)} kcal · P ${Math.round(it.p)} · C ${Math.round(it.c)} · G ${Math.round(it.f)}`;
const novoReg=()=>'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const rotuloData=d=>d===dataLocal()?'Hoje':new Date(d+'T12:00').toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'});
const mudaData=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return dataLocal(x)};
function cartaoDiario(){const l=S.diario[diaD]||[],t=somaData(diaD),a=calcAlvo(S.perfil),v=[t.k,t.p,t.c,t.f],falta=Math.round(a[0]-t.k);
return`<section class="card diario"><div class="row"><h2>O que eu comi</h2><div class="nav-d"><button class="x" data-diaria="-1" aria-label="Dia anterior">‹</button><b>${rotuloData(diaD)}</b><button class="x" data-diaria="1" aria-label="Próximo dia" ${diaD>=dataLocal()?'disabled':''}>›</button></div></div>
${l.length?`<p class="grande"><b>${Math.round(t.k).toLocaleString('pt-BR')}</b> kcal <span class="m">de ${a[0].toLocaleString('pt-BR')} ${S.perfil?'da sua meta':'(meta geral: ajuste a sua)'}</span></p>
<p class="m">${falta>0?'Faltam cerca de '+falta.toLocaleString('pt-BR')+' kcal para a meta.':'Meta do dia alcançada.'}</p>
${NUTRI.slice(1).map((n,i)=>`<div class="meta ${pct(v[i+1],a[i+1])>=90&&pct(v[i+1],a[i+1])<=110?'ok':''}"><div class="row"><b>${n[0]}</b><span class="m">${Math.round(v[i+1])} de ${a[i+1]} g</span></div><i><s style="width:${Math.min(100,pct(v[i+1],a[i+1]))}%"></s></i></div>`).join('')}
${l.slice().sort((x,y)=>x.s-y.s).map(r=>{const s=somaItens(r.itens);return`<div class="reg"><div class="ln"><b>${nomeRef[r.s]}</b> <span class="tag">${{ia:'IA',local:'tabela',plano:'cardápio'}[r.fonte]}</span><small class="m">${r.itens.map(i=>i.n+(i.g?' '+Math.round(i.g)+' g':'')).join(' · ')}</small><small class="m">${Math.round(s.k)} kcal · P ${Math.round(s.p)} · C ${Math.round(s.c)} · G ${Math.round(s.f)}</small></div><button class="x" data-apagareg="${r.id}" aria-label="Apagar ${nomeRef[r.s]}">✕</button></div>`}).join('')}`
:`<p class="m">Nada registrado ${diaD===dataLocal()?'hoje':'neste dia'}. Escreva o que comeu, do seu jeito, e o app estima calorias e macros.</p>`}
<button class="pri largo" data-registrar="1">Registrar o que comi</button></section>`}

/* busca no banco: usada para trocar o preparo e para acrescentar um alimento */
const botaoAlimento=(x,attr)=>`<button type="button" class="linha" ${attr}="${idBanco(x)}"><span>${x.n}<small>${Math.round(x.k)} kcal em 100 ${x.liq?'ml':'g'}${x.o==='e'?' · valor estimado':''}</small></span></button>`;
function listaVariantes(i,j){const it=reg.refs[i].itens[j],base=BANCO&&BANCO.find(x=>x.n===it.n);
const l=!BANCO?[]:base?variantes(base,BANCO,12):buscar(it.n.split(/[ ,]/)[0],BANCO,12);
return`<div class="achados">${l.length?l.map(x=>botaoAlimento(x,`data-rpoe="${i}-${j}" data-al`)).join(''):'<p class="m">Sem outras opções para este item.</p>'}</div>`}
function itemDe(id,g){const c=COMIDAS[id];return{...(c.o==='e'?{o:'e'}:{}),n:c.n,g,k:num0(c.k*g/100),p:num0(c.p*g/100),c:num0(c.c*g/100),f:num0(c.f*g/100)}}
function abreRegistro(s){reg={texto:'',s:s??null,refs:null,duvidas:[],foto:null,ocupado:false,erro:''};pintaRegistro()}
function pintaRegistro(){const d=dlg(),y=d.scrollTop,ia=temIA();
const revisao=reg.refs?`${reg.duvidas.length?`<div class="card aviso">${reg.duvidas.map(x=>txt(x,160)).join('<br>')}<br><span class="m">Acrescente no texto e calcule de novo, se quiser.</span></div>`:''}
${reg.refs.map((r,i)=>{const t=somaItens(r.itens);return`<div class="card"><div class="row"><select data-refde="${i}" aria-label="Refeição">${nomeRef.map((n,k)=>`<option value="${k}" ${k===r.s?'selected':''}>${n}</option>`).join('')}</select></div>
${r.itens.map((it,j)=>`<div class="lin"><span class="ln"><b>${txt(it.n,60)}</b><small class="m">${textoItem(it)}</small></span><input type="number" min="0" step="any" inputmode="decimal" value="${Math.round(it.g)}" data-rg="${i}-${j}" aria-label="Gramas de ${txt(it.n,60)}"><span class="m">g</span><button class="x" data-rvar="${i}-${j}" aria-label="Trocar o tipo ou o preparo de ${txt(it.n,60)}">⇄</button><button class="x" data-rtira="${i}-${j}" aria-label="Remover">✕</button></div>`).join('')}
${reg.var&&reg.var.startsWith(i+'-')?listaVariantes(i,+reg.var.split('-')[1]):''}<p class="m"><b data-tot="1">${Math.round(t.k)} kcal</b> nesta refeição</p></div>`}).join('')}
${reg.refs.length?'<input type="search" id="rbusca" placeholder="Faltou algo? Busque o alimento ou a bebida" aria-label="Buscar alimento"><div id="rres" class="achados"></div><p class="m">⇄ troca o tipo, a marca ou o preparo. É uma estimativa. Ajuste os gramas se souber a quantidade: é o que mais muda o resultado.</p><button class="pri largo" data-rsalva="1">Salvar no diário</button>':''}`:'';
d.innerHTML=`<div class="topo"><span class="ico">✎</span><div><h2>O que você comeu?</h2><span class="m">${rotuloData(diaD)} · pode ser o dia todo ou uma refeição</span></div><button class="x" data-fecha="1" aria-label="Fechar">✕</button></div>
<textarea id="rtexto" rows="5" maxlength="1500" placeholder="Ex.: no café 2 ovos e pão francês. Almocei na empresa: 4 colheres de arroz, 1 concha de feijão, 1 filé de frango e salada. À noite macarrão, um prato.">${txt(reg.texto,1500)}</textarea>
<p class="m">Quanto mais quantidade você disser (colheres, conchas, pedaços, gramas), mais perto fica.</p>
${ia?`<label class="foto">Foto do prato (opcional)<input type="file" id="rfoto" accept="image/*"></label>${reg.foto?'<p class="m">Foto anexada.</p>':''}`:`<p class="m">Cálculo pela tabela do app. <button type="button" class="link" data-iraia="1">Ligar a estimativa com IA</button></p>`}
${reg.erro?`<div class="card aviso">${txt(reg.erro,300)}</div>`:''}
<button class="pri largo" data-rcalc="1" ${reg.ocupado?'disabled':''}>${reg.ocupado?'Calculando…':ia?'Calcular com IA':'Calcular'}</button>${revisao}`;
if(!d.open)d.showModal();d.scrollTop=y}
async function calculaRegistro(){const t=reg.texto.trim();if(!t&&!reg.foto)return;reg.erro='';reg.ocupado=true;pintaRegistro();
const atual=reg,padrao=reg.s??agora();let r=null;
if(temIA()){try{r=await estimaIA(t,reg.foto,padrao)}catch(e){atual.erro=e.message+(t?' Calculei pela tabela do app.':'')}}
if(!r&&t)r=estimaLocal(t,padrao);
if(reg!==atual)return;reg.ocupado=false;reg.refs=r?r.refs:null;reg.duvidas=r?r.duvidas:[];
if(r&&!r.refs.length)reg.erro=(reg.erro?reg.erro+' ':'')+'Não reconheci nenhum alimento. Escreva os nomes e as quantidades.';pintaRegistro()}
function salvaRegistro(){const l=S.diario[diaD]=S.diario[diaD]||[];for(const r of reg.refs)if(r.itens.length)l.push({id:novoReg(),s:r.s,fonte:r.fonte,itens:r.itens});S.diario=limpaDiario(S.diario);salva();dlg().close();tela='hoje';render()}
/* "comi o que estava no cardápio" */
function comiPlanejado(sl){const d=dia,ids=S.add[d+'-'+sl]?[S.semana[d][sl],'add-'+d+'-'+sl]:[S.semana[d][sl]],v=ids.reduce((a,id)=>nutri(id,S.porcao).map((n,j)=>a[j]+n),[0,0,0,0]),hoje_=dataLocal();
const l=S.diario[hoje_]=S.diario[hoje_]||[];l.push({id:novoReg(),s:sl,fonte:'plano',itens:[{n:R[S.semana[d][sl]].n,g:0,k:num0(v[0]),p:num0(v[1]),c:num0(v[2]),f:num0(v[3])}]});diaD=hoje_;salva();render()}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.diaria){diaD=mudaData(diaD,+d.diaria);if(diaD>dataLocal())diaD=dataLocal();render()}
else if(d.registrar)abreRegistro(d.registrar==='almoco'?1:null);
else if(d.comi!==undefined)comiPlanejado(+d.comi);
else if(d.apagareg){if(!confirm('Apagar este registro?'))return;S.diarioX=[...S.diarioX,d.apagareg].slice(-500);S.diario=juntaDiario(S.diario,{},S.diarioX);salva();render()}
else if(d.rcalc)calculaRegistro();
else if(d.rsalva)salvaRegistro();
else if(d.rvar){reg.var=reg.var===d.rvar?'':d.rvar;pintaRegistro()}
else if(d.rpoe){const[i,j]=d.rpoe.split('-').map(Number),l=reg.refs[i].itens;l[j]=itemDe(d.al,l[j].g);reg.var='';pintaRegistro()}
else if(d.radd){const r=reg.refs[reg.refs.length-1],c=COMIDAS[d.radd];r.itens.push(itemDe(d.radd,c.un));pintaRegistro()}
else if(d.rtira){const[i,j]=d.rtira.split('-').map(Number);reg.refs[i].itens.splice(j,1);if(!reg.refs[i].itens.length)reg.refs.splice(i,1);pintaRegistro()}
else if(d.iraia){dlg().close();tela='conta';render();scrollTo(0,0)}
else if(d.iasalva){const v=$('#iachave').value.trim();if(!v)return alert('Cole a chave no campo.');guardaChave(v);testaIA()}
else if(d.iatira){if(confirm('Remover a chave deste aparelho?')){guardaChave('');render()}}
else if(d.iatesta)testaIA()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='rtexto')reg.texto=t.value;
else if((t.id==='rbusca'||t.id==='lbusca')&&BANCO){const l=t.value.trim().length>1?buscar(t.value,BANCO,20):[];$(t.id==='rbusca'?'#rres':'#lres').innerHTML=l.map(x=>botaoAlimento(x,t.id==='rbusca'?'data-radd':'data-lpoe')).join('')||(t.value.trim().length>1?'<p class="m">Nada com esse nome. Tente uma palavra só.</p>':'')}
else if(t.dataset.rg){const[i,j]=t.dataset.rg.split('-').map(Number),it=reg.refs[i].itens[j],g=Math.max(0,+t.value||0);if(!g)return;const f=g/(it.g||g);for(const x of['k','p','c','f'])it[x]=num0(it[x]*f);it.g=g;
/* atualiza só os textos: redesenhar a janela aqui engoliria o toque em Salvar */
t.parentNode.querySelector('small').textContent=textoItem(it);t.closest('.card').querySelector('[data-tot]').textContent=Math.round(somaItens(reg.refs[i].itens).k)+' kcal'}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='rfoto'&&t.files[0])reduzFoto(t.files[0]).then(f=>{reg.foto=f;pintaRegistro()}).catch(()=>{reg.erro='Não consegui ler essa foto.';pintaRegistro()});
else if(t.dataset.refde!==undefined){reg.refs[+t.dataset.refde].s=+t.value;pintaRegistro()}
else if(t.id==='empresa'){S.empresa=t.checked;salva();render()}});
