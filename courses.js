// Liste de courses : ce qu'il faut acheter pour chaque recette, hors placard (épices, huiles, riz, ail, oignons…).
// [rayon, produit, quantité, unité, précision]. Les mêmes produits de plusieurs recettes s'additionnent.
// Les rayons suivent l'ordre d'un passage en magasin.
window.RAYONS = ['Fruits et légumes','Boulangerie','Boucherie et volaille','Crèmerie, œufs et fromages','Frais et charcuterie','Épicerie','Épicerie du monde','Épicerie sucrée et petit-déjeuner','Boissons','Entretien','Surgelés'];
const FL = 'Fruits et légumes', BO = 'Boucherie et volaille', CR = 'Crèmerie, œufs et fromages', FR = 'Frais et charcuterie', EP = 'Épicerie', MO = 'Épicerie du monde', SU = 'Surgelés', BL = 'Boulangerie', SC = 'Épicerie sucrée et petit-déjeuner', BS = 'Boissons', EN = 'Entretien';
window.COURSES = {
 quesadillas:[[FL,'Poivron rouge',1],[FL,'Laitue',1],[FL,'Tomates cerises',250,'g'],[FL,'Avocats',2],[FL,'Oignon rouge',1],[FL,'Citron vert',1],[FL,'Coriandre',1,'bouquet'],
  [BO,'Bœuf haché',500,'g'],[CR,'Cheddar râpé',200,'g'],[CR,'Crème fraîche',20,'cl'],[EP,'Maïs en boîte',1,'boîte','285 g'],[MO,'Tortillas de blé',8,'','25 cm']],
 sorrentina:[[FL,'Basilic',1,'bouquet'],[CR,'Mozzarella',2,'boule'],[CR,'Parmesan râpé',50,'g'],[FR,'Gnocchis frais',1,'kg'],[EP,'Pulpe de tomate',2,'boîte','400 g']],
 teriyaki:[[FL,'Brocoli',2,'tête'],[FL,'Oignons verts',2],[BO,'Hauts de cuisse de poulet désossés',600,'g']],
 bobun:[[FL,'Citronnelle',2,'tige'],[FL,'Citron vert',1],[FL,'Laitue',0.5],[FL,'Carottes',2],[FL,'Concombre',0.5],[FL,'Pousses de haricot mungo',150,'g'],[FL,'Menthe',1,'bouquet'],[FL,'Coriandre',1,'bouquet'],
  [BO,'Rumsteak',500,'g'],[EP,'Cacahuètes grillées',60,'g'],[MO,'Vermicelles de riz',300,'g'],[SU,'Nems',8,'','si tu en veux']],
 padthai:[[FL,'Pousses de haricot mungo',200,'g'],[FL,'Oignons verts',4],[FL,'Citron vert',1],[FL,'Coriandre',1,'bouquet'],
  [BO,'Blancs de poulet',500,'g'],[CR,'Œufs',4],[EP,'Cacahuètes grillées',80,'g'],[MO,'Nouilles de riz plates',400,'g'],[MO,'Sauce pad thaï',1,'bouteille','143 ml, type Suzi Wan']],
 parmentier:[[FL,'Pommes de terre farineuses',1.2,'kg','Bintje ou Agria'],[BO,'Bœuf haché',600,'g'],[CR,'Beurre',80,'g'],[CR,'Lait',25,'cl'],[CR,'Gruyère râpé',60,'g']],
 chili:[[FL,'Poivron rouge',1],[FL,'Coriandre',1,'bouquet'],[BO,'Bœuf haché',700,'g'],[CR,'Crème fraîche',20,'cl'],[EP,'Pulpe de tomate',2,'boîte','400 g'],[EP,'Haricots rouges',1,'boîte']],
 bibimbap:[[FL,'Carottes',2],[FL,'Courgette',1],[FL,'Champignons',200,'g'],[FL,'Pousses de haricot mungo',180,'g'],[FL,'Oignons verts',4],
  [BO,'Rumsteak',480,'g'],[CR,'Œufs',4],[MO,'Kimchi',1,'pot','si tu en veux'],[SU,'Épinards',200,'g']],
 udon:[[FL,'Concombre',1],[FL,'Coriandre',1,'bouquet'],[FL,'Oignons verts',8],[BO,'Poulet haché',800,'g'],[SC,'Beurre de cacahuète',80,'g'],[MO,'Nouilles udon',400,'g']],
 curry:[[FL,'Gingembre frais',1,'morceau','3 cm'],[FL,'Citron vert',1],[FL,'Coriandre',1,'bouquet'],[EP,'Pois chiches',1,'boîte','530 g'],[EP,'Lait de coco',40,'cl'],[EP,'Pulpe de tomate',1,'boîte','400 g'],[SU,'Épinards',200,'g']],
 orzotto:[[FL,'Poivron rouge',1],[FR,'Chorizo',150,'g'],[CR,'Parmesan râpé',60,'g'],[EP,'Risoni',400,'g'],[SU,'Épinards',200,'g']],
 galette:[[CR,'Beurre',150,'g'],[CR,'Œufs',5],[FR,'Pâtes feuilletées rondes toutes prêtes',4,'','pur beurre'],[SC,'Poudre d’amande',125,'g'],[SC,'Poudre de noisette',125,'g'],[SC,'Fèves',2,'','ou 2 amandes entières'],[BS,'Rhum ambré',null,'','petite bouteille, si tu aimes']],
 pesto:[[FL,'Basilic',3,'bouquet'],[FL,'Tomates cerises',200,'g'],[CR,'Parmesan râpé',60,'g'],[EP,'Pignons de pin',40,'g'],[EP,'Pâtes',500,'g']]
};

// Produits en plus des recettes, pour une semaine donnée (clé : date de début de window.SEMAINE).
// [rayon, produit, quantité, unité, précision] ; sans quantité, la ligne n'en affiche pas.
window.EN_PLUS = {
 '2026-12-29':[[BL,'Pain'],[CR,'Lait sans lactose'],[CR,'Cancoillotte nature'],[CR,'Desserts',null,'','au choix'],
  [SC,'Flocons d’avoine'],[SC,'Graines de chia'],[SC,'Pépites de chocolat'],[SC,'Beurre de cacahuète'],[SC,'Céréales',null,'','type Kellogg’s'],
  [BS,'Celsius'],[BS,'Coca'],[EN,'Lessive'],[EN,'Assouplissant']]
};
