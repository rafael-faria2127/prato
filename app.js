const KEY='dieta_v1',DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
/* pratos e itens criados pelo usuário entram junto com os de fábrica */
const ING0={...ING},R0={...R},SLOT_IDS=SLOTS.map(x=>x[0]);
const txt=(v,n=80)=>String(v??'').replace(/[<>"&]/g,'').trim().slice(0,n);
const meus=o=>{const itens={},pratos={};
for(const[k,v]of Object.entries(o?.itens||{}))if(/^x\w+$/.test(k)&&v&&txt(v.n)&&+v.preco>0&&+v.tam>0&&['g','ml','un'].includes(v.u))itens[k]={n:txt(v.n),preco:+v.preco,tam:+v.tam,u:v.u,kcal:Math.max(0,+v.kcal||0),prot:Math.max(0,+v.prot||0)};
for(const[k,v]of Object.entries(o?.pratos||{})){if(!/^p\w+$/.test(k)||!v||!txt(v.n)||!SLOT_IDS.includes(v.s))continue;const ing={};for(const[i,q]of Object.entries(v.ing||{}))if((ING0[i]||itens[i])&&+q>0)ing[i]=+q;
if(Object.keys(ing).length)pratos[k]={id:k,s:v.s,n:txt(v.n),min:Math.max(1,+v.min||1),ing,passos:(v.passos||[]).map(p=>txt(p,300)).filter(Boolean)}}
return{itens,pratos}};
const aplica=({itens,pratos})=>{for(const k in ING)if(!ING0[k])delete ING[k];for(const k in R)if(!R0[k])delete R[k];
for(const[k,v]of Object.entries(itens))ING[k]=[v.n,v.preco,v.tam,v.u,v.kcal,v.prot,'M','Meus itens'];Object.assign(R,pratos)};
const novo=()=>({t:0,semana:PADRAO.map(d=>[...d]),precos:{},casa:{},ok:{},porcao:1,facul:false,meta:150,itens:{},pratos:{},qtd:{},extras:[],off:{}});
const valido=o=>{if(!o||!Array.isArray(o.semana)||o.semana.length!==7)return false;const p=meus(o).pratos;return o.semana.every(d=>Array.isArray(d)&&d.length===4&&d.every((id,i)=>(R0[id]||p[id])?.s===SLOT_IDS[i]))};
/* só aceita campos conhecidos e com o tipo certo (backup de arquivo ou nuvem) */
const limpa=o=>{const n=novo();if(!valido(o)){aplica(n);return n}Object.assign(n,meus(o));aplica(n);n.semana=o.semana.map(d=>[...d]);n.t=+o.t||0;n.facul=!!o.facul;n.porcao=[.85,1,1.15].includes(o.porcao)?o.porcao:1;n.meta=+o.meta>0?+o.meta:150;
for(const i in ING){const v=+(o.precos||{})[i];if(v>0)n.precos[i]=v;if((o.casa||{})[i])n.casa[i]=1;if((o.ok||{})[i])n.ok[i]=1;const q=(o.qtd||{})[i];if(q!=null&&+q>=0)n.qtd[i]=+q}
for(const x of Array.isArray(o.extras)?o.extras:[])if(x&&/^e\w+$/.test(x.id)&&txt(x.n))n.extras.push({id:x.id,n:txt(x.n),q:+x.q>=0?+x.q:1,p:+x.p>=0?+x.p:0,ok:!!x.ok});for(const k in o.off||{})if(/^[0-6]-[0-3]$/.test(k)&&o.off[k])n.off[k]=1;return n};
let S;try{S=limpa(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=novo()}
let tela='compras',dia=(new Date().getDay()+6)%7;
const $=s=>document.querySelector(s),money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),num=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1});
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const salva=()=>{S.t=Date.now();guarda();window.enviar&&enviar()};
const custoR=id=>custo(S.precos,id)*S.porcao;
const usa=(d,s)=>!S.off[d+'-'+s];
const ativos=()=>S.semana.map((d,i)=>d.filter((_,s)=>usa(i,s)));
const somaDia=(d,i)=>d.filter((_,s)=>usa(i,s)).reduce((a,id)=>{const n=nutri(id,S.porcao);return{c:a.c+custoR(id),k:a.k+n[0],p:a.p+n[1],min:a.min+R[id].min}},{c:0,k:0,p:0,min:0});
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
const nomeSlot=i=>S.facul&&i===3?'Jantar (marmita na faculdade)':SLOTS[i][1];

