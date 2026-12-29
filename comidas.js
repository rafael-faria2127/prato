/* Alimentos prontos para comer, por 100 g ou 100 ml. Valores de referência baseados na TACO/Unicamp (e em rótulos comuns quando a TACO não tem). Aproximados.
   nome;apelidos|kcal,proteína,carboidrato,gordura|peso de 1 unidade ou porção|medidas próprias|ingrediente da lista de compras:fator */
const COMIDAS={},APELIDOS=[],PRONTOS={};
(()=>{const T=`ovo;Ovo cozido;ovos;ovo cozido;ovos cozidos|146,13.3,0.6,9.5|50||ovo:0.02
ovofrito;Ovo frito;ovos fritos|240,15.6,1.2,18.6|50||ovo:0.02
ovomexido;Ovo mexido;ovos mexidos|185,12.5,1.3,14|55||ovo:0.018
clara;Clara de ovo;claras;claras de ovo|52,11,0.7,0.2|33||ovo:0.03
arroz;Arroz branco cozido;arroz;arroz branco|128,2.5,28.1,0.2|150|cs:25,escumadeira:85,concha:100,xicara:160|arroz:0.4
arrozint;Arroz integral cozido;arroz integral|124,2.6,25.8,1|150|cs:25,escumadeira:85,xicara:160|
feijao;Feijão carioca cozido;feijao;feijao carioca|76,4.8,13.6,0.5|100|cs:25,concha:100|feijao:0.4
feijaopreto;Feijão preto cozido;feijao preto|77,4.5,14,0.5|100|cs:25,concha:100|
lentilha;Lentilha cozida;lentilha|93,6.3,16.3,0.5|100|cs:25,concha:100|lentilha:0.4
grao;Grão-de-bico cozido;grao de bico|164,8.9,27.4,2.6|80|cs:25|grao:0.45
macarrao;Macarrão cozido;macarrao;massa;espaguete|158,5.8,30.9,0.9|200|pegador:110,cs:25,xicara:140|macarrao:0.45
pao;Pão francês;pao frances;paes;pao;paozinho|300,8,58.6,3.1|50|fatia:25|pao:1
forma;Pão de forma;pao de forma|253,9.4,49.9,3.7|25|fatia:25|forma:1
integral;Pão integral;pao integral|253,11,49.9,3.7|25|fatia:25|integral:1
tapioca;Tapioca pronta;tapioca;tapiocas|240,0,59,0|70|cs:20|tapioca:1
cuscuz;Cuscuz cozido;cuscuz;cuscuz de milho|113,2.2,25.3,0.7|135|cs:30,fatia:135|fuba:0.4
angu;Angu / polenta;angu;polenta|60,1.4,13,0.2|200|cs:30,concha:100|fuba:0.18
aveia;Aveia em flocos;aveia|394,14,66.6,8.5|30|cs:15,xicara:80|aveia:1
granola;Granola;|420,10,66,13|40|cs:15,xicara:100|granola:1
cereal;Cereal matinal de milho;sucrilhos;cereal;flocos de milho|376,7,84,1|30|xicara:30,cs:7|
batata;Batata cozida;batata;batatas;batata inglesa|52,1.2,11.9,0|140|cs:30|batata:1
batatafrita;Batata frita;batata frita;batatas fritas;fritas|267,5,35.6,13.1|100|cs:25,escumadeira:60|batata:2
pure;Purê de batata;pure de batata;pure|106,1.8,14,5|135|cs:45,escumadeira:100|batata:0.8
batatadoce;Batata-doce cozida;batata doce|77,0.6,18.4,0.1|150|fatia:40,cs:30|batatadoce:1
mandioca;Mandioca cozida;mandioca;aipim;macaxeira|125,0.6,30.1,0.3|100|pedaco:100,cs:30|mandioca:1
mandiocafrita;Mandioca frita;mandioca frita|300,1.4,50,11|100|pedaco:50|mandioca:1.3
inhame;Inhame cozido;inhame|97,2,23,0.2|100||inhame:1
farofa;Farofa;farofa|406,2.1,80,9|30|cs:15|farofa:0.8
farinha;Farinha de mandioca;farinha|361,1.6,87.9,0.3|20|cs:16|farofa:1
frango;Peito de frango grelhado;frango;peito de frango;file de frango;frango grelhado;frango cozido;frango desfiado|159,32,0,2.5|100|file:100,cs:20,pedaco:100|peito:1.3
coxa;Coxa/sobrecoxa assada;coxa;coxas;sobrecoxa;sobrecoxas|215,28,0,10.4|100|pedaco:100|coxa:1.4
frangofrito;Frango frito ou empanado;frango frito;frango empanado;frango a milanesa|250,27,9,12|100|file:110,pedaco:80|peito:1.1
bife;Bife bovino grelhado;bife;bifes;carne;patinho;carne grelhada|219,35.9,0,7.3|100|file:100,cs:20,pedaco:80|bife:1.4
acem;Carne de panela cozida;carne de panela;carne cozida;acem|215,27,0,11|100|pedaco:40,cs:25|acem:1.5
moida;Carne moída refogada;carne moida|212,27,0,11|100|cs:25|moida:1.3
hamburguer;Hambúrguer de carne;hamburguer;hamburger|258,18,4,19|80||moida:1
pernil;Pernil suíno assado;pernil;carne de porco;bisteca;lombo|262,32,0,14|100|fatia:80,pedaco:80|pernil:1.4
linguica;Linguiça frita ou assada;linguica;linguicas;calabresa|296,23,0,22|60|fatia:15|linguica:1.3
salsicha;Salsicha;salsicha;salsichas|257,12,6,21|50||salsicha:1
presunto;Presunto;presunto|107,17,1.4,3.5|15|fatia:15|presunto:1
mortadela;Mortadela;mortadela|269,12,6,21.6|15|fatia:15|
bacon;Bacon frito;bacon|540,37,1.4,42|20|fatia:10|bacon:1.6
tilapia;Tilápia grelhada;tilapia;peixe;file de peixe|128,26,0,2.7|100|file:120|tilapia:1.3
sardinha;Sardinha em lata;sardinha|208,24.6,0,11.5|60|lata:85,cs:15|sardinha:1.4
atum;Atum em lata;atum|166,26,0,6|60|lata:120,cs:15|atum:1.3
mussarela;Queijo mussarela;mussarela;mucarela;queijo mussarela;queijo|330,22.6,3,25.2|30|fatia:20,cs:12|mussarela:1
minas;Queijo minas frescal;queijo minas;queijo branco|264,17.4,3.2,20.2|30|fatia:30|
ricota;Ricota;ricota|140,12.6,3.8,8.1|40|fatia:40,cs:20|ricota:1
parmesao;Queijo parmesão ralado;parmesao;queijo ralado|453,35.6,1.7,33.5|10|cs:8|parmesao:1
requeijao;Requeijão;requeijao|257,9.6,2.4,23.4|30|cs:30|requeijao:1
manteiga;Manteiga;manteiga|726,0.4,0.1,82|10|cs:15,cc:5|manteiga:1
margarina;Margarina;margarina|596,0,0,67|10|cs:15,cc:5|
leite;Leite integral;leite;leite integral|61,3.2,4.7,3.3|200||leite:1
leitedes;Leite desnatado;leite desnatado|35,3.4,5,0.1|200||
iogurte;Iogurte natural;iogurte;iogurte natural|51,4.1,6,1.5|170|cs:20,pote:170|iogurte:1
iogurtefruta;Iogurte de fruta;iogurte de morango;iogurte de fruta;danone|90,2.7,15,2.3|170|pote:90,garrafa:170|
cafe;Café sem açúcar;cafe;cafezinho;cafe puro;cafe preto|4,0.2,0.7,0|50|xicara:100,copo:150|cafe:0.08
cha;Chá sem açúcar;cha|1,0,0.3,0|200||
suco;Suco de laranja natural;suco;suco de laranja|37,0.7,8.7,0.1|200||laranja:2
sucopo;Suco de caixinha;suco de caixinha;suco de caixa|48,0.2,12,0|200||
refri;Refrigerante;refrigerante;refri;coca;coca cola;guarana|40,0,10,0|350|lata:350|
refrizero;Refrigerante zero;coca zero;refrigerante zero;refri zero|0,0,0,0|350|lata:350|
cerveja;Cerveja;cerveja;cervejas|43,0.5,3.6,0|350|lata:350,garrafa:600|
agua;Água;agua|0,0,0,0|200||
acucar;Açúcar;acucar|387,0,99.5,0|10|cs:15,cc:5,colherzinha:5|acucar:1
mel;Mel;mel|309,0,84,0|20|cs:20,cc:7|
achocolatado;Achocolatado em pó;achocolatado;nescau;toddy;chocolate em po|401,4.2,91,2.2|20|cs:15|cacau:1
chocolate;Chocolate ao leite;chocolate;bombom|540,7.2,59.6,30.3|25|pedaco:10,fatia:25|
oleo;Óleo ou azeite;oleo;azeite;oleo de soja|884,0,0,100|8|cs:8,cc:3|oleo:1.09
maionese;Maionese;maionese|302,0.6,7.9,30.5|15|cs:12|maionese:1
ketchup;Ketchup ou mostarda;ketchup;catchup;mostarda|100,1.5,22,0.5|10|cs:15|
molho;Molho de tomate;molho;molho de tomate|38,1.4,7.7,0.9|60|cs:20,concha:100|molho:1
amendoim;Amendoim torrado;amendoim|606,22.5,18.7,54|30|cs:17|amendoim:1
pasta;Pasta de amendoim;pasta de amendoim|590,25,20,50|20|cs:20|pasta:1
castanha;Castanhas;castanha;castanhas;nozes|643,14.5,15,63.5|20|cs:15|
banana;Banana;banana;bananas;banana prata|98,1.3,26,0.1|80||banana:1.4
maca;Maçã;maca;macas|56,0.3,15.2,0|130||maca:1
laranja;Laranja;laranja;laranjas|46,1,11.5,0.1|150||laranja:1.4
mamao;Mamão;mamao|40,0.5,10.4,0.1|170|fatia:170|mamao:1.4
melancia;Melancia;melancia|33,0.9,8.1,0|200|fatia:200|melancia:1.7
abacate;Abacate;abacate|96,1.2,6,8.4|100|cs:30|abacate:1.4
manga;Manga;manga|64,0.4,17,0.3|150||
uva;Uva;uva;uvas|53,0.7,13.6,0.2|100|cacho:200|
morango;Morango;morango;morangos|30,0.9,6.8,0.3|12|xicara:150|
abacaxi;Abacaxi;abacaxi|48,0.9,12.3,0.1|80|fatia:80|
alface;Alface;alface;folhas|11,1.3,1.7,0.2|30|prato:50,folha:10|alface:1.2
tomate;Tomate;tomate;tomates|15,1.1,3.1,0.2|90|fatia:15,cs:20|tomate:1
pepino;Pepino;pepino|10,0.9,2,0|100|fatia:8,cs:20|pepino:1
cenoura;Cenoura;cenoura|34,1.3,7.7,0.2|80|cs:20|cenoura:1
salada;Salada crua (alface e tomate);salada|14,1.1,2.6,0.2|100|prato:100|tomate:0.5
brocolis;Brócolis cozido;brocolis|25,2.1,4.4,0.5|80|cs:20|brocolis:1.2
couve;Couve refogada;couve|90,1.7,8.7,6.6|40|cs:20|couve:1.2
repolho;Repolho;repolho|17,0.9,3.9,0.1|60|cs:15|repolho:1
abobrinha;Abobrinha cozida;abobrinha|15,1.1,3,0.2|80|cs:30|abobrinha:1
abobora;Abóbora cozida;abobora;moranga|48,1.4,10.8,0.7|80|cs:35|abobora:1.1
chuchu;Chuchu cozido;chuchu|19,0.4,4.8,0|80|cs:30|chuchu:1
beterraba;Beterraba cozida;beterraba|32,1.3,7.2,0.1|60|fatia:15|beterraba:1
legumes;Legumes cozidos;legumes;verdura;verduras|40,1.5,8,0.3|100|cs:30|cenoura:0.5
cebola;Cebola;cebola|39,1.7,8.9,0.1|40|cs:10|cebola:1
milho;Milho verde;milho|98,3.2,17,2.4|40|cs:20,espiga:100|milho:1
ervilha;Ervilha;ervilha|74,4.6,13.4,0.4|40|cs:20|ervilha:1
paoqueijo;Pão de queijo;pao de queijo;paes de queijo|363,5.1,34,24.6|40||
bolo;Bolo simples;bolo|320,5.5,52,10|60|fatia:60|
biscoito;Biscoito água e sal;biscoito;bolacha;biscoito agua e sal;cream cracker|432,10,69,14|6||
bolacharech;Biscoito recheado;bolacha recheada;biscoito recheado|472,6.4,70.5,19.6|12||
pizza;Pizza;pizza|260,11,30,11|120|fatia:120,pedaco:120|
coxinha;Coxinha;coxinha;coxinhas;salgado|283,9.6,34.5,11.8|100||
pastel;Pastel frito;pastel;pasteis|388,10,44,20|90||
lasanha;Lasanha;lasanha|160,8,15,7.5|250|pedaco:250,escumadeira:100|
strog;Strogonoff;strogonoff;estrogonofe|170,15,3,11|130|cs:30,concha:120|
feijoada;Feijoada;feijoada|117,8.7,11.6,6.5|250|concha:130|
sopa;Sopa de legumes com carne;sopa;caldo|55,3.5,6,1.8|350|concha:130,prato:350|
pipoca;Pipoca;pipoca|448,9.9,70,15.9|30|xicara:10|pipoca:1
sorvete;Sorvete;sorvete|200,3.5,24,10|80|bola:60|
docedeleite;Doce de leite;doce de leite|306,5.5,59.5,6|30|cs:20|
goiabada;Goiabada ou doce;goiabada;doce|285,0.4,74,0.1|30|fatia:30|
whey;Whey protein;whey;whey protein|400,75,10,7|30|scoop:30,dose:30,cs:10|`;
const limpa=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/-/g,' ');
for(const l of T.split('\n')){const[nomes,val,un,med,compra]=l.split('|'),[id,n,...ap]=nomes.split(';'),[k,p,c,f]=val.split(',').map(Number);
COMIDAS[id]={n,k,p,c,f,un:+un,med:Object.fromEntries((med||'').split(',').filter(Boolean).map(x=>{const[a,b]=x.split(':');return[a,+b]})),compra:compra?compra.split(':'):null};
for(const a of[n,...ap])if(a)APELIDOS.push([limpa(a),id])}
/* preparos que viram mais de um alimento: apelidos, peso de 1 porção, partes */
for(const[id,nomes,un,partes]of[
['omelete','omelete;omeletes;omelet',53,{ovo:50,oleo:3}],
['cafeleite','cafe com leite;media;pingado',200,{cafe:100,leite:100}],
['vitamina','vitamina;vitamina de banana',350,{leite:250,banana:100}],
['manteigapao','pao na chapa',60,{pao:50,manteiga:10}],
['misto','misto quente;misto',100,{pao:50,presunto:25,mussarela:25}],
['xburguer','x burguer;x salada;x burger;lanche',200,{pao:70,hamburguer:80,mussarela:20,tomate:20,maionese:10}],
['crepioca','crepioca',85,{ovo:50,tapioca:30,oleo:5}]]){PRONTOS[id]={un,partes};for(const a of nomes.split(';'))APELIDOS.push([a,id])}
APELIDOS.sort((a,b)=>b[0].length-a[0].length)})();

