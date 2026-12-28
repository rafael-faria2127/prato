/* Só preços de Jacutinga (MG). A = encarte Antonelli Jacutinga 21–22/12/2026, preço sem clube. null = sem preço local: o usuário preenche. */
const FONTES={A:'Antonelli Jacutinga 21–22/12',M:'Seu preço',F:'Sem preço: preencha'};
/* id:[nome, preço da embalagem, tamanho da embalagem, unidade, kcal/100(g|ml|un), proteína/100, fonte, setor] */
const ING={
arroz:['Arroz branco (5 kg)',31.49,5000,'g',358,7,'A','Mercearia'],
feijao:['Feijão carioca (1 kg)',null,1000,'g',329,20,'-','Mercearia'],
macarrao:['Macarrão com ovos (500 g)',null,500,'g',371,10,'-','Mercearia'],
oleo:['Óleo de soja (900 ml)',null,900,'ml',813,0,'-','Mercearia'],
acucar:['Açúcar (1 kg)',null,1000,'g',387,0,'-','Mercearia'],
cafe:['Café em pó (500 g)',null,500,'g',0,0,'-','Mercearia'],
aveia:['Aveia em flocos (500 g)',null,500,'g',394,14,'-','Mercearia'],
fuba:['Fubá (1 kg)',null,1000,'g',353,7,'-','Mercearia'],
molho:['Molho de tomate (sachê 300 g)',null,300,'g',38,1,'-','Mercearia'],
sardinha:['Sardinha em lata (125 g)',null,125,'g',200,22,'-','Mercearia'],
amendoim:['Amendoim torrado (500 g)',null,500,'g',600,23,'-','Mercearia'],
sal:['Sal, alho e temperos (reserva)',null,1000,'g',0,0,'-','Mercearia'],
frango:['Frango inteiro (kg) – cerca de 65% é carne e pele',8.99,650,'g',170,18,'A','Açougue'],
peito:['Filé de peito IQF Aurora (1 kg)',24.90,1000,'g',110,22,'A','Açougue'],
coxa:['Coxa e sobrecoxa (kg) – cerca de 70% aproveitável',null,700,'g',160,17,'-','Açougue'],
pernil:['Pernil suíno sem osso (kg)',null,1000,'g',186,19,'-','Açougue'],
ovo:['Ovos (cartela com 10)',8.99,10,'un',72,6.3,'A','Frios e laticínios'],
leite:['Leite UHT Quatá (1 L)',5.69,1000,'ml',61,3.2,'A','Frios e laticínios'],
mussarela:['Queijo mussarela (100 g)',4.99,100,'g',330,22,'A','Frios e laticínios'],
pao:['Pão francês (kg)',null,1000,'g',300,8,'-','Padaria'],
banana:['Banana prata (kg) – peso com casca',4.99,650,'g',98,1.3,'A','Hortifruti'],
cebola:['Cebola (kg)',6.99,1000,'g',39,1.7,'A','Hortifruti'],
pepino:['Pepino (kg)',4.99,1000,'g',10,.9,'A','Hortifruti'],
tomate:['Tomate (kg)',null,1000,'g',15,1.1,'-','Hortifruti'],
cenoura:['Cenoura (kg)',null,1000,'g',34,1.3,'-','Hortifruti'],
batata:['Batata (kg)',null,1000,'g',64,1.8,'-','Hortifruti'],
repolho:['Repolho (kg)',null,1000,'g',17,.9,'-','Hortifruti'],
couve:['Couve (maço 300 g)',null,300,'g',27,2.9,'-','Hortifruti']};

const SLOTS=[['cafe','Café da manhã'],['almoco','Almoço (marmita)'],['lanche','Lanche da tarde'],['jantar','Jantar']];
/* r(slot, id, nome, minutos, {ingrediente:quantidade por porção}, passos) */
const R={};
const r=(s,id,n,min,ing,passos)=>R[id]={s,id,n,min,ing,passos};

