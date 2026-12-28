const KEY='dieta_v1',DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const novo=()=>({t:0,semana:PADRAO.map(d=>[...d]),precos:{},casa:{},ok:{},porcao:1,facul:false,meta:150});
const valido=o=>o&&Array.isArray(o.semana)&&o.semana.length===7&&o.semana.every(d=>Array.isArray(d)&&d.length===4&&d.every((id,i)=>R[id]&&R[id].s===SLOTS[i][0]));
/* só aceita campos conhecidos e com o tipo certo (backup de arquivo ou nuvem) */
const limpa=o=>{const n=novo();if(!valido(o))return n;n.semana=o.semana.map(d=>[...d]);n.t=+o.t||0;n.facul=!!o.facul;n.porcao=[.85,1,1.15].includes(o.porcao)?o.porcao:1;n.meta=+o.meta>0?+o.meta:150;
for(const i in ING){const v=+(o.precos||{})[i];if(v>0)n.precos[i]=v;if((o.casa||{})[i])n.casa[i]=1;if((o.ok||{})[i])n.ok[i]=1}return n};
let S;try{S=limpa(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=novo()}
let tela='hoje',dia=(new Date().getDay()+6)%7;
const $=s=>document.querySelector(s),money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),num=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1});
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const salva=()=>{S.t=Date.now();guarda();window.enviar&&enviar()};
const custoR=id=>custo(S.precos,id)*S.porcao;
const somaDia=d=>d.reduce((a,id)=>{const n=nutri(id,S.porcao);return{c:a.c+custoR(id),k:a.k+n[0],p:a.p+n[1],min:a.min+R[id].min}},{c:0,k:0,p:0,min:0});
const lista=()=>compras(S.semana,S.precos,S.casa).map(x=>{const f=S.porcao,emb=x.solto?x.emb*f:Math.ceil(x.q*f/ING[x.i][2]-1e-9);return{...x,q:x.q*f,uso:x.uso*f,emb,caixa:S.casa[x.i]?0:emb*(S.precos[x.i]??ING[x.i][1]??0)}});
const soma=(l,k)=>l.reduce((s,x)=>s+x[k],0);
const semPreco=ids=>falta(S.precos,ids);
const custoTxt=id=>{const n=semPreco([id]).length;return n?`${money(custoR(id))} + ${n} sem preço`:money(custoR(id))};
const fonte=i=>{const f=S.precos[i]?'M':ING[i][1]==null?'F':ING[i][6];return`<span class="tag ${f}">${FONTES[f]}</span>`};
const qtd=(i,q)=>{const u=ING[i][3];if(u==='un')return Math.ceil(q)+' un';q=Math.round(q);return q>=1000?num(q/1000)+(u==='g'?' kg':' L'):q+' '+u};
const nomeSlot=i=>S.facul&&i===3?'Jantar (marmita na faculdade)':SLOTS[i][1];