/* entende frases como "2 ovos em um omelete e um copo de café com leite de 400ml" */
const semAcento=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const UNID={g:'g',gr:'g',grama:'g',gramas:'g',kg:'kg',quilo:'kg',ml:'ml',l:'l',litro:'l',litros:'l',copo:'copo',copos:'copo',xicara:'xicara',xicaras:'xicara',caneca:'caneca',canecas:'caneca',cs:'cs',cc:'cc',colher:'cs',colheres:'cs',colherzinha:'cc',colherzinhas:'cc',concha:'concha',conchas:'concha',escumadeira:'escumadeira',escumadeiras:'escumadeira',pegador:'pegador',pegadores:'pegador',fatia:'fatia',fatias:'fatia',rodela:'fatia',rodelas:'fatia',pedaco:'pedaco',pedacos:'pedaco',file:'file',files:'file',lata:'lata',latas:'lata',latinha:'lata',pote:'pote',potes:'pote',potinho:'pote',garrafa:'garrafa',prato:'prato',pratos:'prato',scoop:'scoop',scoops:'scoop',dose:'dose',doses:'dose',bola:'bola',bolas:'bola',cacho:'cacho',folha:'folha',folhas:'folha',espiga:'espiga',unidade:'un',unidades:'un'};
const GERAL={g:1,kg:1000,ml:1,l:1000,copo:200,xicara:200,caneca:300,cs:15,cc:5,concha:100,escumadeira:90,pegador:110,prato:300};
const NUMEROS={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,doze:12,meio:.5,meia:.5};
const SOBRA=new Set('de do da dos das com sem em no na nos nas o a os as um uma e mais pouco cafe manha almoco jantar lanche comer quero vou pra para eu meu minha depois junto tambem cheio cheia cheias cheios grande grandes medio media medios medias pequeno pequena pequenos pequenas sopa cha sobremesa acompanhado feito feita cozido cozida cozidos cozidas grelhado grelhada assado assada refogado refogada frito frita fritos fritas natural quente gelado integral'.split(' '));
function preparar(t){let s=' '+semAcento(t).replace(/-/g,' ').replace(/(\d),(\d)/g,'$1.$2').replace(/[\n;+]|,(?!\d)|\.(?!\d)/g,' , ')+' ';
s=s.replace(/\b1\/2\b/g,'0.5').replace(/(\d+)\s*e\s*mei[oa]\b/g,(_,a)=>+a+.5).replace(/\b(um|uma|dois|duas|tres)\s+e\s+mei[oa]\b/g,(_,a)=>NUMEROS[a]+.5);
s=s.replace(/\b(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|doze|meio|meia)\b/g,w=>NUMEROS[w]);
s=s.replace(/\bmeio 1 /g,'0.5 ').replace(/(\d)\s*(kg|gr|gramas|grama|g|ml|litros|litro|l)\b/g,'$1 $2');
s=s.replace(/\bcolher(es)?\s+(de\s+)?cha\b/g,'cc').replace(/\bcolher(es)?\s+(de\s+)?(sopa|sobremesa)\b/g,'cs');
/* ovos preparados: "2 ovos em um omelete", "omelete de 2 ovos", "3 ovos fritos" */
s=s.replace(/(\d[\d.]*)\s+ovos?\s+(?:em\s+|no\s+|num\s+|como\s+|de\s+)?(?:1\s+)?omelete?s?\b/g,'$1 omelete').replace(/\bomeletes?\s+(?:de|com)\s+(\d[\d.]*)\s+ovos?\b/g,'$1 omelete').replace(/(^|[^\d.\s])\s+omelete\b/g,'$1 2 omelete').replace(/^\s*omelete\b/,' 2 omelete');
return s}
function interpretar(texto){const itens=[],sobras=[];
for(const seg of preparar(texto).split(/\s(?:,|e|mais)\s/)){let resto=' '+seg.replace(/\s+/g,' ').trim()+' ';const achados=[];
for(const[ap,id]of APELIDOS){let i;while((i=resto.indexOf(' '+ap+' '))>=0){achados.push({id,i:i+1,f:i+1+ap.length});resto=resto.slice(0,i+1)+'#'.repeat(ap.length)+resto.slice(i+1+ap.length)}}
achados.sort((a,b)=>a.i-b.i);
let ini=0;achados.forEach((a,n)=>{const antes=resto.slice(ini,a.i);let q=null,u=null;
const m=[...antes.matchAll(/(\d[\d.]*)\s*([a-z]+)?/g)].pop();if(m){q=+m[1];u=UNID[m[2]]||null}else{const w=antes.trim().split(' ').reverse().find(x=>UNID[x]);if(w){q=1;u=UNID[w]}}
ini=a.f;
const prox=achados[n+1]?achados[n+1].i:resto.length,depois=resto.slice(a.f,prox),t=depois.match(/^\s*(de\s+|com\s+)?(\d[\d.]*)\s*(kg|gr|gramas|grama|g|ml|litros|litro|l)\b/);
if(t&&!['g','kg','ml','l'].includes(u)&&(t[1]||n===achados.length-1)&&!/^\s*de\s+#/.test(depois.slice(t[0].length)+(achados[n+1]?'#':''))){u=UNID[t[3]];q=+t[2];ini=a.f+t[0].length}
itens.push(...montar(a.id,q,u))});
const fora=resto.replace(/#+/g,' ').split(' ').filter(w=>w.length>2&&!/\d/.test(w)&&!SOBRA.has(w)&&!UNID[w]);if(fora.length)sobras.push(fora.join(' '))}
return{itens,sobras}}
function montar(id,q,u){const p=PRONTOS[id],c=COMIDAS[id],n=q??1;
const uma=p?p.un:c.un,g=u===null||u==='un'?n*uma:n*((c&&c.med[u])||GERAL[u]||uma);
if(!p)return[[id,Math.round(g)]];const tot=Object.values(p.partes).reduce((a,b)=>a+b,0);return Object.entries(p.partes).map(([k,v])=>[k,Math.round(g*v/tot*10)/10])}
if(typeof module!=='undefined')module.exports={COMIDAS,interpretar};