r('cafe','c1','Ovos mexidos, pão e banana',10,{ovo:2,pao:80,banana:100,leite:200,cafe:8,oleo:3,sal:1},['Bata 2 ovos com uma pitada de sal.','Aqueça o fio de óleo na frigideira em fogo baixo.','Despeje os ovos e mexa devagar por 2 a 3 minutos, até firmarem sem secar.','Sirva no pão (cerca de 1 pão e meio), com café com leite e a banana.']);
r('cafe','c2','Mingau de aveia com banana e amendoim',10,{aveia:65,leite:320,banana:120,amendoim:20,acucar:10},['Coloque a aveia, o leite e o açúcar numa panela.','Cozinhe em fogo baixo, mexendo sempre, por 5 minutos até engrossar.','Desligue, cubra com a banana em rodelas e o amendoim picado.']);
r('cafe','c3','Panqueca de banana e aveia',15,{ovo:2,aveia:50,banana:120,leite:200,oleo:3,amendoim:10},['Amasse a banana e misture com os ovos e a aveia.','Unte a frigideira e aqueça em fogo baixo.','Coloque porções da massa; vire quando as bordas firmarem (2 min de cada lado).','Sirva com amendoim por cima e um copo de leite.']);
r('cafe','c4','Cuscuz/angu de fubá com ovo e leite',20,{fuba:70,ovo:3,leite:240,cafe:8,oleo:4,sal:2},['Hidrate o fubá com um pouco de água e sal por 5 minutos (deve ficar úmido, sem encharcar).','Cozinhe no vapor (cuscuzeira ou peneira sobre panela tampada) por 10 minutos.','Frite ou mexa os ovos no óleo.','Sirva o cuscuz com os ovos, e o leite com café.']);

r('almoco','a1','Arroz, feijão, frango refogado e repolho',25,{arroz:90,feijao:60,frango:150,repolho:100,cenoura:50,cebola:30,oleo:10,sal:4},['Use o arroz e o feijão do preparo da semana (aba Preparo).','Tempere o frango em pedaços com sal e alho.','Doure no óleo, junte a cebola, um pouco de água, tampe e cozinhe 25 minutos (20 na pressão) até a carne soltar do osso, sem parte rosada.','Refogue repolho fatiado e cenoura ralada por 5 minutos.','Monte a marmita e leve à geladeira em até 2 horas.']);
r('almoco','a2','Arroz, feijão, peito grelhado e salada',20,{arroz:90,feijao:60,peito:130,tomate:80,pepino:80,oleo:8,sal:4},['Descongele o filé na geladeira de um dia para o outro.','Corte em bifes, tempere com sal e alho.','Grelhe com pouco óleo, 5 minutos de cada lado, até ficar branco por dentro.','Monte com arroz e feijão; leve o tomate e o pepino em pote separado.']);
r('almoco','a3','Macarrão com frango desfiado',30,{macarrao:105,frango:135,molho:80,cebola:40,cenoura:40,oleo:8,sal:4},['Cozinhe o frango na pressão por 20 minutos e desfie.','Refogue cebola e cenoura ralada, junte o molho e o frango.','Cozinhe o macarrão pelo tempo da embalagem e escorra.','Misture tudo e divida nas marmitas.']);
r('almoco','a4','Arroz, feijão, pernil acebolado e couve',35,{arroz:90,feijao:60,pernil:130,couve:80,cebola:60,oleo:8,sal:4},['Corte o pernil em cubos pequenos e tempere.','Doure no óleo, adicione um pouco de água e cozinhe tampado por 25 minutos, até ficar bem cozido.','Junte a cebola e deixe dourar.','Refogue a couve fina por 3 minutos.','Sirva com arroz e feijão.']);
r('almoco','a5','Arroz, feijão, 3 ovos e batata',25,{arroz:90,feijao:70,ovo:3,batata:150,tomate:60,oleo:10,sal:4},['Cozinhe a batata em cubos com sal por 15 minutos.','Faça os ovos cozidos (10 minutos após ferver) ou omelete.','Monte com arroz, feijão, batata e tomate.']);

