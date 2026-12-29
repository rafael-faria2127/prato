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
couve:['Couve (maço 300 g)',null,300,'g',27,2.9,'-','Hortifruti'],
presunto:['Presunto Seara (100 g)',2.89,100,'g',100,17,'A','Frios e laticínios'],
requeijao:['Requeijão (bisnaga 400 g)',23.99,400,'g',257,10,'A','Frios e laticínios'],
maionese:['Maionese Hellmann\'s (500 g)',10.99,500,'g',300,1,'A','Mercearia'],
trigo:['Farinha de trigo (1 kg)',null,1000,'g',360,10,'-','Mercearia'],
farofa:['Farinha de mandioca (500 g)',null,500,'g',360,1.5,'-','Mercearia'],
moida:['Carne moída (kg)',null,1000,'g',212,19,'-','Açougue'],
linguica:['Linguiça (kg)',null,1000,'g',230,16,'-','Açougue'],
batatadoce:['Batata-doce (kg)',null,1000,'g',118,1.3,'-','Hortifruti'],
mandioca:['Mandioca (kg)',null,1000,'g',151,1.1,'-','Hortifruti'],
abobrinha:['Abobrinha (kg)',null,1000,'g',19,1.1,'-','Hortifruti']};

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

/* opções extras: refeição|nome|minutos|ingredientes|passos... */
r('cafe','ce1',"Pão com ovo frito e café com leite",10,{"pao": 80, "ovo": 2, "leite": 200, "cafe": 8, "oleo": 4, "sal": 1},["Frite os ovos até a gema firmar.", "Sirva no pão com café com leite."]);
r('cafe','ce2',"Vitamina de banana com aveia",5,{"leite": 300, "banana": 120, "aveia": 40, "acucar": 8},["Bata tudo no liquidificador por 1 minuto."]);
r('cafe','ce3',"Banana com aveia e amendoim",3,{"banana": 200, "aveia": 40, "amendoim": 30, "leite": 200},["Corte a banana, cubra com aveia e amendoim.", "Tome o leite junto."]);
r('cafe','ce4',"Pão na chapa com queijo",8,{"pao": 100, "mussarela": 40, "leite": 200, "cafe": 8},["Abra o pão, ponha o queijo e doure na frigideira em fogo baixo."]);
r('cafe','ce5',"Misto quente",8,{"pao": 80, "presunto": 40, "mussarela": 30, "leite": 200},["Monte o pão com presunto e queijo.", "Aqueça tampado até derreter."]);
r('cafe','ce6',"Ovos cozidos, pão e banana",12,{"ovo": 3, "pao": 60, "banana": 100, "sal": 1},["Ferva os ovos por 10 minutos.", "Esfrie, descasque e sirva com pão e banana."]);
r('cafe','ce7',"Mingau de fubá",12,{"fuba": 50, "leite": 350, "acucar": 15, "ovo": 1},["Dissolva o fubá no leite frio.", "Cozinhe mexendo por 8 minutos.", "Coma com o ovo cozido à parte."]);
r('cafe','ce8',"Crepioca de aveia",10,{"ovo": 2, "aveia": 40, "mussarela": 30, "oleo": 3, "sal": 1},["Bata os ovos com a aveia e o sal.", "Despeje na frigideira untada, vire e recheie com queijo."]);
r('cafe','ce9',"Panqueca salgada de presunto",15,{"ovo": 2, "trigo": 50, "leite": 150, "presunto": 40, "oleo": 4, "sal": 1},["Bata ovo, trigo, leite e sal.", "Faça discos na frigideira.", "Recheie com presunto e enrole."]);
r('cafe','ce10',"Pão com requeijão e leite",3,{"pao": 100, "requeijao": 30, "leite": 300, "cafe": 8},["Passe o requeijão no pão e sirva com café com leite."]);
r('cafe','ce11',"Batata-doce com ovos",20,{"batatadoce": 200, "ovo": 3, "oleo": 4, "sal": 1},["Cozinhe a batata-doce em rodelas por 15 minutos.", "Mexa os ovos e sirva junto."]);
r('cafe','ce12',"Aveia de geladeira (preparo na véspera)",5,{"aveia": 60, "leite": 250, "banana": 100, "amendoim": 20},["Misture aveia e leite num pote.", "Deixe na geladeira de um dia para o outro.", "Coma com banana e amendoim."]);
r('cafe','ce13',"Bolo de caneca de banana",7,{"ovo": 2, "aveia": 40, "banana": 100, "leite": 200},["Amasse a banana com ovos e aveia numa caneca grande.", "Micro-ondas por 3 minutos, até firmar.", "Sirva com o leite."]);
r('almoco','ao1',"Arroz, feijão, carne moída e abobrinha",30,{"arroz": 90, "feijao": 60, "moida": 130, "abobrinha": 120, "cebola": 40, "oleo": 6, "sal": 4},["Refogue a cebola e a carne até não haver parte rosada.", "Junte a abobrinha em cubos e cozinhe 8 minutos.", "Sirva com arroz e feijão."]);
r('almoco','ao2',"Arroz, feijão, linguiça e couve",25,{"arroz": 90, "feijao": 60, "linguica": 110, "couve": 80, "cebola": 30, "oleo": 4, "sal": 3},["Cozinhe a linguiça com um pouco de água até secar e dourar, bem cozida por dentro.", "Refogue a couve.", "Monte o prato."]);
r('almoco','ao3',"Frango ao molho com batata",35,{"arroz": 80, "coxa": 200, "batata": 150, "molho": 80, "cebola": 30, "oleo": 6, "sal": 4},["Doure o frango.", "Junte molho, cebola e água e cozinhe 20 minutos.", "Acrescente a batata e cozinhe até o frango soltar do osso."]);
r('almoco','ao4',"Strogonoff simples de frango",25,{"arroz": 90, "peito": 150, "molho": 80, "requeijao": 30, "cebola": 40, "oleo": 6, "sal": 3},["Doure o frango em cubos até ficar branco por dentro.", "Junte cebola e molho.", "Desligue e misture o requeijão."]);
r('almoco','ao5',"Baião de dois",30,{"arroz": 80, "feijao": 60, "linguica": 70, "mussarela": 30, "cebola": 40, "oleo": 6, "sal": 4},["Doure a linguiça até cozinhar por completo.", "Junte o arroz cru, o feijão cozido com caldo e água.", "Cozinhe 18 minutos e cubra com queijo."]);
r('almoco','ao6',"Feijão tropeiro com ovo",20,{"feijao": 70, "farofa": 40, "linguica": 60, "ovo": 2, "couve": 60, "cebola": 30, "oleo": 6, "sal": 3, "arroz": 50},["Frite a linguiça picada até cozinhar.", "Junte cebola, ovos e couve.", "Misture o feijão escorrido e a farinha. Sirva com arroz."]);
r('almoco','ao7',"Macarrão à bolonhesa",30,{"macarrao": 110, "moida": 120, "molho": 120, "cebola": 40, "oleo": 5, "sal": 4},["Refogue a cebola e a carne até não haver parte rosada.", "Junte o molho e cozinhe 10 minutos.", "Misture ao macarrão cozido."]);
r('almoco','ao8',"Macarrão de forno com presunto e queijo",35,{"macarrao": 100, "presunto": 60, "mussarela": 50, "molho": 120, "sal": 2},["Cozinhe o macarrão.", "Monte em camadas com molho, presunto e queijo.", "Leve ao forno por 15 minutos."]);
r('almoco','ao9',"Pernil com mandioca",45,{"arroz": 70, "pernil": 150, "mandioca": 150, "cebola": 40, "oleo": 6, "sal": 4},["Cozinhe a mandioca na pressão por 15 minutos.", "Doure o pernil com cebola e cozinhe tampado 25 minutos, até bem cozido."]);
r('almoco','ao10',"Vaca atolada de frango",40,{"coxa": 220, "mandioca": 200, "molho": 60, "cebola": 40, "oleo": 6, "sal": 4, "arroz": 60},["Doure o frango.", "Junte mandioca, molho e água.", "Cozinhe na pressão 20 minutos."]);
r('almoco','ao11',"Arroz de forno com frango",25,{"arroz": 90, "frango": 120, "cenoura": 50, "molho": 60, "mussarela": 40, "sal": 3},["Misture arroz pronto, frango desfiado, cenoura e molho.", "Cubra com queijo e leve ao forno 10 minutos."]);
r('almoco','ao12',"Galinhada de panela",40,{"arroz": 100, "frango": 170, "cenoura": 50, "cebola": 40, "oleo": 8, "sal": 4},["Doure o frango.", "Junte arroz, cenoura e o dobro de água.", "Cozinhe tampado até o arroz secar e o frango soltar do osso."]);
r('almoco','ao13',"Omelete de forno com legumes",30,{"ovo": 3, "abobrinha": 80, "tomate": 60, "cebola": 30, "mussarela": 30, "arroz": 70, "feijao": 50, "sal": 3},["Bata os ovos com os legumes picados.", "Asse em forma untada por 20 minutos.", "Sirva com arroz e feijão."]);
r('almoco','ao14',"Almôndega ao molho",35,{"arroz": 80, "feijao": 50, "moida": 130, "trigo": 15, "ovo": 1, "molho": 100, "cebola": 30, "sal": 4},["Misture carne, trigo, ovo e sal e faça bolinhas.", "Cozinhe no molho tampado 20 minutos, até sem parte rosada."]);
r('almoco','ao15',"Salada de macarrão com sardinha (marmita fria)",20,{"macarrao": 100, "sardinha": 70, "tomate": 80, "cenoura": 50, "maionese": 25, "sal": 2},["Cozinhe o macarrão e esfrie.", "Misture tudo e mantenha gelado."]);
r('lanche','le1',"Banana amassada com aveia",3,{"banana": 200, "aveia": 30, "amendoim": 15},["Amasse e misture tudo."]);
r('lanche','le2',"Pão com presunto e queijo (frio)",3,{"pao": 80, "presunto": 40, "mussarela": 30},["Monte e embrulhe."]);
r('lanche','le3',"Pão com patê de sardinha",8,{"pao": 80, "sardinha": 40, "maionese": 15, "cenoura": 20},["Amasse a sardinha com maionese e cenoura ralada.", "Recheie o pão e mantenha gelado."]);
r('lanche','le4',"Ovos cozidos e banana",12,{"ovo": 2, "banana": 200, "sal": 1},["Ferva os ovos 10 minutos.", "Leve na casca, em pote gelado."]);
r('lanche','le5',"Amendoim com banana",2,{"amendoim": 40, "banana": 150},["Leve num pote o amendoim e a banana inteira."]);
r('lanche','le6',"Pão com requeijão e banana",3,{"pao": 80, "requeijao": 25, "banana": 120},["Passe o requeijão no pão e leve a banana."]);
r('lanche','le7',"Batata-doce cozida com frango",20,{"batatadoce": 150, "frango": 80, "sal": 1},["Cozinhe a batata-doce 15 minutos.", "Sirva com frango desfiado do preparo."]);
r('lanche','le8',"Bolinho de banana e aveia (assado)",30,{"banana": 120, "aveia": 40, "ovo": 1, "acucar": 5},["Misture tudo.", "Asse colheradas por 20 minutos.", "Faça para 3 dias de uma vez."]);
r('lanche','le9',"Vitamina de banana simples",4,{"leite": 350, "banana": 150, "acucar": 5},["Bata no liquidificador e leve gelada."]);
r('lanche','le10',"Sanduíche de ovo com maionese",15,{"pao": 80, "ovo": 2, "maionese": 15, "sal": 1},["Cozinhe os ovos 10 minutos e amasse com a maionese.", "Recheie o pão e mantenha gelado."]);
r('lanche','le11',"Panqueca fria com requeijão",15,{"ovo": 1, "trigo": 40, "leite": 100, "requeijao": 30, "oleo": 3},["Faça discos na frigideira.", "Recheie com requeijão e enrole."]);
r('lanche','le12',"Cuscuz com queijo",15,{"fuba": 70, "mussarela": 40, "sal": 1},["Hidrate o fubá e cozinhe no vapor 10 minutos.", "Sirva com queijo."]);
r('jantar','jr1',"Arroz, feijão, carne moída",25,{"arroz": 70, "feijao": 50, "moida": 110, "tomate": 60, "cebola": 30, "oleo": 5, "sal": 3},["Refogue a carne com cebola até não haver parte rosada.", "Sirva com arroz, feijão e tomate."]);
r('jantar','jr2',"Caldo de feijão com linguiça",20,{"feijao": 70, "linguica": 60, "cebola": 30, "sal": 3, "pao": 50},["Bata o feijão cozido com o caldo.", "Ferva com a linguiça já frita.", "Sirva com pão."]);
r('jantar','jr3',"Canja de frango",35,{"arroz": 60, "frango": 150, "cenoura": 60, "batata": 80, "cebola": 30, "sal": 4},["Cozinhe o frango com cebola 20 minutos e desfie.", "Junte arroz e legumes e cozinhe mais 15 minutos."]);
r('jantar','jr4',"Sopa de mandioca com carne moída",35,{"mandioca": 180, "moida": 90, "cebola": 30, "oleo": 5, "sal": 4},["Cozinhe a mandioca e bata metade.", "Refogue a carne até bem cozida e junte ao caldo."]);
r('jantar','jr5',"Angu com carne moída e couve",25,{"fuba": 80, "moida": 110, "couve": 60, "cebola": 30, "oleo": 6, "sal": 4},["Cozinhe o fubá em água mexendo 15 minutos.", "Refogue a carne até bem cozida e a couve."]);
r('jantar','jr6',"Macarrão alho e óleo com ovo",15,{"macarrao": 100, "ovo": 2, "oleo": 10, "sal": 3, "tomate": 60},["Cozinhe o macarrão.", "Doure o alho no óleo e misture.", "Sirva com ovos fritos."]);
r('jantar','jr7',"Arroz carreteiro de linguiça",30,{"arroz": 90, "linguica": 80, "cebola": 40, "tomate": 50, "oleo": 5, "sal": 3},["Doure a linguiça até cozinhar.", "Junte arroz, tomate e água e cozinhe 18 minutos."]);
r('jantar','jr8',"Frango com batata-doce",30,{"peito": 150, "batatadoce": 200, "repolho": 60, "oleo": 6, "sal": 3},["Cozinhe a batata-doce.", "Grelhe o frango até ficar branco por dentro.", "Sirva com repolho."]);
r('jantar','jr9',"Escondidinho de frango",40,{"batata": 250, "frango": 120, "leite": 60, "mussarela": 30, "cebola": 30, "sal": 4},["Cozinhe e amasse a batata com o leite.", "Cubra o frango refogado com o purê e o queijo.", "Forno por 10 minutos."]);
r('jantar','jr10',"Panqueca de carne",30,{"trigo": 60, "ovo": 1, "leite": 150, "moida": 100, "molho": 70, "oleo": 5, "sal": 3},["Faça os discos.", "Recheie com a carne bem cozida.", "Cubra com molho e aqueça."]);
r('jantar','jr11',"Pão com carne moída",20,{"pao": 100, "moida": 100, "molho": 60, "cebola": 30, "sal": 2},["Refogue a carne até bem cozida.", "Junte o molho e recheie o pão."]);
r('jantar','jr12',"Salada completa de ovo e batata",20,{"ovo": 3, "batata": 200, "tomate": 80, "pepino": 80, "maionese": 20, "sal": 2},["Cozinhe batata e ovos.", "Esfrie, pique e misture tudo. Mantenha gelado."]);
r('jantar','jr13',"Abobrinha refogada, ovo e arroz",15,{"arroz": 80, "abobrinha": 150, "ovo": 2, "cebola": 30, "oleo": 6, "sal": 3},["Refogue a abobrinha com cebola.", "Frite os ovos e sirva com arroz."]);
r('jantar','jr14',"Sopa de macarrão com ovo",15,{"macarrao": 60, "ovo": 2, "cenoura": 60, "cebola": 30, "sal": 3},["Ferva água com cenoura e cebola.", "Junte o macarrão e, no fim, os ovos mexendo."]);
/* semana padrão: barata e variada */
const PADRAO=[['c2','a1','l1','j2'],['c1','a1','l2','j1'],['c2','a3','l1','j3'],['c1','a3','l2','j1'],['c3','a2','l3','j5'],['c2','a4','l1','j1'],['c1','a5','l2','j4']];

