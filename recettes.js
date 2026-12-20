// Recettes de l'app « Mes recettes pas à pas ». Toutes pour 4 personnes.
// Une étape : t titre, m minuteur en minutes (ou c durée en texte), f feu de 0 (sans) à 3 (vif),
// lid couvercle, q [quantité, ingrédient], d gestes, tip conseil, stir rappel en minutes.
// par 1 : l'étape tourne pendant les suivantes (act = minutes de travail avant de la lancer).
// att n : il faut attendre la fin de l'étape située n rangs plus haut. pq 1 : temps à vérifier sur le paquet.
// ap [appareil, réglage] remplace la force du feu (air fryer, four). pl : conseil pour la plaque vitrocéramique.
// Matériel : plaque vitrocéramique, four classique, Ninja double bac 9 L, blender.
const SANS = 'Sans couvercle', AVEC = 'Avec couvercle', CS = ' c. à soupe', CC = ' c. à café';
window.MATERIEL = 'Plaque vitrocéramique, four classique, Ninja double bac 9 L et blender';
window.SEMAINE = {debut:'2026-12-11', ids:['udon','bibimbap','chili','curry','orzotto','pesto']};
window.RECIPES = [
{id:'chili',name:'Chili con carne',sub:'Riz basmati et crème fraîche',col:['#e0492b','#7a1410'],
 warn:'Regarde la date du bœuf haché. Dépassée et pas congelée à temps : on le jette.',
 ing:{
  'Viande et légumes':['700 g de bœuf haché','1 oignon jaune','1 poivron rouge','2 gousses d’ail, ou 2 c. à café d’ail surgelé'],
  'Sauce':['2 boîtes de pulpe de tomate (800 g)','2 c. à soupe de concentré de tomate','1 cube de bouillon de bœuf','1 boîte de haricots rouges','2 c. à soupe d’huile d’olive','Sel et poivre'],
  'Épices':['2 c. à café de cumin','2 c. à café de paprika fumé','1 c. à café d’origan','1 c. à café de gochugaru, si tu en as'],
  'Pour servir':['300 g de riz basmati','Crème fraîche','Coriandre'],
  'Matériel à sortir':['1 grande casserole avec couvercle','1 casserole moyenne avec couvercle, pour le riz']},
 steps:[
 {t:'Prépare tout',c:'10 min',f:0,q:[['1','oignon jaune'],['1','poivron rouge'],['1 boîte','haricots rouges'],['1 cube','bouillon de bœuf'],['200 ml','eau chaude']],d:['Émince l’oignon','Coupe le poivron en petits dés','Rince et égoutte les haricots','Dissous le cube dans l’eau chaude']},
 {t:'Oignon et poivron',m:5,pl:'Préchauffe la casserole 2 min avant de mettre l’huile.',f:2,lid:SANS,q:[['2'+CS,'huile d’olive'],['1','oignon émincé'],['1','poivron en dés']],d:['Chauffe l’huile dans la casserole','Ajoute l’oignon et le poivron','Remue jusqu’à ce qu’ils soient tendres']},
 {t:'Ail et épices',m:1,f:2,lid:SANS,q:[['2 gousses','ail haché (ou 2 c. à café surgelé)'],['2'+CC,'cumin'],['2'+CC,'paprika fumé'],['1'+CC,'origan'],['1'+CC,'gochugaru, si tu en as']],d:['Ajoute tout dans la casserole','Remue sans arrêt pour ne pas brûler les épices']},
 {t:'Dore le bœuf',m:6,pl:'Monte la plaque dès maintenant : elle met 1 à 2 min à devenir vive.',f:3,lid:SANS,q:[['700 g','bœuf haché']],d:['Laisse dorer 2 min sans toucher','Puis émiette-le à la cuillère pendant 4 min'],tip:'Il ne doit plus rester de rose.'},
 {t:'Ajoute la sauce',m:2,f:2,lid:SANS,q:[['2 boîtes','pulpe de tomate (800 g)'],['2'+CS,'concentré de tomate'],['200 ml','bouillon'],['1 pincée','sel et poivre']],d:['Verse tout et mélange en raclant le fond','Attends les premières bulles']},
 {t:'Laisse mijoter',m:35,pl:'La plaque reste brûlante après la viande. Décale la casserole 1 min si ça bout trop fort.',stir:10,f:1,lid:AVEC,q:[['1 fond','eau, seulement si ça attache']],d:['Couvre et baisse le feu','Remue toutes les 10 min'],tip:'Garde l’écran allumé : la page sonne quand il faut remuer.'},
 {t:'Lance le riz',m:11,par:1,act:7,f:1,lid:AVEC,pl:'Porte à ébullition à 8 sur 9, puis baisse à 3. Décale la casserole 1 min, le temps que la plaque redescende.',q:[['300 g','riz basmati'],['450 ml','eau froide'],['1 pincée','sel']],d:['Rince le riz, puis mets-le avec l’eau et le sel dans une casserole','À ébullition, couvre, baisse le feu et lance le minuteur','À la sonnerie, éteins et laisse couvert jusqu’au service'],tip:'La chaleur qui reste dans la plaque finit de le cuire.'},
 {t:'Ajoute les haricots',m:10,f:1,lid:SANS,q:[['1 boîte','haricots rouges, rincés']],d:['Ajoute les haricots dans la sauce','Laisse épaissir en remuant de temps en temps'],pl:'Éteins la plaque 2 min avant la fin, elle continue de chauffer.'},
 {t:'Goûte et sers',c:'1 min',att:2,f:0,q:[['1'+CS,'crème fraîche par assiette'],['Quelques feuilles','coriandre']],d:['Ajuste le sel et les épices','Sers le chili sur le riz, avec la crème et la coriandre'],tip:'Les restes : au frigo dans les 2 h, à manger sous 3 jours, ou au congélateur.'}]},

{id:'bibimbap',name:'Bibimbap au bœuf',sub:'Légumes à l’air fryer',col:['#f6ead2','#c4471f'],
 warn:'Regarde la date du rumsteak. Dépassée et pas congelé à temps : on le jette.',
 ing:{
  'Bœuf mariné':['480 g de rumsteak (2 barquettes)','3 c. à soupe de sauce soja','1 c. à soupe de sucre','1 c. à soupe d’huile de sésame','2 gousses d’ail, ou 2 c. à café d’ail surgelé'],
  'Légumes':['2 carottes','1 courgette','200 g de champignons','180 g de pousses de haricot mungo','200 g d’épinards surgelés','4 oignons verts','4 c. à soupe d’huile végétale','Sel'],
  'Riz, œufs et sauce':['400 g de riz thaï','4 œufs','3 c. à soupe de gochujang','1 c. à soupe d’huile de sésame','1 c. à soupe de sucre','1 c. à soupe de vinaigre de riz','2 c. à soupe de graines de sésame','Kimchi, si tu en as'],
  'Matériel à sortir':['Air fryer, les 2 bacs','1 grande poêle','1 casserole avec couvercle, pour le riz','4 grands bols']},
 steps:[
 {t:'Marine le bœuf',m:20,par:1,act:5,f:0,lid:'Au frigo',q:[['480 g','rumsteak'],['3'+CS,'sauce soja'],['1'+CS,'sucre'],['1'+CS,'huile de sésame'],['2 gousses','ail haché (ou 2 c. à café surgelé)']],d:['Émince le bœuf très finement','Mélange-le avec le reste','Mets au frigo et lance le minuteur'],tip:'Passe à la suite pendant ce temps.'},
 {t:'Coupe les légumes',c:'10 min',f:0,q:[['2','carottes'],['1','courgette'],['200 g','champignons'],['180 g','pousses de mungo'],['4','oignons verts']],d:['Épluche les carottes, puis coupe carottes et courgette en bâtonnets fins','Émince les champignons et les oignons verts','Rince et égoutte les pousses']},
 {t:'Prépare la sauce',c:'2 min',f:0,q:[['3'+CS,'gochujang'],['1'+CS,'huile de sésame'],['1'+CS,'sucre'],['1'+CS,'vinaigre de riz'],['1'+CS,'eau']],d:['Mélange tout dans un bol']},
 {t:'Lance le riz',m:12,par:1,act:7,f:1,lid:AVEC,pl:'Porte à ébullition à 8 sur 9, puis baisse à 3. Décale la casserole 1 min, le temps que la plaque redescende.',q:[['400 g','riz thaï'],['600 ml','eau froide'],['1 pincée','sel']],d:['Rince le riz, puis mets-le avec l’eau et le sel dans une casserole','À ébullition, couvre, baisse le feu et lance le minuteur','À la sonnerie, éteins et laisse couvert jusqu’au service'],tip:'La chaleur qui reste dans la plaque finit de le cuire.'},
 {t:'Légumes à l’air fryer',m:12,stir:6,par:1,act:3,f:0,ap:['Air fryer','190 °C, mode Air Fry'],q:[['Bac 1','2 carottes en bâtonnets, 1 c. à soupe d’huile, 1 pincée de sel'],['Bac 2','1 courgette et 200 g de champignons, 1 c. à soupe d’huile, 1 pincée de sel']],d:['Mélange les légumes avec l’huile et le sel','Étale-les dans les bacs et lance les deux à 190 °C pour 12 min','Au rappel, à 6 min, secoue les deux bacs'],tip:'Passe à la suite : les deux bacs cuisent tout seuls. Courgette déjà dorée à 10 min ? Sors le bac 2.'},
 {t:'Épinards et mungo',m:5,pl:'Préchauffe la poêle 2 min.',f:2,lid:SANS,q:[['200 g','épinards surgelés'],['180 g','pousses de mungo'],['1 pincée','sel']],d:['Cuis les épinards 3 min','Ajoute les pousses pour les 2 dernières minutes','Presse pour enlever l’eau, puis réserve']},
 {t:'Saisis le bœuf',m:6,att:6,pl:'Préchauffe la poêle 3 min à 8 sur 9, sinon le bœuf rend son eau.',f:3,lid:SANS,q:[['1'+CS,'huile végétale'],['480 g','bœuf mariné']],d:['Cuis la première moitié 3 min','Réserve, puis cuis la seconde moitié 3 min'],tip:'En deux fois, il grille au lieu de bouillir.'},
 {t:'Œufs au plat',m:3,pl:'Décale la poêle 1 min avant de casser les œufs : la plaque est encore très chaude.',f:2,lid:SANS,q:[['1'+CS,'huile végétale'],['4','œufs']],d:['Casse les œufs dans la poêle','Arrête quand le blanc est pris']},
 {t:'Monte les bols',c:'3 min',att:4,f:0,q:[['2'+CS,'graines de sésame'],['4','oignons verts émincés'],['1'+CS,'sauce par bol, pour commencer']],d:['Riz au fond, légumes et bœuf en petits tas','L’œuf au centre, sésame et oignons verts dessus','Ajoute la sauce et mélange tout avant de manger'],tip:'La sauce pique : ajoutes-en petit à petit.'}]},

{id:'udon',name:'Udon au poulet épicé',sub:'Sauce miso cacahuète',col:['#d9a25a','#a82a17'],
 warn:'Cuis le poulet haché du boucher le jour même ou le lendemain.',
 ing:{
  'Sauce miso cacahuète':['80 g de beurre de cacahuète','50 g de miso blanc','40 ml de vinaigre de riz','40 ml de sauce soja','2 c. à soupe de sucre','1 c. à café de MSG, si tu en as'],
  'Salade d’herbes':['1 concombre','20 g de coriandre','8 oignons verts'],
  'Poulet épicé':['800 g de poulet haché','2 gousses d’ail, ou 2 c. à café d’ail surgelé','2 c. à soupe de gochujang','2 c. à soupe de gochugaru','2 c. à soupe de sauce soja dark','2 c. à soupe de vinaigre de riz','2 c. à soupe de sucre','2 c. à soupe d’huile végétale'],
  'Nouilles':['400 g de nouilles udon'],
  'Matériel à sortir':['1 grande poêle','1 grande casserole avec couvercle, pour les nouilles','2 bols pour les sauces']},
 steps:[
 {t:'Sauce miso cacahuète',c:'5 min',f:0,q:[['80 g','beurre de cacahuète'],['50 g','miso blanc'],['40 ml','vinaigre de riz'],['40 ml','sauce soja'],['2'+CS,'sucre'],['1'+CC,'MSG, si tu en as'],['130 ml','eau']],d:['Fouette tout dans un bol','Ajoute l’eau petit à petit, jusqu’à une sauce lisse']},
 {t:'Salade d’herbes',c:'5 min',f:0,q:[['1','concombre'],['20 g','coriandre'],['8','oignons verts']],d:['Coupe le concombre en bâtonnets','Émince les oignons verts','Effeuille la coriandre et mélange']},
 {t:'Mets l’eau à chauffer',m:12,par:1,act:1,f:3,lid:AVEC,q:[['3 L','eau']],d:['Remplis la grande casserole, couvre et lance le minuteur','Passe à la suite pendant ce temps'],pl:'Sur ta plaque, 3 L mettent environ 12 min à bouillir.'},
 {t:'Sauce du poulet',c:'2 min',f:0,q:[['2'+CS,'gochujang'],['2'+CS,'gochugaru'],['2'+CS,'sauce soja dark'],['2'+CS,'vinaigre de riz'],['2'+CS,'sucre']],d:['Mélange tout dans un petit bol']},
 {t:'Dore le poulet',m:7,pl:'Préchauffe la poêle 3 min avant d’ajouter l’huile.',f:3,lid:SANS,q:[['2'+CS,'huile végétale'],['800 g','poulet haché']],d:['Chauffe l’huile dans une grande poêle','Laisse dorer 2 min sans toucher','Puis émiette-le à la cuillère'],tip:'Il ne doit plus rester de rose.'},
 {t:'Ail et sauce',m:3,pl:'Décale la poêle 30 s avant l’ail, sinon il brûle.',f:2,lid:SANS,q:[['2 gousses','ail haché (ou 2 c. à café surgelé)'],['Tout le bol','sauce du poulet']],d:['Ajoute l’ail et remue 1 min','Verse la sauce et laisse-la enrober le poulet 2 min']},
 {t:'Cuis les udon',m:3,pq:1,att:4,f:3,lid:SANS,q:[['400 g','nouilles udon']],d:['Plonge les udon dans l’eau qui bout','Règle le minuteur sur le temps du paquet','Égoutte-les bien']},
 {t:'Assemble',c:'2 min',f:0,q:[['Tout le bol','sauce miso cacahuète'],['400 g','udon égouttés']],d:['Mélange les udon avec la sauce cacahuète','Ajoute le poulet épicé dessus','Termine par la salade d’herbes']}]},

{id:'curry',name:'Curry de pois chiches',sub:'Végétarien, lait de coco et épinards',col:['#eda52f','#f7dfa6'],
 ing:{
  'Curry':['1 grande boîte de pois chiches (530 g)','400 ml de lait de coco','1 boîte de pulpe de tomate (400 g)','200 g d’épinards surgelés','1 oignon jaune','3 gousses d’ail, ou 3 c. à café d’ail surgelé','3 cm de gingembre frais','1 citron vert','2 c. à soupe d’huile végétale','Sel'],
  'Épices':['2 c. à soupe de curry en poudre','1 c. à café de curcuma','1 c. à café de cumin','1 c. à café de garam masala'],
  'Pour servir':['300 g de riz basmati','Coriandre'],
  'Matériel à sortir':['1 grande sauteuse ou casserole','1 casserole avec couvercle, pour le riz']},
 steps:[
 {t:'Prépare tout',c:'7 min',f:0,q:[['1','oignon jaune'],['3 gousses','ail (ou 3 c. à café surgelé)'],['3 cm','gingembre frais'],['1 boîte','pois chiches (530 g)']],d:['Émince l’oignon','Hache l’ail et râpe le gingembre','Rince et égoutte les pois chiches']},
 {t:'Oignon',m:5,pl:'Préchauffe 2 min avant de mettre l’huile.',f:2,lid:SANS,q:[['2'+CS,'huile végétale'],['1','oignon émincé']],d:['Fais revenir jusqu’à ce qu’il soit tendre']},
 {t:'Ail, gingembre, épices',m:1,f:2,lid:SANS,q:[['3 gousses','ail haché'],['3 cm','gingembre râpé'],['2'+CS,'curry en poudre'],['1'+CC,'curcuma'],['1'+CC,'cumin'],['1'+CC,'garam masala']],d:['Ajoute tout et remue sans arrêt'],tip:'Pas de garam masala ? Mets 1 c. à café de curry en plus.'},
 {t:'Laisse mijoter',m:15,stir:5,par:1,act:2,f:1,lid:SANS,q:[['400 g','pulpe de tomate'],['400 ml','lait de coco'],['530 g','pois chiches égouttés'],['1 pincée','sel']],d:['Verse la tomate, le coco et les pois chiches','Aux premières bulles, baisse le feu et lance le minuteur','Remue à chaque rappel, toutes les 5 min'],pl:'Baisse dès les premières bulles : le lait de coco ne doit pas bouillir fort.',tip:'Passe au riz pendant ce temps.'},
 {t:'Lance le riz',m:11,par:1,act:7,f:1,lid:AVEC,pl:'Porte à ébullition à 8 sur 9, puis baisse à 3. Décale la casserole 1 min, le temps que la plaque redescende.',q:[['300 g','riz basmati'],['450 ml','eau froide'],['1 pincée','sel']],d:['Rince le riz, puis mets-le avec l’eau et le sel dans une casserole','À ébullition, couvre, baisse le feu et lance le minuteur','À la sonnerie, éteins et laisse couvert jusqu’au service'],tip:'La chaleur qui reste dans la plaque finit de le cuire.'},
 {t:'Épinards',m:5,att:2,f:2,lid:SANS,q:[['200 g','épinards surgelés']],d:['Ajoute-les directement dans la sauce','Remue jusqu’à ce qu’ils soient décongelés et chauds']},
 {t:'Citron et service',c:'1 min',att:2,f:0,q:[['1','citron vert pressé'],['Quelques feuilles','coriandre']],d:['Ajoute le jus hors du feu, puis goûte le sel','Sers sur le riz avec la coriandre']}]},

{id:'orzotto',name:'Orzotto au chorizo',sub:'Risoni crémeux au parmesan',col:['#f0b54a','#b5301c'],
 ing:{'Orzotto':['400 g de risoni','150 g de chorizo','1 oignon jaune','1 poivron rouge','2 gousses d’ail, ou 2 c. à café d’ail surgelé','200 g d’épinards surgelés','2 cubes de bouillon de volaille','60 g de parmesan râpé','1 c. à café de paprika fumé','Poivre'],
  'Matériel à sortir':['1 grande sauteuse avec couvercle','1 casserole pour le bouillon','1 louche']},
 steps:[
 {t:'Prépare tout',c:'8 min',f:1,q:[['1 L','eau chaude'],['2 cubes','bouillon de volaille'],['150 g','chorizo'],['1','oignon jaune'],['1','poivron rouge']],d:['Dissous les cubes et garde le bouillon chaud à feu doux','Coupe le chorizo et le poivron en petits dés','Émince l’oignon']},
 {t:'Grille le chorizo',m:4,pl:'Démarre à froid : le chorizo rend mieux son huile pendant que la plaque chauffe.',f:2,lid:SANS,q:[['150 g','chorizo en dés'],['0','huile, il en rend assez']],d:['Fais griller à sec dans une grande sauteuse','Réserve le chorizo, garde l’huile rouge dans la sauteuse']},
 {t:'Oignon et poivron',m:5,f:2,lid:SANS,q:[['1','oignon émincé'],['1','poivron en dés']],d:['Fais revenir dans l’huile du chorizo']},
 {t:'Ail, paprika, risoni',m:2,f:2,lid:SANS,q:[['2 gousses','ail haché (ou 2 c. à café surgelé)'],['1'+CC,'paprika fumé'],['400 g','risoni']],d:['Ajoute l’ail et le paprika, remue 1 min','Ajoute les risoni et remue encore 1 min']},
 {t:'Moitié du bouillon',m:5,f:2,lid:SANS,q:[['500 ml','bouillon chaud']],d:['Verse une louche et remue','Remets une louche dès que c’est presque absorbé']},
 {t:'Épinards et bouillon',m:6,pl:'Éteins la plaque 1 min avant la fin.',f:2,lid:SANS,q:[['200 g','épinards surgelés'],['500 ml','bouillon chaud, le reste']],d:['Ajoute les épinards encore surgelés','Continue louche par louche en remuant','Goûte : crémeux, encore un peu ferme'],tip:'Tu n’auras peut-être pas besoin de tout le bouillon.'},
 {t:'Parmesan et repos',m:2,pl:'Retire la sauteuse de la plaque : même éteinte, elle chauffe encore.',f:0,lid:AVEC,q:[['60 g','parmesan râpé'],['La moitié','chorizo grillé'],['1 tour','poivre']],d:['Coupe le feu','Mélange tout, puis couvre']},
 {t:'Sers',c:'1 min',f:0,q:[['Le reste','chorizo grillé']],d:['Parsème-le sur les assiettes'],tip:'Trop épais ? Détends avec un fond de bouillon. Ne sale qu’après avoir goûté.'}]},

{id:'pesto',name:'Pâtes au pesto maison',sub:'Basilic, pignons et tomates cerises',col:['#7fae3c','#d8321f'],
 ing:{
  'Pesto':['60 g de basilic (3 bottes)','40 g de pignons de pin','60 g de parmesan râpé','1 gousse d’ail, ou 1 c. à café d’ail surgelé','120 ml d’huile d’olive','Sel'],
  'Pâtes':['500 g de pâtes','200 g de tomates cerises','1 grosse c. à soupe de gros sel'],
  'Matériel à sortir':['Blender ou mixeur','1 grande casserole avec couvercle','1 petite poêle']},
 steps:[
 {t:'Eau et tomates',m:18,par:1,act:4,f:3,lid:AVEC,q:[['4 L','eau'],['200 g','tomates cerises']],d:['Mets l’eau à chauffer à couvert et lance le minuteur','Coupe les tomates en deux'],pl:'Sur ta plaque, 4 L mettent environ 18 min à bouillir. Lance l’eau en premier.'},
 {t:'Grille les pignons',m:2,pl:'Préchauffe la poêle 2 min et sors les pignons dès qu’ils dorent : la poêle reste chaude.',f:2,lid:SANS,q:[['40 g','pignons de pin'],['0','huile, on grille à sec']],d:['Fais dorer dans une poêle','Remue sans arrêt, ça brûle vite']},
 {t:'Mixe le pesto',c:'3 min',f:0,ap:['Blender','Par petits coups'],q:[['60 g','basilic'],['40 g','pignons grillés'],['60 g','parmesan râpé'],['1 gousse','ail (ou 1 c. à café surgelé)'],['120 ml','huile d’olive'],['1 pincée','sel']],d:['Mixe par petits coups pour ne pas chauffer le basilic']},
 {t:'Cuis les pâtes',m:10,pq:1,att:3,f:3,lid:SANS,q:[['500 g','pâtes'],['1 grosse c. à soupe','gros sel']],d:['Sale l’eau qui bout, puis ajoute les pâtes','Règle le minuteur sur le temps du paquet','Garde 1 louche d’eau de cuisson','Égoutte']},
 {t:'Mélange et sers',c:'2 min',f:0,q:[['Tout','le pesto'],['2 à 4'+CS,'eau de cuisson'],['200 g','tomates cerises']],d:['Mélange hors du feu, sinon le basilic noircit','Ajoute l’eau de cuisson pour lier','Termine avec les tomates']}]}
];