const telas={
hoje(){const d=S.semana[dia],t=somaDia(d);
return`<div class="days">${DIAS.map((n,i)=>`<button class="${i===dia?'on':''}" data-dia="${i}">${n}</button>`).join('')}</div>
<div class="kpis"><div><b>${money(t.c)}</b><span>${semPreco(d).length?'parcial: faltam '+semPreco(d).length+' preços':'custo do dia'}</span></div><div><b>${Math.round(t.k)}</b><span>kcal (aprox.)</span></div><div><b>${Math.round(t.p)} g</b><span>proteína</span></div><div><b>${t.min} min</b><span>preparo</span></div></div>
${S.facul?'<div class="card m">Modo faculdade: monte o jantar antes de sair e leve em bolsa térmica com gelo; sem geladeira, comida pronta não deve passar de 2 horas.</div>':''}
<div class="grid">${d.map((id,s)=>{const x=R[id],ops=Object.values(R).filter(o=>o.s===SLOTS[s][0]);
return`<section class="card"><div class="row"><h2>${nomeSlot(s)}</h2><span class="m">⏱ ${x.min} min · ${custoTxt(id)}</span></div>
<select data-slot="${s}" aria-label="Opção de ${SLOTS[s][1]}">${ops.map(o=>`<option value="${o.id}" ${o.id===id?'selected':''}>${o.n} — ${custoTxt(o.id)}</option>`).join('')}</select>
<details><summary>Ingredientes e modo de fazer</summary><ul>${Object.entries(x.ing).map(([i,q])=>`<li>${ING[i][0].split(' (')[0]}: ${i==='sal'?'a gosto':qtd(i,q*S.porcao)}</li>`).join('')}</ul><ol>${x.passos.map(p=>`<li>${p}</li>`).join('')}</ol><p class="m">Pesos crus. Os passos citam a porção padrão.</p></details></section>`}).join('')}</div>`},
semana(){const t=S.semana.map(somaDia),uso=soma(t,'c'),sp=semPreco(S.semana.flat()).length;
return`<div class="card"><div class="row"><h2>Semana: ${money(uso)}${sp?' (parcial)':''}</h2><span class="m">${money(uso/7)} por dia</span></div><p>${sp?`Faltam ${sp} preços de Jacutinga (aba Preços) para fechar o total.`:(uso<=S.meta?'Dentro da meta de ':'Acima da meta de ')+money(S.meta)+'.'}</p>
<div class="row"><button class="pri" data-acao="barato">Montar a mais barata</button><button data-acao="padrao">Voltar ao cardápio variado</button></div><p class="m">"Mais barata" alterna entre as 2 opções de menor preço de cada refeição, para não repetir o mesmo prato todo dia.</p></div>
<div class="card"><table><tr><th>Dia</th><th>Cardápio</th><th>Custo</th></tr>${S.semana.map((d,i)=>`<tr><td><button data-ir="${i}">${DIAS[i]}</button></td><td class="m">${d.map(id=>R[id].n).join(' · ')}</td><td>${money(t[i].c)}</td></tr>`).join('')}</table></div>`},
compras(){const l=lista(),setores=[...new Set(l.map(x=>x.setor))];
return`<div class="kpis" style="grid-template-columns:1fr 1fr"><div><b>${money(soma(l,'caixa'))}</b><span>no caixa${l.some(x=>x.semPreco&&!S.precos[x.i])?' (parcial)':''}</span></div><div><b>${money(soma(l,'uso'))}</b><span>o que a semana consome</span></div></div>
<p class="m">A primeira compra sai mais cara porque sobra arroz, óleo, café etc. para as semanas seguintes. Marque "tenho" para tirar da conta.</p>
<div class="row" style="margin:10px 0"><button class="pri" data-acao="zap">Enviar lista no WhatsApp</button><button data-acao="limpar">Desmarcar tudo</button></div>
<div class="grid">${setores.map(s=>`<section class="card"><h2>${s}</h2><table><tr><th>Peguei</th><th>Item</th><th>Tenho</th><th>Valor</th></tr>${l.filter(x=>x.setor===s).map(x=>`<tr class="${S.ok[x.i]||S.casa[x.i]?'done':''}"><td><input type="checkbox" data-ok="${x.i}" ${S.ok[x.i]?'checked':''} aria-label="Peguei"></td><td>${x.n}<div class="m">usa ${qtd(x.i,x.q)}${x.solto?'':` · comprar ${x.emb} emb.`}</div></td><td><input type="checkbox" data-casa="${x.i}" ${S.casa[x.i]?'checked':''} aria-label="Já tenho em casa"></td><td>${x.semPreco&&!S.precos[x.i]?'sem preço':money(x.caixa)}</td></tr>`).join('')}</table></section>`).join('')}</div>`},
preparo(){const bloco=(nome,dias)=>{const t=compras(dias,{}),q=i=>(t.find(x=>x.i===i)?.q||0)*S.porcao,f=q('frango')+q('peito');
return`<section class="card"><h2>${nome}</h2><ul>${q('feijao')?`<li>Feijão cru: <b>${qtd('feijao',q('feijao'))}</b></li>`:''}${q('arroz')?`<li>Arroz cru: <b>${qtd('arroz',q('arroz'))}</b></li>`:''}${f?`<li>Frango da semana nesse bloco: <b>${qtd('frango',f)}</b></li>`:''}</ul></section>`};
return`<div class="card"><h2>Preparo da semana: cerca de 1h30, duas vezes</h2><p>Domingo (para seg–qua) e quarta à noite (para qui–dom). Nas férias, ou depois das 17h.</p></div>
<div class="grid">${bloco('Domingo → seg, ter, qua',S.semana.slice(0,3))}${bloco('Quarta → qui a dom',S.semana.slice(3))}
<section class="card"><h2>Ordem na cozinha</h2><ol><li><b>0 min:</b> feijão (deixado de molho 8 h, água descartada) na pressão com água 3 dedos acima; 30 min após pegar pressão. Só abra depois de sair todo o vapor.</li><li><b>5 min:</b> frango na outra panela com sal, alho e cebola.</li><li><b>15 min:</b> arroz: refogue alho no óleo, junte o arroz e o dobro de água, fogo baixo e tampa por 18 min.</li><li><b>40 min:</b> tempere o feijão com alho refogado; desfie o frango.</li><li><b>55 min:</b> lave e corte os legumes.</li><li><b>70 min:</b> monte os potes, espere parar o vapor e guarde.</li></ol></section>
<section class="card"><h2>Guardar com segurança</h2><ul><li>Geladeira em até 2 horas depois de pronto.</li><li>Na geladeira: até 3 dias. O que for para o 4º dia vai ao congelador.</li><li>Reaqueça até sair vapor. Salada vai em pote separado.</li></ul></section></div>`},
precos(){return`<div class="card"><p>Só há preços de Jacutinga aqui. Os campos vazios aparecem primeiro: preencha com o que vir no mercado. O encarte do Antonelli valeu só em 21 e 22/12, e a página de ofertas do Serra Azul Jacutinga estava vazia em 28/12.</p></div>
<div class="card"><table><tr><th>Item</th><th>R$</th></tr>${Object.entries(ING).sort((a,b)=>(a[1][1]!=null)-(b[1][1]!=null)).map(([i,v])=>`<tr><td>${v[0]}<div>${fonte(i)}</div></td><td><input type="number" step="0.01" min="0" inputmode="decimal" data-preco="${i}" value="${(S.precos[i]??v[1])?.toFixed(2)??''}" aria-label="${v[0]}"></td></tr>`).join('')}</table><button data-acao="precos">Restaurar preços originais</button></div>`},
conta(){return`<div class="grid"><section class="card"><h2>Conta Google</h2>${window.contaHtml?contaHtml():'<p class="m">Carregando…</p>'}</section>
<section class="card"><h2>Backup em arquivo</h2><div class="row"><button class="pri" data-acao="exportar">Baixar backup</button><button data-acao="importar">Restaurar backup</button></div><input type="file" id="arq" accept=".json" hidden></section>
<section class="card"><h2>Ajustes</h2><label>Tamanho das porções<select data-cfg="porcao">${[[.85,'Menor'],[1,'Padrão'],[1.15,'Maior']].map(([v,n])=>`<option value="${v}" ${S.porcao===v?'selected':''}>${n}</option>`).join('')}</select></label>
<label class="row">Meta de gasto na semana (R$)<input type="number" min="1" data-cfg="meta" value="${S.meta}"></label><label class="row" style="margin-top:10px">Modo faculdade (a partir de fevereiro)<input type="checkbox" data-cfg="facul" ${S.facul?'checked':''}></label></section>
<section class="card"><h2>Sobre os números</h2><p class="m">Calorias e proteínas são estimativas e o cardápio não substitui um nutricionista. Se tiver alergia, problema de saúde ou o peso mudar sem você querer, procure um.</p></section></div>`}};
const ABAS=[['hoje','Hoje'],['semana','Semana'],['compras','Compras'],['preparo','Preparo'],['precos','Preços'],['conta','Conta']];
function render(){$('#app').innerHTML=telas[tela]();$('#nav').innerHTML=ABAS.map(([k,n])=>`<button class="${k===tela?'on':''}" data-tela="${k}">${n}</button>`).join('')}

