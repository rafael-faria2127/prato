/* separa a frase do dia nas refeições; "sem" = nenhum marcador */
const separarTexto=(()=>{
const base=t=>t.split('').map(c=>c.normalize('NFD')[0]||c).join('').toLowerCase();
const PREP='(?:\\b(?:no|na|pro|pra|para o|para a|ao|a|de|da|do)\\s+)';
const MARCAS=[
 ['cafe',`${PREP}?\\bcafe\\s+da\\s+manha\\b|\\b(?:no|pro)\\s+cafe\\b(?!\\s+da\\s+tarde)|\\b(?:de|pela|hoje de)\\s+manha(?:zinha)?\\b|\\b(?:no\\s+)?desjejum\\b|\\bcafe\\s*:`],
 ['lanche',`${PREP}?\\b(?:cafe|lanche|lanchinho)\\s+da\\s+(?:tarde|manha(?=\\s*:))\\b|\\b(?:no|pro)\\s+(?:lanche|lanchinho)\\b|\\b(?:de|a|na parte da|pela)\\s+tarde(?:zinha)?\\b|\\blanche\\s*:`],
 ['almoco',`\\b(?:no|pro|pra|para o|ao)\\s+almoco\\b|(?<!\\bnao\\s)\\balmocei\\b|\\b(?:ao\\s+)?meio[\\s-]dia\\b|\\balmoco\\s*:`],
 ['jantar',`\\b(?:no|pro|ao)\\s+jantar\\b|\\b(?:na|pra)\\s+janta\\b|(?<!\\bnao\\s)\\bjantei\\b|\\b(?:de|a|pela)\\s+noite\\b|\\b(?:na\\s+)?ceia\\b|\\b(?:jantar|janta)\\s*:`]];
const VAZIO=/^(?:\s|[,.;:!?\-]|\b(?:e|eu|comi|tomei|bebi|foi|so|hoje|tambem|mais)\b)*$/;
const limpar=t=>t.replace(/^[\s,.;:\-]+|[\s,.;:\-]+$/g,'').replace(/^(?:e\s+)+|\s+e$/gi,'').trim();
function separarRefeicoes(texto){
 const out={cafe:'',almoco:'',lanche:'',jantar:'',sem:''};
 const soma=(k,t)=>{t=limpar(t);if(t&&!VAZIO.test(base(t))&&!/^nao (jantei|almocei|comi|tomei|lanchei)$/.test(base(t)))out[k]+=(out[k]?', ':'')+t};
 let atual='sem';
 for(const fr of String(texto).normalize('NFC').split(/[\n;]+|\.(?!\d)|!|\?/)){
  const b=base(fr),ms=[];
  for(const[k,re]of MARCAS)for(const m of b.matchAll(new RegExp(re,'g')))ms.push({k,i:m.index,f:m.index+m[0].length});
  ms.sort((x,y)=>x.i-y.i||y.f-x.f);
  const m=ms.filter((x,n)=>!ms.slice(0,n).some(y=>x.i<y.f));
  if(!m.length){soma(atual,fr);continue}
  /* "arroz no almoço, sopa na janta": o marcador vem depois da comida */
  const depois=!VAZIO.test(b.slice(0,m[0].i))&&VAZIO.test(b.slice(m[m.length-1].f));
  if(depois){let ini=0;for(const x of m){soma(x.k,fr.slice(ini,x.i));ini=x.f}}
  else{soma(atual,fr.slice(0,m[0].i));m.forEach((x,n)=>soma(x.k,fr.slice(x.f,m[n+1]?m[n+1].i:fr.length)))}
  atual=m[m.length-1].k}
 return out}
return separarRefeicoes})();
