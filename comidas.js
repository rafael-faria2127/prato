/* Alimentos prontos para comer, por 100 g ou 100 ml. Valores de referência baseados na TACO/Unicamp (e em rótulos comuns quando a TACO não tem). Aproximados.
   nome;apelidos|kcal,proteína,carboidrato,gordura|peso de 1 unidade ou porção|medidas próprias|ingrediente da lista de compras:fator */
const COMIDAS={},APELIDOS=[],PRONTOS={};
(()=>{const T=`ovo;Ovo cozido;ovo;ovos;ovo cozido;ovos cozidos|146,13.3,0.6,9.5|50||ovo:0.02
ovofrito;Ovo frito;ovos fritos|240,15.6,1.2,18.6|50||ovo:0.02
ovomexido;Ovo mexido;ovos mexidos|185,12.5,1.3,14|55||ovo:0.018
clara;Clara de ovo;clara;claras;claras de ovo|52,11,0.7,0.2|33||ovo:0.03
arroz;Arroz branco cozido;arroz;arroz branco;arros|128,2.5,28.1,0.2|150|cs:25,escumadeira:85,concha:100,xicara:160|arroz:0.4
arrozint;Arroz integral cozido;arroz integral|124,2.6,25.8,1|150|cs:25,escumadeira:85,xicara:160|
feijao;Feijão carioca cozido;feijao;feijao carioca;fejao;feijao de caldo|76,4.8,13.6,0.5|100|cs:25,concha:100|feijao:0.4
feijaopreto;Feijão preto cozido;feijao preto|77,4.5,14,0.5|100|cs:25,concha:100|
lentilha;Lentilha cozida;lentilha|93,6.3,16.3,0.5|100|cs:25,concha:100|lentilha:0.4
grao;Grão-de-bico cozido;grao de bico|164,8.9,27.4,2.6|80|cs:25|grao:0.45
macarrao;Macarrão cozido;macarrao;massa;espaguete;espageti;espaguet;macarronada|158,5.8,30.9,0.9|200|pegador:110,cs:25,xicara:140|macarrao:0.45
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
pernil;Pernil suíno assado;pernil;carne de porco;costelinha de porco;costelinha;bisteca;lombo|262,32,0,14|100|fatia:80,pedaco:80|pernil:1.4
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
alface;Alface;alface;folhas|11,1.3,1.7,0.2|30|prato:50,folha:10,pegador:8|alface:1.2
tomate;Tomate;tomate;tomates|15,1.1,3.1,0.2|90|fatia:15,cs:20|tomate:1
pepino;Pepino;pepino|10,0.9,2,0|100|fatia:8,cs:20|pepino:1
cenoura;Cenoura;cenoura|34,1.3,7.7,0.2|80|cs:20|cenoura:1
salada;Salada crua (alface e tomate);salada|14,1.1,2.6,0.2|100|prato:100,pegador:35|tomate:0.5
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
biscoito;Biscoito água e sal;biscoito;biscoitos;bolacha;bolachas;cream cracker|432,10,69,14|6||
bolacharech;Biscoito recheado;bolacha recheada;biscoito recheado;bolachas recheadas;biscoitos recheados|472,6.4,70.5,19.6|12||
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
batatapalha;Batata palha;batata palha|540,5,50,35|25|cs:8|
whey;Whey protein;whey;whey protein|400,75,10,7|30|scoop:30,dose:30,cs:10|
strogfrango;Estrogonofe de frango;estrogonofe de frango;strogonoff de frango;strogonofe de frango|157,17.6,2.6,8|130|cs:30,concha:120,escumadeira:100|
strogcarne;Estrogonofe de carne;estrogonofe de carne;strogonoff de carne;strogonofe de carne|173,15,3,10.8|130|cs:30,concha:120,escumadeira:100|
pescadafrita;Peixe frito (pescada);peixe frito;pescada frita;file de peixe frito;pescada|154,28.6,0,3.6|100|file:100,pedaco:80|
peixeemp;Peixe empanado frito;peixe empanado;file de peixe empanado;peixe a milanesa|230,18,13,12|110|file:110,pedaco:70|
peixeassado;Peixe assado (merluza);peixe assado;merluza;merluza assada|122,26.6,0,0.9|120|file:120,pedaco:100|
sardinhafrita;Sardinha frita;sardinha frita;sardinhas fritas|257,33.4,0,12.7|80|pedaco:40,file:40|
moqueca;Peixe ensopado / moqueca;moqueca;peixe ensopado;peixe ao molho|120,15,3,5.5|150|concha:120,pedaco:100,cs:30|
frangoassado;Frango assado;frango assado;peito de frango assado|212,33.4,0,7.6|120|pedaco:100,file:110|
passarinho;Frango a passarinho;frango a passarinho;frango passarinho|270,25,3,17|120|pedaco:40|
frangoquiabo;Frango com quiabo;frango com quiabo|120,13,3,6|180|concha:130,cs:30,pedaco:60|
bifemil;Bife a milanesa;bife a milanesa;bife empanado;carne empanada;milanesa|243,31.1,3.4,11.6|120|file:120|
parmecarne;Bife a parmegiana;bife a parmegiana;file a parmegiana;parmegiana;parmegiana de carne|230,18,10,13|200|file:200,pedaco:200|
parmefrango;Frango a parmegiana;frango a parmegiana;parmegiana de frango;file de frango a parmegiana|210,19,10,10.5|200|file:200,pedaco:200|
bifeacebolado;Bife acebolado;bife acebolado;carne acebolada;iscas de carne;isca de carne|210,26,3,10.5|120|file:120,cs:30,escumadeira:90|
contrafile;Contrafile grelhado;contrafile;contra file|278,32.4,0,15.5|100|file:100,pedaco:80|
picanha;Picanha grelhada;picanha|238,31.9,0,11.3|100|fatia:50,pedaco:40|
carneassada;Carne assada (lagarto);carne assada;lagarto|222,32.9,0,9.1|100|fatia:50,pedaco:50|
costela;Costela bovina assada;costela;costela bovina;costela de boi|373,28.8,0,27.7|120|pedaco:80|
costelinha;Costela suina assada;costela suina;costela de porco assada|402,30.2,0,30.3|120|pedaco:50|
figado;Figado bovino grelhado;figado;bife de figado|225,29.9,4.2,9|100|file:100,pedaco:60|
almondega;Almondega;almondega;almondegas|272,18.2,14.3,15.8|100|pedaco:30|
quibe;Quibe assado;quibe;quibe assado;kibe|136,14.6,12.9,2.7|100|pedaco:100,fatia:100|
quibefrito;Quibe frito;quibe frito;kibe frito|254,14.9,12.3,16|80|pedaco:80|
vacaatolada;Vaca atolada;vaca atolada;costela com mandioca|145,5.1,10.1,9.3|250|concha:130,cs:35,escumadeira:110|
dobradinha;Dobradinha;dobradinha;buchada|125,19.8,0,4.4|150|concha:130,cs:30|
carreteiro;Arroz carreteiro;arroz carreteiro;carreteiro|154,10.8,11.6,7.1|200|cs:30,escumadeira:100,concha:110|
baiao;Baiao de dois;baiao de 2;baiao|136,6.2,20.4,3.2|200|cs:30,escumadeira:100,concha:110|
tropeiro;Feijao tropeiro;feijao tropeiro;tropeiro|152,10.2,19.6,6.8|120|cs:25,escumadeira:80,concha:90|
tutu;Tutu de feijao;tutu;tutu de feijao|135,5.5,17,5|120|cs:35,concha:110,escumadeira:100|
virado;Virado a paulista;virado;virado a paulista|307,10.2,14.1,25.6|300||
arrozgrega;Arroz a grega;arroz a grega|150,2.8,27,3.5|150|cs:25,escumadeira:85,concha:100|
nhoque;Nhoque de batata (sem molho);nhoque;gnocchi|181,5.9,36.8,1.9|200|cs:30,escumadeira:100,concha:110|
bolonhesa;Macarrao a bolonhesa;macarrao a bolonhesa;espaguete a bolonhesa|160,8,20,5|250|pegador:120,escumadeira:100,cs:30|
panqueca;Panqueca recheada de carne;panqueca;panquecas;panqueca de carne|203,14,8.3,12.5|100|pedaco:100|
escondidinho;Escondidinho de carne;escondidinho|145,8,13,7|200|cs:40,escumadeira:100,pedaco:200|
yakisoba;Yakisoba;yakisoba;yakissoba|113,7.5,18.3,2.6|250|pegador:120,concha:120|
tortasalgada;Torta salgada de frango;torta salgada;torta de frango|240,9,23,12.5|120|fatia:120,pedaco:120|
fricasse;Fricasse de frango;fricasse;fricasse de frango|180,13,6,11.5|150|cs:35,escumadeira:100,concha:120|
cuscuzpaulista;Cuscuz paulista;cuscuz paulista|142,2.6,22.5,4.6|100|fatia:100,pedaco:100|
cremedemilho;Creme de milho;creme de milho|78,2.4,10.5,3.1|100|cs:35,concha:110|
polentafrita;Polenta frita;polenta frita;angu frito|220,3.5,30,9.5|80|pedaco:30|
bananamil;Banana a milanesa;banana a milanesa;banana empanada;banana frita|213,1.2,25.5,13.3|70|pedaco:35|
maionesebatata;Salada de maionese (batata e legumes);salada de maionese;maionese de batata;maionese de legumes;salada de batata;salpicao de legumes|96,1.1,8.9,7|100|cs:35,escumadeira:90,concha:100|
salpicao;Salpicao de frango;salpicao;salpicao de frango|180,10,8,12|100|cs:35,escumadeira:90|
macarronese;Salada de macarrao (macarronese);macarronese;salada de macarrao|190,4,21,10|100|cs:35,escumadeira:90|
vinagrete;Vinagrete;vinagrete;molho vinagrete;molho a campanha|40,0.8,4,2.5|40|cs:25,concha:80|
tabule;Tabule;tabule|57,2,10.6,1.2|80|cs:25,escumadeira:70|
legumesref;Legumes refogados;legumes refogados;legumes salteados;seleta de legumes|65,1.6,8,3.2|100|cs:30,escumadeira:80|
abobrinharef;Abobrinha refogada;abobrinha refogada|45,1.2,3.8,3|90|cs:30,escumadeira:80|
quiabo;Quiabo refogado;quiabo;quiabo refogado|47,1.9,4.5,3.1|80|cs:30,escumadeira:70|
espinafre;Espinafre refogado;espinafre|67,2.7,4.2,5.4|60|cs:25|
almeirao;Almeirao refogado;almeirao;chicoria refogada|65,1.7,5.7,4.8|50|cs:20|
berinjela;Berinjela cozida;berinjela|19,0.7,4.5,0.1|80|cs:30,fatia:30|
couveflor;Couve-flor cozida;couve flor|19,1.2,3.9,0.3|80|cs:25|
vagem;Vagem;vagem;vagens|25,1.8,5.3,0.2|60|cs:20|
mandioquinha;Mandioquinha cozida;mandioquinha;batata baroa;batata salsa|80,0.9,18.9,0.2|100|cs:35,pedaco:50|
batatasaute;Batata saute;batata saute|68,1.3,14.1,0.9|120|cs:35,escumadeira:90|
pudim;Pudim;pudim|131,5.6,15.4,5.1|80|fatia:80,pedaco:80|
mousse;Mousse;mousse;musse|346,5.1,32.2,21.9|60|cs:30,pote:60|
gelatina;Gelatina pronta;gelatina;gelatinas|60,1.4,14,0|100|pote:100,cs:30|
pera;Pera;pera;peras|53,0.6,14,0.1|130|fatia:30|
tangerina;Tangerina / mexerica;tangerina;tangerinas;mexerica;mexericas;ponkan;bergamota|38,0.9,9.6,0.1|135||
melao;Melão;melao|29,0.7,7.5,0|150|fatia:150,pedaco:30|
kiwi;Kiwi;kiwi;kiwis|51,1.3,11.5,0.6|75||
goiaba;Goiaba;goiaba;goiabas|54,1.1,13,0.4|170||
pessego;Pêssego;pessego;pessegos|36,0.8,9.3,0|110||
maracuja;Maracujá (polpa);maracuja|68,2,12.3,2.1|45|cs:15|
caqui;Caqui;caqui;caquis|71,0.4,19.3,0.1|110||
ameixa;Ameixa fresca;ameixa;ameixas|53,0.8,13.9,0|40||
caju;Caju;caju;cajus|43,1,10.3,0.3|100||
jabuticaba;Jabuticaba;jabuticaba;jabuticabas|58,0.6,15.3,0.1|100|xicara:140|
aguacoco;Água de coco;agua de coco|22,0,5.3,0|200|garrafa:300|
caldocana;Caldo de cana;caldo de cana;garapa|65,0,18,0|300|copo:300|
isotonico;Isotônico;isotonico;gatorade;powerade|26,0,6.4,0|500|garrafa:500|
energetico;Energético;energetico;energeticos;red bull;monster|45,0,11,0|250|lata:250|
sucouva;Suco de uva integral;suco de uva;suco de uva integral|60,0,15,0|200|garrafa:300|
limonada;Limonada com açúcar;limonada;suco de limao|40,0.1,10,0|300|copo:300|
chamate;Chá mate gelado adoçado;cha mate;mate gelado;cha gelado;ice tea|34,0,8.5,0|300|copo:300,lata:340,garrafa:450|
chopp;Chopp;chopp;chope;chopps|43,0.5,3.6,0|300|copo:300|
cervejazero;Cerveja sem álcool;cerveja sem alcool;cerveja zero|25,0.3,5.5,0|350|lata:350,garrafa:330|
vinho;Vinho tinto;vinho;vinho tinto|83,0.1,2.6,0|150|copo:150,garrafa:750|
cachaca;Cachaça / destilado;cachaca;pinga;vodka;dose de cachaca|216,0,0,0|50|dose:50,copo:50|
brigadeiro;Brigadeiro;brigadeiro;brigadeiros|334,7.5,54.9,10.1|20||
beijinho;Beijinho;beijinho;beijinhos|320,7.9,54.2,8.7|20||
quindim;Quindim;quindim;quindins|411,4.7,46.3,24.4|50||
pacoca;Paçoca;pacoca;pacocas;pacoquinha|487,16,52.4,26.1|20||
pedemoleque;Pé de moleque;pe de moleque|503,13.2,54.7,28|30|pedaco:30|
cocada;Cocada;cocada;cocadas|449,1.1,81.4,13.6|40|pedaco:40|
mariamole;Maria-mole;maria mole|301,3.8,73.6,0.2|40|pedaco:40|
rapadura;Rapadura;rapadura|352,1,90.8,0.1|30|pedaco:30|
doceabobora;Doce de abóbora;doce de abobora|199,0.9,54.6,0.2|40|cs:20,pedaco:40|
bolochocolate;Bolo de chocolate;bolo de chocolate|410,6.2,54.7,18.5|60|fatia:60,pedaco:60|
bolomilho;Bolo de milho;bolo de milho|311,4.8,45.1,12.4|60|fatia:60,pedaco:60|
bolocenoura;Bolo de cenoura com cobertura;bolo de cenoura|370,4.5,52,16|80|fatia:80,pedaco:80|
acai;Açaí com xarope de guaraná;acai;acai na tigela|110,0.7,21.5,3.7|300|copo:300,pote:300|
picole;Picolé de fruta;picole;picoles|85,0.3,21,0.1|70||
chocamargo;Chocolate meio amargo;chocolate meio amargo;chocolate amargo|475,4.9,62.4,29.9|25|pedaco:10|
empada;Empada de frango;empada;empadas;empadinha|358,6.9,47.5,15.6|80||
croquete;Croquete de carne;croquete;croquetes|347,16.9,18.1,22.7|40||
esfiha;Esfiha de carne;esfiha;esfihas;esfirra;esfirras;sfiha|346,11.9,26.2,21.4|80||
enroladinho;Enroladinho de salsicha;enroladinho;enroladinhos;enroladinho de salsicha|300,10,32,15|90||
pastelassado;Pastel assado;pastel assado;pasteis assados|310,9,38,14|90||
chips;Salgadinho / batata chips;salgadinho;salgadinhos;batata chips;chips;batata de pacote|543,5.6,51.2,36.6|45|xicara:25|
cachorroquente;Cachorro-quente;cachorro quente;hot dog;dogao|272,8.7,24.8,15.2|180||
bigmac;Big Mac;big mac;bigmac|257,11.8,20.1,15|200||
nuggets;Nuggets de frango;nuggets;nugget;mcnuggets|302,15.8,15.1,19.8|100||
milkshake;Milk shake;milk shake;milkshake|161,3.1,23.5,6.4|400|copo:400|
xtudo;X-tudo;x tudo;xtudo;x bacon|260,13,19,15|320||
sandnatural;Sanduíche natural de frango;sanduiche natural|190,10,22,7|160||
maisena;Biscoito maisena;biscoito maisena;biscoito de maisena;bolacha maisena;bolacha de maisena|443,8.1,75.2,12|5||
wafer;Biscoito wafer recheado;wafer|503,5.6,67.5,24.7|8||
barracereal;Barra de cereal;barra de cereal;barrinha de cereal|390,5,72,9|22||
barraproteina;Barra de proteína;barra de proteina;barrinha de proteina;barra proteica|370,30,37,12|45||
creatina;Creatina;creatina|0,0,0,0|3|scoop:3,dose:3,cs:10|
hipercalorico;Hipercalórico em pó;hipercalorico;massa hipercalorica|385,15,77,2|100|scoop:50,dose:100,cs:15|`;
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
['xburguer','x burguer;x salada;x burger;x tudo;lanche',200,{pao:70,hamburguer:80,mussarela:20,tomate:20,maionese:10}],
['crepioca','crepioca',85,{ovo:50,tapioca:30,oleo:5}]]){PRONTOS[id]={un,partes};for(const a of nomes.split(';'))APELIDOS.push([a,id])}
APELIDOS.sort((a,b)=>b[0].length-a[0].length)})();