const acoes={
barato(){const sp=semPreco(Object.keys(R));if(sp.length)return alert('Para comparar de verdade, preencha primeiro estes preços na aba Preços:\n'+sp.map(i=>ING[i][0].split(' (')[0]).join(', '));S.semana=DIAS.map((_,d)=>SLOTS.map(([s])=>{const o=Object.keys(R).filter(k=>R[k].s===s).sort((a,b)=>custoR(a)-custoR(b));return o[d%2]}));salva()},
padrao(){S.semana=PADRAO.map(d=>[...d]);salva()},
limpar(){S.ok={};salva()},
precos(){if(confirm('Apagar os preços que você digitou?')){S.precos={};salva()}},
zap(){const l=lista().filter(x=>!S.casa[x.i]&&!S.ok[x.i]);open('https://wa.me/?text='+encodeURIComponent('Lista da semana\n'+l.map(x=>'• '+x.n.split(' (')[0]+': '+(x.solto?qtd(x.i,x.q):x.emb+' emb.')).join('\n')+'\n'+(l.some(x=>x.semPreco&&!S.precos[x.i])?'Total parcial: ':'Total previsto: ')+money(soma(l,'caixa'))),'_blank')},
exportar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='backup-dieta-'+new Date().toLocaleDateString('sv')+'.json';a.click()},
importar(){$('#arq').click()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.tela){tela=d.tela;scrollTo(0,0)}else if(d.dia)dia=+d.dia;else if(d.ir){dia=+d.ir;tela='hoje'}else if(d.acao)acoes[d.acao]?.();else return;if(d.acao!=='importar')render()});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;
if(el.id==='arq'){const f=el.files[0];if(f)f.text().then(t=>{const o=JSON.parse(t);if(!valido(o))throw 0;S=limpa(o);salva();render();alert('Backup restaurado.')}).catch(()=>alert('Esse arquivo não é um backup válido.'));return}
if(d.slot)S.semana[dia][+d.slot]=el.value;
else if(d.ok)el.checked?S.ok[d.ok]=1:delete S.ok[d.ok];
else if(d.casa)el.checked?S.casa[d.casa]=1:delete S.casa[d.casa];
else if(d.preco){const v=+el.value;v>0&&v!==ING[d.preco][1]?S.precos[d.preco]=v:delete S.precos[d.preco]}
else if(d.cfg)S[d.cfg]=d.cfg==='facul'?el.checked:+el.value>0?+el.value:150;
else return;salva();render()});
render();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
const sc=document.createElement('script');sc.src='nuvem.js';document.body.appendChild(sc);
