// Recettes de l'app « Mes recettes pas à pas ». Toutes pour 4 personnes.
// Une étape : t titre, m minuteur en minutes (ou c durée en texte), f feu de 0 (sans) à 3 (vif),
// lid couvercle, q [quantité, ingrédient], d gestes, tip conseil, stir rappel en minutes (sv : texte du rappel, sinon « Remue »).
// par 1 : l'étape tourne pendant les suivantes (act = minutes de travail avant de la lancer).
// att n : il faut attendre la fin de l'étape située n rangs plus haut. pq 1 : temps à vérifier sur le paquet.
// ap [appareil, réglage] remplace la force du feu (air fryer, four). pl : conseil pour la plaque vitrocéramique.
// Une recette : id (ne jamais le changer, il garde la note), cu rayon du classeur (Italien, Asiatique…), col couleurs,
// pour : remplace « Pour 4 personnes » quand la recette en fait plus ou moins.
// Matériel : plaque vitrocéramique, four classique, Ninja double bac 9 L, blender.
const SANS = 'Sans couvercle', AVEC = 'Avec couvercle', CS = ' c. à soupe', CC = ' c. à café';
window.MATERIEL = 'Plaque vitrocéramique, four classique, Ninja double bac 9 L et blender';
window.SEMAINE = {debut:'2026-12-29', ids:['quesadillas','sorrentina','teriyaki','bobun','padthai','parmentier','galette']};
window.RECIPES = [
{id:'quesadillas',cu:'Mexicain',name:'Quesadillas au bœuf',sub:'Guacamole et salade de maïs',col:['#e8a33d','#8a3a12'],
 warn:'Regarde la date du bœuf haché. Dépassée et pas congelée à temps : on le jette.',
 ing:{
  'Farce':['500 g de bœuf haché','1 oignon jaune','1 poivron rouge','1 boîte de maïs (285 g), la moitié pour la farce','1 c. à soupe de concentré de tomate','1 c. à soupe d’huile d’olive','Sel et poivre'],
  'Épices':['2 c. à café de cumin','2 c. à café de paprika fumé','1 c. à café d’origan','½ c. à café de piment en poudre, si tu aimes'],
  'Quesadillas':['8 tortillas de blé (25 cm)','200 g de cheddar râpé'],
  'Guacamole':['2 avocats bien mûrs','½ oignon rouge','6 tomates cerises','½ citron vert','½ c. à café de cumin','1 pincée de piment en poudre, si tu aimes','Sel et poivre','Coriandre'],
  'Salade':['1 laitue','Le reste des 250 g de tomates cerises','L’autre moitié du maïs','½ citron vert','3 c. à soupe d’huile d’olive'],
  'Pour servir':['Crème fraîche'],
  'Matériel à sortir':['1 grande poêle','1 saladier pour la farce, 1 grand saladier pour la salade','1 bol et 1 fourchette pour le guacamole','1 plaque du four, pour garder au chaud']},
 steps:[
 {t:'Prépare tout',c:'10 min',f:0,q:[['1','oignon jaune'],['1','poivron rouge'],['1 boîte','maïs']],d:['Émince l’oignon','Coupe le poivron en petits dés','Égoutte le maïs','Allume le four à 90 °C : il gardera les quesadillas au chaud']},
 {t:'Oignon et poivron',m:5,pl:'Préchauffe la poêle 2 min avant de mettre l’huile.',f:2,lid:SANS,q:[['1'+CS,'huile d’olive'],['1','oignon émincé'],['1','poivron en dés']],d:['Chauffe l’huile dans la poêle','Ajoute l’oignon et le poivron','Remue jusqu’à ce qu’ils soient tendres']},
 {t:'Dore le bœuf',m:6,pl:'Monte la plaque dès maintenant : elle met 1 à 2 min à devenir vive.',f:3,lid:SANS,q:[['500 g','bœuf haché']],d:['Laisse dorer 2 min sans toucher','Puis émiette-le à la cuillère pendant 4 min'],tip:'Il ne doit plus rester de rose.'},
 {t:'Épices et maïs',m:2,f:2,lid:SANS,pl:'Éteins la plaque à la fin : tu vas réutiliser la même poêle.',q:[['2'+CC,'cumin'],['2'+CC,'paprika fumé'],['1'+CC,'origan'],['½'+CC,'piment en poudre, si tu aimes'],['1'+CS,'concentré de tomate'],['La moitié','du maïs'],['1 pincée','sel et poivre']],d:['Ajoute tout et mélange 2 min','Verse la farce dans un saladier','Essuie la poêle avec du papier absorbant']},
 {t:'Garnis les tortillas',c:'6 min',f:0,q:[['8','tortillas de blé'],['200 g','cheddar râpé'],['Toute','la farce']],d:['Sur une moitié de chaque tortilla : un peu de fromage, de la farce, puis encore du fromage','Replie et appuie bien'],tip:'Le fromage dessous et dessus colle les deux faces.'},
 {t:'Cuis les quesadillas',m:24,stir:3,sv:'Retourne ou change de tournée !',par:1,act:1,f:2,lid:SANS,pl:'Préchauffe la poêle à sec 2 min à 6 sur 9. Si elles noircissent, baisse à 5.',q:[['2 à la fois','quesadillas, sans huile'],['4','tournées de 6 min']],d:['Pose 2 quesadillas, le côté arrondi vers le bord','À chaque rappel, toutes les 3 min : la 1re fois retourne-les, la 2e fois mets-les au four et pose les 2 suivantes','Garde-les au four jusqu’au service'],tip:'Fais le guacamole et la salade entre deux rappels.'},
 {t:'Fais le guacamole',c:'8 min',f:0,q:[['2','avocats bien mûrs'],['½','oignon rouge'],['6','tomates cerises'],['½','citron vert, le jus'],['½'+CC,'cumin'],['1 pincée','piment en poudre, si tu aimes'],['1 pincée','sel et poivre'],['Quelques feuilles','coriandre']],d:['Hache l’oignon très fin et coupe les tomates en petits dés','Écrase les avocats à la fourchette avec le jus du citron vert','Ajoute le cumin, le piment, le sel et le poivre, puis l’oignon, les tomates et la coriandre','Mélange, goûte et rajoute du sel ou du citron si besoin'],tip:'Retire le jus et les graines des tomates : le guacamole reste bien épais.'},
 {t:'Fais la salade',c:'8 min',f:0,q:[['1','laitue'],['Le reste','des tomates cerises'],['L’autre moitié','du maïs'],['½','citron vert, le jus'],['3'+CS,'huile d’olive'],['1 pincée','sel']],d:['Lave et essore la salade','Coupe les tomates en deux','Mélange le jus du citron vert, l’huile et le sel au fond du saladier','Ajoute tout et mélange au dernier moment']},
 {t:'Sers',c:'2 min',att:3,f:0,q:[['1'+CS,'crème fraîche par assiette'],['Quelques feuilles','coriandre']],d:['Coupe chaque quesadilla en 3 triangles','Sers avec le guacamole, la salade, la crème et la coriandre']}]},

{id:'sorrentina',cu:'Italien',name:'Gnocchi alla sorrentina',sub:'Gratinés au four, tomate et mozzarella',col:['#d9361f','#f4efe2'],
 ing:{
  'Sauce':['2 boîtes de pulpe de tomate (800 g)','2 gousses d’ail, ou 2 c. à café d’ail surgelé','3 c. à soupe d’huile d’olive','1 c. à café de sucre','1 c. à café d’origan','Sel et poivre'],
  'Gnocchis':['1 kg de gnocchis frais (2 paquets)','250 g de mozzarella (2 boules)','50 g de parmesan râpé','Basilic frais'],
  'Matériel à sortir':['1 grande sauteuse ou casserole','1 grand plat à gratin']},
 steps:[
 {t:'Allume le four',m:15,par:1,act:1,f:0,ap:['Four','220 °C'],q:[['220 °C','four, chaleur normale']],d:['Allume le four et lance le minuteur','Pendant qu’il chauffe, fais la sauce']},
 {t:'Prépare tout',c:'5 min',f:0,q:[['250 g','mozzarella'],['2 gousses','ail']],d:['Égoutte la mozzarella et coupe-la en dés','Hache l’ail','Sors le plat à gratin']},
 {t:'Ail',m:1,f:2,lid:SANS,pl:'Préchauffe la sauteuse 2 min avant de mettre l’huile.',q:[['3'+CS,'huile d’olive'],['2 gousses','ail haché (ou 2 c. à café surgelé)']],d:['Chauffe l’huile, ajoute l’ail','Remue : il doit sentir bon sans dorer']},
 {t:'Sauce tomate',m:12,stir:4,f:1,lid:SANS,pl:'Porte à frémissement à 6 sur 9, puis baisse à 3.',q:[['2 boîtes','pulpe de tomate (800 g)'],['1'+CC,'sucre'],['1'+CC,'origan'],['1 pincée','sel et poivre']],d:['Verse la tomate, le sucre, l’origan, le sel et le poivre','Laisse mijoter en remuant de temps en temps']},
 {t:'Gnocchis dans la sauce',m:4,f:2,lid:SANS,q:[['1 kg','gnocchis frais'],['150 ml','eau']],d:['Verse les gnocchis et l’eau dans la sauce','Mélange doucement jusqu’à ce qu’ils soient tendres'],tip:'Pas besoin de les cuire à l’eau avant.'},
 {t:'Gratine au four',m:12,att:5,f:0,ap:['Four','220 °C, grill les 2 dernières min'],q:[['Tous','les gnocchis en sauce'],['250 g','mozzarella en dés'],['50 g','parmesan râpé']],d:['Verse les gnocchis dans le plat','Répartis la mozzarella et le parmesan dessus','Enfourne, et passe en grill à la fin si tu veux plus doré'],tip:'Surveille pendant le grill : ça brûle en 1 min.'},
 {t:'Sers',c:'2 min',f:0,q:[['Quelques feuilles','basilic']],d:['Laisse reposer 2 min, c’est brûlant','Ajoute le basilic et sers'],tip:'Une salade verte à côté, et c’est complet.'}]},

{id:'teriyaki',cu:'Asiatique',name:'Poulet teriyaki',sub:'Riz et brocolis rôtis',col:['#7a3b16','#5d8c2f'],
 warn:'Regarde la date du poulet. Dépassée et pas congelé à temps : on le jette.',
 ing:{
  'Poulet':['600 g de hauts de cuisse de poulet désossés','1 c. à soupe d’huile végétale'],
  'Sauce teriyaki':['6 c. à soupe de sauce soja','3 c. à soupe de mirin','2 c. à soupe de sucre','1 c. à café de fécule de maïs (Maïzena)','1 gousse d’ail, ou 1 c. à café d’ail surgelé'],
  'Riz et légumes':['300 g de riz thaï','2 têtes de brocoli (700 g)','2 c. à soupe d’huile végétale','Sel'],
  'Pour servir':['1 c. à soupe de graines de sésame','2 oignons verts'],
  'Matériel à sortir':['Air fryer, les 2 bacs','1 grande poêle','1 casserole avec couvercle, pour le riz']},
 steps:[
 {t:'Lance le riz',m:12,par:1,act:7,f:1,lid:AVEC,pl:'Porte à ébullition à 8 sur 9, puis baisse à 3. Décale la casserole 1 min, le temps que la plaque redescende.',q:[['300 g','riz thaï'],['450 ml','eau froide'],['1 pincée','sel']],d:['Rince le riz, puis mets-le avec l’eau et le sel dans une casserole','À ébullition, couvre, baisse le feu et lance le minuteur','À la sonnerie, éteins et laisse couvert jusqu’au service'],tip:'La chaleur qui reste dans la plaque finit de le cuire.'},
 {t:'Coupe et prépare la sauce',c:'8 min',f:0,q:[['600 g','poulet'],['2 têtes','brocoli'],['6'+CS,'sauce soja'],['3'+CS,'mirin'],['2'+CS,'sucre'],['1'+CC,'fécule de maïs'],['1 gousse','ail haché']],d:['Coupe le poulet en morceaux de 3 cm','Détaille les brocolis en petits bouquets','Mélange la sauce soja, le mirin, le sucre, la fécule et l’ail dans un bol'],tip:'Pas de mirin ? Mets 2 c. à soupe de vinaigre de riz et 1 c. à soupe de sucre en plus.'},
 {t:'Brocolis à l’air fryer',m:10,stir:5,sv:'Secoue les bacs !',par:1,act:2,f:0,ap:['Air fryer','200 °C, mode Air Fry'],q:[['2 bacs','brocolis répartis'],['2'+CS,'huile végétale'],['1 pincée','sel']],d:['Mélange les brocolis avec l’huile et le sel','Répartis-les dans les 2 bacs et lance-les à 200 °C pour 10 min','Au rappel, à 5 min, secoue les bacs'],tip:'Les pointes doivent griller un peu, c’est le meilleur.'},
 {t:'Dore le poulet',m:8,f:3,lid:SANS,pl:'Préchauffe la poêle 3 min à 8 sur 9.',q:[['1'+CS,'huile végétale'],['600 g','poulet en morceaux']],d:['Étale le poulet et laisse dorer 3 min sans toucher','Retourne et cuis encore 5 min'],tip:'Coupe le plus gros morceau : plus de rose au centre.'},
 {t:'Laque à la sauce',m:2,f:2,lid:SANS,pl:'Baisse à 6 : le sucre de la sauce brûle vite.',q:[['Toute','la sauce teriyaki']],d:['Remue la sauce, la fécule tombe au fond','Verse-la sur le poulet','Remue jusqu’à ce qu’elle épaississe et brille']},
 {t:'Sers',c:'2 min',att:5,f:0,q:[['1'+CS,'graines de sésame'],['2','oignons verts émincés']],d:['Riz, poulet et brocolis dans chaque assiette','Termine avec le sésame et les oignons verts']}]},

{id:'bobun',cu:'Asiatique',name:'Bo bun au bœuf citronnelle',sub:'Vermicelles, crudités et nems',col:['#f1e6c8','#6a8f2e'],
 warn:'Regarde la date du bœuf. Dépassée et pas congelé à temps : on le jette.',
 ing:{
  'Bœuf mariné':['500 g de rumsteak','2 tiges de citronnelle, ou 2 c. à café de citronnelle surgelée','2 c. à soupe de nuoc-mâm','1 c. à soupe de sucre','2 gousses d’ail, ou 2 c. à café d’ail surgelé','2 c. à soupe d’huile végétale'],
  'Sauce':['4 c. à soupe de nuoc-mâm','4 c. à soupe de sucre','8 c. à soupe d’eau tiède','1 citron vert','1 gousse d’ail, ou 1 c. à café d’ail surgelé'],
  'Bols':['300 g de vermicelles de riz','½ laitue','2 carottes','½ concombre','150 g de pousses de haricot mungo','1 bouquet de menthe','1 bouquet de coriandre','60 g de cacahuètes grillées','8 nems surgelés, si tu en veux'],
  'Matériel à sortir':['1 grande casserole avec couvercle','1 grande poêle','1 passoire','Air fryer, pour les nems','4 grands bols']},
 steps:[
 {t:'Marine le bœuf',m:20,par:1,act:6,f:0,lid:'Au frigo',q:[['500 g','rumsteak'],['2 tiges','citronnelle (ou 2 c. à café surgelée)'],['2'+CS,'nuoc-mâm'],['1'+CS,'sucre'],['2 gousses','ail haché'],['1'+CS,'huile végétale']],d:['Émince le bœuf très finement','Enlève les feuilles dures de la citronnelle et hache finement la partie blanche','Mélange tout, mets au frigo et lance le minuteur'],tip:'Passe à la suite pendant ce temps.'},
 {t:'Mets l’eau à chauffer',m:9,par:1,act:1,f:3,lid:AVEC,pl:'Sur ta plaque, 2 L mettent environ 9 min à bouillir.',q:[['2 L','eau']],d:['Mets l’eau à chauffer à couvert et lance le minuteur']},
 {t:'Prépare la sauce',c:'3 min',f:0,q:[['4'+CS,'nuoc-mâm'],['4'+CS,'sucre'],['8'+CS,'eau tiède'],['1','citron vert, le jus'],['1 gousse','ail haché']],d:['Fais fondre le sucre dans l’eau tiède','Ajoute le reste et goûte'],tip:'Elle doit être à la fois salée, sucrée et acide.'},
 {t:'Prépare les crudités',c:'10 min',f:0,q:[['½','laitue'],['2','carottes'],['½','concombre'],['150 g','pousses de mungo'],['1 bouquet','menthe'],['1 bouquet','coriandre'],['60 g','cacahuètes']],d:['Émince la laitue','Épluche les carottes et râpe-les','Coupe le concombre en bâtonnets','Rince les pousses, effeuille les herbes, concasse les cacahuètes']},
 {t:'Nems à l’air fryer',m:12,stir:6,sv:'Retourne les nems !',par:1,act:1,f:0,ap:['Air fryer','200 °C, mode Air Fry'],q:[['4 par bac','nems surgelés']],d:['Pose les nems sans les superposer','Lance les 2 bacs à 200 °C pour 12 min','Au rappel, à 6 min, retourne-les'],tip:'Pas de nems ? Passe cette étape.'},
 {t:'Cuis les vermicelles',m:4,pq:1,att:4,f:2,lid:SANS,q:[['300 g','vermicelles de riz']],d:['Plonge les vermicelles dans l’eau qui bout','Règle le minuteur sur le temps du paquet','Égoutte et rince à l’eau froide']},
 {t:'Saisis le bœuf',m:5,att:6,pl:'Préchauffe la poêle 3 min à 8 sur 9, sinon le bœuf rend son eau.',f:3,lid:SANS,q:[['1'+CS,'huile végétale'],['500 g','bœuf mariné']],d:['Cuis la première moitié 2 à 3 min','Réserve, puis cuis la seconde moitié'],tip:'En deux fois, il grille au lieu de bouillir.'},
 {t:'Monte les bols',c:'3 min',att:3,f:0,q:[['Tout','vermicelles, crudités, bœuf, nems'],['2 à 3'+CS,'sauce par bol']],d:['Crudités au fond, vermicelles par-dessus','Ajoute le bœuf et les nems coupés en deux','Cacahuètes et herbes dessus, la sauce, puis mélange']}]},

{id:'padthai',cu:'Asiatique',name:'Pad thaï au poulet',sub:'Nouilles de riz, cacahuètes et citron vert',col:['#e9b062','#c8452a'],
 warn:'Regarde la date du poulet. Dépassée et pas congelé à temps : on le jette.',
 ing:{
  'Poulet et garniture':['500 g de blancs de poulet','4 œufs','200 g de pousses de haricot mungo','4 oignons verts','2 gousses d’ail, ou 2 c. à café d’ail surgelé','3 c. à soupe d’huile végétale'],
  'Sauce':['1 bouteille de sauce pad thaï toute prête (143 ml)','½ c. à café de piment en poudre, si tu aimes'],
  'Nouilles':['400 g de nouilles de riz plates'],
  'Pour servir':['80 g de cacahuètes grillées','1 citron vert','Coriandre'],
  'Matériel à sortir':['1 très grande poêle ou un wok','1 grande casserole avec couvercle','1 passoire','2 spatules']},
 steps:[
 {t:'Mets l’eau à chauffer',m:9,par:1,act:1,f:3,lid:AVEC,pl:'Sur ta plaque, 2 L mettent environ 9 min à bouillir.',q:[['2 L','eau']],d:['Mets l’eau à chauffer à couvert et lance le minuteur']},
 {t:'Prépare tout',c:'10 min',f:0,q:[['500 g','blancs de poulet'],['2 gousses','ail'],['4','oignons verts'],['200 g','pousses de mungo'],['80 g','cacahuètes'],['1','citron vert']],d:['Coupe le poulet en fines lanières','Hache l’ail','Coupe les oignons verts en tronçons de 3 cm','Rince les pousses, concasse les cacahuètes, coupe le citron en quartiers']},
 {t:'Cuis les nouilles',m:4,pq:1,att:2,f:2,lid:SANS,q:[['400 g','nouilles de riz plates'],['1'+CS,'huile végétale']],d:['Plonge les nouilles dans l’eau qui bout','Règle le minuteur sur le temps du paquet, moins 1 min','Égoutte, rince à l’eau froide et mélange avec l’huile'],tip:'Garde-les un peu fermes : elles finissent de cuire dans la poêle.'},
 {t:'Saisis le poulet',m:6,f:3,lid:SANS,pl:'Préchauffe la poêle 3 min à 8 sur 9.',q:[['2'+CS,'huile végétale'],['500 g','poulet en lanières'],['2 gousses','ail haché']],d:['Étale le poulet et laisse dorer 2 min sans toucher','Remue et cuis encore 3 min','Ajoute l’ail pour la dernière minute'],tip:'Plus de rose au centre.'},
 {t:'Œufs brouillés',m:2,f:2,lid:SANS,pl:'Baisse à 6 : les œufs attachent vite.',q:[['4','œufs']],d:['Pousse le poulet sur un côté','Casse les œufs de l’autre côté et brouille-les','Mélange avec le poulet quand ils sont pris']},
 {t:'Nouilles et sauce',m:3,f:2,lid:SANS,q:[['Toutes','les nouilles'],['1 bouteille','sauce pad thaï (143 ml)'],['½'+CC,'piment en poudre, si tu aimes']],d:['Ajoute les nouilles, puis verse toute la sauce et le piment','Mélange avec deux spatules jusqu’à ce que la sauce soit absorbée','Goûte et ajoute un filet de citron vert si besoin'],tip:'Pas assez de sauce ? Complète avec 1 c. à soupe de nuoc-mâm, 1 de sucre et 1 de sauce soja.'},
 {t:'Pousses et oignons verts',m:1,f:2,lid:SANS,pl:'Éteins la plaque à la fin.',q:[['200 g','pousses de mungo'],['4','oignons verts']],d:['Ajoute-les et mélange 1 min : ils doivent rester croquants']},
 {t:'Sers',c:'2 min',f:0,q:[['80 g','cacahuètes concassées'],['1','citron vert en quartiers'],['Quelques feuilles','coriandre']],d:['Sers dans les assiettes','Parsème de cacahuètes et de coriandre','Un quartier de citron vert à presser par assiette']}]},

{id:'parmentier',cu:'Français',name:'Hachis parmentier',sub:'Purée maison gratinée',col:['#f2d58a','#8a4a1c'],
 warn:'Regarde la date du bœuf haché. Dépassée et pas congelée à temps : on le jette.',
 ing:{
  'Viande':['600 g de bœuf haché','2 oignons jaunes','2 gousses d’ail, ou 2 c. à café d’ail surgelé','2 c. à soupe de concentré de tomate','½ cube de bouillon de bœuf','1 c. à café d’origan','1 c. à soupe d’huile d’olive','Sel et poivre'],
  'Purée':['1,2 kg de pommes de terre farineuses (Bintje, Agria)','60 g de beurre, et un peu pour le dessus','250 ml de lait','1 pincée de muscade, si tu en as','1 c. à soupe de gros sel'],
  'Gratin':['60 g de gruyère râpé'],
  'Matériel à sortir':['1 grande casserole avec couvercle','1 grande poêle','1 presse-purée ou un écrase-purée','1 grand plat à gratin']},
 steps:[
 {t:'Prépare tout',c:'15 min',f:0,q:[['1,2 kg','pommes de terre'],['3 L','eau froide'],['1'+CS,'gros sel'],['2','oignons jaunes'],['2 gousses','ail']],d:['Épluche les pommes de terre et coupe-les en gros morceaux égaux','Mets-les dans la casserole avec l’eau froide et le gros sel','Émince les oignons, hache l’ail']},
 {t:'Cuis les pommes de terre',m:30,par:1,act:1,f:2,lid:AVEC,pl:'Porte à ébullition à 8 sur 9 (environ 12 min), puis baisse à 6 et entrouvre le couvercle.',q:[['1 casserole','pommes de terre dans l’eau froide salée']],d:['Lance le feu et le minuteur','Elles sont cuites quand un couteau rentre sans forcer']},
 {t:'Oignons',m:6,f:2,lid:SANS,pl:'Préchauffe la poêle 2 min avant de mettre l’huile.',q:[['1'+CS,'huile d’olive'],['2','oignons émincés'],['2 gousses','ail haché']],d:['Fais fondre les oignons en remuant','Ajoute l’ail pour la dernière minute']},
 {t:'Dore le bœuf',m:6,pl:'Monte la plaque dès maintenant : elle met 1 à 2 min à devenir vive.',f:3,lid:SANS,q:[['600 g','bœuf haché']],d:['Laisse dorer 2 min sans toucher','Puis émiette-le à la cuillère pendant 4 min'],tip:'Il ne doit plus rester de rose.'},
 {t:'Allume le four',m:15,par:1,act:1,f:0,ap:['Four','200 °C'],q:[['200 °C','four, chaleur normale']],d:['Allume le four et lance le minuteur']},
 {t:'Mijote la viande',m:8,f:1,lid:SANS,pl:'Éteins la plaque 2 min avant la fin, elle continue de chauffer.',q:[['2'+CS,'concentré de tomate'],['½ cube','bouillon de bœuf dans 150 ml d’eau chaude'],['1'+CC,'origan'],['1 pincée','sel et poivre']],d:['Ajoute tout et mélange','Laisse réduire jusqu’à ce qu’il ne reste presque plus de liquide']},
 {t:'Fais la purée',c:'8 min',att:5,f:0,q:[['Toutes','les pommes de terre, égouttées'],['60 g','beurre'],['250 ml','lait chaud'],['1 pincée','muscade, si tu en as']],d:['Égoutte les pommes de terre','Écrase-les au presse-purée','Ajoute le beurre, puis le lait petit à petit','Goûte et sale'],tip:'Pas de blender : la purée deviendrait collante.'},
 {t:'Monte et enfourne',m:20,att:3,f:0,ap:['Four','200 °C, grill les 3 dernières min'],q:[['Toute','la viande'],['Toute','la purée'],['60 g','gruyère râpé'],['Quelques noisettes','beurre']],d:['Étale la viande au fond du plat','Couvre de purée et lisse à la fourchette','Parsème de gruyère et de petits morceaux de beurre','Enfourne, et passe en grill à la fin pour dorer']},
 {t:'Sers',c:'5 min',f:0,q:[['1','salade verte, si tu veux']],d:['Laisse reposer 5 min avant de servir'],tip:'Les restes : au frigo dans les 2 h, à manger sous 3 jours, ou au congélateur.'}]},

{id:'galette',cu:'Français',name:'Galettes frangipane amande et noisette',pour:'Pour 2 galettes de 6 à 8 parts',sub:'Une à l’amande, une à la noisette',col:['#e8b45a','#f6e2b0'],
 warn:'Sors le beurre du frigo 1 h avant : il doit être bien mou. Les pâtes, elles, restent au frigo jusqu’au dernier moment.',
 ing:{
  'Base, pour les deux':['150 g de beurre mou','200 g de sucre','4 œufs'],
  'Frangipane à l’amande':['125 g de poudre d’amande','1 c. à soupe de rhum ambré, si tu aimes'],
  'Frangipane à la noisette':['125 g de poudre de noisette'],
  'Galettes':['4 pâtes feuilletées rondes toutes prêtes, pur beurre (rayon frais)','2 fèves, ou 2 amandes entières'],
  'Dorure et sirop':['1 jaune d’œuf','1 c. à soupe de lait','2 c. à soupe de sucre et 2 c. à soupe d’eau, pour le sirop'],
  'Matériel à sortir':['2 plaques du four et du papier cuisson','1 saladier et un fouet, ou un batteur','1 pinceau','1 couteau']},
 steps:[
 {t:'Fais la base',c:'8 min',f:0,q:[['150 g','beurre mou'],['200 g','sucre'],['4','œufs']],d:['Fouette le beurre et le sucre jusqu’à ce que ce soit crémeux','Ajoute les œufs un par un en fouettant'],tip:'C’est la base des deux galettes.'},
 {t:'Deux goûts',c:'4 min',f:0,q:[['125 g','poudre d’amande'],['1'+CS,'rhum, si tu aimes'],['125 g','poudre de noisette']],d:['Partage la base dans 2 bols','Dans le 1er, ajoute la poudre d’amande et le rhum : c’est la frangipane à l’amande','Dans le 2e, ajoute la poudre de noisette : c’est la frangipane à la noisette'],tip:'Mets les 2 bols au frigo pendant que le four chauffe : elles s’étalent mieux bien froides.'},
 {t:'Allume le four',m:15,par:1,act:1,f:0,ap:['Four','200 °C'],q:[['200 °C','four, chaleur normale']],d:['Allume le four et lance le minuteur','Pendant ce temps, monte les galettes']},
 {t:'Monte les galettes',c:'10 min',f:0,q:[['4','pâtes feuilletées toutes prêtes'],['1 bol','frangipane à l’amande'],['1 bol','frangipane à la noisette'],['2','fèves']],d:['Déroule 2 pâtes, chacune sur une plaque avec son papier cuisson','Étale la frangipane à l’amande sur l’une, celle à la noisette sur l’autre, en laissant 3 cm de bord','Pose la fève près du bord, pas au centre : le couteau la trouverait','Mouille le bord avec un peu d’eau, couvre avec une 2e pâte et appuie tout le tour pour souder']},
 {t:'Dore et décore',c:'5 min',f:0,q:[['1','jaune d’œuf'],['1'+CS,'lait']],d:['Mélange le jaune et le lait','Dore le dessus au pinceau, sans couler sur les bords : ils ne gonfleraient pas','Dessine des arcs avec le dos du couteau, sans percer la pâte','Fais 5 petits trous au centre pour laisser sortir la vapeur','Dessine un autre motif sur celle à la noisette, par exemple des carreaux, pour les reconnaître'],tip:'Si tu as le temps, 15 min au frigo avant de cuire : elles gonflent mieux.'},
 {t:'Cuis les galettes',m:35,stir:10,sv:'Rappel four !',att:3,f:0,ap:['Four','200 °C, puis 180 °C'],q:[['2 plaques','galettes, sur 2 niveaux']],d:['Enfourne les 2 plaques et lance le minuteur','1er rappel, à 10 min : baisse le four à 180 °C','2e rappel, à 20 min : inverse les 2 plaques, haut et bas','3e rappel, à 30 min : elles doivent être bien dorées, sinon laisse jusqu’à la fin'],tip:'Ton four n’a pas de chaleur tournante : inverser les plaques évite une galette pâle et une brûlée.'},
 {t:'Sirop et service',c:'5 min',f:0,q:[['2'+CS,'sucre'],['2'+CS,'eau']],d:['Fais fondre le sucre dans l’eau, 30 s au micro-ondes','À la sortie du four, passe le sirop au pinceau : ça les fait briller','Laisse tiédir 20 min avant de couper'],tip:'Elles se gardent 2 jours sous un torchon. Réchauffe 10 min à 150 °C avant de servir.'}]},

{id:'chili',cu:'Mexicain',name:'Chili con carne',sub:'Riz basmati et crème fraîche',col:['#e0492b','#7a1410'],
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

{id:'bibimbap',cu:'Asiatique',name:'Bibimbap au bœuf',sub:'Légumes à l’air fryer',col:['#f6ead2','#c4471f'],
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
 {t:'Légumes à l’air fryer',m:12,stir:6,sv:'Secoue les bacs !',par:1,act:3,f:0,ap:['Air fryer','190 °C, mode Air Fry'],q:[['Bac 1','2 carottes en bâtonnets, 1 c. à soupe d’huile, 1 pincée de sel'],['Bac 2','1 courgette et 200 g de champignons, 1 c. à soupe d’huile, 1 pincée de sel']],d:['Mélange les légumes avec l’huile et le sel','Étale-les dans les bacs et lance les deux à 190 °C pour 12 min','Au rappel, à 6 min, secoue les deux bacs'],tip:'Passe à la suite : les deux bacs cuisent tout seuls. Courgette déjà dorée à 10 min ? Sors le bac 2.'},
 {t:'Épinards et mungo',m:5,pl:'Préchauffe la poêle 2 min.',f:2,lid:SANS,q:[['200 g','épinards surgelés'],['180 g','pousses de mungo'],['1 pincée','sel']],d:['Cuis les épinards 3 min','Ajoute les pousses pour les 2 dernières minutes','Presse pour enlever l’eau, puis réserve']},
 {t:'Saisis le bœuf',m:6,att:6,pl:'Préchauffe la poêle 3 min à 8 sur 9, sinon le bœuf rend son eau.',f:3,lid:SANS,q:[['1'+CS,'huile végétale'],['480 g','bœuf mariné']],d:['Cuis la première moitié 3 min','Réserve, puis cuis la seconde moitié 3 min'],tip:'En deux fois, il grille au lieu de bouillir.'},
 {t:'Œufs au plat',m:3,pl:'Décale la poêle 1 min avant de casser les œufs : la plaque est encore très chaude.',f:2,lid:SANS,q:[['1'+CS,'huile végétale'],['4','œufs']],d:['Casse les œufs dans la poêle','Arrête quand le blanc est pris']},
 {t:'Monte les bols',c:'3 min',att:4,f:0,q:[['2'+CS,'graines de sésame'],['4','oignons verts émincés'],['1'+CS,'sauce par bol, pour commencer']],d:['Riz au fond, légumes et bœuf en petits tas','L’œuf au centre, sésame et oignons verts dessus','Ajoute la sauce et mélange tout avant de manger'],tip:'La sauce pique : ajoutes-en petit à petit.'}]},

{id:'udon',cu:'Asiatique',name:'Udon au poulet épicé',sub:'Sauce miso cacahuète',col:['#d9a25a','#a82a17'],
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

{id:'curry',cu:'Indien',name:'Curry de pois chiches',sub:'Végétarien, lait de coco et épinards',col:['#eda52f','#f7dfa6'],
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

{id:'orzotto',cu:'Italien',name:'Orzotto au chorizo',sub:'Risoni crémeux au parmesan',col:['#f0b54a','#b5301c'],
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

{id:'pesto',cu:'Italien',name:'Pâtes au pesto maison',sub:'Basilic, pignons et tomates cerises',col:['#7fae3c','#d8321f'],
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
