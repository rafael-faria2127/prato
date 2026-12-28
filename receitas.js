/* Biblioteca de receitas do dia a dia. Acrescente novas sempre no FIM de cada bloco: o código de cada receita depende da posição. Preço null = sem preço de Jacutinga ainda. */
(()=>{const M='Mercearia',A='Açougue',F='Frios e laticínios',H='Hortifruti',P='Padaria';
const novos=`lentilha|Lentilha (500 g)|500|g|350|25|M
grao|Grão-de-bico (500 g)|500|g|364|19|M
atum|Atum em lata (170 g)|170|g|130|25|M
milho|Milho em conserva (170 g)|170|g|98|3|M
ervilha|Ervilha em conserva (170 g)|170|g|70|4|M
tapioca|Goma de tapioca (500 g)|500|g|240|0|M
rosca|Farinha de rosca (500 g)|500|g|370|12|M
polvilho|Polvilho (500 g)|500|g|340|0|M
granola|Granola (500 g)|500|g|420|10|M
pasta|Pasta de amendoim (500 g)|500|g|590|25|M
cacau|Cacau ou chocolate em pó (200 g)|200|g|300|12|M
coco|Coco ralado (100 g)|100|g|600|6|M
pipoca|Milho de pipoca (500 g)|500|g|370|11|M
fermento|Fermento em pó (100 g)|100|g|100|0|M
cremeleite|Creme de leite (caixinha 200 g)|200|g|200|2|M
iogurte|Iogurte natural (170 g)|170|g|60|4|F
manteiga|Manteiga (200 g)|200|g|720|1|F
parmesao|Queijo parmesão ralado (50 g)|50|g|430|36|F
ricota|Ricota (400 g)|400|g|140|12|F
salsicha|Salsicha (500 g)|500|g|290|12|F
forma|Pão de forma (500 g)|500|g|253|9|P
integral|Pão integral (400 g)|400|g|250|11|P
tilapia|Filé de tilápia (kg)|1000|g|96|20|A
bife|Bife bovino (kg)|1000|g|143|21|A
acem|Carne de panela, acém (kg)|1000|g|180|19|A
costelinha|Costelinha suína (kg) – com osso|700|g|270|16|A
bacon|Bacon (kg)|1000|g|540|12|A
maca|Maçã (kg)|1000|g|52|0.3|H
laranja|Laranja (kg) – peso com casca|700|g|47|0.9|H
mamao|Mamão (kg) – peso com casca|700|g|40|0.5|H
melancia|Melancia (kg) – peso com casca|600|g|30|0.6|H
limao|Limão (kg)|1000|g|29|1|H
abacate|Abacate (kg) – peso com casca|700|g|160|2|H
alface|Alface (maço 300 g)|300|g|15|1.4|H
brocolis|Brócolis (maço 400 g)|400|g|34|2.8|H
couveflor|Couve-flor (unidade 600 g)|600|g|25|2|H
abobora|Abóbora (kg)|1000|g|26|1|H
chuchu|Chuchu (kg)|1000|g|19|0.8|H
beterraba|Beterraba (kg)|1000|g|43|1.6|H
berinjela|Berinjela (kg)|1000|g|25|1|H
pimentao|Pimentão (kg)|1000|g|20|0.9|H
inhame|Inhame (kg)|1000|g|97|2|H
vagem|Vagem (kg)|1000|g|31|1.8|H
quiabo|Quiabo (kg)|1000|g|33|2|H
espinafre|Espinafre (maço 300 g)|300|g|23|2.9|H
cheiro|Cheiro-verde (maço 100 g)|100|g|36|3|H`;
const SET={M,A,F,H,P};
for(const l of novos.split('\n')){const[id,n,tam,u,k,p,s]=l.split('|');ING[id]=[n,null,+tam,u,+k,+p,'-',SET[s]]}
/* nome|minutos|ingredientes por porção|passos separados por / */
const bloco=(slot,pre,txt)=>txt.trim().split('\n').forEach((l,i)=>{const[n,min,ing,passos]=l.split('|');r(slot,pre+(i+1),n,+min,Object.fromEntries(ing.split(',').map(x=>{const[k,q]=x.split(':');return[k,+q]})),passos.split(' / '))});

bloco('cafe','nc',`
Tapioca com ovo|10|tapioca:70,ovo:2,oleo:3,sal:1,cafe:8|Espalhe a goma na frigideira quente e seca até unir. / Mexa os ovos no óleo. / Recheie e dobre; sirva com café.
Tapioca com queijo e tomate|8|tapioca:70,mussarela:50,tomate:50,leite:200|Faça o disco na frigideira. / Cubra com queijo e tomate até derreter. / Acompanhe com leite.
Tapioca de banana com coco|8|tapioca:70,banana:120,coco:10,leite:200|Faça o disco na frigideira. / Recheie com banana fatiada e coco. / Tome o leite junto.
Tapioca com frango|10|tapioca:70,frango:70,requeijao:20,cafe:8|Faça o disco na frigideira. / Aqueça o frango desfiado com requeijão. / Recheie e dobre.
Omelete de queijo com pão|10|ovo:3,mussarela:30,pao:50,oleo:4,sal:1|Bata os ovos com sal. / Cozinhe na frigideira em fogo baixo. / Ponha o queijo, dobre e sirva com o pão.
Omelete de tomate e cebola|10|ovo:3,tomate:60,cebola:30,pao:50,oleo:5,sal:1|Refogue cebola e tomate. / Junte os ovos batidos. / Vire quando firmar e sirva com pão.
Omelete de espinafre|12|ovo:3,espinafre:60,pao:50,oleo:5,sal:1|Refogue o espinafre lavado até murchar. / Despeje os ovos batidos e cozinhe até firmar. / Sirva com pão.
Ovo frito com torrada e laranja|10|ovo:2,forma:75,laranja:200,oleo:4,sal:1|Toste o pão na frigideira. / Frite os ovos até a gema firmar. / Descasque a laranja e sirva.
Pão de forma com pasta de amendoim e banana|5|forma:75,pasta:30,banana:120,leite:200|Passe a pasta no pão. / Cubra com rodelas de banana. / Sirva com leite.
Pão integral com ricota e tomate|7|integral:100,ricota:70,tomate:70,sal:1,leite:200|Amasse a ricota com uma pitada de sal. / Monte no pão com tomate. / Sirva com leite.
Pão com manteiga na chapa e café com leite|8|pao:100,manteiga:15,leite:250,cafe:8|Abra o pão, passe manteiga e doure na chapa. / Sirva com café com leite.
Rabanada de forno|20|pao:80,ovo:2,leite:150,acucar:15|Passe as fatias no leite e depois no ovo batido. / Asse 15 minutos, virando na metade. / Polvilhe o açúcar.
Iogurte com granola e banana|3|iogurte:340,granola:40,banana:120|Fatie a banana num pote. / Cubra com iogurte e granola.
Iogurte com mamão e aveia|3|iogurte:340,mamao:200,aveia:30|Pique o mamão. / Junte o iogurte e a aveia.
Iogurte com maçã e amendoim|3|iogurte:340,maca:150,amendoim:20|Pique a maçã. / Misture com iogurte e amendoim.
Mamão com aveia e pão com queijo|8|mamao:250,aveia:20,pao:60,mussarela:30|Corte o mamão e cubra com aveia. / Sirva com o pão recheado.
Vitamina de mamão com aveia|5|leite:300,mamao:200,aveia:40|Bata tudo no liquidificador por 1 minuto.
Vitamina de abacate|5|leite:300,abacate:120,acucar:10,aveia:30|Bata tudo até ficar cremoso. / Tome gelada.
Vitamina de maçã e banana|5|leite:300,maca:100,banana:100,aveia:30|Pique as frutas. / Bata com leite e aveia.
Vitamina de chocolate com banana|5|leite:350,banana:120,cacau:10,aveia:40|Bata tudo por 1 minuto.
Vitamina de pasta de amendoim|5|leite:350,banana:100,pasta:30,aveia:30|Bata tudo por 1 minuto.
Mingau de chocolate|10|aveia:60,leite:350,cacau:10,acucar:10|Misture tudo na panela. / Cozinhe em fogo baixo, mexendo, até engrossar.
Mingau de aveia com maçã|10|aveia:60,leite:350,maca:120,acucar:8|Cozinhe a aveia com leite mexendo. / Junte a maçã picada e o açúcar.
Aveia de geladeira com iogurte e maçã|5|aveia:60,iogurte:170,leite:100,maca:120|Misture aveia, iogurte e leite num pote. / Deixe na geladeira de um dia para o outro. / Junte a maçã na hora.
Aveia de geladeira de chocolate|5|aveia:60,leite:250,cacau:8,banana:100,pasta:15|Misture aveia, leite e cacau. / Gele de um dia para o outro. / Cubra com banana e pasta.
Panqueca de aveia e maçã|15|ovo:2,aveia:50,maca:100,oleo:3,leite:200|Rale a maçã e misture com ovos e aveia. / Doure porções dos dois lados. / Sirva com leite.
Panqueca de chocolate|15|ovo:2,aveia:50,cacau:8,banana:100,oleo:3|Bata tudo. / Doure discos pequenos em fogo baixo.
Panqueca simples com creme de banana|20|trigo:60,ovo:1,leite:200,banana:120,oleo:4|Bata trigo, ovo e leite. / Faça discos. / Refogue a banana até virar creme e recheie.
Panqueca grossa de tapioca e ovo|12|tapioca:50,ovo:2,mussarela:30,oleo:3,sal:1|Misture tudo. / Cozinhe tampado em fogo baixo, virando uma vez.
Pão de queijo de frigideira|12|polvilho:40,ovo:2,mussarela:40,sal:1,cafe:8|Misture polvilho, ovos, queijo e sal. / Cozinhe tampado na frigideira untada, 3 minutos de cada lado.
Pão de queijo de airfryer|30|polvilho:60,leite:50,ovo:1,parmesao:15,oleo:10,sal:1|Escalde o polvilho com leite e óleo quentes. / Junte ovo, queijo e sal e faça bolinhas. / Airfryer a 180 °C por 15 minutos.
Bolo de banana de liquidificador|45|banana:100,ovo:1,aveia:40,acucar:10,oleo:8,fermento:3,leite:200|Bata banana, ovo, óleo e açúcar. / Junte aveia e fermento. / Forno médio por 30 minutos. / Sirva com leite.
Bolo de fubá simples|50|fuba:40,trigo:20,ovo:1,leite:60,acucar:25,oleo:12,fermento:3,cafe:8|Bata tudo, deixando o fermento por último. / Forno médio por 35 minutos. / Faça uma forma para a semana.
Cuscuz com manteiga e leite|18|fuba:80,manteiga:12,leite:250,sal:1|Hidrate o fubá com água e sal por 5 minutos. / Cozinhe no vapor 10 minutos. / Sirva com manteiga e leite.
Cuscuz com calabresa e ovo|20|fuba:70,linguica:50,ovo:2,cebola:30,sal:1|Cozinhe o cuscuz no vapor. / Frite a linguiça até cozinhar e junte ovos e cebola. / Sirva por cima.
Batata-doce com queijo e café|20|batatadoce:200,mussarela:50,cafe:8,leite:200|Cozinhe a batata-doce 15 minutos. / Sirva com queijo e café com leite.
Inhame com ovos mexidos|25|inhame:200,ovo:2,manteiga:8,sal:1|Cozinhe o inhame descascado até ficar macio. / Mexa os ovos. / Sirva junto.
Mandioca cozida com manteiga e ovo|30|mandioca:180,ovo:2,manteiga:8,sal:1|Cozinhe a mandioca na pressão 15 minutos. / Frite os ovos. / Sirva com manteiga.
Banana-da-terra assada com queijo|20|banana:200,mussarela:40,aveia:15,leite:200|Corte a banana ao meio no comprimento. / Cubra com queijo e aveia. / Asse 10 minutos ou use a airfryer.
Sanduíche de ovo cozido e tomate|12|integral:100,ovo:2,tomate:50,maionese:10,sal:1|Cozinhe os ovos 10 minutos. / Fatie e monte no pão com tomate.
Muffin salgado de ovo|30|ovo:2,leite:50,trigo:20,presunto:30,tomate:40,fermento:2,sal:1|Misture tudo. / Distribua em forminhas untadas. / Asse 18 minutos; dá para 3 dias na geladeira.
Frutas com aveia e ovos cozidos|12|mamao:150,maca:100,aveia:30,ovo:2|Cozinhe os ovos 10 minutos. / Pique as frutas e cubra com aveia.
Crepioca de frango|12|ovo:2,tapioca:30,frango:60,oleo:3,sal:1|Bata ovos e goma. / Despeje na frigideira e vire. / Recheie com frango desfiado.
Torrada com abacate e ovo|12|forma:75,abacate:80,ovo:2,limao:10,sal:1|Toste o pão. / Amasse o abacate com limão e sal. / Cubra com ovo cozido ou frito.`);

bloco('almoco','na',`
Arroz, feijão, bife acebolado e salada|25|arroz:90,feijao:60,bife:130,cebola:60,tomate:80,alface:50,oleo:8,sal:4|Tempere os bifes. / Doure dos dois lados em frigideira bem quente. / Refogue a cebola na mesma frigideira. / Sirva com arroz, feijão e salada.
Arroz, feijão, bife à rolê|50|arroz:90,feijao:60,bife:130,cenoura:60,cebola:40,molho:60,oleo:8,sal:4|Recheie os bifes com tiras de cenoura e enrole. / Doure. / Cozinhe na pressão com molho e água por 20 minutos.
Carne de panela com batata|50|arroz:80,feijao:50,acem:140,batata:150,cebola:40,oleo:8,sal:4|Doure a carne em cubos. / Cozinhe na pressão com cebola e água por 30 minutos. / Junte a batata e cozinhe até ficar macia.
Picadinho com cenoura e vagem|45|arroz:90,acem:130,cenoura:70,vagem:60,cebola:40,oleo:8,sal:4|Doure a carne. / Cozinhe na pressão 25 minutos. / Junte os legumes e cozinhe mais 8 minutos.
Carne moída com batata e ervilha|25|arroz:90,feijao:50,moida:120,batata:120,ervilha:40,cebola:30,oleo:6,sal:4|Refogue a cebola e a carne até não haver parte rosada. / Junte batata em cubinhos e água. / Cozinhe 12 minutos e junte a ervilha.
Carne moída com quiabo|25|arroz:80,feijao:50,moida:120,quiabo:100,cebola:30,limao:10,oleo:8,sal:4|Seque o quiabo, fatie e refogue com limão. / Refogue a carne até bem cozida. / Junte tudo.
Carne moída com chuchu|25|arroz:90,feijao:50,moida:120,chuchu:150,cebola:30,oleo:6,sal:4|Refogue a carne até bem cozida. / Junte o chuchu em cubos. / Tampe e cozinhe 10 minutos.
Kibe de forno com salada|50|trigo:30,moida:150,cebola:50,cheiro:10,tomate:100,pepino:80,arroz:60,sal:4|Misture carne, farinha, cebola e cheiro-verde. / Aperte na forma e risque em losangos. / Asse 35 minutos até o centro cozinhar. / Sirva com salada e arroz.
Hambúrguer caseiro com arroz e legumes|25|moida:140,arroz:80,cenoura:60,brocolis:80,oleo:6,sal:4|Modele os hambúrgueres com sal. / Grelhe até não haver parte rosada no centro. / Cozinhe os legumes no vapor.
Bolo de carne com purê|60|moida:130,ovo:1,rosca:20,cebola:30,batata:200,leite:60,manteiga:8,sal:4|Misture carne, ovo, farinha de rosca e cebola. / Asse 40 minutos. / Faça o purê com batata, leite e manteiga.
Isca de carne com pimentão|25|arroz:90,feijao:50,bife:130,pimentao:60,cebola:50,oleo:8,sal:4|Corte o bife em tiras. / Doure em fogo alto. / Junte pimentão e cebola por 5 minutos.
Arroz, feijão, filé de frango à milanesa de forno|35|arroz:90,feijao:50,peito:130,ovo:1,rosca:30,alface:50,tomate:60,sal:4|Tempere os filés. / Passe no ovo e na farinha de rosca. / Asse 25 minutos, virando, até branco por dentro.
Frango à parmegiana simples|35|arroz:90,peito:140,molho:80,mussarela:40,rosca:20,ovo:1,sal:4|Empane os filés. / Asse 20 minutos. / Cubra com molho e queijo e volte ao forno 5 minutos.
Frango com quiabo|40|arroz:80,coxa:200,quiabo:100,cebola:40,limao:10,oleo:8,sal:4|Doure o frango. / Cozinhe tampado 25 minutos. / Refogue o quiabo à parte e junte no fim.
Frango com abóbora|35|arroz:80,feijao:50,coxa:200,abobora:150,cebola:30,cheiro:5,oleo:6,sal:4|Doure o frango. / Cozinhe com cebola 20 minutos. / Junte a abóbora e cozinhe até ficar macia.
Frango assado com batata|60|arroz:70,coxa:220,batata:180,cebola:40,limao:10,oleo:8,sal:4|Tempere o frango com limão, sal e alho. / Arrume com a batata na assadeira. / Asse 50 minutos até sair suco claro.
Sobrecoxa na airfryer com legumes|40|arroz:70,coxa:220,cenoura:80,abobrinha:100,oleo:5,sal:4|Tempere o frango. / Airfryer 180 °C por 25 minutos. / Junte os legumes e deixe mais 10.
Frango xadrez simples|25|arroz:90,peito:140,pimentao:60,cebola:50,amendoim:20,oleo:8,sal:4|Doure o frango em cubos até cozinhar. / Junte pimentão e cebola. / Finalize com amendoim.
Frango ao creme de milho|25|arroz:80,peito:130,milho:60,cremeleite:50,cebola:30,oleo:6,sal:4|Doure o frango. / Bata o milho com o creme de leite. / Junte e aqueça sem ferver.
Fricassê de frango|35|arroz:80,frango:140,milho:50,requeijao:30,cremeleite:30,mussarela:30,sal:4|Misture frango desfiado, milho batido, requeijão e creme. / Cubra com queijo. / Forno 15 minutos.
Frango com brócolis|20|arroz:90,peito:140,brocolis:120,cebola:30,oleo:8,sal:4|Grelhe o frango em cubos até cozinhar. / Cozinhe o brócolis no vapor 5 minutos. / Misture com alho refogado.
Frango com inhame e couve|35|coxa:200,inhame:180,couve:70,cebola:30,arroz:50,oleo:6,sal:4|Cozinhe frango e inhame juntos por 25 minutos. / Refogue a couve. / Sirva com arroz.
Arroz, feijão, pernil e abóbora|40|arroz:80,feijao:50,pernil:130,abobora:150,cebola:30,oleo:6,sal:4|Doure o pernil e cozinhe tampado 30 minutos, até bem cozido. / Refogue a abóbora em cubos até ficar macia.
Bisteca suína com purê e couve|35|arroz:60,pernil:140,batata:200,leite:60,manteiga:8,couve:70,sal:4|Grelhe a carne fatiada até sem parte rosada. / Faça o purê. / Refogue a couve.
Costelinha com mandioca|55|arroz:70,costelinha:200,mandioca:160,cebola:40,cheiro:5,oleo:5,sal:4|Doure a costelinha. / Cozinhe na pressão 30 minutos. / Junte a mandioca e cozinhe até macia.
Linguiça assada com batata e cebola|40|arroz:70,feijao:50,linguica:110,batata:150,cebola:60,sal:2|Fure a linguiça e arrume com batata e cebola. / Asse 35 minutos até cozinhar por dentro.
Feijoada simples de dia de semana|50|arroz:80,feijao:80,linguica:60,pernil:60,couve:70,laranja:150,cebola:30,sal:4|Cozinhe o feijão com as carnes na pressão por 35 minutos. / Refogue a couve. / Sirva com arroz e laranja.
Tilápia grelhada com arroz e legumes|20|arroz:90,tilapia:160,cenoura:60,brocolis:80,limao:10,oleo:8,sal:4|Tempere o peixe com limão e sal. / Grelhe 3 minutos de cada lado. / Cozinhe os legumes no vapor.
Peixe ao molho com batata|35|arroz:70,tilapia:160,batata:150,tomate:80,pimentao:40,cebola:40,oleo:8,sal:4|Monte camadas de batata, cebola, peixe e tomate. / Tampe e cozinhe 25 minutos em fogo baixo.
Peixe empanado de forno|30|arroz:80,feijao:50,tilapia:150,ovo:1,rosca:25,alface:50,limao:10,sal:4|Tempere o peixe. / Empane no ovo e farinha de rosca. / Asse 20 minutos.
Macarrão com atum e milho|20|macarrao:100,atum:80,milho:40,molho:80,cebola:30,oleo:5,sal:3|Cozinhe o macarrão. / Refogue a cebola, junte molho, atum e milho. / Misture.
Macarrão com brócolis e frango|25|macarrao:90,peito:120,brocolis:100,parmesao:10,oleo:10,sal:4|Cozinhe o macarrão com o brócolis no fim. / Doure o frango em cubos. / Misture com alho e queijo.
Macarrão cremoso de linguiça|25|macarrao:100,linguica:80,cremeleite:50,molho:50,cebola:30,sal:2|Doure a linguiça sem pele até cozinhar. / Junte molho e creme. / Misture ao macarrão.
Lasanha de panela|40|macarrao:80,moida:110,molho:150,presunto:30,mussarela:40,cebola:30,sal:3|Refogue a carne até bem cozida com o molho. / Faça camadas com massa quebrada, presunto e queijo. / Tampe e cozinhe 20 minutos com um pouco de água.
Lasanha de abobrinha|50|abobrinha:250,moida:130,molho:100,mussarela:50,ricota:50,sal:3|Grelhe fatias de abobrinha. / Monte com carne refogada, ricota e molho. / Cubra com queijo e asse 20 minutos.
Berinjela à parmegiana|45|arroz:60,berinjela:200,molho:100,mussarela:60,parmesao:10,ovo:1,rosca:20,sal:3|Empane fatias de berinjela. / Asse 20 minutos. / Cubra com molho e queijos e volte 10 minutos.
Arroz de forno cremoso de presunto|25|arroz:90,presunto:60,milho:40,ervilha:30,requeijao:30,mussarela:30,sal:2|Misture arroz pronto, presunto e conservas. / Junte o requeijão. / Cubra com queijo e gratine.
Arroz com lentilha e cebola|40|arroz:70,lentilha:60,cebola:100,ovo:2,tomate:60,oleo:10,sal:4|Cozinhe a lentilha 20 minutos. / Junte o arroz e a água e cozinhe. / Cubra com cebola dourada e sirva com ovo.
Lentilha com linguiça e arroz|40|arroz:70,lentilha:70,linguica:70,cenoura:50,cebola:30,sal:4|Doure a linguiça. / Junte lentilha, cenoura e água. / Cozinhe 30 minutos.
Grão-de-bico com frango e legumes|45|arroz:60,grao:60,peito:100,cenoura:60,tomate:60,cebola:30,oleo:6,sal:4|Deixe o grão de molho 8 horas e cozinhe na pressão 25 minutos. / Refogue o frango até cozinhar. / Junte tudo.
Strogonoff de carne|30|arroz:90,bife:130,molho:80,cremeleite:50,cebola:40,batata:80,oleo:8,sal:4|Doure as tiras de carne. / Junte cebola e molho. / Desligue e misture o creme. / Sirva com arroz e batata assada.
Escondidinho de carne com mandioca|45|mandioca:250,moida:120,leite:60,manteiga:8,mussarela:30,cebola:30,sal:4|Cozinhe e amasse a mandioca com leite e manteiga. / Refogue a carne até bem cozida. / Monte, cubra com queijo e gratine.
Torta de liquidificador de frango|50|trigo:50,ovo:1,leite:90,oleo:15,fermento:3,frango:90,tomate:40,milho:30,sal:3|Bata a massa. / Refogue o recheio. / Monte na forma e asse 35 minutos.
Panqueca de frango ao molho|35|trigo:60,ovo:1,leite:150,frango:100,requeijao:20,molho:80,oleo:5,sal:3|Faça os discos. / Recheie com frango e requeijão. / Cubra com molho e aqueça.
Nhoque de batata|60|batata:250,trigo:60,ovo:1,molho:120,moida:80,parmesao:10,sal:4|Cozinhe e amasse a batata. / Junte trigo, ovo e sal e corte os nhoques. / Cozinhe até subirem. / Sirva com molho de carne bem cozida.
Cuscuz paulista de sardinha|35|fuba:70,sardinha:60,tomate:80,ervilha:30,ovo:1,cebola:30,molho:40,oleo:8,sal:3|Refogue cebola, tomate e molho. / Junte sardinha, ervilha e água. / Acrescente o fubá mexendo até firmar. / Desenforme com ovo cozido.
Salada de grão-de-bico com atum (marmita fria)|35|grao:80,atum:80,tomate:80,pepino:80,cebola:30,limao:15,oleo:10,sal:2|Cozinhe o grão demolhado e esfrie. / Misture com os demais. / Tempere e mantenha gelado.
Salada de lentilha com ovo (marmita fria)|30|lentilha:80,ovo:2,tomate:80,cenoura:50,cheiro:8,limao:10,oleo:10,sal:2|Cozinhe a lentilha 20 minutos, sem desmanchar. / Cozinhe os ovos. / Misture tudo e gele.
Salada de arroz com frango (marmita fria)|20|arroz:80,frango:120,maca:60,cenoura:50,milho:30,iogurte:60,sal:2|Misture arroz frio, frango desfiado e os picados. / Tempere com iogurte e sal. / Mantenha gelado.
Arroz, tutu de feijão, ovo e couve|30|arroz:80,feijao:70,farofa:25,ovo:2,couve:80,linguica:40,cebola:30,sal:4|Bata o feijão cozido e engrosse com farinha. / Frite ovos e linguiça. / Refogue a couve.
Virado com carne e banana|30|arroz:70,feijao:60,farofa:30,bife:100,ovo:1,banana:80,couve:60,oleo:8,sal:4|Faça o virado com feijão e farinha. / Grelhe a carne. / Frite o ovo e sirva com couve e banana.
Arroz à grega com frango assado|55|arroz:90,coxa:200,cenoura:40,vagem:40,milho:30,oleo:8,sal:4|Asse o frango 45 minutos. / Cozinhe o arroz com os legumes picados.
Moqueca simples de tilápia|30|arroz:80,tilapia:170,tomate:80,pimentao:50,cebola:50,coco:15,cheiro:8,oleo:10,sal:4|Monte camadas na panela. / Junte o coco batido com água. / Cozinhe tampado 15 minutos.
Frango com milho e vagem|25|arroz:80,feijao:50,peito:130,milho:40,vagem:80,oleo:8,sal:4|Doure o frango. / Junte vagem e um pouco de água por 8 minutos. / Finalize com milho.`);

bloco('lanche','nl',`
Sanduíche natural de frango|10|integral:100,frango:80,cenoura:30,iogurte:40,alface:20,sal:1|Misture frango, cenoura e iogurte. / Monte no pão com alface. / Leve gelado.
Sanduíche de atum|8|forma:75,atum:60,maionese:15,tomate:40,sal:1|Misture atum e maionese. / Monte com tomate. / Leve gelado.
Sanduíche de ricota e cenoura|8|integral:100,ricota:60,cenoura:40,cheiro:5,sal:1|Amasse a ricota com cenoura ralada e cheiro-verde. / Recheie o pão.
Sanduíche de queijo, tomate e alface|5|forma:75,mussarela:50,tomate:50,alface:20,leite:200|Monte o sanduíche. / Leve o tomate separado. / Acompanhe com leite.
Pão de forma com presunto e requeijão|3|forma:75,presunto:40,requeijao:20,maca:130|Monte o sanduíche. / Leve a maçã.
Wrap de frango|20|trigo:60,frango:80,alface:30,tomate:40,requeijao:20,oleo:5,sal:1|Misture trigo, água, óleo e sal. / Abra um disco fino e doure dos dois lados. / Recheie e enrole.
Pizza de frigideira no pão|10|forma:75,molho:30,mussarela:50,tomate:40|Passe molho no pão. / Cubra com queijo e tomate. / Tampe na frigideira até derreter.
Mini pizza de airfryer|20|integral:100,molho:40,presunto:30,mussarela:40|Monte as fatias. / Airfryer 180 °C por 6 minutos.
Tostex de banana e queijo|8|forma:75,banana:100,mussarela:30|Monte o pão com banana e queijo. / Doure dos dois lados.
Salada de frutas com aveia|8|banana:100,maca:100,mamao:150,laranja:100,aveia:25|Pique tudo. / Esprema a laranja por cima e junte a aveia.
Salada de frutas com iogurte|8|maca:100,mamao:150,banana:80,iogurte:170|Pique as frutas. / Misture o iogurte na hora de comer.
Melancia e pão com queijo|8|melancia:400,pao:60,mussarela:30|Corte a melancia em cubos e gele. / Leve o pão recheado.
Maçã com pasta de amendoim|3|maca:200,pasta:30|Fatie a maçã. / Sirva com a pasta.
Banana congelada com cacau|5|banana:200,cacau:8,amendoim:20,leite:150|Congele a banana em rodelas. / Bata com leite e cacau. / Cubra com amendoim.
Sorvete de banana e abacate|5|banana:150,abacate:80,leite:100,cacau:5|Congele as frutas picadas. / Bata com leite até virar creme.
Creme de abacate com limão|5|abacate:150,leite:100,acucar:12,limao:10|Bata tudo. / Sirva gelado.
Iogurte com cacau e aveia|3|iogurte:340,cacau:8,aveia:30,acucar:8|Misture tudo num pote.
Granola com leite e maçã|3|granola:50,leite:250,maca:100|Junte na tigela e coma na hora.
Barrinha de aveia e banana (assada)|30|aveia:50,banana:80,amendoim:15,coco:8|Amasse a banana e misture. / Aperte numa forma. / Asse 20 minutos e corte.
Cookie de aveia e cacau|25|aveia:45,banana:80,cacau:6,pasta:15|Misture tudo. / Modele e asse 15 minutos.
Bolinha de amendoim e aveia sem forno|15|aveia:30,pasta:30,coco:10,acucar:8,cacau:5|Misture até dar liga. / Faça bolinhas. / Gele 30 minutos.
Pipoca com amendoim|10|pipoca:40,amendoim:30,oleo:8,sal:1,laranja:200|Estoure o milho de pipoca no óleo, com a panela tampada. / Misture amendoim e sal. / Leve a laranja.
Grão-de-bico crocante|45|grao:50,oleo:8,sal:2,maca:130|Cozinhe o grão demolhado e seque. / Asse com óleo e sal 25 minutos. / Sirva com a maçã.
Ovos cozidos temperados|12|ovo:3,cheiro:3,limao:5,sal:1|Cozinhe os ovos 10 minutos. / Tempere com limão, sal e cheiro-verde.
Patê de atum com torrada|10|forma:75,atum:50,iogurte:40,cheiro:3,sal:1|Toste o pão. / Misture o patê e leve à parte, gelado.
Patê de ricota com palitos de legumes|10|ricota:100,iogurte:30,cenoura:100,pepino:100,sal:2|Amasse a ricota com iogurte e sal. / Corte os legumes em palitos.
Enroladinho de presunto e queijo|5|presunto:60,mussarela:40,pepino:60|Enrole o queijo e o pepino no presunto.
Cuscuz de tapioca com coco|10|tapioca:60,leite:150,coco:15,acucar:12|Aqueça o leite com açúcar. / Hidrate a goma e o coco. / Deixe firmar na geladeira.
Mingau frio de aveia e coco|5|aveia:40,leite:200,coco:10,banana:100|Misture e gele por 2 horas. / Cubra com banana.
Arroz-doce de panela|35|arroz:40,leite:300,acucar:25,coco:5|Cozinhe o arroz em água. / Junte leite e açúcar e mexa até cremoso.
Canjica de milho em conserva|25|milho:80,leite:250,acucar:20,coco:10|Bata metade do milho com leite. / Cozinhe tudo mexendo até engrossar.
Pão com linguiça na chapa|20|pao:80,linguica:80,cebola:30,sal:1|Grelhe a linguiça aberta até cozinhar por completo. / Junte cebola e recheie o pão.
Cachorro-quente caseiro|20|pao:80,salsicha:100,molho:60,cebola:30,pimentao:20|Refogue cebola e pimentão. / Ferva a salsicha no molho. / Recheie o pão.
Mandioca na airfryer com queijo|30|mandioca:150,parmesao:10,manteiga:8,sal:1|Cozinhe a mandioca. / Airfryer 200 °C por 12 minutos. / Polvilhe queijo.
Chips de batata-doce e iogurte|30|batatadoce:200,oleo:8,sal:1,iogurte:170|Fatie bem fino. / Airfryer 180 °C por 15 minutos, mexendo. / Sirva com o iogurte.
Bolinho de arroz assado|30|arroz:50,ovo:1,parmesao:10,cheiro:5,trigo:10,sal:2|Misture arroz cozido com o restante. / Modele e asse 20 minutos.
Suco de laranja com cenoura e pão com queijo|10|laranja:300,cenoura:50,pao:60,mussarela:40|Bata o suco com a cenoura e coe se quiser. / Sirva com o pão.
Vitamina de beterraba e maçã|8|beterraba:60,maca:120,laranja:200,aveia:30|Bata tudo com o suco da laranja e água gelada.`);

bloco('jantar','nj',`
Sopa de abóbora com frango|35|abobora:250,frango:100,cebola:30,cheiro:5,oleo:5,sal:4|Cozinhe abóbora e cebola e bata. / Cozinhe o frango e desfie. / Junte e aqueça.
Creme de inhame com linguiça|35|inhame:200,linguica:60,cebola:30,cheiro:5,sal:4|Cozinhe o inhame e bata com o caldo. / Frite a linguiça até cozinhar. / Sirva por cima.
Sopa de legumes com carne|45|acem:100,batata:100,cenoura:70,chuchu:80,cebola:30,sal:4|Cozinhe a carne na pressão 25 minutos. / Junte os legumes e cozinhe mais 10.
Caldo verde|30|batata:200,couve:80,linguica:60,cebola:30,oleo:5,sal:4|Cozinhe a batata e bata. / Junte a linguiça já frita. / Coloque a couve fina e ferva 3 minutos.
Sopa de lentilha|40|lentilha:70,cenoura:60,batata:80,cebola:30,oleo:6,sal:4,pao:50|Refogue a cebola. / Junte lentilha, legumes e água. / Cozinhe 30 minutos e sirva com pão.
Sopa de feijão com macarrão|20|feijao:60,macarrao:40,cenoura:50,cebola:30,sal:3|Bata o feijão cozido. / Ferva com cenoura e macarrão até ficar macio.
Creme de brócolis com ovo|25|brocolis:150,batata:100,leite:100,ovo:2,sal:3|Cozinhe brócolis e batata. / Bata com leite. / Sirva com ovo cozido picado.
Creme de cenoura com frango|30|cenoura:180,batata:80,frango:100,cremeleite:30,sal:4|Cozinhe os legumes e bata. / Junte o frango desfiado e o creme.
Omelete de atum com salada|15|ovo:2,atum:60,alface:60,tomate:80,oleo:5,sal:2|Bata os ovos com o atum. / Cozinhe dos dois lados. / Sirva com salada.
Fritada de abobrinha e queijo|20|ovo:3,abobrinha:150,mussarela:30,cebola:30,pao:50,oleo:6,sal:3|Refogue abobrinha e cebola. / Junte os ovos e o queijo. / Cozinhe tampado.
Ovos ao molho de tomate com pão|15|ovo:3,molho:120,cebola:30,pimentao:30,pao:60,oleo:5,sal:2|Refogue cebola e pimentão e junte o molho. / Quebre os ovos dentro. / Tampe até firmar.
Panqueca de espinafre com ricota|35|trigo:50,ovo:1,leite:120,espinafre:80,ricota:80,molho:60,sal:3|Faça os discos. / Recheie com espinafre refogado e ricota. / Cubra com molho.
Salada de frango com maçã|15|frango:130,alface:80,maca:100,cenoura:50,iogurte:60,sal:2|Use frango já cozido e gelado. / Misture tudo. / Tempere com iogurte.
Salada de atum com batata|25|atum:80,batata:200,tomate:80,cebola:30,maionese:15,sal:2|Cozinhe a batata e esfrie. / Misture com os demais e gele.
Salada caprese com frango grelhado|15|peito:130,tomate:120,mussarela:60,alface:50,oleo:8,sal:2|Grelhe o frango até cozinhar. / Fatie tomate e queijo. / Monte e regue.
Tilápia com purê de abóbora|30|tilapia:160,abobora:250,manteiga:8,vagem:80,limao:10,sal:4|Cozinhe e amasse a abóbora. / Grelhe o peixe. / Cozinhe a vagem.
Bife com salada e arroz|20|arroz:60,bife:120,alface:60,tomate:80,beterraba:60,oleo:8,sal:3|Grelhe o bife. / Rale a beterraba. / Monte o prato.
Frango grelhado com legumes assados|35|peito:140,abobora:100,abobrinha:100,cebola:40,pimentao:40,oleo:10,sal:3|Asse os legumes 25 minutos. / Grelhe o frango até cozinhar.
Frango com purê de batata|30|peito:130,batata:200,leite:60,manteiga:8,brocolis:60,sal:3|Cozinhe e amasse a batata. / Grelhe o frango. / Sirva com brócolis.
Carne moída refogada com purê de mandioca|40|mandioca:200,moida:110,leite:50,manteiga:8,cheiro:5,sal:4|Cozinhe e amasse a mandioca. / Refogue a carne até bem cozida.
Berinjela recheada|45|berinjela:250,moida:100,tomate:60,mussarela:30,cebola:30,sal:3|Corte ao meio e retire a polpa. / Refogue a polpa com a carne até bem cozida. / Recheie, cubra e asse 20 minutos.
Abobrinha recheada de frango|40|abobrinha:250,frango:100,requeijao:25,mussarela:30,sal:3|Cozinhe levemente as abobrinhas. / Recheie com frango e requeijão. / Gratine.
Batata recheada|40|batata:300,frango:90,requeijao:30,mussarela:20,sal:3|Cozinhe a batata inteira. / Abra e recheie. / Gratine no forno.
Batata-doce recheada com atum|30|batatadoce:250,atum:80,iogurte:40,cheiro:5,sal:2|Cozinhe a batata-doce. / Misture atum e iogurte. / Recheie.
Tapioca de frango e queijo|15|tapioca:80,frango:90,mussarela:30,tomate:40,sal:1|Faça o disco na frigideira. / Recheie e deixe o queijo derreter.
Tapioca de carne moída|20|tapioca:80,moida:90,tomate:50,cebola:30,sal:2|Refogue a carne até bem cozida. / Faça a tapioca e recheie.
Hambúrguer no pão|20|pao:80,moida:120,mussarela:25,tomate:50,alface:30,sal:2|Modele e grelhe até sem parte rosada. / Derreta o queijo por cima. / Monte.
Sanduíche de pernil|40|pao:100,pernil:120,cebola:50,pimentao:30,tomate:40,sal:3|Cozinhe o pernil na pressão 30 minutos e desfie. / Refogue com cebola e pimentão. / Recheie o pão.
Torta de pão de forno|35|forma:100,presunto:40,mussarela:40,ovo:2,leite:120,tomate:60,sal:2|Faça camadas de pão e recheio. / Regue com ovo e leite. / Asse 25 minutos.
Pizza de massa caseira|50|trigo:90,fermento:3,oleo:8,molho:50,mussarela:60,tomate:50,sal:2|Misture trigo, água, óleo, sal e fermento. / Abra e asse 8 minutos. / Cubra e volte ao forno.
Cuscuz nordestino completo|20|fuba:80,ovo:2,mussarela:30,tomate:60,manteiga:8,sal:2|Cozinhe o cuscuz no vapor. / Sirva com ovos, queijo e tomate.
Macarrão ao molho branco com presunto|25|macarrao:80,leite:150,trigo:12,manteiga:10,presunto:50,parmesao:8,sal:2|Cozinhe o macarrão. / Faça o molho com manteiga, trigo e leite. / Junte presunto e queijo.
Macarrão com abobrinha e tomate|20|macarrao:90,abobrinha:120,tomate:100,parmesao:10,oleo:10,sal:3|Refogue alho, abobrinha e tomate. / Misture ao macarrão cozido.
Macarrão com salsicha|20|macarrao:90,salsicha:80,molho:100,cebola:30,sal:2|Refogue cebola e salsicha. / Junte o molho. / Misture ao macarrão.
Arroz com brócolis e ovo|20|arroz:80,brocolis:120,ovo:2,cebola:30,oleo:8,sal:3|Refogue o brócolis picado. / Junte o arroz pronto. / Sirva com ovos.
Arroz chop suey de frango|25|arroz:80,frango:90,cenoura:50,repolho:60,ovo:1,oleo:8,sal:4|Faça o ovo mexido. / Refogue os legumes e o frango. / Misture o arroz pronto.
Mexidão de geladeira|15|arroz:70,feijao:50,ovo:2,linguica:40,couve:40,farofa:15,sal:2|Frite a linguiça até cozinhar. / Junte ovos e couve. / Misture arroz, feijão e farinha.
Ensopado de grão-de-bico com legumes|45|grao:70,cenoura:60,tomate:80,espinafre:60,cebola:30,arroz:50,oleo:8,sal:3|Cozinhe o grão demolhado na pressão. / Refogue com os legumes. / Sirva com arroz.
Quibebe com frango desfiado|30|abobora:250,frango:100,cebola:40,arroz:50,cheiro:5,oleo:6,sal:3|Cozinhe a abóbora até desmanchar. / Junte o frango. / Sirva com arroz.
Farofa de ovo com arroz e vinagrete|20|arroz:70,farofa:35,ovo:2,tomate:80,cebola:40,pimentao:30,manteiga:8,sal:3|Faça a farofa com ovos mexidos. / Pique o vinagrete. / Sirva com arroz.
Creme de milho com frango|25|milho:120,leite:150,frango:100,trigo:8,cebola:30,sal:3|Bata milho e leite. / Engrosse com trigo na panela. / Junte o frango.
Couve-flor gratinada com presunto|35|couveflor:200,presunto:50,cremeleite:50,mussarela:40,sal:2|Cozinhe a couve-flor. / Junte presunto e creme. / Cubra com queijo e gratine.`);
})();