/* cálculos */
const unit=(p,id)=>(p[id]??ING[id][1]??0)/ING[id][2];
const falta=(p,ids)=>[...new Set(ids.flatMap(id=>Object.keys(R[id].ing)))].filter(i=>(p[i]??ING[i][1])==null);
const custo=(p,id)=>Object.entries(R[id].ing).reduce((s,[i,q])=>s+unit(p,i)*q,0);
/* carboidrato,gordura por 100 g/ml (ou por unidade) */
const MACRO={};'arroz:79,.6;feijao:61,1.3;macarrao:77,2;oleo:0,90;acucar:99,0;cafe:0,0;aveia:67,8.5;fuba:79,1.9;molho:8,.9;sardinha:0,12;amendoim:19,54;sal:0,0;frango:0,11;peito:0,2;coxa:0,10;pernil:0,12;ovo:.4,4.8;leite:4.7,3.3;mussarela:3,25;pao:59,3;banana:26,.1;cebola:9,.1;pepino:2,0;tomate:3,.2;cenoura:8,.2;batata:15,0;repolho:4,.1;couve:4,.5;presunto:1.4,3.5;requeijao:2.4,23;maionese:8,30;trigo:75,1.4;farofa:88,.3;moida:0,15;linguica:1,18;batatadoce:28,.1;mandioca:36,.3;abobrinha:4,.1;lentilha:62,1;grao:61,6;atum:0,3;milho:17,2.4;ervilha:13,.4;tapioca:59,0;rosca:72,1.5;polvilho:87,0;granola:66,13;pasta:20,50;cacau:60,8;coco:6,60;pipoca:70,4;fermento:43,0;cremeleite:4,20;iogurte:6,1.5;manteiga:0,82;parmesao:2,34;ricota:4,8;salsicha:6,21;forma:50,3.7;integral:50,3.7;tilapia:0,1.7;bife:0,6;acem:0,11;costelinha:0,23;bacon:0,55;maca:14,0;laranja:12,.1;mamao:10,.1;melancia:8,0;limao:11,.1;abacate:6,8.4;alface:1.7,.2;brocolis:4,.3;couveflor:4.5,.2;abobora:6,.7;chuchu:4,0;beterraba:9,.1;berinjela:6,.1;pimentao:5,.2;inhame:23,.2;vagem:7,.2;quiabo:6,.3;espinafre:4,.2;cheiro:6,.6'.split(';').forEach(x=>{const[k,v]=x.split(':');MACRO[k]=v.split(',').map(Number)});
/* [kcal, proteína, carboidrato, gordura] de uma porção; pratos livres já trazem o total pronto */
const nutri=(id,f=1)=>R[id].macro?[...R[id].macro]:Object.entries(R[id].ing).reduce((a,[i,q])=>{const k=ING[i][3]==='un'?q:q/100,m=MACRO[i]||[0,0];a[0]+=ING[i][4]*k*f;a[1]+=ING[i][5]*k*f;a[2]+=m[0]*k*f;a[3]+=m[1]*k*f;return a},[0,0,0,0]);
const compras=(semana,p,casa={})=>{const t={};semana.flat().forEach(id=>{for(const[i,q]of Object.entries(R[id].ing))t[i]=(t[i]||0)+q});
return Object.entries(t).map(([i,q])=>{const[n,,tam,u,,,,setor]=ING[i];
 /* itens de balcão são comprados por peso; o resto, em embalagem fechada */
 const solto=['Açougue','Hortifruti','Padaria'].includes(setor)&&!['peito','couve'].includes(i);
 const emb=solto?q/tam:Math.ceil(q/tam-1e-9),preco=p[i]??ING[i][1];
 return{i,n,q,u,setor,solto,emb,caixa:casa[i]?0:emb*(preco??0),semPreco:preco==null,uso:unit(p,i)*q}})};
if(typeof module!=='undefined')module.exports={ING,R,SLOTS,PADRAO,custo,nutri,compras,falta};