const grafico=()=>{const t=S.semana.map(somaDia),max=Math.max(...t.map(x=>x.c),.01);
return`<div class="graf" role="img" aria-label="Custo por dia">${t.map((x,i)=>`<button data-ir="${i}" title="${DIAS[i]}: ${money(x.c)}"><small>${Math.round(x.c)}</small><i style="height:${Math.max(3,x.c/max*70)}px"></i><span>${DIAS[i]}</span></button>`).join('')}</div>`};
const resumo=()=>{const l=lista(),sp=semPreco(ativos().flat()).length,falta=l.filter(x=>!S.casa[x.i]&&!S.ok[x.i]).length;
return`<section class="card"><div class="row"><h2>Sua semana</h2><span class="m">${money(soma(l,'uso'))}${sp?' (parcial)':''}</span></div>${grafico()}
<div class="row prox"><span><b>Próximo passo:</b> ${sp?`preencher ${sp} preços.`:falta?`comprar ${falta} itens.`:'preparar as marmitas.'}</span><button data-tela="${sp?'precos':falta?'compras':'preparo'}">${sp?'Abrir preços':falta?'Abrir lista':'Ver preparo'}</button></div></section>`};
const telas={
hoje(){const d=S.semana[dia],t=somaDia(d);
return`${resumo()}<div class="days">${DIAS.map((n,i)=>`<button class="${i===dia?'on':''}" data-dia="${i}">${n}</button>`).join('')}</div>
<div class="kpis"><div><b>${money(t.c)}</b><span>${semPreco(ativos()[dia]).length?'parcial: faltam '+semPreco(ativos()[dia]).length+' preços':'custo do dia'}</span></div><div><b>${Math.round(t.k)}</b><span>kcal (aprox.)</span></div><div><b>${Math.round(t.p)} g</b><span>proteína</span></div><div><b>${t.min} min</b><span>preparo</span></div></div>
${S.facul?'<div class="card m">Modo faculdade: monte o jantar antes de sair e leve em bolsa térmica com gelo; sem geladeira, comida pronta não deve passar de 2 horas.</div>':''}
<section class="card"><div class="row"><h2>O que entra neste dia?</h2><span class="m">${d.filter((_,s)=>usa(dia,s)).length} de 4 refeições</span></div><div class="row chips">${SLOTS.map((x,s)=>`<button class="${usa(dia,s)?'pri':''}" data-inclui="${s}" aria-pressed="${usa(dia,s)}">${usa(dia,s)?'✓ ':''}${['Café','Almoço','Lanche','Jantar'][s]}</button>`).join('')}</div>
<div class="row chips"><button data-acao="diatodo">Dia completo</button><button data-acao="semanatoda">Usar esta escolha na semana</button><button data-acao="abrir">Ver todos os preparos</button><button data-acao="variar">Sortear pratos</button></div></section>
<div class="grid">${d.map((id,s)=>{if(!usa(dia,s))return'';const x=R[id],ops=Object.values(R).filter(o=>o.s===SLOTS[s][0]);
return`<section class="card"><div class="row"><h2 class="slot">${nomeSlot(s)}</h2><span class="m">${ops.length} opções · ⏱ ${x.min} min · ${custoTxt(id)}</span></div>
<select data-slot="${s}" aria-label="Opção de ${SLOTS[s][1]}">${ops.map(o=>`<option value="${o.id}" ${o.id===id?'selected':''}>${o.n} · ${o.min} min${semPreco([o.id]).length?'':' · '+money(custoR(o.id))}</option>`).join('')}</select>
<details><summary>Ingredientes e modo de fazer</summary><ul>${Object.entries(x.ing).map(([i,q])=>`<li>${ING[i][0].split(' (')[0]}: ${i==='sal'?'a gosto':qtd(i,q*S.porcao)}</li>`).join('')}</ul><ol>${x.passos.map(p=>`<li>${p}</li>`).join('')}</ol><p class="m">Pesos crus. Os passos citam a porção padrão.</p><div class="row">${S.pratos[id]?`<button data-prato="${id}">Editar</button><button data-apaga="${id}">Excluir</button>`:`<button data-copia="${id}">Copiar e editar</button>`}</div></details><button class="novo" data-novo="${SLOTS[s][0]}">+ Meu prato</button></section>`}).join('')}</div>`},
semana(){const t=S.semana.map(somaDia),uso=soma(t,'c'),sp=semPreco(ativos().flat()).length;
return`<div class="card"><div class="row"><h2>Semana: ${money(uso)}${sp?' (parcial)':''}</h2><span class="m">${money(uso/7)} por dia</span></div><p>${sp?`Faltam ${sp} preços de Jacutinga (aba Preços) para fechar o total.`:(uso<=S.meta?'Dentro da meta de ':'Acima da meta de ')+money(S.meta)+'.'}</p>
<div class="row"><button class="pri" data-acao="barato">Montar a mais barata</button><button data-acao="padrao">Voltar ao cardápio variado</button></div><p class="m">"Mais barata" alterna entre as 2 opções de menor preço de cada refeição, para não repetir o mesmo prato todo dia.</p></div>
<div class="card"><h2>Custo por dia (R$)</h2>${grafico()}</div>
<div class="card"><table><tr><th>Dia</th><th>Cardápio</th><th>Custo</th></tr>${S.semana.map((d,i)=>`<tr><td><button data-ir="${i}">${DIAS[i]}</button></td><td class="m">${d.filter((_,s)=>usa(i,s)).map(id=>R[id].n).join(' · ')||'Nada incluído'}</td><td>${money(t[i].c)}</td></tr>`).join('')}</table></div>`},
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
return`<section class="card"><h2>${nome}</h2><ul>${q('feijao')?`<li>Feijão cru: <b>${qtd('feijao',q('feijao'))}</b></li>`:''}${q('arroz')?`<li>Arroz cru: <b>${qtd('arroz',q('arroz'))}</b></li>`:''}${f?`<li>Frango da semana nesse bloco: <b>${qtd('frango',f)}</b></li>`:''}</ul></section>`};
return`<div class="card"><h2>Preparo da semana: cerca de 1h30, duas vezes</h2><p>Domingo (para seg–qua) e quarta à noite (para qui–dom). Nas férias, ou depois das 17h.</p></div>
<div class="grid">${bloco('Domingo → seg, ter, qua',ativos().slice(0,3))}${bloco('Quarta → qui a dom',ativos().slice(3))}
<section class="card"><h2>Ordem na cozinha</h2><ol><li><b>0 min:</b> feijão (deixado de molho 8 h, água descartada) na pressão com água 3 dedos acima; 30 min após pegar pressão. Só abra depois de sair todo o vapor.</li><li><b>5 min:</b> frango na outra panela com sal, alho e cebola.</li><li><b>15 min:</b> arroz: refogue alho no óleo, junte o arroz e o dobro de água, fogo baixo e tampa por 18 min.</li><li><b>40 min:</b> tempere o feijão com alho refogado; desfie o frango.</li><li><b>55 min:</b> lave e corte os legumes.</li><li><b>70 min:</b> monte os potes, espere parar o vapor e guarde.</li></ol></section>
<section class="card"><h2>Guardar com segurança</h2><ul><li>Geladeira em até 2 horas depois de pronto.</li><li>Na geladeira: até 3 dias. O que for para o 4º dia vai ao congelador.</li><li>Reaqueça até sair vapor. Salada vai em pote separado.</li></ul></section></div>`},
precos(){return`<div class="card row"><span>Falta um ingrediente?</span><button class="pri" data-item="">+ Novo ingrediente</button></div><div class="card"><p>Só há preços de Jacutinga aqui${verificado?' (ofertas verificadas em '+verificado+')':''}. Ofertas têm validade curta: confira a data de cada preço. Os campos vazios aparecem primeiro: preencha com o que vir no mercado. O encarte do Antonelli valeu só em 21 e 22/12, e a página de ofertas do Serra Azul Jacutinga estava vazia em 28/12.</p></div>
<div class="card"><table><tr><th>Item</th><th>R$</th></tr>${Object.entries(ING).sort((a,b)=>(a[1][1]!=null)-(b[1][1]!=null)).map(([i,v])=>`<tr><td>${v[0]}<div>${fonte(i)}</div>${S.itens[i]?`<button data-item="${i}">Editar</button> <button data-tira="${i}">Excluir</button>`:''}</td><td><input type="number" step="0.01" min="0" inputmode="decimal" data-preco="${i}" value="${(S.precos[i]??v[1])?.toFixed(2)??''}" aria-label="${v[0]}"></td></tr>`).join('')}</table><button data-acao="precos">Restaurar preços originais</button></div>`},
conta(){return`<div class="grid"><section class="card"><h2>Conta Google</h2>${window.contaHtml?contaHtml():'<p class="m">Carregando…</p>'}</section>
<section class="card"><h2>Backup em arquivo</h2><div class="row"><button class="pri" data-acao="exportar">Baixar backup</button><button data-acao="importar">Restaurar backup</button></div><input type="file" id="arq" accept=".json" hidden></section>
<section class="card"><h2>Ajustes</h2><label>Tamanho das porções<select data-cfg="porcao">${[[.85,'Menor'],[1,'Padrão'],[1.15,'Maior']].map(([v,n])=>`<option value="${v}" ${S.porcao===v?'selected':''}>${n}</option>`).join('')}</select></label>
<label class="row">Meta de gasto na semana (R$)<input type="number" min="1" data-cfg="meta" value="${S.meta}"></label><label class="row" style="margin-top:10px">Modo faculdade (a partir de fevereiro)<input type="checkbox" data-cfg="facul" ${S.facul?'checked':''}></label></section>
<section class="card"><h2>Sobre os números</h2><p class="m">Calorias e proteínas são estimativas e o cardápio não substitui um nutricionista. Se tiver alergia, problema de saúde ou o peso mudar sem você querer, procure um.</p></section></div>`}};
telas.ajuda=()=>`<div class="card"><h2>Como usar</h2><ol><li><b>Hoje:</b> escolha o dia e troque o prato de cada refeição. Abra "Ingredientes e modo de fazer" para cozinhar.</li><li><b>O que entra no dia:</b> toque em Café, Almoço, Lanche ou Jantar para incluir ou tirar. O custo e a lista acompanham.</li><li><b>+ Meu prato:</b> crie sua receita, ou use "Copiar e editar" em um prato pronto.</li><li><b>Preços:</b> corrija o que viu no mercado e cadastre ingredientes novos.</li><li><b>Semana:</b> veja o gasto por dia e monte a opção mais barata (com todos os preços preenchidos).</li><li><b>Compras:</b> é a primeira tela. Marque o que pegar, ajuste quantidade e preço, use ✕ no que já tem e veja as ofertas válidas.</li><li><b>Preparo:</b> quanto cozinhar no domingo e na quarta.</li><li><b>Conta:</b> entre com o Google para usar no celular e no PC, baixe backups e ajuste porções.</li></ol><p><b>Instalar no celular:</b> no Chrome, toque nos três pontos e em "Adicionar à tela inicial".</p></div>`;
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
abre(`<h2>${id?'Editar':'Novo'} prato</h2>${campo('n','Nome do prato',v.n,'required')}${campo('min','Tempo (minutos)',v.min,'type="number" min="1" required')}<p>Ingredientes por porção</p><div id="linhas">${(Object.entries(v.ing).length?Object.entries(v.ing):[['arroz','']]).map(([i,q])=>linha(i,q)).join('')}</div><button type="button" id="mais">+ Ingrediente</button><label>Modo de fazer (um passo por linha)<textarea name="passos" rows="5">${v.passos.join('\n')}</textarea></label>`,f=>{
const ing={};f.querySelectorAll('.lin').forEach(l=>{const i=l.querySelector('select').value,q=+l.querySelector('input').value;if(q>0)ing[i]=(ing[i]||0)+q});
const k=id||novoId('p'),o=meus({itens:S.itens,pratos:{[k]:{s:v.s,n:f.elements.n.value,min:f.elements.min.value,ing,passos:f.elements.passos.value.split('\n')}}}).pratos[k];
if(!o){alert('Informe o nome e pelo menos um ingrediente com quantidade.');return false}
S.pratos[k]=o;aplica(S);S.semana[dia][SLOT_IDS.indexOf(o.s)]=k});
dlg().querySelector('#mais').onclick=()=>dlg().querySelector('#linhas').insertAdjacentHTML('beforeend',linha('arroz',''));
dlg().querySelector('#linhas').onclick=e=>{if(e.target.classList.contains('x'))e.target.parentNode.remove()}}
function apagaPrato(id){if(!confirm('Excluir o prato "'+R[id].n+'"?'))return;const s=SLOT_IDS.indexOf(R[id].s);S.semana.forEach((d,i)=>{if(d[s]===id)d[s]=PADRAO[i][s]});delete S.pratos[id];aplica(S);salva()}
function apagaItem(id){const usa=Object.values(S.pratos).filter(p=>p.ing[id]);if(usa.length)return alert('Tire este ingrediente destes pratos primeiro: '+usa.map(p=>p.n).join(', '));if(!confirm('Excluir este ingrediente?'))return;for(const k of['itens','precos','casa','ok'])delete S[k][id];aplica(S);salva()}
const ABAS=[['hoje','Hoje'],['semana','Semana'],['compras','Compras'],['preparo','Preparo'],['precos','Preços'],['conta','Conta']];
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ICONES={hoje:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',semana:'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',compras:'M3 4h2l2.5 11h10l2-8H6M9 20h.01M17 20h.01',preparo:'M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM3 10h18M9 6V4M15 6V4',precos:'M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01',conta:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6'};
/* redesenha depois que o toque termina e devolve o foco ao campo que a pessoa escolheu */
function redesenha(){setTimeout(()=>{const a=document.activeElement,k=a&&['qtd','preco','exq','exp','ok','exok'].find(n=>a.dataset&&a.dataset[n]!==undefined),v=k&&a.dataset[k];render();if(k)document.querySelector(`[data-${k}="${v}"]`)?.focus({preventScroll:true})},0)}
function render(){$('#app').innerHTML=telas[tela]();$('#nav').innerHTML=ABAS.map(([k,n])=>`<button class="${k===tela?'on':''}" data-tela="${k}">${ic(ICONES[k])}<span>${n}</span></button>`).join('')}