/* entende frases como "2 ovos em um omelete e um copo de café com leite de 400ml" */
const semAcento=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const UNID={g:'g',gr:'g',grama:'g',gramas:'g',kg:'kg',quilo:'kg',ml:'ml',l:'l',litro:'l',litros:'l',copo:'copo',copos:'copo',xicara:'xicara',xicaras:'xicara',caneca:'caneca',canecas:'caneca',cs:'cs',cc:'cc',colher:'cs',colheres:'cs',colherzinha:'cc',colherzinhas:'cc',concha:'concha',conchas:'concha',escumadeira:'escumadeira',escumadeiras:'escumadeira',pegador:'pegador',pegadores:'pegador',fatia:'fatia',fatias:'fatia',rodela:'fatia',rodelas:'fatia',pedaco:'pedaco',pedacos:'pedaco',file:'file',files:'file',lata:'lata',latas:'lata',latinha:'lata',latinhas:'lata',tigela:'prato',tigelas:'prato',pote:'pote',potes:'pote',potinho:'pote',garrafa:'garrafa',prato:'prato',pratos:'prato',scoop:'scoop',scoops:'scoop',dose:'dose',doses:'dose',bola:'bola',bolas:'bola',cacho:'cacho',folha:'folha',folhas:'folha',espiga:'espiga',unidade:'un',unidades:'un'};
const GERAL={g:1,kg:1000,ml:1,l:1000,copo:200,xicara:200,caneca:300,cs:15,cc:5,concha:100,escumadeira:90,pegador:110,prato:300};
const NUMEROS={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,doze:12,meio:.5,meia:.5};
const SOBRA=new Set('comi comeu tomei bebi almocei jantei pulei marmita marmitex tarde noite manha hoje so nao saquinho refogados de do da dos das com sem em no na nos nas o a os as um uma e mais pouco cafe manha almoco jantar lanche comer quero vou pra para eu meu minha depois junto tambem cheio cheia cheias cheios grande grandes medio media medios medias pequeno pequena pequenos pequenas sopa cha sobremesa acompanhado feito feita cozido cozida cozidos cozidas grelhado grelhada assado assada refogado refogada frito frita fritos fritas natural quente gelado integral'.split(' '));
function preparar(t){let s=' '+semAcento(t).replace(/-/g,' ').replace(/(\d),(\d)/g,'$1.$2').replace(/[\n;+]|,(?!\d)|\.(?!\d)/g,' , ')+' ';
s=s.replace(/\b1\/2\b/g,'0.5').replace(/(\d+)\s*e\s*mei[oa]\b/g,(_,a)=>+a+.5).replace(/\b(um|uma|dois|duas|tres)\s+e\s+mei[oa]\b/g,(_,a)=>NUMEROS[a]+.5);
s=s.replace(/\b(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|doze|meio|meia)\b/g,w=>NUMEROS[w]);
s=s.replace(/\bmeio 1 /g,'0.5 ').replace(/(\d)\s*(kg|gr|gramas|grama|g|ml|litros|litro|l)\b/g,'$1 $2');
s=s.replace(/\bcolher(es)?\s+(de\s+)?cha\b/g,'cc').replace(/\bcolher(es)?\s+(de\s+)?(sopa|sobremesa)\b/g,'cs');
/* ovos preparados: "2 ovos em um omelete", "omelete de 2 ovos", "3 ovos fritos" */
s=s.replace(/(\d[\d.]*)\s+ovos?\s+(?:em\s+|no\s+|num\s+|como\s+|de\s+)?(?:1\s+)?omelete?s?\b/g,'$1 omelete').replace(/\bomeletes?\s+(?:de|com)\s+(\d[\d.]*)\s+ovos?\b/g,'$1 omelete').replace(/(^|[^\d.\s])\s+omelete\b(?!\s+(?:de|com)\s+(?:queijo|presunto|legumes|frango|carne|atum|espinafre|calabresa|bacon))/g,'$1 2 omelete').replace(/^\s*omelete\b(?!\s+(?:de|com)\s+(?:queijo|presunto|legumes|frango|carne|atum|espinafre|calabresa|bacon))/,' 2 omelete');
s=s.replace(/[():!?]/g,' , ')
 .replace(/\bnao\s+(comi|tomei|bebi|teve|tinha|jantei|almocei)\b.*?(?=,|\bso\b|\bmas\b|$)/g,' , ')
 .replace(/\bpulei\s+(o\s+|a\s+)?(cafe( da manha| da tarde)?|almoco|janta|jantar|lanche)\b/g,' , ')
 .replace(/\b(cafe|lanche) da (manha|tarde)\b|\b(no|pro) (cafe(?! (com|preto|puro|sem))|lanche)\b|\b(no|pro|ao) (almoco|jantar)\b|\bna janta\b/g,' , ')
 .replace(/\b(bolacha|biscoito)s? (de )?agua e sal\b/g,'biscoito')
 .replace(/\b(bolo|sorvete|pastel|pipoca|coxinha|pizza)\s+(de\s+)?(cenoura|chocolate|carne|frango|queijo|calabresa|morango|doce|fuba|milho)\b/g,(m,a)=>BANCO&&BANCO.formas.has(m)?m:a)
 .replace(/\bsalada\s+(de|com)\s+(?=alface|tomate|pepino|cenoura|beterraba|repolho)/g,'')
 .replace(/\bvitamina de mamao\b/g,'1 leite , 1 mamao').replace(/\bsalada sem tomate\b/g,'alface')
 .replace(/\b(sopa|caldo) de legumes( com carne)?\b/g,'$1')
 .replace(/(\d[\d.]*)\s+(colher(?:es)?|cs|cc|conchas?|escumadeiras?|copos?|litros?|pratos?|fatias?|xicaras?)\s+e\s+(?:mei[oa]\b|0\.5(?![\d.]))/g,(_,a,u)=>(+a+.5)+' '+u)
 .replace(/(\d[\d.]*)\s*duzias?\s+(de\s+)?/g,(_,a)=>(+a*12)+' ')
 .replace(/\b1 pouco (de )?/g,'0.5 ');
return s}
function interpretar(texto){const itens=[],sobras=[];let uant=null;
for(const seg of preparar(texto).split(/\s(?:,|e|mais)\s/)){let resto=' '+seg.replace(/\s+/g,' ').trim()+' ';const achados=[];
for(const[ap,id]of APELIDOS){let i;while((i=resto.indexOf(' '+ap+' '))>=0){achados.push({id,i:i+1,f:i+1+ap.length});resto=resto.slice(0,i+1)+'#'.repeat(ap.length)+resto.slice(i+1+ap.length)}}
achados.sort((a,b)=>a.i-b.i);
const antesSeg=itens.length;let ini=0;const posposto=achados.length&&!/\d/.test(resto.slice(0,achados[0].i));
/* trecho só com medida: vale para o último alimento */
const so=!achados.length&&resto.match(/^\s*(\d[\d.]*)\s*([a-z]+)\s*$/);if(so&&UNID[so[2]]&&itens.length){const x=itens[itens.length-1];x.splice(0,2,...montar(x[0],+so[1],UNID[so[2]])[0]);continue}
achados.forEach((a,n)=>{const antes=resto.slice(ini,a.i);let q=null,u=null;
const m=[...antes.matchAll(/(\d[\d.]*)\s*([a-z]+)?/g)].pop();if(m){q=+m[1];u=UNID[m[2]]||null}else{const w=antes.trim().split(' ').reverse().find(x=>UNID[x]);if(w){q=1;u=UNID[w]}}
ini=a.f;
if(/\bsem\s*$/.test(antes))return;
if(q!==null&&!u&&uant&&/\d\s+de\s*$/.test(antes))u=uant;
const prox=achados[n+1]?achados[n+1].i:resto.length,depois=resto.slice(a.f,prox),t=depois.match(/^\s*(de\s+|com\s+)?(\d[\d.]*)\s*(kg|gr|gramas|grama|g|ml|litros|litro|l)\b/),pp=posposto&&depois.match(/^\s*(\d[\d.]*)\s*([a-z]+)(?!\s+de\b)/);
if(pp&&UNID[pp[2]]){q=+pp[1];u=UNID[pp[2]];ini=a.f+pp[0].length}
else 
if(t&&!['g','kg','ml','l'].includes(u)&&(t[1]||n===achados.length-1)&&!/^\s*de\s+#/.test(depois.slice(t[0].length)+(achados[n+1]?'#':''))){u=UNID[t[3]];q=+t[2];ini=a.f+t[0].length}
uant=u;itens.push(...montar(a.id,q,u))});
const fora=resto.replace(/#+/g,' ').split(' ').filter(w=>w.length>2&&!/\d/.test(w)&&!SOBRA.has(w)&&!UNID[w]);if(fora.length&&BANCO){const r=acharDetalhe(seg,BANCO);if(r&&!r.faltou.length){const m=seg.match(/(\d[\d.]*)\s*([a-z]+)?/);itens.length=antesSeg;itens.push(...montar(idBanco(r.item),m?+m[1]:null,m&&UNID[m[2]]||null));continue}}
if(fora.length)sobras.push(fora.join(' '))}
return{itens,sobras}}
function montar(id,q,u){const p=PRONTOS[id],c=COMIDAS[id],n=q??1;
const uma=p?p.un:c.un,g=u===null||u==='un'?n*uma:n*((c&&c.med[u])||GERAL[u]||uma);
if(!p)return[[id,Math.round(g)]];const tot=Object.values(p.partes).reduce((a,b)=>a+b,0);return Object.entries(p.partes).map(([k,v])=>[k,Math.round(g*v/tot*10)/10])}
/* liga o banco grande (banco.js) ao leitor de frases */
var BANCO=null;
function idBanco(x){return'b_'+semAcento(x.n).replace(/[^a-z0-9]+/g,'_')}
(()=>{const node=typeof module!=='undefined',busca=node?require('./busca.js'):globalThis,lista=node?require('./banco.js'):typeof BANCO_ALIMENTOS!=='undefined'?BANCO_ALIMENTOS:null;
if(!lista)return;if(node)Object.assign(globalThis,{acharDetalhe:busca.acharDetalhe});
lista.formas=new Set(lista.flatMap(busca.formas));BANCO=lista;busca.ligarBanco(lista,COMIDAS,APELIDOS,preparar)})();
if(typeof module!=='undefined')module.exports={COMIDAS,APELIDOS,interpretar};
