window.C3DATA = {
 "lessons": [
  {
   "id": "chaine",
   "title": "Relier les budgets au plan de ventes",
   "objectif": "O4",
   "slides": "63–74",
   "mission": "Vous préparez le dossier de Meridian pour la réunion de direction. À partir de quatre extraits du budget 2027, indiquez quels services doivent transmettre leurs chiffres avant que la trésorière puisse travailler.",
   "why": "Si les achats raisonnent sur 4 000 ventes alors que l’atelier doit accroître ses stocks, la direction sous-estime les ressources à commander. Un budget directeur fait circuler la même hypothèse d’une équipe à la suivante.",
   "terms": "Un budget est une prévision chiffrée pour une période. Les budgets opérationnels décrivent l’activité et ses charges. Les budgets financiers traitent de la trésorerie, des investissements et du financement.\n\nSi le siège impose l’objectif, la démarche est descendante. Si l’atelier propose une prévision puis la négocie, elle est participative. Une reconduction ajustée du budget précédent est incrémentale. En base zéro, chaque ligne doit être justifiée à nouveau. La démarche choisie détermine qui fixe les hypothèses initiales et le niveau d’engagement des équipes.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Correspondances entre pièces du premier trimestre (T1)",
    "headers": [
     "Pièce reçue",
     "Information du T1",
     "Pièce qui en a besoin"
    ],
    "rows": [
     [
      "Prévision commerciale",
      "4 000 sacs à vendre",
      "Production et marketing"
     ],
     [
      "Politique de stock de sacs",
      "800 au départ, 1 200 souhaités à la fin",
      "Production"
     ],
     [
      "Fiche technique de l’atelier",
      "2 m de tissu et 0,5 h par sac fabriqué",
      "Achats et RH"
     ],
     [
      "Conditions de paiement",
      "Dates prévues des règlements",
      "Trésorerie"
     ]
    ],
    "focus": [
     2,
     1
    ]
   },
   "locate": "Démarrez sur la ligne « Fiche technique ». La colonne du milieu indique les ressources pour un sac fabriqué. Il faut donc connaître la production avant de convertir les sacs en mètres et en heures.",
   "formula": "Ventes et stocks de produits finis → production → achats et heures de travail. Ventes → frais commerciaux. Dates de règlement de ces budgets → trésorerie.",
   "variables": "Le T1 est le premier trimestre. Le sac est l’unité de produit. Les mètres mesurent le tissu et les heures le travail. La production exprime une quantité à fabriquer.",
   "steps": [
    "Pour satisfaire 4 000 ventes et terminer à 1 200 sacs à partir d’un stock de 800, la production doit fournir 4 000 + 1 200 − 800 = 4 400 sacs.",
    "Pour l’atelier, 4 400 sacs × 0,5 h/sac = 2 200 h. Ces heures alimentent le budget RH et certains frais généraux. Le marketing utilise les ventes prévues pour estimer les commissions.",
    "La trésorière attend les montants des ventes et des dépenses, puis applique leurs calendriers de règlement. Une vente à crédit et son encaissement peuvent relever de deux trimestres."
   ],
   "meaning": "Demandez d’abord la prévision commerciale et la politique de stock. Faites ensuite circuler le plan de production. Les services peuvent préparer leurs budgets en parallèle dès qu’ils ont reçu leurs données.",
   "limit": "Un budget est une hypothèse. Si la demande ou le stock de sécurité change, identifiez les budgets à recalculer. Pour une prestation sans stock de produits finis, passez des missions prévues aux heures de personnel.\n\nTous les montants budgétés dans ce modèle sont exprimés hors TVA. En pratique, la trésorerie intègre aussi les flux de TVA.",
   "next": "Identifiez d’abord le budget pivot d’un atelier industriel (Atelier Lichen), puis chiffrez les heures et les flux d’information d’un cabinet de conseil (Tempo et Alizé).",
   "glossary": [
    "Budget directeur",
    "Budget opérationnel",
    "Budget financier",
    "Budget participatif",
    "Budget base zéro",
    "Budget incrémental",
    "Budget descendant"
   ],
   "transition": "L’ordre de circulation des budgets est posé. Vous démarrez maintenant par la brique qui déclenche toute la chaîne : le budget des ventes par trimestre."
  },
  {
   "id": "ventes",
   "title": "Établir le budget des ventes par trimestre",
   "objectif": "O5",
   "slides": "75–80, 128–129",
   "mission": "Vous aidez la responsable commerciale de Meridian à présenter les ventes prévues de sacs à dos en unités et en euros pour 2027.",
   "why": "Les équipes de production ont besoin de quantités. La direction financière a besoin du chiffre d’affaires correspondant. Une même prévision doit permettre les deux lectures.",
   "terms": "Le chiffre d’affaires budgété exprime le montant des ventes prévues. Le budget des ventes est la contrainte de départ (point d’ancrage) : toute erreur de prévision commerciale se propage en cascade en surstock ou en rupture sur l’ensemble des budgets suivants. Un flux est un mouvement cumulé pendant une période.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Prévisions commerciales 2027, un modèle de sac",
    "headers": [
     "Donnée",
     "T1",
     "T2",
     "T3",
     "T4"
    ],
    "rows": [
     [
      "Ventes prévues (sacs)",
      "4 000",
      "6 000",
      "5 000",
      "5 000"
     ],
     [
      "Prix prévu (€/sac)",
      "80",
      "80",
      "80",
      "80"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Lisez « Ventes prévues », colonne T2, puis le prix dans la même colonne. Les 6 000 sacs et les 80 €/sac concernent la même période et le même produit.",
   "formula": "Chiffre d’affaires du trimestre = unités vendues prévues × prix de vente prévu. Chiffre d’affaires annuel = somme des chiffres d’affaires trimestriels.",
   "variables": "La quantité Q est exprimée en sacs et le prix P en €/sac. Leur produit Q × P donne des euros. Si les prix diffèrent par gamme ou par trimestre, calculez chaque ligne avant de sommer.\n\nNe multipliez jamais la somme des quantités par la moyenne des prix si les tarifs changent d’un trimestre à l’autre.",
   "steps": [
    "T1 : 4 000 × 80 = 320 000 €. T2 : 6 000 × 80 = 480 000 €. T3 et T4 : 5 000 × 80 = 400 000 € par trimestre.",
    "Ventes annuelles en unités : 4 000 + 6 000 + 5 000 + 5 000 = 20 000 sacs. En euros : 320 000 + 480 000 + 400 000 + 400 000 = 1 600 000 €.",
    "Contrôlez par un second calcul : 20 000 × 80 = 1 600 000 €. Cette vérification directe est possible ici parce que le prix est identique sur les quatre trimestres."
   ],
   "meaning": "Le T2 est le trimestre de demande le plus élevée. Les équipes peuvent anticiper son besoin de stock et de personnel dès la clôture du T1.",
   "limit": "Le chiffre d’affaires et les encaissements ont chacun leur calendrier. Une facture de décembre réglée en janvier appartient aux ventes de décembre et aux encaissements de janvier.\n\nTous les montants budgétés dans ce modèle sont exprimés hors TVA. En pratique, la trésorerie intègre aussi les flux de TVA.",
   "next": "À partir de la fiche Timberline, calculez le chiffre d’affaires T2 des bâtons de randonnée.",
   "glossary": [
    "Budget des ventes",
    "Chiffre d’affaires budgété",
    "Flux",
    "Encaissement"
   ],
   "transition": "Vous connaissez les quantités à livrer aux clients et le chiffre d’affaires associé. La leçon suivante intègre la politique de stock de produits finis pour déterminer combien d’unités l’atelier doit fabriquer."
  },
  {
   "id": "production",
   "title": "Passer des ventes aux sacs à produire",
   "objectif": "O5",
   "slides": "81–86, 128–129",
   "mission": "Vous préparez le plan de fabrication pour la responsable d’atelier. Utilisez les stocks et les ventes de Meridian pour chiffrer les sacs à produire et reporter les stocks d’un trimestre à l’autre.",
   "why": "Les ventes puisent dans les sacs disponibles. Produire exactement la quantité vendue conserverait le niveau de stock initial. Un objectif de stock différent exige un ajustement.",
   "terms": "Le stock initial est la quantité disponible au début. Le stock final souhaité est la quantité à conserver à la fin. Un produit fini est achevé et prêt à être vendu.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Stocks de sacs finis et ventes prévues en 2027",
    "headers": [
     "Sacs finis",
     "T1",
     "T2",
     "T3",
     "T4"
    ],
    "rows": [
     [
      "Ventes prévues",
      "4 000",
      "6 000",
      "5 000",
      "5 000"
     ],
     [
      "Stock final souhaité",
      "1 200",
      "1 000",
      "1 000",
      "900"
     ],
     [
      "Stock initial",
      "800",
      "1 200",
      "1 000",
      "1 000"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Repérez les 1 200 de la ligne « Stock final souhaité », colonne T1. Ils seront encore présents le lendemain à l’ouverture du T2, où vous retrouvez 1 200 sur la ligne « Stock initial ».",
   "formula": "Production = ventes + stock final souhaité − stock initial. Contrôle : stock initial + production − ventes = stock final.",
   "variables": "Les quatre quantités sont des sacs, dans le même trimestre. Les ventes et la production sont des flux. Le stock est une quantité disponible à une date.",
   "steps": [
    "T1 : 4 000 + 1 200 − 800 = 4 400 sacs à produire. Contrôlez : 800 + 4 400 − 4 000 = 1 200 sacs restants.",
    "T2 : 6 000 + 1 000 − 1 200 = 5 800 sacs. Le stock diminue de 200 sacs et complète la fabrication. T3 : 5 000 + 1 000 − 1 000 = 5 000. T4 : 5 000 + 900 − 1 000 = 4 900.",
    "Sur l’année, prenez uniquement le stock d’ouverture T1 et le stock de clôture T4 : 20 000 + 900 − 800 = 20 100 sacs produits. Contrôle : 4 400 + 5 800 + 5 000 + 4 900 = 20 100 sacs."
   ],
   "meaning": "Au T1, l’équipe fabrique 400 sacs de plus que les ventes afin de reconstituer le stock. Au T2, elle utilise une partie de cette réserve.\n\nRemarquez la règle de gestion : le stock final visé correspond à 20 % des ventes du trimestre suivant (20 % × 6 000 = 1 200 au T1 ; 20 % × 5 000 = 1 000 au T2 et T3), ce qui permet d’absorber le pic commercial du T2.",
   "limit": "Un stock est mesuré à une date. Additionner les quatre stocks finaux compterait plusieurs fois certains sacs. Un produit non stockable, par exemple une séance réalisée avec un client, demande un raisonnement de capacité.\n\nPasser de 4 400 sacs au T1 à 5 800 sacs au T2 (+32 %) suppose une capacité d’atelier disponible ; à défaut, il faut lisser la production dès le T1 ou recourir à la sous-traitance.",
   "next": "Testez l’effet d’un stock final plus faible à ventes et stock initial constants, puis reconstruisez le T1 de Timberline.",
   "glossary": [
    "Stock initial",
    "Stock final souhaité",
    "Produits finis",
    "Stock de sécurité",
    "Flux",
    "Budget de production"
   ],
   "transition": "Fin de la Séquence 1 : votre programme de production trimestriel est calé. La Séquence 2 convertit ces quantités à fabriquer en ressources à mobiliser, en commençant par les achats de matières premières et leurs propres stocks."
  },
  {
   "id": "achats",
   "title": "Calculer la quantité de matières à commander",
   "objectif": "O5",
   "slides": "87–92, 130–131",
   "mission": "Vous transmettez une commande de tissu au service achats de Meridian. À partir des sacs à produire et des stocks de tissu, calculez les mètres à acheter et leur coût.",
   "why": "Le tissu consommé alimente les ateliers. Le tissu commandé dépend aussi du contenu du magasin au début et du niveau que l’on veut laisser à la fin.",
   "terms": "Un approvisionnement est une acquisition de matières. Une quantité standard indique la consommation prévue pour une unité produite. Le stock de matières est distinct du stock des sacs finis.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Fiche de tissu du T1",
    "headers": [
     "Donnée du T1",
     "Valeur",
     "Unité"
    ],
    "rows": [
     [
      "Production attendue",
      "4 400",
      "sacs"
     ],
     [
      "Besoin de tissu par sac",
      "2",
      "m/sac"
     ],
     [
      "Stock au début",
      "900",
      "m"
     ],
     [
      "Stock souhaité à la fin",
      "1 000",
      "m"
     ],
     [
      "Prix d’achat",
      "5",
      "€/m"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Lisez les 2 m/sac de la deuxième ligne. Multipliez-les par les sacs à produire de la première ligne avant d’utiliser les deux lignes de stock, exprimées en mètres.",
   "formula": "Besoins = production × quantité de matière par produit. Quantité à acheter = besoins + stock final de matière − stock initial de matière. Coût d’achat = quantité à acheter × prix d’achat unitaire.",
   "variables": "Les besoins et les stocks sont en mètres. Le prix est de 5 €/m. Le résultat de la dernière multiplication est le budget d’achat du trimestre, en euros.",
   "steps": [
    "Besoin du T1 : 4 400 × 2 = 8 800 m. Commande : 8 800 + 1 000 − 900 = 8 900 m. Valeur : 8 900 × 5 = 44 500 €.",
    "Contrôlez le magasin : 900 + 8 900 − 8 800 = 1 000 m à la fin du T1. Ce stock devient le stock initial du T2.",
    "Pour la suite de l’année (hypothèses : stock final T2 = 900 m, stock final T4 = 800 m) : au T2, 5 800 sacs nécessitent 11 600 m. Avec 1 000 m au départ et 900 m souhaités à la fin, les achats valent 11 600 + 900 − 1 000 = 11 500 m, soit 57 500 €.",
    "Sur l’année, 20 100 sacs × 2 = 40 200 m consommés. Avec 900 m à l’ouverture et 800 m à la clôture, il faut acheter 40 100 m, soit 200 500 €."
   ],
   "meaning": "La commande T1 dépasse la consommation de 100 m car le magasin doit finir avec 100 m de plus qu’à l’ouverture.",
   "limit": "En présence de chutes de coupe ou de pertes, vérifiez que la norme de consommation les inclut. Le montant des achats devient un décaissement à la date du règlement prévue.",
   "next": "Recommencez sur le métal de Timberline et contrôlez votre résultat avec l’équation du magasin.",
   "glossary": [
    "Approvisionnements",
    "Quantité standard",
    "Stock initial",
    "Stock final souhaité",
    "Inducteur"
   ],
   "transition": "Après les matières premières, le même programme de production sert à dimensionner la deuxième ressource directe de l’atelier : les heures de main-d’œuvre directe et le budget RH global."
  },
  {
   "id": "rh",
   "title": "Budgéter les heures et le coût du personnel",
   "objectif": "O5",
   "slides": "93–98, 132–133",
   "mission": "La responsable RH de Meridian prépare les équipes. Chiffrez les heures de main-d’œuvre directe du T1, puis passez du salaire direct au budget RH complet de l’année.",
   "why": "Le service RH doit prévoir à la fois un volume d’heures et un montant en euros. Les autres dépenses de personnel doivent être rattachées à la même période avant l’addition.",
   "terms": "La main-d’œuvre directe correspond au travail attribuable aux produits. Le taux horaire est le coût d’une heure. Le budget RH inclut aussi l’encadrement, le recrutement, la formation et les avantages sociaux retenus dans le dossier.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Fiche RH 2027 et programme de fabrication",
    "headers": [
     "Donnée",
     "T1",
     "Année"
    ],
    "rows": [
     [
      "Sacs produits",
      "4 400",
      "20 100"
     ],
     [
      "Heures par sac",
      "0,5",
      "0,5"
     ],
     [
      "Coût par heure directe",
      "18 €",
      "18 €"
     ],
     [
      "Personnel indirect et RH",
      "Non ventilé",
      "220 000 €"
     ],
     [
      "Recrutement et formation",
      "Non ventilé",
      "35 000 €"
     ],
     [
      "Avantages sociaux",
      "Non ventilé",
      "95 000 €"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Choisissez les 4 400 sacs de la colonne T1 pour chiffrer les heures du trimestre. Les postes des trois dernières lignes sont annuels. Additionnez-les uniquement à la main-d’œuvre directe annuelle.",
   "formula": "Heures directes = unités produites × heures par unité. Coût direct = heures directes × coût horaire. Budget RH = coût direct + autres coûts RH de la même période.",
   "variables": "Les unités se simplifient : sacs × h/sac = h, puis h × €/h = €. Lisez 0,5 h comme une demi-heure, soit 30 minutes.",
   "steps": [
    "T1 : 4 400 × 0,5 = 2 200 h. Puis 2 200 × 18 = 39 600 € de main-d’œuvre directe.",
    "Année : 20 100 × 0,5 = 10 050 h. Puis 10 050 × 18 = 180 900 € de main-d’œuvre directe.",
    "Budget RH annuel : 180 900 + 220 000 + 35 000 + 95 000 = 530 900 €. Les trois postes complémentaires représentent 350 000 €.",
    "Pour contrôler le trimestre, divisez 39 600 € par 18 €/h puis par 0,5 h/sac. Vous retrouvez 4 400 sacs à fabriquer."
   ],
   "meaning": "Le planning indique 2 200 h directes au T1. Le coût RH annuel complet de 530 900 € couvre un périmètre plus large que les seules heures de fabrication.\n\nLes 220 000 € de personnel indirect et RH figurent déjà dans le budget RH annuel. Avant de le rapprocher des frais fixes d’usine de la leçon 7, vérifiez quels salaires ces frais incluent pour éviter de les compter deux fois.",
   "limit": "Précisez le périmètre des salaires indirects avant de consolider les budgets RH et frais d’usine. Une même ligne de salaire doit entrer une seule fois dans le total consolidé.\n\nCe calcul suppose une main-d’œuvre directe flexible et proportionnelle aux volumes ; en pratique (contrats CDI), les salaires de base restent fixes à court terme et l’ajustement passe par les heures supplémentaires, l’intérim ou la polyvalence.",
   "next": "Distinguez ventes et production sur Atelier Silex, puis calculez le budget RH complet de Timberline et Maison Brune en intégrant les charges fixes de personnel.",
   "glossary": [
    "Main-d’œuvre directe",
    "Taux horaire",
    "Budget RH",
    "Inducteur"
   ],
   "transition": "Attention au changement de base : après trois leçons pilotées par la production (sacs fabriqués, matières, heures), vous revenez aux quantités vendues pour chiffrer les commissions et le budget marketing."
  },
  {
   "id": "marketing",
   "title": "Calculer les frais commerciaux à partir des ventes",
   "objectif": "O5",
   "slides": "99–104, 134–135",
   "mission": "Vous transmettez à la direction commerciale de Meridian le budget marketing du T1, puis vérifiez l’enveloppe annuelle de commissions et de campagnes.",
   "why": "Une commission par vente est déclenchée par le sac vendu. Des sacs fabriqués en avance et conservés dans le stock n’engendrent pas encore cette commission.",
   "terms": "Le budget marketing rassemble des charges commerciales variables et des dépenses fixes prévues. L’inducteur du contrat présenté est l’unité vendue.\n\nPar convention dans ce dossier, les expressions \"frais commerciaux\" et \"budget marketing\" désignent le même périmètre : commissions variables liées aux ventes plus dépenses commerciales et marketing fixes.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Contrat commercial et plan de ventes",
    "headers": [
     "Donnée",
     "T1",
     "T2",
     "Année"
    ],
    "rows": [
     [
      "Unités vendues",
      "4 000",
      "6 000",
      "20 000"
     ],
     [
      "Unités produites",
      "4 400",
      "5 800",
      "20 100"
     ],
     [
      "Commission par unité vendue",
      "4 €",
      "4 €",
      "4 €"
     ],
     [
      "Charges marketing fixes",
      "45 000 €",
      "45 000 €",
      "180 000 €"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Repérez la ligne « Unités vendues ». Dans la colonne T1, associez 4 000 ventes à la commission de 4 € par unité vendue. Les 4 400 de la ligne suivante correspondent au travail de l’atelier.",
   "formula": "Budget marketing = unités vendues × commission par unité vendue + frais commerciaux fixes de la période.",
   "variables": "Les ventes Q se lisent en sacs. La commission c est en €/sac vendu. Le forfait F est en €/trimestre ou €/an, selon la colonne. Q × c donne les commissions de la période.",
   "steps": [
    "T1 : 4 000 × 4 = 16 000 € de commissions. Puis 16 000 + 45 000 = 61 000 € de budget marketing.",
    "T2 : (6 000 × 4) + 45 000 = 69 000 €. T3 et T4 : (5 000 × 4) + 45 000 = 65 000 € pour chacun.",
    "Contrôle annuel : (20 000 × 4) + 180 000 = 260 000 €. Retrouvez ce montant par 61 000 + 69 000 + 65 000 + 65 000."
   ],
   "meaning": "Au T2, 2 000 ventes de plus qu’au T1 expliquent 8 000 € de commissions supplémentaires. Le forfait trimestriel reste de 45 000 €.",
   "limit": "Une commission exprimée en pourcentage du chiffre d’affaires utilise les ventes en euros comme base. Consultez le contrat avant de choisir entre unités et euros.",
   "next": "Dans la fiche Timberline, retrouvez les ventes T1 et chiffrez la commission de 2,50 € avant d’ajouter le forfait commercial.",
   "glossary": [
    "Budget marketing",
    "Commission",
    "Inducteur",
    "Budget des ventes"
   ],
   "transition": "Dernière brique des budgets opérationnels : vous repassez aux heures d’atelier pour estimer les frais généraux de production, les distinguer des frais administratifs et isoler les charges non décaissables."
  },
  {
   "id": "frais",
   "title": "Rapprocher frais de production et administration",
   "objectif": "O5",
   "slides": "105–110, 134–135",
   "mission": "Vous préparez les frais d’usine et d’administration pour la direction financière. Produisez le budget du T1, identifiez sa part décaissable et conservez les bons montants pour la consolidation.",
   "why": "Des dépenses d’atelier suivent les heures travaillées. D’autres restent fixes. Une charge d’amortissement représente la consommation comptable d’un équipement et ne déclenche aucun paiement de la période.",
   "terms": "Les frais généraux de production regroupent les coûts indirects de l’atelier. Les frais administratifs financent notamment la direction et les bureaux. La dotation aux amortissements est une charge calculée incluse dans certains frais fixes.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Extrait du budget des frais généraux et administratifs 2027",
    "headers": [
     "Donnée",
     "T1",
     "Année"
    ],
    "rows": [
     [
      "Heures directes",
      "2 200 h",
      "10 050 h"
     ],
     [
      "Frais variables par heure directe",
      "3 €/h",
      "3 €/h"
     ],
     [
      "Frais fixes de production",
      "37 500 €",
      "150 000 €"
     ],
     [
      "Dont amortissements, répartition uniforme",
      "10 000 €",
      "40 000 €"
     ],
     [
      "Administration",
      "Total annuel communiqué",
      "215 000 €"
     ]
    ],
    "focus": [
     3,
     1
    ]
   },
   "locate": "Dans « Dont amortissements », colonne T1, les 10 000 € sont déjà inclus dans les 37 500 € fixes de la ligne précédente. La dernière colonne indique la période du budget administratif.",
   "formula": "Frais généraux de production = heures prévues × taux de frais variable + frais fixes. Part décaissable = total des frais − charges non décaissables incluses.",
   "variables": "Les heures directes constituent l’inducteur. Le taux de 3 €/h est distinct du salaire de 18 €/h. Les frais fixes et les amortissements doivent porter sur la même période.",
   "steps": [
    "Frais variables T1 : 2 200 × 3 = 6 600 €. Total T1 : 6 600 + 37 500 = 44 100 €. Dont montants décaissables : 44 100 − 10 000 = 34 100 €.",
    "Année : 10 050 × 3 = 30 150 € de frais variables. Ajoutez 150 000 € de fixes pour obtenir 180 150 €. La partie décaissable représente 180 150 − 40 000 = 140 150 €.",
    "Le budget annuel de l’administration est donné à 215 000 €. Conservez-le sur sa propre ligne. Pour totaliser les deux budgets annuels avec des périmètres distincts, additionnez 180 150 + 215 000 = 395 150 €."
   ],
   "meaning": "1) Charge comptable (compte de résultat prévisionnel : 44 100 €).\n2) Charge décaissable (hors dotations aux amortissements : 34 100 €).\n3) Décaissement effectif (date de sortie de banque selon les délais de paiement : objet du Module 3).",
   "limit": "Une charge décaissable peut être réglée plus tard. Avant de consolider, vérifiez également qu’un même salaire indirect ne figure pas dans deux postes et qu’une ligne « dont » ne s’ajoute pas au total.",
   "next": "Sur Timberline, convertissez les heures prévues en frais variables puis ajoutez le fixe de la période.",
   "glossary": [
    "Frais généraux de production",
    "Frais administratifs",
    "Dotation aux amortissements",
    "Charge décaissable",
    "Inducteur"
   ],
   "transition": "Votre budget directeur opérationnel est bouclé : chaque budget a sa base propre (ventes → CA et frais commerciaux ; production → achats et MOD ; heures → frais d’usine ; forfaits → administration) et vous avez isolé les amortissements non décaissables. Le Module 3 transforme désormais ces budgets opérationnels en budget de trésorerie en y appliquant les calendriers d’encaissement et de décaissement."
  }
 ],
 "glossary": [
  {
   "term": "Budget directeur",
   "aliases": [
    "budgets interdépendants",
    "chaîne budgétaire"
   ],
   "definition": "Ensemble cohérent des prévisions commerciales, de production, de ressources et de financement d’une organisation sur une période. Les données de certains budgets alimentent les suivants.",
   "unit": "Quantités, heures ou euros selon la pièce. Les mêmes périodes servent au rapprochement.",
   "example": "Les ventes T1 de 4 000 sacs amènent l’atelier à fabriquer 4 400 sacs compte tenu des stocks.",
   "limit": "Une hausse des ventes demande de vérifier les ressources et la capacité disponibles.",
   "lesson": "chaine",
   "related": [
    "Budget opérationnel",
    "Budget financier"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget opérationnel",
   "aliases": [
    "budgets opérationnels"
   ],
   "definition": "Prévision des produits et des charges liés à l’activité et au fonctionnement des services.",
   "unit": "Unités physiques, heures ou euros sur la période.",
   "example": "La prévision de production conduit à 2 200 heures directes au T1, puis à 39 600 € de salaire direct.",
   "limit": "Les budgets de services doivent utiliser des hypothèses cohérentes et éviter les doubles comptes.",
   "lesson": "chaine",
   "related": [
    "Budget directeur",
    "Budget RH"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget financier",
   "aliases": [
    "budgets financiers",
    "trésorerie prévisionnelle"
   ],
   "definition": "Prévision des besoins de trésorerie, d’investissement et de financement, et de la situation financière projetée.",
   "unit": "€ par échéance pour les flux d’argent.",
   "example": "Un client qui règle en T2 une vente de T1 crée un encaissement en T2.",
   "limit": "Connaître les ventes en euros ne suffit pas pour situer les entrées d’argent.",
   "lesson": "chaine",
   "related": [
    "Encaissement",
    "Budget directeur"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget participatif",
   "aliases": [
    "budget ascendant",
    "approche participative"
   ],
   "definition": "Méthode dans laquelle les responsables de terrain préparent leurs hypothèses avant de les négocier avec la direction.",
   "unit": "Mode de construction du budget.",
   "example": "Le responsable d’atelier propose un temps par sac selon les essais de production, puis le fait valider.",
   "limit": "La négociation peut demander du temps et les services peuvent se ménager une réserve.",
   "lesson": "chaine",
   "related": [
    "Budget descendant",
    "Budget directeur"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget base zéro",
   "aliases": [
    "base zéro"
   ],
   "definition": "Méthode qui demande de justifier chaque dépense pour la nouvelle période.",
   "unit": "€ justifiés par activité pour la période.",
   "example": "Pour reconduire une campagne à 45 000 €, le marketing doit justifier de nouveau son objectif et son coût.",
   "limit": "Reconstruire toutes les lignes nécessite des données et du temps.",
   "lesson": "chaine",
   "related": [
    "Budget incrémental",
    "Budget marketing"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget incrémental",
   "aliases": [
    "méthode incrémentale"
   ],
   "definition": "Méthode qui part du budget existant et l’ajuste selon les changements attendus.",
   "unit": "€ de base puis ajustement en € ou %.",
   "example": "Une enveloppe de 20 000 € reconduite avec +5 % devient 21 000 €.",
   "limit": "Une dépense devenue inutile peut être reconduite si la base est insuffisamment examinée.",
   "lesson": "chaine",
   "related": [
    "Budget base zéro",
    "Budget directeur"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget descendant",
   "aliases": [
    "budget imposé",
    "approche descendante"
   ],
   "definition": "Méthode dans laquelle la direction fixe les objectifs puis les transmet aux services.",
   "unit": "Objectifs chiffrés par service ou période.",
   "example": "Le siège impose une enveloppe annuelle à chaque direction régionale.",
   "limit": "Les responsables de terrain peuvent disposer d’éléments ignorés du siège.",
   "lesson": "chaine",
   "related": [
    "Budget participatif",
    "Budget directeur"
   ],
   "slides": "63–74"
  },
  {
   "term": "Budget des ventes",
   "aliases": [
    "prévision commerciale",
    "prévision des ventes"
   ],
   "definition": "Tableau des quantités et des montants de ventes attendus pour chaque produit et période.",
   "unit": "Unités vendues, €/unité et chiffre d’affaires en €.",
   "example": "4 000 sacs à 80 € donnent 320 000 € de ventes prévues au T1.",
   "limit": "Le prix et les quantités peuvent varier selon le trimestre.",
   "lesson": "ventes",
   "related": [
    "Chiffre d’affaires budgété",
    "Budget de production"
   ],
   "slides": "75–80, 128–129"
  },
  {
   "term": "Chiffre d’affaires budgété",
   "aliases": [
    "chiffre d’affaires",
    "CA budgété",
    "CA prévu"
   ],
   "definition": "Montant des ventes prévues sur la période, calculé pour chaque produit à partir de la quantité et du prix de vente.",
   "unit": "Q en unités, P en €/unité, Q × P en €.",
   "example": "6 000 sacs à 80 € représentent 480 000 € de chiffre d’affaires au T2.",
   "limit": "Le règlement d’une vente à crédit peut intervenir après sa facturation.",
   "lesson": "ventes",
   "related": [
    "Budget des ventes",
    "Encaissement"
   ],
   "slides": "75–80, 128–129"
  },
  {
   "term": "Flux",
   "aliases": [
    "flux de période"
   ],
   "definition": "Grandeur qui mesure les mouvements cumulés pendant une durée. Des flux portant sur plusieurs périodes successives peuvent être additionnés si le périmètre et les unités concordent.",
   "unit": "Ventes trimestrielles en unités ou en euros.",
   "example": "Les 4 000 ventes T1 et les 6 000 ventes T2 représentent ensemble 10 000 sacs.",
   "limit": "Un stock est mesuré à une date et obéit à une autre logique de cumul.",
   "lesson": "ventes",
   "related": [
    "Stock initial",
    "Stock final souhaité"
   ],
   "slides": "75–80, 128–129"
  },
  {
   "term": "Encaissement",
   "aliases": [
    "encaissements",
    "règlement client"
   ],
   "definition": "Entrée effective ou prévue d’argent dans la trésorerie.",
   "unit": "€ et date de réception.",
   "example": "Une mission de mars payée en avril entre dans les encaissements d’avril.",
   "limit": "Repérez les délais de règlement avant de répartir les ventes entre les mois.",
   "lesson": "ventes",
   "related": [
    "Budget financier",
    "Chiffre d’affaires budgété"
   ],
   "slides": "75–80, 128–129"
  },
  {
   "term": "Stock initial",
   "aliases": [
    "stock de départ",
    "stock d’ouverture"
   ],
   "definition": "Quantité disponible à l’ouverture d’une période. Elle peut déjà servir à satisfaire une partie des besoins.",
   "unit": "Sacs finis, mètres de tissu ou kg selon le stock concerné.",
   "example": "Les 1 200 sacs restant à la clôture du T1 sont disponibles au début du T2.",
   "limit": "Ne mélangez pas le nombre de produits et la quantité de matières.",
   "lesson": "production",
   "related": [
    "Stock final souhaité",
    "Produits finis"
   ],
   "slides": "81–86, 128–129"
  },
  {
   "term": "Stock final souhaité",
   "aliases": [
    "stock final",
    "stock de clôture",
    "stock à conserver"
   ],
   "definition": "Quantité que l’entreprise souhaite conserver à la fin de la période après avoir satisfait les ventes ou la consommation.",
   "unit": "Quantité disponible à une date.",
   "example": "Avec 4 000 ventes et 1 200 sacs souhaités à la clôture, il faut disposer de 5 200 sacs, dont 800 déjà en stock initial.",
   "limit": "Le stock de clôture d’une période devient le stock initial de la suivante, sauf ajustement documenté.",
   "lesson": "production",
   "related": [
    "Stock initial",
    "Stock de sécurité"
   ],
   "slides": "81–86, 128–129"
  },
  {
   "term": "Produits finis",
   "aliases": [
    "produit fini",
    "stock de produits finis"
   ],
   "definition": "Produits fabriqués et prêts à être vendus.",
   "unit": "Unités de produits.",
   "example": "Un sac prêt à expédier entre dans le stock de sacs finis. Son tissu avant coupe reste une matière première.",
   "limit": "Les stocks de matières précèdent la fabrication et utilisent leurs propres unités.",
   "lesson": "production",
   "related": [
    "Stock initial",
    "Approvisionnements"
   ],
   "slides": "81–86, 128–129"
  },
  {
   "term": "Stock de sécurité",
   "aliases": [
    "réserve de stock"
   ],
   "definition": "Quantité conservée pour absorber les délais ou variations de demande. Sa cible relève d’une politique de gestion.",
   "unit": "Unités disponibles en réserve à une date.",
   "example": "Une cible de 20 % de 6 000 ventes prévues au T2 donne 1 200 sacs à conserver fin T1.",
   "limit": "Une cible peut être exprimée sous forme de quantité absolue ou dépendre d’une prévision future.",
   "lesson": "production",
   "related": [
    "Stock final souhaité",
    "Budget de production"
   ],
   "slides": "81–86, 128–129"
  },
  {
   "term": "Budget de production",
   "aliases": [
    "plan de fabrication",
    "production nécessaire"
   ],
   "definition": "Prévision des unités à fabriquer pour couvrir les ventes prévues tout en respectant les stocks d’ouverture et de clôture.",
   "unit": "Unités produites par période. Production = ventes + stock final − stock initial.",
   "example": "4 000 ventes + 1 200 sacs à conserver − 800 déjà présents = 4 400 sacs à produire.",
   "limit": "Le plan suppose que l’atelier peut fabriquer ces quantités à temps.",
   "lesson": "production",
   "related": [
    "Budget des ventes",
    "Produits finis"
   ],
   "slides": "81–86, 128–129"
  },
  {
   "term": "Approvisionnements",
   "aliases": [
    "budget des achats",
    "achats de matières"
   ],
   "definition": "Quantités et valeur des matières à acquérir pour couvrir la consommation et respecter l’objectif de stock.",
   "unit": "Mètres ou kg à acheter, puis euros au prix prévu.",
   "example": "Pour 8 800 m nécessaires, un stock de départ de 900 m et une cible de 1 000 m, les achats atteignent 8 900 m.",
   "limit": "Une commande, une consommation et un paiement peuvent intervenir à des dates différentes.",
   "lesson": "achats",
   "related": [
    "Quantité standard",
    "Stock initial"
   ],
   "slides": "87–92, 130–131"
  },
  {
   "term": "Quantité standard",
   "aliases": [
    "norme de consommation",
    "norme unitaire"
   ],
   "definition": "Quantité de ressources prévue pour une unité produite dans les conditions définies.",
   "unit": "m/sac, kg/bâton ou h/unité.",
   "example": "À raison de 2 m par sac, 4 400 sacs consomment 8 800 m de tissu.",
   "limit": "Une norme technique peut prévoir des pertes normales. Vérifiez le périmètre de la fiche.",
   "lesson": "achats",
   "related": [
    "Inducteur",
    "Approvisionnements"
   ],
   "slides": "87–92, 130–131"
  },
  {
   "term": "Inducteur",
   "aliases": [
    "base de calcul",
    "inducteurs"
   ],
   "definition": "Grandeur dont dépend le montant à budgéter. Le contrat ou le processus détermine laquelle choisir.",
   "unit": "Par exemple unités vendues, unités produites ou heures directes.",
   "example": "Chez Meridian, la commission suit les sacs vendus et les frais généraux variables suivent les heures directes.",
   "limit": "Un même volume ne convient pas à tous les budgets lorsque ventes et fabrication diffèrent.",
   "lesson": "rh",
   "related": [
    "Main-d’œuvre directe",
    "Commission"
   ],
   "slides": "93–98, 132–133"
  },
  {
   "term": "Main-d’œuvre directe",
   "aliases": [
    "MOD",
    "heures directes",
    "travail direct"
   ],
   "definition": "Travail affecté directement à la fabrication des produits ou à la réalisation des prestations.",
   "unit": "Heures directes, puis coût direct en euros.",
   "example": "4 400 sacs × 0,5 h/sac = 2 200 heures directes au T1.",
   "limit": "Le volume produit peut dépasser les ventes lorsque le stock augmente.",
   "lesson": "rh",
   "related": [
    "Taux horaire",
    "Budget RH"
   ],
   "slides": "93–98, 132–133"
  },
  {
   "term": "Taux horaire",
   "aliases": [
    "coût horaire",
    "coût d’une heure"
   ],
   "definition": "Coût attribué à une heure de travail ou à une heure prise comme base d’un autre budget.",
   "unit": "€/h.",
   "example": "2 200 heures directes à 18 €/h représentent 39 600 € de main-d’œuvre directe.",
   "limit": "Le taux salarial de 18 €/h et le taux de frais généraux de 3 €/h mesurent des éléments différents.",
   "lesson": "rh",
   "related": [
    "Main-d’œuvre directe",
    "Frais généraux de production"
   ],
   "slides": "93–98, 132–133"
  },
  {
   "term": "Budget RH",
   "aliases": [
    "budget des ressources humaines",
    "personnel indirect"
   ],
   "definition": "Prévision des coûts directs et des autres dépenses du personnel retenues dans le périmètre RH.",
   "unit": "€ par période.",
   "example": "180 900 € de main-d’œuvre directe annuelle et 350 000 € d’autres coûts RH annuels donnent 530 900 €.",
   "limit": "Les lignes trimestrielles et annuelles doivent être ramenées à une période commune.",
   "lesson": "rh",
   "related": [
    "Main-d’œuvre directe",
    "Taux horaire"
   ],
   "slides": "93–98, 132–133"
  },
  {
   "term": "Budget marketing",
   "aliases": [
    "budget commercial",
    "frais commerciaux"
   ],
   "definition": "Prévision des coûts liés à la vente et à la promotion, selon les conditions des commissions et les campagnes prévues.",
   "unit": "€ par mois, trimestre ou an.",
   "example": "Meridian prévoit 16 000 € de commissions et 45 000 € de frais fixes au T1, soit 61 000 €.",
   "limit": "Le mode de commissionnement peut dépendre du chiffre d’affaires ou des quantités vendues.",
   "lesson": "marketing",
   "related": [
    "Commission",
    "Budget des ventes"
   ],
   "slides": "99–104, 134–135"
  },
  {
   "term": "Commission",
   "aliases": [
    "commissions",
    "commission par vente"
   ],
   "definition": "Rémunération commerciale calculée sur la base de ventes définie au contrat.",
   "unit": "€/unité vendue ou % du chiffre d’affaires.",
   "example": "4 € par sac vendu × 4 000 ventes = 16 000 € de commissions.",
   "limit": "Les unités produites en attente dans le stock ne déclenchent pas une commission par sac vendu.",
   "lesson": "marketing",
   "related": [
    "Inducteur",
    "Budget marketing"
   ],
   "slides": "99–104, 134–135"
  },
  {
   "term": "Frais généraux de production",
   "aliases": [
    "frais généraux",
    "frais d’usine",
    "charges indirectes"
   ],
   "definition": "Charges de l’atelier hors matières directes et main-d’œuvre directe. Elles peuvent comprendre une partie variable et une partie fixe.",
   "unit": "€/période. Heures × taux variable + fixe de production.",
   "example": "Meridian budgète 2 200 × 3 + 37 500 = 44 100 € au T1.",
   "limit": "Repérez les dotations déjà incluses et les salaires potentiellement recensés dans un autre budget.",
   "lesson": "frais",
   "related": [
    "Dotation aux amortissements",
    "Inducteur"
   ],
   "slides": "105–110, 134–135"
  },
  {
   "term": "Frais administratifs",
   "aliases": [
    "budget administratif",
    "administration générale"
   ],
   "definition": "Charges liées à la direction et au fonctionnement administratif, selon le périmètre retenu.",
   "unit": "€ de la période.",
   "example": "Meridian indique une enveloppe de 215 000 € pour l’année.",
   "limit": "Une enveloppe annuelle ne décrit pas à elle seule chaque échéance trimestrielle.",
   "lesson": "frais",
   "related": [
    "Budget opérationnel",
    "Budget directeur"
   ],
   "slides": "105–110, 134–135"
  },
  {
   "term": "Dotation aux amortissements",
   "aliases": [
    "amortissement",
    "amortissements",
    "charge non décaissable"
   ],
   "definition": "Charge comptable qui répartit le coût amortissable d’une immobilisation selon sa durée d’utilisation. Elle ne s’accompagne pas d’un paiement au moment de sa comptabilisation.",
   "unit": "Charge en euros sur la période.",
   "example": "Au T1, 10 000 € d’amortissements sont inclus dans 44 100 € de frais d’usine. La part décaissable s’élève à 34 100 €.",
   "limit": "L’achat initial d’un équipement et sa dotation périodique ont des dates et des effets distincts.",
   "lesson": "frais",
   "related": [
    "Charge décaissable",
    "Frais généraux de production"
   ],
   "slides": "105–110, 134–135"
  },
  {
   "term": "Charge décaissable",
   "aliases": [
    "charges décaissables",
    "part décaissable",
    "décaissement"
   ],
   "definition": "Charge qui donne lieu à une sortie d’argent. Le décaissement est le paiement lui-même.",
   "unit": "Montant en € et échéance de paiement.",
   "example": "Sur 44 100 € de frais d’usine, une fois retirés les 10 000 € d’amortissements, 34 100 € sont décaissables.",
   "limit": "Une charge décaissable peut être payée à un autre trimestre.",
   "lesson": "frais",
   "related": [
    "Dotation aux amortissements",
    "Budget financier"
   ],
   "slides": "105–110, 134–135"
  }
 ],
 "questions": [
  {
   "id": "p-chaine-base",
   "group": "practice",
   "lesson": "chaine",
   "case": "Atelier Lichen",
   "doc": {
    "caption": "Atelier Lichen · T1 · Cas simulé",
    "headers": [
     "Pièce",
     "Donnée T1"
    ],
    "rows": [
     [
      "Prévision commerciale",
      "900 sacs vendus"
     ],
     [
      "Fiche de fabrication",
      "0,5 h par sac produit"
     ],
     [
      "Stock actuel de produits finis",
      "100 sacs"
     ],
     [
      "Stock final souhaité",
      "160 sacs"
     ]
    ]
   },
   "prompt": "Quelle pièce faut-il établir pour convertir les prévisions en heures d’atelier ?",
   "source": "Adaptation simulée. Cours, diapos 63–74.",
   "hints": [
    "Repérez le mot « produit » dans la fiche de fabrication.",
    "Le stock doit passer de 100 à 160. Cherchez la pièce qui fait le lien entre ventes et stock."
   ],
   "solution": "Le budget de production donne 900 + 160 − 100 = 960 sacs. Ces 960 sacs permettent de prévoir 960 × 0,5 = 480 h.",
   "micro": {
    "prompt": "Un atelier prévoit de fabriquer 300 fauteuils à 2 h chacun. Combien d’heures faut-il prévoir ?",
    "type": "number",
    "answer": 600,
    "unit": "h",
    "precision": 0,
    "solution": "300 × 2 = 600 h.",
    "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
    "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
   },
   "points": 1,
   "type": "single",
   "unit": "",
   "answer": [
    1
   ],
   "options": [
    "Budget des encaissements",
    "Budget de production",
    "Budget des investissements",
    "Budget des commissions"
   ],
   "explanations": [
    "Les encaissements décrivent des règlements clients.",
    "Le budget de production fournit les sacs à fabriquer, base des heures.",
    "Un investissement porte sur l’acquisition d’un équipement.",
    "Les commissions utilisent les ventes et le contrat commercial."
   ],
   "bareme": "1 point pour la sélection exacte, 0 sinon.",
   "pick": [
    1,
    1
   ],
   "pickPrompt": "Sélectionnez la cellule qui précise la durée par sac effectivement fabriqué."
  },
  {
   "id": "p-chaine-service",
   "group": "practice",
   "lesson": "chaine",
   "case": "Cabinet Tempo",
   "doc": {
    "caption": "Cabinet Tempo · Contrats mensuels · Cas simulé",
    "headers": [
     "Donnée",
     "Quantité"
    ],
    "rows": [
     [
      "Missions prévues",
      "120"
     ],
     [
      "Durée par mission",
      "3 h"
     ],
     [
      "Paiement client",
      "À 30 jours"
     ]
    ]
   },
   "prompt": "Combien d’heures faut-il inscrire au plan de personnel pour assurer les missions du mois ?",
   "source": "Adaptation simulée. Cours, diapos 63–74.",
   "hints": [
    "Dans ce service, chaque mission mobilise du temps.",
    "Multipliez le volume des missions prévues par la durée de chacune. Le délai de règlement servira ensuite à la trésorerie."
   ],
   "solution": "120 × 3 = 360 h. La prévision d’activité précède le plan de personnel et le calendrier des règlements.",
   "micro": {
    "prompt": "Un service prévoit 18 entretiens de 2 h. Combien d’heures de conduite d’entretien doit-il budgéter ?",
    "type": "number",
    "answer": 36,
    "unit": "h",
    "precision": 0,
    "solution": "18 × 2 = 36 h.",
    "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
    "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
   },
   "points": 1,
   "type": "number",
   "unit": "h",
   "answer": 360,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : h.",
   "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
   "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros. Le délai de paiement client à 30 jours concerne la trésorerie, pas le volume d’heures de travail à planifier."
  },
  {
   "id": "p-ventes-trimestre",
   "group": "practice",
   "lesson": "ventes",
   "case": "Maison Prairie",
   "doc": {
    "caption": "Maison Prairie · Gants vendus · Cas simulé",
    "headers": [
     "Trimestre",
     "Quantité prévue",
     "Prix par paire"
    ],
    "rows": [
     [
      "T1",
      "1 500",
      "24 €"
     ],
     [
      "T2",
      "1 800",
      "25 €"
     ],
     [
      "T3",
      "1 200",
      "27 €"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires prévoir au T2 ?",
   "source": "Adaptation simulée. Cours, diapos 75–80, 128–129.",
   "hints": [
    "Lisez le prix et la quantité sur la même ligne.",
    "La quantité du T2 est 1 800. Utilisez le prix T2 par paire."
   ],
   "solution": "1 800 × 25 = 45 000 € de ventes au T2. Le prix du T1 est différent.",
   "micro": {
    "prompt": "Au T3, 400 paires se vendent 28 € pièce. Quel est le chiffre d’affaires ?",
    "type": "number",
    "answer": 11200,
    "unit": "€",
    "precision": 0,
    "solution": "400 × 28 = 11 200 €.",
    "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
    "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 45000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "pick": [
    1,
    2
   ],
   "pickPrompt": "Sélectionnez le prix de vente d’une paire au T2.",
   "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
   "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard."
  },
  {
   "id": "p-ventes-cumul",
   "group": "practice",
   "lesson": "ventes",
   "case": "Maison Prairie",
   "doc": {
    "caption": "Maison Prairie · Gants vendus · Cas simulé",
    "headers": [
     "Trimestre",
     "Quantité prévue",
     "Prix par paire"
    ],
    "rows": [
     [
      "T1",
      "1 500",
      "24 €"
     ],
     [
      "T2",
      "1 800",
      "25 €"
     ],
     [
      "T3",
      "1 200",
      "27 €"
     ]
    ]
   },
   "prompt": "Combien d’euros de ventes cumuler sur T1 et T2 ?",
   "source": "Adaptation simulée. Cours, diapos 75–80, 128–129.",
   "hints": [
    "Le prix varie entre les deux trimestres.",
    "Calculez séparément le chiffre d’affaires de chaque période. Additionnez ensuite deux montants en euros."
   ],
   "solution": "(1 500 × 24) + (1 800 × 25) = 36 000 + 45 000 = 81 000 €. Les deux prix expliquent le calcul par trimestre.",
   "micro": {
    "prompt": "100 unités à 18 € puis 200 à 20 €. Quel est le total des ventes en euros ?",
    "type": "number",
    "answer": 5800,
    "unit": "€",
    "precision": 0,
    "solution": "100 × 18 + 200 × 20 = 5 800 €.",
    "formula": "Chiffre d’affaires cumulé = Somme des quantités vendues de chaque période multipliées par leur prix respectif.",
    "reading": "Associez à chaque période son propre tarif avant de faire la somme."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 81000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Chiffre d’affaires cumulé = Somme des quantités vendues de chaque période multipliées par leur prix respectif.",
   "reading": "Associez à chaque période son propre tarif avant de faire la somme. Piège évité : appliquer le prix moyen (24,50 € × 3 300 = 80 850 €) fausse le chiffre d’affaires."
  },
  {
   "id": "p-prod-fabriquer",
   "group": "practice",
   "lesson": "production",
   "case": "Atelier Ilex",
   "doc": {
    "caption": "Atelier Ilex · Produits finis · Cas simulé",
    "headers": [
     "Quantités de gourdes",
     "T1",
     "T2"
    ],
    "rows": [
     [
      "Ventes",
      "2 200",
      "2 600"
     ],
     [
      "Stock final souhaité",
      "350",
      "300"
     ],
     [
      "Stock initial",
      "250",
      "À reporter"
     ]
    ]
   },
   "prompt": "Combien de gourdes faut-il produire au T1 ?",
   "source": "Adaptation simulée. Cours, diapos 81–86, 128–129.",
   "hints": [
    "Le stock doit augmenter pendant le T1.",
    "Additionnez les ventes et le stock final souhaité, puis retranchez le stock initial déjà disponible."
   ],
   "solution": "2 200 + 350 − 250 = 2 300 gourdes. Contrôle : 250 + 2 300 − 2 200 = 350.",
   "micro": {
    "prompt": "Un atelier prévoit 200 ventes, dispose de 40 unités et veut en conserver 30. Quelle production faut-il ?",
    "type": "number",
    "answer": 190,
    "unit": "unités",
    "precision": 0,
    "solution": "200 + 30 − 40 = 190 unités.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "answer": 2300,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : unités.",
   "pick": [
    1,
    1
   ],
   "pickPrompt": "Sélectionnez la quantité de gourdes à conserver à la clôture du T1.",
   "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
   "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
  },
  {
   "id": "p-prod-report",
   "group": "practice",
   "lesson": "production",
   "case": "Atelier Ilex",
   "doc": {
    "caption": "Atelier Ilex · Produits finis · Cas simulé",
    "headers": [
     "Quantités de gourdes",
     "T1",
     "T2"
    ],
    "rows": [
     [
      "Ventes",
      "2 200",
      "2 600"
     ],
     [
      "Stock final souhaité",
      "350",
      "300"
     ],
     [
      "Stock initial",
      "250",
      "À reporter"
     ]
    ]
   },
   "prompt": "Combien de gourdes faut-il fabriquer au T2 après report du stock de clôture ?",
   "source": "Adaptation simulée. Cours, diapos 81–86, 128–129.",
   "hints": [
    "Le trimestre commence avec le stock conservé à la clôture précédente.",
    "Retrouvez les 350 gourdes conservées fin T1. Calculez ventes T2 + stock final T2 − stock initial T2."
   ],
   "solution": "2 600 + 300 − 350 = 2 550 gourdes. Le stock couvre les 50 ventes supplémentaires par rapport à la production.",
   "micro": {
    "prompt": "Fin T1, 80 unités restent. T2 prévoit 500 ventes et un stock final de 120. Combien produire au T2 ?",
    "type": "number",
    "answer": 540,
    "unit": "unités",
    "precision": 0,
    "solution": "500 + 120 − 80 = 540 unités.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "answer": 2550,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : unités.",
   "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
   "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
  },
  {
   "id": "p-achats-quantite",
   "group": "practice",
   "lesson": "achats",
   "case": "Fabrique Noroît",
   "doc": {
    "caption": "Fabrique Noroît · Tissu T1 · Cas simulé",
    "headers": [
     "Stock fin souhaité",
     "Stock départ",
     "Production",
     "Norme",
     "Prix"
    ],
    "rows": [
     [
      "900 m",
      "750 m",
      "1 200 sacs",
      "3 m/sac",
      "6 €/m"
     ]
    ]
   },
   "prompt": "Combien de mètres de tissu faut-il commander ?",
   "source": "Adaptation simulée. Cours, diapos 87–92, 130–131.",
   "hints": [
    "Transformez d’abord les sacs en mètres.",
    "Prenez la consommation de 1 200 sacs à 3 m et ajoutez l’augmentation du stock de tissu."
   ],
   "solution": "1 200 × 3 = 3 600 m nécessaires. 3 600 + 900 − 750 = 3 750 m à acheter.",
   "micro": {
    "prompt": "Une usine a besoin de 500 m, dispose de 120 m et souhaite finir à 80 m. Combien acheter ?",
    "type": "number",
    "answer": 460,
    "unit": "m",
    "precision": 0,
    "solution": "500 + 80 − 120 = 460 m.",
    "formula": "Quantité à acheter = Consommation prévue + Stock final souhaité − Stock initial de matière.",
    "reading": "La consommation dépend de la production. Le stock déjà disponible réduit les achats."
   },
   "points": 1,
   "type": "number",
   "unit": "m",
   "answer": 3750,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : m.",
   "pick": [
    0,
    3
   ],
   "pickPrompt": "Sélectionnez la consommation de tissu par sac.",
   "formula": "Quantité à acheter = Consommation prévue + Stock final souhaité − Stock initial de matière.",
   "reading": "La consommation dépend de la production. Le stock déjà disponible réduit les achats."
  },
  {
   "id": "p-achats-euros",
   "group": "practice",
   "lesson": "achats",
   "case": "Fabrique Noroît",
   "doc": {
    "caption": "Fabrique Noroît · Tissu T1 · Cas simulé",
    "headers": [
     "Stock fin souhaité",
     "Stock départ",
     "Production",
     "Norme",
     "Prix"
    ],
    "rows": [
     [
      "900 m",
      "750 m",
      "1 200 sacs",
      "3 m/sac",
      "6 €/m"
     ]
    ]
   },
   "prompt": "Quel montant en euros doit figurer sur le bon de commande ?",
   "source": "Adaptation simulée. Cours, diapos 87–92, 130–131.",
   "hints": [
    "La commande inclut la variation de stock.",
    "Calculez la quantité à acheter en mètres, puis multipliez-la par le prix d’un mètre."
   ],
   "solution": "[(1 200 × 3) + 900 − 750] × 6 = 22 500 €. Un coût limité à la consommation donnerait seulement 21 600 €.",
   "micro": {
    "prompt": "Une commande de 650 kg est négociée à 4 €/kg. Quel montant prévoir ?",
    "type": "number",
    "answer": 2600,
    "unit": "€",
    "precision": 0,
    "solution": "650 × 4 = 2 600 €.",
    "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
    "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 22500,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
   "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
  },
  {
   "id": "p-rh-heures",
   "group": "practice",
   "lesson": "rh",
   "case": "Atelier Silex",
   "doc": {
    "caption": "Atelier Silex · Personnel T1 · Cas simulé",
    "headers": [
     "Hypothèse",
     "Budget"
    ],
    "rows": [
     [
      "Unités vendues",
      "2 300"
     ],
     [
      "Unités produites",
      "2 500"
     ],
     [
      "Temps direct par unité",
      "0,4 h"
     ],
     [
      "Coût d’une heure",
      "22 €"
     ],
     [
      "Formation du trimestre",
      "5 000 €"
     ]
    ]
   },
   "prompt": "Combien d’heures de travail direct faut-il prévoir au T1 ?",
   "source": "Adaptation simulée. Cours, diapos 93–98, 132–133.",
   "hints": [
    "Le personnel de l’atelier intervient sur les unités qu’il fabrique.",
    "Appliquez le temps de 0,4 h à la quantité produite."
   ],
   "solution": "2 500 × 0,4 = 1 000 h. Les 2 300 ventes ne déterminent pas le nombre de pièces à fabriquer.",
   "micro": {
    "prompt": "Un atelier prévoit 700 produits demandant 0,5 h chacun. Combien d’heures directes budgéter ?",
    "type": "number",
    "answer": 350,
    "unit": "h",
    "precision": 0,
    "solution": "700 × 0,5 = 350 h.",
    "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
    "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
   },
   "points": 1,
   "type": "number",
   "unit": "h",
   "answer": 1000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : h.",
   "pick": [
    1,
    1
   ],
   "pickPrompt": "Sélectionnez le volume qui détermine directement le travail de fabrication.",
   "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
   "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
  },
  {
   "id": "p-rh-total",
   "group": "practice",
   "lesson": "rh",
   "case": "Atelier Silex",
   "doc": {
    "caption": "Atelier Silex · Personnel T1 · Cas simulé",
    "headers": [
     "Hypothèse",
     "Budget"
    ],
    "rows": [
     [
      "Unités vendues",
      "2 300"
     ],
     [
      "Unités produites",
      "2 500"
     ],
     [
      "Temps direct par unité",
      "0,4 h"
     ],
     [
      "Coût d’une heure",
      "22 €"
     ],
     [
      "Formation du trimestre",
      "5 000 €"
     ]
    ]
   },
   "prompt": "Quel budget RH T1 faut-il inscrire pour la main-d’œuvre directe et la formation ?",
   "source": "Adaptation simulée. Cours, diapos 93–98, 132–133.",
   "hints": [
    "Commencez par chiffrer les heures directes en euros.",
    "Multipliez les 1 000 h par le taux horaire, puis ajoutez la formation du même trimestre."
   ],
   "solution": "2 500 × 0,4 × 22 + 5 000 = 27 000 €. Les heures sont converties en euros avant l’addition.",
   "micro": {
    "prompt": "Un service prévoit 900 h à 24 €/h et 4 000 € de recrutement. Quel budget total prévoir ?",
    "type": "number",
    "answer": 25600,
    "unit": "€",
    "precision": 0,
    "solution": "900 × 24 + 4 000 = 25 600 €.",
    "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
    "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 27000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
   "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
  },
  {
   "id": "p-mark-commission",
   "group": "practice",
   "lesson": "marketing",
   "case": "Atelier Silex",
   "doc": {
    "caption": "Atelier Silex · Service commercial T1 · Cas simulé",
    "headers": [
     "Base",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes",
      "2 300 unités"
     ],
     [
      "Production",
      "2 500 unités"
     ],
     [
      "Commission",
      "3 €/unité vendue"
     ],
     [
      "Campagne fixe",
      "12 000 €"
     ]
    ]
   },
   "prompt": "Quel sera le montant des commissions du T1 ?",
   "source": "Adaptation simulée. Cours, diapos 99–104, 134–135.",
   "hints": [
    "Relisez l’unité prévue par le contrat commercial.",
    "Appliquez les 3 € aux unités vendues. Le budget de campagne sera ajouté dans le total marketing."
   ],
   "solution": "2 300 × 3 = 6 900 € de commissions. La base du contrat est la vente.",
   "micro": {
    "prompt": "300 ventes donnent droit à 4 € de commission par vente. Combien verser ?",
    "type": "number",
    "answer": 1200,
    "unit": "€",
    "precision": 0,
    "solution": "300 × 4 = 1 200 €.",
    "formula": "Commissions = Nombre d’unités vendues × Commission par vente.",
    "reading": "Seules les ventes ouvrent droit à la commission du cas."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 6900,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "pick": [
    0,
    1
   ],
   "pickPrompt": "Sélectionnez la base qui déclenche la commission.",
   "formula": "Commissions = Nombre d’unités vendues × Commission par vente.",
   "reading": "Seules les ventes ouvrent droit à la commission du cas."
  },
  {
   "id": "p-mark-total",
   "group": "practice",
   "lesson": "marketing",
   "case": "Atelier Silex",
   "doc": {
    "caption": "Atelier Silex · Service commercial T1 · Cas simulé",
    "headers": [
     "Base",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes",
      "2 300 unités"
     ],
     [
      "Production",
      "2 500 unités"
     ],
     [
      "Commission",
      "3 €/unité vendue"
     ],
     [
      "Campagne fixe",
      "12 000 €"
     ]
    ]
   },
   "prompt": "Quel budget marketing total faut-il prévoir au T1 ?",
   "source": "Adaptation simulée. Cours, diapos 99–104, 134–135.",
   "hints": [
    "Identifiez la partie qui varie et celle due pour la campagne.",
    "Combinez la commission de 3 € par vente et le forfait de la période."
   ],
   "solution": "(2 300 × 3) + 12 000 = 18 900 €. La campagne s’ajoute une seule fois.",
   "micro": {
    "prompt": "1 100 ventes à 2 € de commission et 5 000 € fixes. Quel budget marketing ?",
    "type": "number",
    "answer": 7200,
    "unit": "€",
    "precision": 0,
    "solution": "1 100 × 2 + 5 000 = 7 200 €.",
    "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
    "reading": "Les articles fabriqués puis stockés ne génèrent pas de commission de vente."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 18900,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
   "reading": "Les articles fabriqués puis stockés ne génèrent pas de commission de vente."
  },
  {
   "id": "p-frais-usine",
   "group": "practice",
   "lesson": "frais",
   "case": "Usine Mistral",
   "doc": {
    "caption": "Usine Mistral · Frais du T2 · Cas simulé",
    "headers": [
     "Poste",
     "Donnée"
    ],
    "rows": [
     [
      "Heures-machine",
      "3 200 h"
     ],
     [
      "Frais variables par heure-machine",
      "2,50 €"
     ],
     [
      "Frais fixes de production",
      "18 000 €"
     ],
     [
      "Dont amortissement",
      "4 000 €"
     ],
     [
      "Frais administratifs distincts",
      "8 000 €"
     ]
    ]
   },
   "prompt": "Quel total inscrire au budget des frais généraux de production du T2 ?",
   "source": "Adaptation simulée. Cours, diapos 105–110, 134–135.",
   "hints": [
    "Vérifiez si le tarif de 2,50 € est attaché aux machines ou aux salariés.",
    "Calculez le variable horaire puis ajoutez le fixe de production, qui inclut déjà la ligne « dont »."
   ],
   "solution": "3 200 × 2,50 + 18 000 = 26 000 €. L’administration constitue une ligne distincte et l’amortissement est déjà compris.",
   "micro": {
    "prompt": "1 500 h à 2 €/h et 7 000 € de frais fixes d’usine. Quel total prévoir ?",
    "type": "number",
    "answer": 10000,
    "unit": "€",
    "precision": 0,
    "solution": "1 500 × 2 + 7 000 = 10 000 €.",
    "formula": "Frais généraux de production = Heures prévues × Taux variable par heure + Frais fixes de production.",
    "reading": "Les frais fixes sont ajoutés une fois, quel que soit le nombre d’heures."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 26000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "pick": [
    0,
    1
   ],
   "pickPrompt": "Sélectionnez le volume d’utilisation qui détermine les frais variables de production.",
   "formula": "Frais généraux de production = Heures prévues × Taux variable par heure + Frais fixes de production.",
   "reading": "Les frais fixes sont ajoutés une fois, quel que soit le nombre d’heures. Notez que l’inducteur est ici l’heure-machine (et non l’heure de main-d’œuvre directe) : choisissez toujours l’unité d’œuvre définie par l’atelier."
  },
  {
   "id": "p-frais-decaisse",
   "group": "practice",
   "lesson": "frais",
   "case": "Usine Mistral",
   "doc": {
    "caption": "Usine Mistral · Frais du T2 · Cas simulé",
    "headers": [
     "Poste",
     "Donnée"
    ],
    "rows": [
     [
      "Heures-machine",
      "3 200 h"
     ],
     [
      "Frais variables par heure-machine",
      "2,50 €"
     ],
     [
      "Frais fixes de production",
      "18 000 €"
     ],
     [
      "Dont amortissement",
      "4 000 €"
     ],
     [
      "Frais administratifs distincts",
      "8 000 €"
     ]
    ]
   },
   "prompt": "Quelle part des frais généraux de production du T2 est décaissable, en supposant que seul l’amortissement est non décaissable ?",
   "source": "Adaptation simulée. Cours, diapos 105–110, 134–135.",
   "hints": [
    "Repérez la charge calculée incluse dans le total d’usine.",
    "Retranchez l’amortissement après avoir additionné les frais variables et fixes de production."
   ],
   "solution": "26 000 − 4 000 = 22 000 € de frais de production décaissables. La date de règlement doit encore être connue pour construire la trésorerie.",
   "micro": {
    "prompt": "Les frais de production atteignent 40 000 €, dont 7 500 € d’amortissement. Quelle part est décaissable ?",
    "type": "number",
    "answer": 32500,
    "unit": "€",
    "precision": 0,
    "solution": "40 000 − 7 500 = 32 500 €.",
    "formula": "Charges décaissables = Total des charges − Amortissement inclus et autres charges sans paiement.",
    "reading": "L’amortissement mesure l’utilisation d’un bien. La date de paiement des autres charges dépend de l’échéancier."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 22000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Charges décaissables = Total des charges − Amortissement inclus et autres charges sans paiement.",
   "reading": "L’amortissement mesure l’utilisation d’un bien. La date de paiement des autres charges dépend de l’échéancier."
  },
  {
   "id": "t-timber-ca",
   "group": "transfer",
   "lesson": "ventes",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires est prévu au T2 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "Utilisez la période demandée.",
    "Multipliez les 3 500 bâtons du T2 par le prix unitaire."
   ],
   "solution": "3 500 × 60 = 210 000 € au T2. Le T1 représente 2 500 × 60 = 150 000 €.",
   "micro": {
    "prompt": "Un magasin prévoit 450 ventes à 12 €. Que représente ce chiffre d’affaires ?",
    "type": "number",
    "answer": 5400,
    "unit": "€",
    "precision": 0,
    "solution": "450 × 12 = 5 400 €.",
    "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
    "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 210000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
   "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard. Les commissions commerciales sont des charges (budget marketing, Leçon 6) : elles ne se déduisent jamais du chiffre d’affaires."
  },
  {
   "id": "t-timber-prod",
   "group": "transfer",
   "lesson": "production",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Combien de bâtons faut-il fabriquer au T1 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "Repérez les stocks de produits finis.",
    "Appliquez les 2 500 ventes T1 et le passage de 500 à 700 bâtons en réserve."
   ],
   "solution": "2 500 + 700 − 500 = 2 700 bâtons. Le renforcement du stock explique les 200 unités supplémentaires.",
   "micro": {
    "prompt": "750 ventes, 90 produits à l’ouverture, 140 souhaités à la fin. Quelle production ?",
    "type": "number",
    "answer": 800,
    "unit": "unités",
    "precision": 0,
    "solution": "750 + 140 − 90 = 800 unités.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "answer": 2700,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : unités.",
   "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
   "reading": "Piège classique : ignorez les stocks de matières premières (métal, tissu ou bois) tant que vous calculez la production de produits finis."
  },
  {
   "id": "t-timber-metaux",
   "group": "transfer",
   "lesson": "achats",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Quel coût d’achat de métal faut-il budgéter au T1 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "Reconstruisez d’abord les bâtons à fabriquer, puis les kg consommés.",
    "Appliquez la norme de 3 kg aux 2 700 bâtons, puis corrigez avec les stocks de métal avant d’appliquer 4 €/kg."
   ],
   "solution": "À partir des 2 700 bâtons produits (et non des 2 500 vendus), calculez la consommation de matière en utilisant le programme de production de la leçon 3. 2 700 × 3 = 8 100 kg consommés. 8 100 + 800 − 650 = 8 250 kg achetés. Coût : 8 250 × 4 = 33 000 €.",
   "micro": {
    "prompt": "Il faut 1 200 kg, on part de 80 kg et on en veut 100 à la fin. À 5 €/kg, quel coût ?",
    "type": "number",
    "answer": 6100,
    "unit": "€",
    "precision": 0,
    "solution": "(1 200 + 100 − 80) × 5 = 6 100 €.",
    "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
    "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 33000,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
   "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
  },
  {
   "id": "t-timber-rh",
   "group": "transfer",
   "lesson": "rh",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Quel est le budget RH complet du T1 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "Les heures se rapportent aux 2 700 bâtons à fabriquer.",
    "Convertissez 0,4 h par bâton en coût direct puis ajoutez les 18 000 € de charges RH fixes du trimestre."
   ],
   "solution": "À partir des 2 700 bâtons produits (et non des 2 500 vendus), calculez les heures de travail direct en utilisant le programme de production de la leçon 3. 2 700 × 0,4 × 20 = 21 600 € directs. Avec 18 000 €, le budget RH atteint 39 600 €.",
   "micro": {
    "prompt": "Une usine prévoit 2 000 unités à 0,3 h et 25 €/h, plus 2 500 € de formation. Quel budget RH ?",
    "type": "number",
    "answer": 17500,
    "unit": "€",
    "precision": 0,
    "solution": "2 000 × 0,3 × 25 + 2 500 = 17 500 €.",
    "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
    "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 39600,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
   "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
  },
  {
   "id": "t-timber-commercial",
   "group": "transfer",
   "lesson": "marketing",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Quel est le budget marketing du T1 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "La commission porte sur les ventes.",
    "Retenez les bâtons vendus en T1 et le forfait commercial de T1."
   ],
   "solution": "(2 500 × 2,50) + 15 000 = 21 250 €. Le stock n’ouvre pas de droit à commission.",
   "micro": {
    "prompt": "Un contrat prévoit 2 € par vente et 700 € fixes pour 400 ventes. Quel total ?",
    "type": "number",
    "answer": 1500,
    "unit": "€",
    "precision": 0,
    "solution": "400 × 2 + 700 = 1 500 €.",
    "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
    "reading": "Les articles fabriqués puis stockés ne génèrent pas de commission de vente."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 21250,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
   "reading": "Attention au changement d’inducteur : on revient ici aux unités vendues (2 500 bâtons), et non aux unités produites."
  },
  {
   "id": "t-timber-usine",
   "group": "transfer",
   "lesson": "frais",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Fiche du T1 (avec référence T2) · Cas simulé",
    "headers": [
     "Donnée",
     "Montant"
    ],
    "rows": [
     [
      "Ventes prévues",
      "2 500 bâtons"
     ],
     [
      "Ventes T2 pour comparaison",
      "3 500 bâtons"
     ],
     [
      "Prix de vente unitaire (constant T1–T2)",
      "60 €/bâton"
     ],
     [
      "Stock initial et stock final souhaité",
      "500 puis 700 bâtons"
     ],
     [
      "Norme et coût du métal",
      "3 kg/bâton et 4 €/kg"
     ],
     [
      "Stock initial et stock final de métal",
      "650 puis 800 kg"
     ],
     [
      "Temps et taux de main-d’œuvre",
      "0,4 h/bâton et 20 €/h"
     ],
     [
      "Autres charges RH fixes du T1",
      "18 000 €"
     ],
     [
      "Commission et frais commerciaux fixes",
      "2,50 €/bâton vendu et 15 000 €"
     ],
     [
      "Frais généraux variables et fixes",
      "1,80 €/h directe et 25 000 €"
     ]
    ]
   },
   "prompt": "Quels sont les frais généraux de production du T1 ?",
   "source": "Reprise des exercices Timberline, diapos 128–135.",
   "hints": [
    "Le taux des frais généraux est en euros par heure de main-d’œuvre.",
    "Transformez les 2 700 bâtons prévus en heures à 0,4 h chacun. Ajoutez le forfait d’usine après valorisation à 1,80 €/h."
   ],
   "solution": "2 700 × 0,4 = 1 080 h. Les frais généraux valent (1 080 × 1,80) + 25 000 = 26 944 €.",
   "micro": {
    "prompt": "Les frais d’un atelier valent 3 €/h, plus 4 200 € fixes. Avec 650 h, quel total ?",
    "type": "number",
    "answer": 6150,
    "unit": "€",
    "precision": 0,
    "solution": "650 × 3 + 4 200 = 6 150 €.",
    "formula": "Frais généraux de production = Heures prévues × Taux variable par heure + Frais fixes de production.",
    "reading": "Les frais fixes sont ajoutés une fois, quel que soit le nombre d’heures."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 26944,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Frais généraux de production = Heures prévues × Taux variable par heure + Frais fixes de production.",
   "reading": "Les frais fixes sont ajoutés une fois, quel que soit le nombre d’heures."
  },
  {
   "id": "t-services",
   "group": "transfer",
   "lesson": "chaine",
   "case": "Cabinet Alizé",
   "doc": {
    "caption": "Cabinet Alizé · Mission de conseil · Cas simulé",
    "headers": [
     "Pièce du mois",
     "Contenu"
    ],
    "rows": [
     [
      "Contrats signés",
      "70 missions"
     ],
     [
      "Norme d’intervention",
      "4 h par mission"
     ],
     [
      "Tarif client",
      "450 €/mission"
     ],
     [
      "Encaissement",
      "Mois suivant"
     ],
     [
      "Coût d’une heure directe",
      "28 €/h"
     ]
    ]
   },
   "prompt": "La direction veut prévoir le travail et les entrées d’argent. Sélectionnez les deux transmissions nécessaires.",
   "source": "Adaptation simulée. Cours, diapos 63–74.",
   "hints": [
    "Distinguez le montant facturé du mois de réception.",
    "Le plan RH utilise missions × heures. Pour les entrées d’argent, le montant des factures doit être associé à son délai."
   ],
   "solution": "Le plan RH utilise 70 × 4 = 280 h. Les 70 × 450 = 31 500 € de ventes alimentent la prévision d’encaissement du mois suivant. Il s’agit d’un service sans stock de produits finis.",
   "micro": {
    "prompt": "Une agence signe 25 interventions de 6 h. Quel nombre d’heures doit être transmis au responsable RH ?",
    "type": "number",
    "answer": 150,
    "unit": "h",
    "precision": 0,
    "solution": "25 × 6 = 150 h.",
    "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
    "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
   },
   "points": 1,
   "type": "multiple",
   "unit": "",
   "answer": [
    0,
    3
   ],
   "options": [
    "Le commercial transmet les missions signées pour chiffrer les heures RH.",
    "Le service RH transmet les heures comme ventes en euros.",
    "Le montant vendu est systématiquement encaissé le mois de la mission.",
    "La facturation transmet le montant vendu et le délai à la trésorerie."
   ],
   "explanations": [
    "Le nombre de missions et l’horaire unitaire déterminent les heures du mois.",
    "Une heure n’est pas un euro vendu.",
    "Le contrat indique un encaissement au mois suivant.",
    "La trésorerie a besoin du montant et de la date attendue du règlement."
   ],
   "bareme": "1 point pour la sélection exacte, 0 sinon."
  },
  {
   "id": "q-chaine",
   "group": "quiz",
   "lesson": "chaine",
   "case": "Studio Hêtre",
   "doc": {
    "caption": "Studio Hêtre · Prévision trimestrielle · Cas simulé",
    "headers": [
     "Hypothèse",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes de lampes",
      "800"
     ],
     [
      "Stock initial de lampes",
      "90"
     ],
     [
      "Stock final souhaité",
      "110"
     ],
     [
      "Tissu par lampe",
      "2 m"
     ],
     [
      "Stock de tissu initial et final",
      "70 m puis 90 m"
     ],
     [
      "Temps direct par lampe",
      "0,5 h"
     ],
     [
      "Commission par vente",
      "4 €"
     ]
    ]
   },
   "prompt": "Quel enchaînement explique le besoin d’achats du T1 ?",
   "source": "Adaptation simulée. Cours, diapos 63–74.",
   "hints": [
    "Cherchez ce qui détermine le nombre de produits à fabriquer.",
    "Suivez successivement la quantité vendue, la variation de stock des produits finis puis la norme de tissu."
   ],
   "solution": "Les ventes ajustées de la variation du stock de lampes donnent la production à lancer ; la norme de tissu et les stocks de matière permettent ensuite de déterminer les achats.",
   "micro": {
    "prompt": "L’entreprise prévoit 600 ventes et une augmentation de stock de 40 unités. Quelle production prévoir ?",
    "type": "number",
    "answer": 640,
    "unit": "unités",
    "precision": 0,
    "solution": "600 + 40 = 640 unités.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 1,
   "type": "single",
   "unit": "",
   "answer": [
    2
   ],
   "options": [
    "Achats, trésorerie, ventes",
    "Commission, frais administratifs, achats",
    "Ventes, production ajustée des stocks, achats de tissu",
    "Trésorerie, production, ventes"
   ],
   "explanations": [
    "L’approvisionnement a besoin d’une production prévue.",
    "Les frais administratifs ne déterminent pas les mètres nécessaires.",
    "Le nombre de produits à fabriquer fournit la consommation prévue de tissu.",
    "La trésorerie utilise les échéances établies à partir des budgets de ventes et de charges."
   ],
   "bareme": "1 point pour la sélection exacte, 0 sinon."
  },
  {
   "id": "q-prod",
   "group": "quiz",
   "lesson": "production",
   "case": "Studio Hêtre",
   "doc": {
    "caption": "Studio Hêtre · Prévision trimestrielle · Cas simulé",
    "headers": [
     "Hypothèse",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes de lampes",
      "800"
     ],
     [
      "Stock initial de lampes",
      "90"
     ],
     [
      "Stock final souhaité",
      "110"
     ],
     [
      "Tissu par lampe",
      "2 m"
     ],
     [
      "Stock de tissu initial et final",
      "70 m puis 90 m"
     ],
     [
      "Temps direct par lampe",
      "0,5 h"
     ],
     [
      "Commission par vente",
      "4 €"
     ]
    ]
   },
   "prompt": "Quelle production est nécessaire ?",
   "source": "Adaptation simulée. Cours, diapos 81–86, 128–129.",
   "hints": [
    "Le stock doit progresser.",
    "Mettez en regard 800 ventes, 90 au départ et 110 à la fin."
   ],
   "solution": "800 + 110 − 90 = 820 lampes.",
   "micro": {
    "prompt": "Avec 900 ventes et une baisse de 25 unités en stock, quelle production ?",
    "type": "number",
    "answer": 875,
    "unit": "unités",
    "precision": 0,
    "solution": "900 − 25 = 875 unités.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "answer": 820,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : unités.",
   "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
   "reading": "Piège classique : ignorez les stocks de matières premières (métal, tissu ou bois) tant que vous calculez la production de produits finis."
  },
  {
   "id": "q-achat",
   "group": "quiz",
   "lesson": "achats",
   "case": "Studio Hêtre",
   "doc": {
    "caption": "Studio Hêtre · Prévision trimestrielle · Cas simulé",
    "headers": [
     "Hypothèse",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes de lampes",
      "800"
     ],
     [
      "Stock initial de lampes",
      "90"
     ],
     [
      "Stock final souhaité",
      "110"
     ],
     [
      "Tissu par lampe",
      "2 m"
     ],
     [
      "Stock de tissu initial et final",
      "70 m puis 90 m"
     ],
     [
      "Temps direct par lampe",
      "0,5 h"
     ],
     [
      "Commission par vente",
      "4 €"
     ]
    ]
   },
   "prompt": "Quelle quantité de tissu faut-il acheter ?",
   "source": "Adaptation simulée. Cours, diapos 87–92, 130–131.",
   "hints": [
    "Calculez les produits à fabriquer puis les besoins en tissu.",
    "La consommation correspond à 820 × 2. Ajoutez le supplément de stock de matière."
   ],
   "solution": "À partir des 820 lampes produites (et non des 800 vendues), calculez la consommation de matière en utilisant le programme de production de la leçon 3. 820 × 2 + 90 − 70 = 1 660 m, dont 1 640 m seront consommés.",
   "micro": {
    "prompt": "200 articles nécessitent 3 m chacun. Le stock de tissu diminue de 50 m. Combien acheter ?",
    "type": "number",
    "answer": 550,
    "unit": "m",
    "precision": 0,
    "solution": "200 × 3 − 50 = 550 m.",
    "formula": "Quantité à acheter = Consommation prévue + Stock final souhaité − Stock initial de matière.",
    "reading": "La consommation dépend de la production. Le stock déjà disponible réduit les achats."
   },
   "points": 1,
   "type": "number",
   "unit": "m",
   "answer": 1660,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : m.",
   "formula": "Quantité à acheter = Consommation prévue + Stock final souhaité − Stock initial de matière.",
   "reading": "La consommation dépend de la production. Le stock déjà disponible réduit les achats."
  },
  {
   "id": "q-heures",
   "group": "quiz",
   "lesson": "rh",
   "case": "Studio Hêtre",
   "doc": {
    "caption": "Studio Hêtre · Prévision trimestrielle · Cas simulé",
    "headers": [
     "Hypothèse",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes de lampes",
      "800"
     ],
     [
      "Stock initial de lampes",
      "90"
     ],
     [
      "Stock final souhaité",
      "110"
     ],
     [
      "Tissu par lampe",
      "2 m"
     ],
     [
      "Stock de tissu initial et final",
      "70 m puis 90 m"
     ],
     [
      "Temps direct par lampe",
      "0,5 h"
     ],
     [
      "Commission par vente",
      "4 €"
     ]
    ]
   },
   "prompt": "Quel nombre d’heures directes faut-il prévoir ?",
   "source": "Adaptation simulée. Cours, diapos 93–98, 132–133.",
   "hints": [
    "La fabrication mobilise les heures directes.",
    "Retrouvez le volume à produire, puis appliquez le temps par lampe."
   ],
   "solution": "À partir des 820 lampes produites (et non des 800 vendues), calculez les heures de travail direct en utilisant le programme de production de la leçon 3. (800 + 110 − 90) × 0,5 = 410 h.",
   "micro": {
    "prompt": "Un atelier fabrique 160 unités à 0,25 h chacune. Quel total horaire ?",
    "type": "number",
    "answer": 40,
    "unit": "h",
    "precision": 0,
    "solution": "160 × 0,25 = 40 h.",
    "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
    "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
   },
   "points": 1,
   "type": "number",
   "unit": "h",
   "answer": 410,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : h.",
   "formula": "Heures nécessaires = Volume d’activité à réaliser × Durée par unité.",
   "reading": "Le résultat est une durée ; il faut encore un tarif horaire pour calculer un budget en euros."
  },
  {
   "id": "q-mark",
   "group": "quiz",
   "lesson": "marketing",
   "case": "Studio Hêtre",
   "doc": {
    "caption": "Studio Hêtre · Prévision trimestrielle · Cas simulé",
    "headers": [
     "Hypothèse",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes de lampes",
      "800"
     ],
     [
      "Stock initial de lampes",
      "90"
     ],
     [
      "Stock final souhaité",
      "110"
     ],
     [
      "Tissu par lampe",
      "2 m"
     ],
     [
      "Stock de tissu initial et final",
      "70 m puis 90 m"
     ],
     [
      "Temps direct par lampe",
      "0,5 h"
     ],
     [
      "Commission par vente",
      "4 €"
     ]
    ]
   },
   "prompt": "Quelle enveloppe de commissions faut-il prévoir ?",
   "source": "Adaptation simulée. Cours, diapos 99–104, 134–135.",
   "hints": [
    "Retrouvez l’événement qui déclenche le versement.",
    "Appliquez 4 € aux lampes vendues."
   ],
   "solution": "800 × 4 = 3 200 € de commissions.",
   "micro": {
    "prompt": "500 articles vendus ouvrent droit à 1,50 € de commission chacun. Quel montant ?",
    "type": "number",
    "answer": 750,
    "unit": "€",
    "precision": 0,
    "solution": "500 × 1,50 = 750 €.",
    "formula": "Commissions = Nombre d’unités vendues × Commission par vente.",
    "reading": "Seules les ventes ouvrent droit à la commission du cas."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "answer": 3200,
   "precision": 0,
   "bareme": "1 point pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Commissions = Nombre d’unités vendues × Commission par vente.",
   "reading": "Seules les ventes ouvrent droit à la commission du cas."
  },
  {
   "id": "d-brune-ca",
   "group": "dst",
   "lesson": "ventes",
   "case": "Maison Brune",
   "doc": {
    "caption": "Maison Brune · Dossier du trimestre · Cas simulé",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes prévues",
      "1 600 tabourets à 50 €"
     ],
     [
      "Stock initial et stock final souhaité",
      "180 puis 220 tabourets"
     ],
     [
      "Bois consommé par tabouret",
      "2 kg à 3 €/kg"
     ],
     [
      "Stock initial et stock final de bois",
      "160 puis 150 kg"
     ],
     [
      "Temps et taux directs",
      "0,5 h par tabouret à 18 €/h"
     ],
     [
      "Autres dépenses RH du trimestre",
      "3 200 €"
     ],
     [
      "Frais commerciaux",
      "2 € par tabouret vendu et 4 500 € fixes"
     ],
     [
      "Frais d’usine",
      "1,50 € par heure directe et 6 000 € fixes, dont 1 000 € d’amortissement"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires faut-il budgéter pour le trimestre ?",
   "source": "Adaptation simulée. Cours, diapos 75–80, 128–129.",
   "hints": [
    "Repérez la ligne du contrat de vente.",
    "Multipliez les 1 600 tabourets vendus par le prix de vente."
   ],
   "solution": "1 600 × 50 = 80 000 € de chiffre d’affaires.",
   "micro": {
    "prompt": "800 unités vendues à 55 €. Quel chiffre d’affaires ?",
    "type": "number",
    "answer": 44000,
    "unit": "€",
    "precision": 0,
    "solution": "800 × 55 = 44 000 €.",
    "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
    "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "answer": 80000,
   "precision": 0,
   "bareme": "4 points pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Chiffre d’affaires = Quantité vendue × Prix unitaire de la période.",
   "reading": "Il s’agit des ventes de la période, même si les clients paient plus tard. Les commissions commerciales sont des charges (budget marketing, Leçon 6) : elles ne se déduisent jamais du chiffre d’affaires."
  },
  {
   "id": "d-brune-prod",
   "group": "dst",
   "lesson": "production",
   "case": "Maison Brune",
   "doc": {
    "caption": "Maison Brune · Dossier du trimestre · Cas simulé",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes prévues",
      "1 600 tabourets à 50 €"
     ],
     [
      "Stock initial et stock final souhaité",
      "180 puis 220 tabourets"
     ],
     [
      "Bois consommé par tabouret",
      "2 kg à 3 €/kg"
     ],
     [
      "Stock initial et stock final de bois",
      "160 puis 150 kg"
     ],
     [
      "Temps et taux directs",
      "0,5 h par tabouret à 18 €/h"
     ],
     [
      "Autres dépenses RH du trimestre",
      "3 200 €"
     ],
     [
      "Frais commerciaux",
      "2 € par tabouret vendu et 4 500 € fixes"
     ],
     [
      "Frais d’usine",
      "1,50 € par heure directe et 6 000 € fixes, dont 1 000 € d’amortissement"
     ]
    ]
   },
   "prompt": "Quel volume de tabourets faut-il fabriquer ?",
   "source": "Adaptation simulée. Cours, diapos 81–86, 128–129.",
   "hints": [
    "L’objectif de stock est supérieur au stock d’ouverture.",
    "Retenez les stocks en tabourets puis appliquez ventes + stock final − stock initial."
   ],
   "solution": "1 600 + 220 − 180 = 1 640 tabourets. Le surplus de 40 alimente la réserve.",
   "micro": {
    "prompt": "Une entreprise vend 220 produits, en a 20 au départ et en veut 15 à la fin. Combien en fabriquer ?",
    "type": "number",
    "answer": 215,
    "unit": "unités",
    "precision": 0,
    "solution": "220 + 15 − 20 = 215 produits.",
    "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
    "reading": "Une hausse du stock exige de fabriquer plus que les ventes. Un prélèvement sur le stock réduit la production."
   },
   "points": 4,
   "type": "number",
   "unit": "unités",
   "answer": 1640,
   "precision": 0,
   "bareme": "4 points pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : unités.",
   "formula": "Production nécessaire = Ventes prévues + Stock final souhaité − Stock initial.",
   "reading": "Piège classique : ignorez les stocks de matières premières (métal, tissu ou bois) tant que vous calculez la production de produits finis."
  },
  {
   "id": "d-brune-achats",
   "group": "dst",
   "lesson": "achats",
   "case": "Maison Brune",
   "doc": {
    "caption": "Maison Brune · Dossier du trimestre · Cas simulé",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes prévues",
      "1 600 tabourets à 50 €"
     ],
     [
      "Stock initial et stock final souhaité",
      "180 puis 220 tabourets"
     ],
     [
      "Bois consommé par tabouret",
      "2 kg à 3 €/kg"
     ],
     [
      "Stock initial et stock final de bois",
      "160 puis 150 kg"
     ],
     [
      "Temps et taux directs",
      "0,5 h par tabouret à 18 €/h"
     ],
     [
      "Autres dépenses RH du trimestre",
      "3 200 €"
     ],
     [
      "Frais commerciaux",
      "2 € par tabouret vendu et 4 500 € fixes"
     ],
     [
      "Frais d’usine",
      "1,50 € par heure directe et 6 000 € fixes, dont 1 000 € d’amortissement"
     ]
    ]
   },
   "prompt": "Quelle dépense d’achat de bois faut-il inscrire au budget ?",
   "source": "Adaptation simulée. Cours, diapos 87–92, 130–131.",
   "hints": [
    "Convertissez la fabrication en kilogrammes avant de valoriser.",
    "Calculez 1 640 × 2 puis ajoutez le stock final de bois et retranchez le stock initial. Multipliez les achats par 3 €/kg."
   ],
   "solution": "À partir des 1 640 tabourets produits (et non des 1 600 vendus), calculez la consommation de matière en utilisant le programme de production de la leçon 3. 1 640 × 2 + 150 − 160 = 3 270 kg. Le budget des achats vaut 3 270 × 3 = 9 810 €.",
   "micro": {
    "prompt": "Pour un besoin de 900 kg et une hausse de stock de 30 kg, à 2 €/kg, quel coût ?",
    "type": "number",
    "answer": 1860,
    "unit": "€",
    "precision": 0,
    "solution": "(900 + 30) × 2 = 1 860 €.",
    "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
    "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "answer": 9810,
   "precision": 0,
   "bareme": "4 points pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget des achats = Quantité à acheter × Prix d’achat unitaire.",
   "reading": "Si les achats ne sont pas donnés directement, ajustez la consommation de la variation du stock avant de la valoriser."
  },
  {
   "id": "d-brune-rh",
   "group": "dst",
   "lesson": "rh",
   "case": "Maison Brune",
   "doc": {
    "caption": "Maison Brune · Dossier du trimestre · Cas simulé",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes prévues",
      "1 600 tabourets à 50 €"
     ],
     [
      "Stock initial et stock final souhaité",
      "180 puis 220 tabourets"
     ],
     [
      "Bois consommé par tabouret",
      "2 kg à 3 €/kg"
     ],
     [
      "Stock initial et stock final de bois",
      "160 puis 150 kg"
     ],
     [
      "Temps et taux directs",
      "0,5 h par tabouret à 18 €/h"
     ],
     [
      "Autres dépenses RH du trimestre",
      "3 200 €"
     ],
     [
      "Frais commerciaux",
      "2 € par tabouret vendu et 4 500 € fixes"
     ],
     [
      "Frais d’usine",
      "1,50 € par heure directe et 6 000 € fixes, dont 1 000 € d’amortissement"
     ]
    ]
   },
   "prompt": "Quel est le budget RH total, main-d’œuvre directe comprise ?",
   "source": "Adaptation simulée. Cours, diapos 93–98, 132–133.",
   "hints": [
    "Transformez les unités fabriquées en heures de travail.",
    "Calculez la masse salariale directe sur 1 640 unités, puis ajoutez 3 200 € d’autres charges RH."
   ],
   "solution": "À partir des 1 640 tabourets produits (et non des 1 600 vendus), calculez les heures de travail direct en utilisant le programme de production de la leçon 3. 1 640 × 0,5 = 820 h. 820 × 18 + 3 200 = 17 960 € pour le trimestre.",
   "micro": {
    "prompt": "540 h à 20 €/h et 700 € de recrutement. Quel budget RH ?",
    "type": "number",
    "answer": 11500,
    "unit": "€",
    "precision": 0,
    "solution": "540 × 20 + 700 = 11 500 €.",
    "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
    "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "answer": 17960,
   "precision": 0,
   "bareme": "4 points pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget de personnel = Heures directes × Coût horaire + Autres charges de personnel prévues.",
   "reading": "Le tarif s’applique aux heures. Le forfait de la période s’ajoute une seule fois."
  },
  {
   "id": "d-brune-mark",
   "group": "dst",
   "lesson": "marketing",
   "case": "Maison Brune",
   "doc": {
    "caption": "Maison Brune · Dossier du trimestre · Cas simulé",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes prévues",
      "1 600 tabourets à 50 €"
     ],
     [
      "Stock initial et stock final souhaité",
      "180 puis 220 tabourets"
     ],
     [
      "Bois consommé par tabouret",
      "2 kg à 3 €/kg"
     ],
     [
      "Stock initial et stock final de bois",
      "160 puis 150 kg"
     ],
     [
      "Temps et taux directs",
      "0,5 h par tabouret à 18 €/h"
     ],
     [
      "Autres dépenses RH du trimestre",
      "3 200 €"
     ],
     [
      "Frais commerciaux",
      "2 € par tabouret vendu et 4 500 € fixes"
     ],
     [
      "Frais d’usine",
      "1,50 € par heure directe et 6 000 € fixes, dont 1 000 € d’amortissement"
     ]
    ]
   },
   "prompt": "Quel budget marketing préparer pour le trimestre ?",
   "source": "Adaptation simulée. Cours, diapos 99–104, 134–135.",
   "hints": [
    "Isolez les coûts du service commercial.",
    "Les 2 € de commission s’appliquent aux seules unités vendues. Ajoutez le forfait commercial."
   ],
   "solution": "1 600 × 2 + 4 500 = 7 700 € de frais commerciaux.",
   "micro": {
    "prompt": "900 ventes à 3 € de commission et 4 000 € fixes. Quel budget marketing ?",
    "type": "number",
    "answer": 6700,
    "unit": "€",
    "precision": 0,
    "solution": "900 × 3 + 4 000 = 6 700 €.",
    "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
    "reading": "Les articles fabriqués puis stockés ne génèrent pas de commission de vente."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "answer": 7700,
   "precision": 0,
   "bareme": "4 points pour la valeur correcte, 0 sinon.",
   "format": "Saisissez un nombre entier. Unité attendue : €.",
   "formula": "Budget commercial = Nombre de ventes × Commission unitaire + Frais commerciaux fixes.",
   "reading": "Attention au changement d’inducteur : on revient ici aux unités vendues (1 600 tabourets), et non aux unités produites."
  }
 ]
};