const acoes={
diatodo(){for(let s=0;s<4;s++)delete S.off[dia+'-'+s];salva()},
semanatoda(){for(let d=0;d<7;d++)for(let s=0;s<4;s++)usa(dia,s)?delete S.off[d+'-'+s]:S.off[d+'-'+s]=1;salva();alert('Escolha aplicada aos 7 dias.')},
abrir(){setTimeout(()=>{const l=[...document.querySelectorAll('#app details')],abre=l.some(x=>!x.open);l.forEach(x=>x.open=abre)},50)},
variar(){SLOTS.forEach(([slot],s)=>{if(!usa(dia,s))return;const o=Object.keys(R).filter(k=>R[k].s===slot&&k!==S.semana[dia][s]);S.semana[dia][s]=o[Math.random()*o.length|0]});salva()},
barato(){const sp=semPreco(Object.keys(R));if(sp.length)return alert('Para comparar de verdade, preencha primeiro estes preços na aba Preços:\n'+sp.map(i=>ING[i][0].split(' (')[0]).join(', '));S.semana=DIAS.map((_,d)=>SLOTS.map(([s])=>{const o=Object.keys(R).filter(k=>R[k].s===s).sort((a,b)=>custoR(a)-custoR(b));return o[d%2]}));salva()},
padrao(){S.semana=PADRAO.map(d=>[...d]);salva()},
limpar(){if(!confirm('Voltar à lista sugerida? As marcações e quantidades alteradas serão apagadas.'))return;S.ok={};S.casa={};S.qtd={};S.extras.forEach(x=>x.ok=false);salva()},
precos(){if(confirm('Apagar os preços que você digitou?')){S.precos={};salva()}},
zap(){const l=lista().filter(x=>!S.casa[x.i]&&!S.ok[x.i]),ex=S.extras.filter(x=>!x.ok);open('https://wa.me/?text='+encodeURIComponent('Lista da semana\n'+l.map(x=>'• '+x.n.split(' (')[0]+': '+num(x.emb)+(x.solto?' kg':' un')).concat(ex.map(x=>'• '+x.n+': '+num(x.q))).join('\n')+'\nTotal'+(l.some(x=>x.semPreco)?' parcial':'')+': '+money(soma(l,'caixa')+ex.reduce((s,x)=>s+x.q*x.p,0))),'_blank')},
exportar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='backup-dieta-'+new Date().toLocaleDateString('sv')+'.json';a.click()},
importar(){$('#arq').click()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.itemExtra){const n=txt(prompt('Nome do item:'));if(n){S.extras.push({id:novoId('e'),n,q:1,p:0,ok:false});salva();render()}return}
if(d.fora){S.casa[d.fora]=1;salva();render();return}if(d.volta){delete S.casa[d.volta];salva();render();return}if(d.exfora){S.extras=S.extras.filter(x=>x.id!==d.exfora);salva();render();return}
if(d.item!==undefined)return formItem(d.item);if(d.novo)return formPrato('',d.novo);if(d.prato)return formPrato(d.prato,'',S.pratos[d.prato]);if(d.copia){const x=R[d.copia];return formPrato('','',{...x,n:x.n+' (meu)'})}
if(d.apaga)apagaPrato(d.apaga);else if(d.tira)apagaItem(d.tira);else if(d.tela){tela=d.tela;scrollTo(0,0)}else if(d.dia)dia=+d.dia;else if(d.ir){dia=+d.ir;tela='hoje'}else if(d.inclui!==undefined){const k=dia+'-'+d.inclui;S.off[k]?delete S.off[k]:S.off[k]=1;salva()}else if(d.acao)acoes[d.acao]?.();else return;if(d.acao!=='importar'&&d.acao!=='abrir')render()});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;if(el.closest('dialog'))return;
if(el.id==='arq'){const f=el.files[0];if(f)f.text().then(t=>{const o=JSON.parse(t);if(!valido(o))throw 0;S=limpa(o);salva();render();alert('Backup restaurado.')}).catch(()=>alert('Esse arquivo não é um backup válido.'));return}
if(d.slot)S.semana[dia][+d.slot]=el.value;
else if(d.ok)el.checked?S.ok[d.ok]=1:delete S.ok[d.ok];
else if(d.qtd)el.value!==''&&+el.value>=0?S.qtd[d.qtd]=+el.value:delete S.qtd[d.qtd];
else if(d.exok||d.exq||d.exp){const x=S.extras.find(y=>y.id===(d.exok||d.exq||d.exp));if(x){if(d.exok)x.ok=el.checked;else x[d.exq?'q':'p']=Math.max(0,+el.value||0)}}
else if(d.preco){const v=+el.value;v>0&&v!==ING[d.preco][1]?S.precos[d.preco]=v:delete S.precos[d.preco]}
else if(d.cfg)S[d.cfg]=d.cfg==='facul'?el.checked:+el.value>0?+el.value:150;
else return;salva();redesenha()});
render();
/* preços dos mercados de Jacutinga: relidos sempre que o app abre ou volta para a tela. Preço digitado pelo usuário continua valendo. */
let verificado='';
async function precosMercado(){if(!location.protocol.startsWith('http'))return;
try{const j=await(await fetch('precos.json',{cache:'no-store'})).json();
OFERTAS=[];for(const[i,v]of Object.entries(j.itens)){if(!ING0[i]||!(+v.preco>0))continue;const ate=txt(v.ate,10);OFERTAS.push({i,preco:+v.preco,mercado:txt(v.mercado,30),ate});ultima=txt(v.mercado,30)+', '+ate.split('-').reverse().slice(0,2).join('/');const k='j_'+i;FONTES[k]=txt(v.mercado,30)+' Jacutinga '+txt(v.data,10).split('-').reverse().slice(0,2).join('/');
ING0[i][1]=+v.preco*(+v.tam>0?ING0[i][2]/v.tam:1);ING0[i][6]=k}
verificado=txt(j.verificado,10).split('-').reverse().join('/');if(!$('#dlg').open&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||''))render()}catch(e){}}
precosMercado();document.addEventListener('visibilitychange',()=>{if(!document.hidden)precosMercado()});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
const sc=document.createElement('script');sc.src='nuvem.js';document.body.appendChild(sc);