r('lanche','l1','Pão com ovo e leite',10,{pao:80,ovo:2,leite:200,oleo:3,sal:1},['Frite ou mexa os ovos com pouco óleo.','Recheie o pão (80 g) e leve embrulhado.','Beba um copo de leite.']);
r('lanche','l2','Vitamina de banana, aveia e amendoim',5,{leite:320,banana:150,aveia:40,amendoim:15},['Bata tudo no liquidificador por 1 minuto.','Tome na hora ou leve em garrafa fechada e gelada.']);
r('lanche','l3','Sanduíche de frango desfiado',10,{pao:80,frango:75,tomate:40,cenoura:30},['Use o frango desfiado do preparo da semana.','Misture com cenoura ralada.','Monte no pão com tomate (leve o tomate separado para o pão não molhar).']);
r('lanche','l4','Pão com queijo e banana',5,{pao:80,mussarela:50,banana:150,leite:200},['Recheie o pão com o queijo (aqueça na frigideira se quiser).','Acompanhe com a banana e um copo de leite.']);

r('jantar','j1','Arroz, feijão, ovo e salada',15,{arroz:75,feijao:50,ovo:2,tomate:60,repolho:60,oleo:6,sal:3},['Aqueça o arroz e o feijão prontos.','Frite ou cozinhe os ovos.','Fatie o repolho e o tomate e tempere.']);
r('jantar','j2','Sopa de frango com legumes e macarrão',35,{frango:110,batata:120,cenoura:80,macarrao:40,cebola:30,oleo:5,sal:4},['Refogue a cebola e o frango no óleo.','Cubra com água (cerca de 500 ml por porção) e cozinhe 20 minutos.','Junte batata e cenoura em cubos e cozinhe mais 8 minutos.','Adicione o macarrão e cozinhe até ficar macio.']);
r('jantar','j3','Risoto simples de frango',20,{arroz:75,frango:100,cenoura:60,molho:50,cebola:30,oleo:6,sal:3},['Refogue a cebola e a cenoura.','Junte o frango desfiado e o molho.','Misture o arroz pronto e um pouco de água; aqueça por 5 minutos.']);
r('jantar','j4','Macarrão com sardinha',20,{macarrao:80,sardinha:60,molho:70,cebola:30,oleo:5,sal:2},['Cozinhe o macarrão.','Refogue a cebola, junte o molho e a sardinha amassada.','Misture e sirva.']);
r('jantar','j5','Omelete de batata com arroz',20,{ovo:3,batata:120,arroz:60,cebola:30,tomate:50,oleo:8,sal:3},['Cozinhe a batata em cubos pequenos por 10 minutos.','Bata os ovos com sal e cebola e junte a batata.','Cozinhe em frigideira tampada em fogo baixo, 4 minutos de cada lado.','Sirva com arroz e tomate.']);

/* semana padrão: barata e variada */
const PADRAO=[['c2','a1','l1','j2'],['c1','a1','l2','j1'],['c2','a3','l1','j3'],['c1','a3','l2','j1'],['c3','a2','l3','j5'],['c2','a4','l1','j1'],['c1','a5','l2','j4']];

/* cálculos */
const unit=(p,id)=>(p[id]??ING[id][1]??0)/ING[id][2];
const falta=(p,ids)=>[...new Set(ids.flatMap(id=>Object.keys(R[id].ing)))].filter(i=>(p[i]??ING[i][1])==null);
const custo=(p,id)=>Object.entries(R[id].ing).reduce((s,[i,q])=>s+unit(p,i)*q,0);
const nutri=(id,f=1)=>Object.entries(R[id].ing).reduce((a,[i,q])=>{const k=ING[i][3]==='un'?q:q/100;a[0]+=ING[i][4]*k*f;a[1]+=ING[i][5]*k*f;return a},[0,0]);
const compras=(semana,p,casa={})=>{const t={};semana.flat().forEach(id=>{for(const[i,q]of Object.entries(R[id].ing))t[i]=(t[i]||0)+q});
return Object.entries(t).map(([i,q])=>{const[n,,tam,u,,,,setor]=ING[i];
 /* itens de balcão são comprados por peso; o resto, em embalagem fechada */
 const solto=['Açougue','Hortifruti','Padaria'].includes(setor)&&!['peito','couve'].includes(i);
 const emb=solto?q/tam:Math.ceil(q/tam-1e-9),preco=p[i]??ING[i][1];
 return{i,n,q,u,setor,solto,emb,caixa:casa[i]?0:emb*(preco??0),semPreco:preco==null,uso:unit(p,i)*q}})};
if(typeof module!=='undefined')module.exports={ING,R,SLOTS,PADRAO,custo,nutri,compras,falta};
