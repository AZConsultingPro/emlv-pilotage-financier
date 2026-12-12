window.C3DATA = {
 "lessons": [
  {
   "id": "exception",
   "title": "Choisir l’écart qui mérite une enquête",
   "objectif": "O7",
   "slides": "141–147, 187–191",
   "mission": "Vous présentez à la responsable de Lumen deux lignes de dépenses pour la production effectivement réalisée. Choisissez où consacrer une heure d’analyse.",
   "why": "La comparaison sert à déclencher une décision. Une hausse de dépenses peut venir d’une augmentation normale du volume. Recalculez la référence au volume réellement produit avant de vous prononcer.",
   "terms": "Le contrôle budgétaire compare le réalisé à une référence, examine les causes possibles et suit les actions décidées. La gestion par exception repose sur trois filtres. La matérialité mesure le poids de l’écart en euros et en pourcentage. La tendance et la récurrence distinguent un incident isolé d’une dérive. La contrôlabilité suppose un levier d’action et une pièce vérifiable.",
   "table": {
    "caption": "Atelier Lumen · Coûts mensuels simulés, au même volume produit",
    "headers": [
     "Poste",
     "Coût standard du mois",
     "Coût réel du mois",
     "Tendance des deux mois précédents"
    ],
    "rows": [
     [
      "Main-d’œuvre directe",
      "45 000 €",
      "48 000 €",
      "+2 %, puis +4 %"
     ],
     [
      "Maintenance",
      "6 000 €",
      "6 060 €",
      "+2 %, puis +1 %"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Lisez la ligne « Main-d’œuvre directe ». Les 45 000 € sont les coûts autorisés pour la production de ce mois. Les 48 000 € correspondent à la dépense constatée, sur la même période et le même périmètre.",
   "formula": "Écart sur coût = coût réel − coût de référence. Écart relatif (%) = écart ÷ coût de référence × 100.",
   "variables": "Tous les coûts sont en euros du mois. Pour un coût, un écart positif est défavorable (D) au résultat et un écart négatif est favorable (F), toutes choses égales par ailleurs. Un écart nul signifie égalité avec la référence.",
   "steps": [
    "Tapez 48 000 − 45 000 = +3 000 € D. Le coût de l’équipe dépasse sa référence.",
    "Tapez (3 000 ÷ 45 000) × 100 ≈ +6,7 %. Les deux taux précédents étaient +2 % et +4 %.",
    "En maintenance, 6 060 − 6 000 = +60 € D, soit +1 %. Sur ces deux lignes, interrogez d’abord l’équipe sur le surcoût de main-d’œuvre, plus élevé et croissant."
   ],
   "meaning": "La MOD passe les trois filtres. Le surcoût est important (+3 000 € D, soit +6,7 %), la dérive s’accentue et l’atelier peut agir sur le planning. Demandez les pointages par commande pour vérifier le rôle des urgences. Si vous modifiez le planning, mesurez ensuite l’évolution des heures à production comparable.",
   "limit": "Un dépassement peut accompagner une activité profitable ou une commande urgente. Un pourcentage sur une référence nulle est indéfini. Tenez compte du coût de l’enquête et de la capacité du service à agir.",
   "next": "Calculez un écart relatif sur Studio Nacré, puis hiérarchisez les postes à investiguer sur Atelier Lise et Agence Iris en croisant montant, tendance et contrôlabilité.",
   "glossary": [
    "Écart",
    "Gestion par exception",
    "Budget flexible",
    "Favorable ou défavorable"
   ],
   "transition": "Vous savez désormais filtrer les écarts qui méritent une enquête. Pour chiffrer précisément ce qui était attendu, il faut d’abord bâtir la référence unitaire : la fiche de coût standard d’un sac."
  },
  {
   "id": "standard",
   "title": "Construire la fiche de coût standard d’un sac",
   "objectif": "O7",
   "slides": "148–153",
   "mission": "La responsable industrielle de Meridian Outdoor Gear veut une référence avant le lancement d’une série de sacs. Chiffrez chaque ligne de fabrication pour un sac.",
   "why": "Une quantité seule ne dit pas ce que coûte un produit. Une heure-machine, une heure de travail et un mètre de tissu doivent d’abord être valorisés avant de pouvoir additionner les montants.",
   "terms": "Un standard pratique décrit des conditions normales et réalisables de travail. La fiche de coût standard associe à chaque ressource une consommation par unité et un tarif par unité de ressource.",
   "table": {
    "caption": "Meridian Outdoor Gear · Standards de production d’un sac à dos simulé",
    "headers": [
     "Ligne de fabrication",
     "Consommation standard par sac",
     "Tarif standard"
    ],
    "rows": [
     [
      "Tissu",
      "2 m",
      "5 €/m"
     ],
     [
      "Main-d’œuvre directe",
      "0,5 h",
      "18 €/h"
     ],
     [
      "Frais généraux variables",
      "0,5 h de MOD",
      "3 €/h"
     ],
     [
      "Frais généraux fixes",
      "0,5 h de MOD",
      "15 €/h"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Suivez la ligne « Main-d’œuvre directe » : la colonne du milieu indique 0,5 heure pour fabriquer un sac ; la troisième indique le prix d’une heure. Les frais généraux utilisent les mêmes heures comme base de répartition. Les 15 €/h proviennent du budget fixe d’usine du Module 2 (150 000 €/an ÷ 10 000 h normales, ou 37 500 €/T1 ÷ 2 500 h normales) ; ce taux sera réutilisé pour l’écart de capacité en Leçon 6.",
   "formula": "Coût standard de la ligne = consommation standard par produit × tarif standard. Coût standard de production par produit = somme des coûts des lignes.",
   "variables": "Les mètres par sac multipliés par les euros par mètre donnent des €/sac. De même, h/sac × €/h donne des €/sac. MOD signifie main-d’œuvre directe.",
   "steps": [
    "Tissu : 2 × 5 = 10 €/sac. Main-d’œuvre directe : 0,5 × 18 = 9 €/sac.",
    "Frais variables : 0,5 × 3 = 1,50 €/sac. Frais fixes imputés : 0,5 × 15 = 7,50 €/sac.",
    "Additionnez 10 + 9 + 1,50 + 7,50 = 28 €/sac. Pour 4 500 sacs réellement produits, le coût de production standard imputé est 4 500 × 28 = 126 000 €."
   ],
   "meaning": "La fiche fournit le même point de comparaison aux achats, à la production et aux RH. Le coût de production variable standard est 20,50 €/sac ; le cas de ventes ajoute 4 € de frais commerciaux variables pour obtenir 24,50 €/sac vendu.",
   "limit": "Les 7,50 € de frais fixes par sac résultent d’une répartition sur la capacité normale. Fabriquer un sac de plus ne crée pas automatiquement 7,50 € supplémentaires de dépense fixe.",
   "next": "Construisez une fiche pour un autre produit dont les frais indirects utilisent les heures-machine.",
   "glossary": [
    "Coût standard",
    "Inducteur",
    "Main-d’œuvre directe",
    "Imputation des frais fixes"
   ],
   "transition": "Votre fiche standard de 28 €/sac pose les quantités et tarifs de référence pour chaque ressource. Vous ouvrez maintenant l’analyse des écarts de coûts directs en commençant par les matières premières : prix d’achat vs consommation."
  },
  {
   "id": "matieres",
   "title": "Séparer prix d’achat et consommation de matières",
   "objectif": "O8",
   "slides": "154–159, 193–194",
   "mission": "À la clôture du T1, la responsable achats reçoit la facture de tissu et le relevé de l’atelier. Expliquez le dépassement sur les 4 500 sacs fabriqués.",
   "why": "Comparer un coût réel à une facture prévisionnelle mélange deux phénomènes. En gardant la quantité réelle constante pour le prix, puis le prix standard constant pour la quantité, on peut chiffrer chacune des deux contributions.",
   "terms": "La quantité standard autorisée est la quantité de matière prévue pour le volume réellement produit. L’écart sur prix mesure le changement de tarif. L’écart sur quantité mesure la surconsommation ou l’économie physique valorisée au tarif de référence.",
   "table": {
    "caption": "Meridian Outdoor Gear · Tissu du sac à dos au T1 simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Production réelle",
      "4 500 sacs"
     ],
     [
      "Tissu autorisé par sac",
      "2 m/sac"
     ],
     [
      "Prix standard du tissu",
      "5 €/m"
     ],
     [
      "Tissu utilisé, acheté au même prix sur la période",
      "9 200 m"
     ],
     [
      "Prix réel de ce tissu",
      "5,20 €/m"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Repérez les 4 500 sacs produits. Les 9 200 m utilisés se lisent sur une autre ligne : ils décrivent la matière, pas le produit fini. Les 5 €/m et 5,20 €/m concernent le même tissu.",
   "formula": "QS = production réelle × consommation standard par produit. Prix = (PR − PS) × QR. Quantité = (QR − QS) × PS.",
   "variables": "QS et QR se lisent en mètres autorisés et utilisés. PR et PS sont les prix réel et standard en €/m. Les deux écarts sont en euros de coûts. Une valeur positive est D. Pour le DST, calculez toujours QS sur la production réelle (4 500 sacs), jamais sur les ventes ni sur la production initialement budgétée (4 400 sacs au Module 2).",
   "steps": [
    "Calculez QS : 4 500 × 2 = 9 000 m. L’atelier a utilisé 200 m au-delà du standard.",
    "À la calculatrice : (5,20 − 5,00) × 9 200 = +1 840 € D. Puis (9 200 − 9 000) × 5 = +1 000 € D.",
    "Réconciliez : +1 840 + 1 000 = +2 840 € D. Contrôle direct : 9 200 × 5,20 − 9 000 × 5 = 47 840 − 45 000 = +2 840 €."
   ],
   "meaning": "Pourquoi pondérer l’écart de prix par QR et l’écart de quantité par PS ? Le coût intermédiaire QR × PS (46 000 €) s’annule dans la somme des deux effets, (47 840 − 46 000) + (46 000 − 45 000). On obtient une réconciliation exacte, Ep + Eq = Cr − Cs, sans écart mixte résiduel. Au T1, le prix et la consommation de tissu augmentent. Demandez aux achats les factures détaillées et à l’atelier les bons de sortie de tissu.",
   "limit": "Le cas simplifie les flux : la quantité utilisée est valorisée au prix indiqué. Avec des achats distincts des consommations et des stocks à plusieurs prix, documentez les deux bases avant de calculer.",
   "next": "Appliquez le même pont au bois de Cascade Furniture, exprimé en pieds-planche.",
   "glossary": [
    "Quantité standard autorisée",
    "Écart sur prix des matières",
    "Écart sur quantité des matières",
    "Favorable ou défavorable"
   ],
   "transition": "La même mécanique de décomposition (prix × quantité réelle ; quantité × prix standard) se transpose maintenant au deuxième coût direct de l’atelier : le taux horaire et le rendement de la main-d’œuvre directe."
  },
  {
   "id": "main-oeuvre",
   "title": "Distinguer ce que coûtent les heures et combien il en faut",
   "objectif": "O8",
   "slides": "160–165, 195–196",
   "mission": "Vous préparez un entretien entre la responsable RH et le chef d’atelier. À partir du pointage, expliquez pourquoi la main-d’œuvre coûte moins cher au total malgré des heures supplémentaires par rapport au standard.",
   "why": "Une économie sur le tarif horaire peut masquer un dépassement du temps de fabrication. Décomposer la différence permet de poser une question différente à chaque service.",
   "terms": "La main-d’œuvre directe est le temps imputable au produit. Le taux horaire est le coût d’une heure. L’écart de rendement mesure l’effet de la différence d’heures à tarif standard.",
   "table": {
    "caption": "Meridian Outdoor Gear · Pointage de la production du T1 simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Sacs fabriqués",
      "4 500"
     ],
     [
      "Standard de montage",
      "0,5 h/sac"
     ],
     [
      "Taux standard de montage",
      "18 €/h"
     ],
     [
      "Heures effectivement payées",
      "2 300 h"
     ],
     [
      "Taux moyen effectivement payé",
      "17,50 €/h"
     ]
    ],
    "focus": [
     3,
     1
    ]
   },
   "locate": "Les 2 300 heures sont les heures réelles du trimestre. Les heures autorisées pour produire les 4 500 sacs se déduisent de la deuxième ligne ; elles portent sur le même T1.",
   "formula": "HS = production réelle × heures standards par produit. Taux = (TR − TS) × HR. Rendement = (HR − HS) × TS.",
   "variables": "HR et HS sont les heures réelles et standards autorisées. TR et TS sont les coûts horaires réel et standard, en €/h. Un écart de coût négatif est F.",
   "steps": [
    "Calculez HS : 4 500 × 0,5 = 2 250 h.",
    "Effet du taux : (17,50 − 18) × 2 300 = −1 150 € F. Effet des heures : (2 300 − 2 250) × 18 = +900 € D.",
    "Somme signée : −1 150 + 900 = −250 € F. Contrôle : 2 300 × 17,50 − 2 250 × 18 = 40 250 − 40 500 = −250 €."
   ],
   "meaning": "L’économie de taux (−1 150 € F) dépasse le coût des 50 heures supplémentaires (+900 € D). Ce profil « taux F + rendement D » peut évoquer le recours à des profils plus juniors ou à des intérimaires, moins chers à l’heure mais ayant besoin de plus de temps sur cette série. Ce n’est qu’une hypothèse. Vérifiez les fiches de paie et les fiches de pointage par tâche avant de conclure. Des reprises de fabrication peuvent aussi expliquer les heures supplémentaires.",
   "limit": "Le calcul ne prouve ni le niveau d’expérience des équipes ni la cause des heures en plus. Un changement de produit, des reprises de qualité ou une panne peuvent modifier le temps nécessaire.",
   "next": "Décomposez l’effet taux et l’effet rendement sur Cascade Furniture, Pinecrest Bakery, Équipe Saphir et Atelier Noroît, où un taux horaire plus bas masque un dépassement d’heures.",
   "glossary": [
    "Main-d’œuvre directe",
    "Heures standards autorisées",
    "Écart sur taux",
    "Écart de rendement"
   ],
   "transition": "Fin de la Séquence 1 : les coûts directs (matières et MOD) sont décomposés. La Séquence 2 applique la même rigueur aux frais indirects d’atelier — d’abord variables, puis fixes — avant de basculer sur la marge commerciale et l’enquête terrain."
  },
  {
   "id": "frais-variables",
   "title": "Analyser les frais indirects variables",
   "objectif": "O8",
   "slides": "166–171, 197–198",
   "mission": "Le responsable de centre vous confie le relevé des consommables indirects et de l’énergie variable. Isolez l’effet des dépenses et celui des heures utilisées par Meridian Outdoor Gear.",
   "why": "Les frais indirects réunissent plusieurs ressources. Le total de la facture se compare au montant autorisé pour les heures effectivement travaillées, puis au montant autorisé pour la production réelle.",
   "terms": "Un inducteur est la grandeur utilisée pour rattacher le coût à l’activité. Dans cet atelier, les heures de main-d’œuvre directe servent d’inducteur aux frais généraux variables.",
   "table": {
    "caption": "Meridian Outdoor Gear · Frais indirects variables au T1 simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Frais variables réellement engagés",
      "7 360 €"
     ],
     [
      "Heures réelles de MOD",
      "2 300 h"
     ],
     [
      "Heures standards pour la production réelle",
      "2 250 h"
     ],
     [
      "Taux standard des frais variables",
      "3 €/h de MOD"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Sur la ligne « Heures réelles », lisez 2 300 h. La ligne suivante indique 2 250 h autorisées. Les deux lignes deviennent des euros quand vous les multipliez par 3 €/h.",
   "formula": "Dépenses = frais variables réels − HR × taux standard. Rendement = (HR − HS) × taux standard.",
   "variables": "HR et HS représentent les heures réelles et standards de l’inducteur. Le taux standard en €/h transforme une différence physique en euros. Un surcoût est positif (D).",
   "steps": [
    "Budget pour les heures réelles : 2 300 × 3 = 6 900 €. Dépenses : 7 360 − 6 900 = +460 € D.",
    "Budget autorisé au volume réel produit : 2 250 × 3 = 6 750 €. Rendement : 6 900 − 6 750 = +150 € D.",
    "Les deux écarts donnent +610 € D. Retrouvez ce total avec 7 360 − 6 750 = +610 €. Le coût moyen constaté par heure est de 7 360 ÷ 2 300 = 3,20 €/h."
   ],
   "meaning": "La MOD sert ici d’inducteur. L’écart de rendement des frais variables (+150 € D) est la conséquence mécanique des 50 heures supplémentaires de l’atelier, à 3 €/h. L’écart de dépense (+460 € D) combine l’effet des prix des consommables et de l’énergie et celui des quantités consommées par heure travaillée. Rapprochez les factures des relevés de consommation pour distinguer ces effets.",
   "limit": "Le taux réel moyen résume plusieurs dépenses. Pour agir sur une consommation précise, consultez factures et relevés par nature. Vérifiez aussi l’inducteur du cas : il peut s’agir d’heures-machine.",
   "next": "Sur Cascade, vérifiez si une dépense conforme par heure suffit à obtenir un écart global nul.",
   "glossary": [
    "Frais généraux variables",
    "Inducteur",
    "Écart sur dépenses",
    "Écart de rendement"
   ],
   "transition": "Les frais variables suivent les heures de l’atelier ; les frais fixes, eux, restent engagés même si l’atelier tourne au ralenti. La leçon suivante sépare le dépassement de budget de la sous-utilisation (ou sur-utilisation) de la capacité normale."
  },
  {
   "id": "frais-fixes",
   "title": "Distinguer dépassement du budget et utilisation de la capacité",
   "objectif": "O8",
   "slides": "172–178, 199–200",
   "mission": "La direction demande pourquoi Meridian Outdoor Gear impute moins de frais fixes que prévu. Utilisez le budget du trimestre et la capacité normale pour distinguer dépense et volume de production.",
   "why": "Le loyer du local reste dû lorsqu’on produit moins. La fiche du produit impute pourtant un montant fixe par heure standard de production. Une baisse de production laisse une partie des coûts fixes budgétés non imputée.",
   "terms": "La capacité normale sert de dénominateur au taux de répartition. Les frais fixes imputés sont le taux de répartition multiplié par les heures standards correspondant à la production réelle.",
   "table": {
    "caption": "Meridian Outdoor Gear · Budget et capacité du T1 simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Coûts fixes prévus pour le trimestre",
      "37 500 €"
     ],
     [
      "Capacité normale du trimestre",
      "2 500 h standards"
     ],
     [
      "Heures standards autorisées pour les sacs produits",
      "2 250 h"
     ],
     [
      "Heures réelles de l’atelier",
      "2 300 h"
     ],
     [
      "Coûts fixes réellement engagés",
      "38 200 €"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "La capacité normale, 2 500 h, concerne le budget de 37 500 €. Pour l’imputation au T1, repérez les heures standards des sacs effectivement produits. Le pointage des heures réelles est une information distincte.",
   "formula": "Taux prédéterminé = budget fixe ÷ capacité normale. Budget = fixes réels − fixes budgétés. Volume = fixes budgétés − HS × taux prédéterminé.",
   "variables": "Le taux est en €/h standard. HS désigne les heures standards associées au volume réellement fabriqué. Tous les coûts fixes portent sur le trimestre. En méthode à deux écarts (budget / volume), les heures réelles (HR) n’interviennent jamais : l’imputation des frais fixes utilise toujours les heures standards autorisées (HS) pour la production réelle.",
   "steps": [
    "Calculez le taux : 37 500 ÷ 2 500 = 15 €/h. Imputez sur les sacs produits : 2 250 × 15 = 33 750 €.",
    "Écart sur budget : 38 200 − 37 500 = +700 € D. Écart de volume : 37 500 − 33 750 = +3 750 € D.",
    "Le rapprochement donne +4 450 € D : 38 200 − 33 750 = +4 450 €. Les 250 heures de capacité non absorbée correspondent à 250 × 15 = 3 750 €."
   ],
   "meaning": "Le dépassement du budget est de +700 € D. Comme HS < Hn (2 250 h contre 2 500 h), la sous-activité entraîne une sous-imputation de +3 750 € D. À l’inverse, si HS > Hn, la suractivité entraîne une sur-imputation (écart F). Chez Atelier Vitra, cet effet favorable peut masquer un dépassement budgétaire. Examinez séparément les dépenses et le planning de production.",
   "limit": "Les 3 750 € représentent une sous-imputation comptable. Ils ne constituent pas une facture évitable de 3 750 €. Une saison creuse peut expliquer une capacité sous-utilisée.",
   "next": "Distinguez écart de budget et sous-activité sur Cascade Furniture, Centre Pollen et Atelier Noroît, puis observez un mois en suractivité sur Atelier Vitra.",
   "glossary": [
    "Capacité normale",
    "Imputation des frais fixes",
    "Écart sur budget",
    "Écart de volume des frais fixes"
   ],
   "transition": "Tous les écarts de coûts de production sont désormais maîtrisés. Changement de lunette — et de convention de signe — pour la Leçon 7 : vous analysez le haut du compte de résultat en isolant l’effet prix et l’effet volume sur la marge commerciale."
  },
  {
   "id": "ecarts-ventes",
   "title": "Expliquer l’effet du prix et du volume des ventes",
   "objectif": "O9",
   "slides": "179–185, 201–202",
   "mission": "Le directeur commercial de Meridian Outdoor Gear a vendu davantage de sacs à un prix unitaire plus bas. Utilisez la marge pour préciser ce que ces deux changements ont apporté au T1.",
   "why": "Une vente supplémentaire occasionne aussi des coûts variables. Pour connaître son effet sur la marge, chaque unité supplémentaire est valorisée à la marge budgétée.",
   "terms": "La marge sur coûts variables unitaire (MCV) est le prix de vente moins le coût variable par unité vendue. Le budget flexible applique les conditions unitaires prévues aux ventes effectivement réalisées.",
   "table": {
    "caption": "Meridian Outdoor Gear · Ventes du T1 simulé, coût variable par unité inchangé",
    "headers": [
     "Donnée",
     "Budget initial",
     "Réalisé"
    ],
    "rows": [
     [
      "Sacs vendus",
      "4 000",
      "4 300"
     ],
     [
      "Prix moyen facturé",
      "80 €/sac",
      "78 €/sac"
     ],
     [
      "Coût variable, production et distribution",
      "24,50 €/sac",
      "24,50 €/sac"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Dans la colonne « Réalisé », repérez les 4 300 sacs vendus. Le volume de production de 4 500 sacs, utilisé pour les coûts de l’atelier, n’intervient pas dans ce dossier de ventes.",
   "formula": "Prix de vente = (prix réel − prix budgété) × ventes réelles. Volume de ventes = (ventes réelles − ventes budgétées) × MCV unitaire budgétée.",
   "variables": "Les prix et marges sont en €/sac vendu. Les quantités sont des sacs vendus au T1. La convention de signe s’inverse. Sur les coûts (Leçons 1 à 6), + = D et − = F. Sur les marges et les ventes (Leçon 7), + = F et − = D. Jugez toujours l’impact sur le résultat avant de qualifier le signe.",
   "steps": [
    "Retrouvez la MCV budgétée : 80 − 24,50 = 55,50 €/sac. Effet du volume : (4 300 − 4 000) × 55,50 = +16 650 € F.",
    "Effet du prix : (78 − 80) × 4 300 = −8 600 € D. Somme signée : +16 650 − 8 600 = +8 050 € F.",
    "Reconstituez les trois marges : 4 000 × 55,50 = 222 000 € au budget ; 4 300 × 55,50 = 238 650 € au flexible ; 4 300 × (78 − 24,50) = 230 050 € au réalisé."
   ],
   "meaning": "Chaque sac vendu en plus entraîne aussi 24,50 € de coûts variables. Valorisez donc l’écart de volume à la MCV unitaire budgétée (80 − 24,50 = 55,50 €), jamais au prix de vente de 80 €. Avec une remise de 2 €/sac (MCV ramenée de 55,50 € à 53,50 €), il faut vendre au moins 4 150 sacs (222 000 ÷ 53,50 ≈ 4 150) pour préserver la marge budgétée de 222 000 €. À 4 300 sacs, le gain de volume couvre la remise et la marge progresse de 8 050 €.",
   "limit": "Ce pont isole prix et volume avec un coût variable unitaire constant de 24,50 €. S’il change, ajoutez l’effet de coût : (coût variable budgété − coût variable réel) × ventes réelles. Le coût de production complet de 28 € du sac inclut des frais fixes et couvre un autre périmètre.",
   "next": "Décomposez une remise sur Comptoir Quartz et Service Cèdre, puis testez le cas inverse sur Studio Rive où une hausse de prix compense une baisse de volume. Explorez aussi le simulateur de marge commerciale pour repérer le seuil de volume à partir duquel la remise de 2 € devient rentable (4 150 sacs).",
   "glossary": [
    "Écart sur prix de vente",
    "Écart sur volume des ventes",
    "Marge sur coûts variables",
    "Budget flexible"
   ],
   "transition": "Vous disposez maintenant de toute la boîte à outils chiffrée (coûts directs, frais indirects et marge). Mais un écart ne prouve jamais une faute à lui seul : la dernière leçon relie les signaux entre services et identifie quelles preuves terrain exiger avant toute décision."
  },
  {
   "id": "enquete",
   "title": "Relier les écarts et demander une preuve",
   "objectif": "O9",
   "slides": "186–191, 203–205",
   "mission": "Chez Pinecrest Bakery, le propriétaire veut comprendre la hausse des coûts du pain. Préparez deux questions pour les services et choisissez les pièces qui permettront de trancher.",
   "why": "Un total donne l’ampleur financière du problème. Les composantes peuvent s’ajouter ou se compenser. Les documents du terrain permettent à l’enquête d’aller au-delà des hypothèses.",
   "terms": "Une hypothèse d’enquête est une explication testable. Un bon de sortie, un relevé de rebuts, un pointage ou une facture peut la confirmer ou l’infirmer. Le service consulté est un interlocuteur pour la vérification.",
   "table": {
    "caption": "Pinecrest Bakery · Dossier du mois simulé",
    "headers": [
     "Poste pour 5 000 pains produits",
     "Standard",
     "Réel"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg à 1,55 €/kg"
     ],
     [
      "Main-d’œuvre directe",
      "0,20 h/pain à 15 €/h",
      "1 050 h à 14,50 €/h"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Lisez les deux colonnes de la ligne farine. Le standard est exprimé par pain, le réalisé sur tout le mois. Ramenez le standard aux 5 000 pains avant toute comparaison.",
   "formula": "Écart de coût global = composante prix ou taux + composante quantité ou rendement. Établissez ensuite constat, hypothèse, pièce à obtenir et action conditionnelle.",
   "variables": "Une même convention de coût s’applique aux quatre montants. Gardez le signe de chaque écart avant d’additionner. Les quantités de farine et les heures de MOD se rapprochent séparément.",
   "steps": [
    "Farine : 5 000 × 2 = 10 000 kg autorisés. Prix : (1,55 − 1,50) × 10 300 = +515 € D. Quantité : (10 300 − 10 000) × 1,50 = +450 € D. Total +965 € D.",
    "MOD : 5 000 × 0,20 = 1 000 h autorisées. Taux : (14,50 − 15) × 1 050 = −525 € F. Rendement : (1 050 − 1 000) × 15 = +750 € D. Total +225 € D.",
    "Commencez par un fait vérifiable : +300 kg de farine consommés. Demandez aux achats les factures par lot, à la production les bons de sortie et les rebuts du même lot. Puis confrontez les pointages aux interruptions et à la composition des équipes."
   ],
   "meaning": "Proposez une décision conditionnelle : si un lot défectueux explique les pertes, convenez d’un contrôle qualité avec le fournisseur ; si la cause est un réglage d’atelier, testez ce réglage puis mesurez de nouveau les pertes.",
   "limit": "Les écarts de farine portent sur les prix et les quantités. Les données ne permettent pas d’attribuer la totalité des 965 € aux achats. L’économie de taux horaire ne démontre ni l’inexpérience ni la qualité du travail.",
   "next": "Dans un autre dossier, l’achat moins cher s’accompagne de pertes de matières. Sélectionnez les pièces utiles avant de juger l’économie.",
   "glossary": [
    "Hypothèse d’enquête",
    "Gestion par exception",
    "Écart sur prix des matières",
    "Écart de rendement"
   ],
   "transition": "Fin du Module 4 et du Chapitre 3 : vous avez parcouru l’intégralité de la boucle du pilotage budgétaire — du comportement des coûts (M1) à la construction du budget directeur (M2), puis à la trésorerie et au budget flexible (M3), jusqu’à la décomposition des écarts et l’enquête sur pièces (M4)."
  }
 ],
 "glossary": [
  {
   "term": "Écart",
   "aliases": [
    "écarts",
    "différence budgétaire"
   ],
   "definition": "Différence entre un montant observé et une référence établie pour la même période et le même périmètre.",
   "unit": "€ pour un montant ; % si l’écart est rapporté à une référence non nulle.",
   "example": "48 000 − 45 000 = +3 000 € sur les coûts.",
   "limit": "Pour comparer l’efficience, ajustez la référence au volume réellement produit.",
   "lesson": "exception",
   "related": [
    "Budget flexible",
    "Favorable ou défavorable"
   ],
   "slides": "141–147, 187–191"
  },
  {
   "term": "Gestion par exception",
   "aliases": [
    "écart significatif",
    "écarts significatifs"
   ],
   "definition": "Choix des écarts dont l’enquête justifie le temps et les moyens mobilisés.",
   "unit": "Comparer montant en €, écart relatif en % et tendance.",
   "example": "Un surcoût contrôlable de 6,7 % après 2 % puis 4 % mérite un examen.",
   "limit": "Considérez les conséquences opérationnelles et le coût de la vérification.",
   "lesson": "exception",
   "related": [
    "Écart",
    "Hypothèse d’enquête"
   ],
   "slides": "141–147, 187–191"
  },
  {
   "term": "Budget flexible",
   "aliases": [
    "standard au volume réel",
    "budget ajusté"
   ],
   "definition": "Budget recalculé au volume réellement observé en conservant les hypothèses unitaires initiales et la règle des coûts fixes.",
   "unit": "€ à un niveau d’activité précisé.",
   "example": "4 300 ventes × 55,50 € de marge budgétée = 238 650 €.",
   "limit": "Un budget flexible de ventes utilise les unités vendues. Un standard de production utilise les articles fabriqués.",
   "lesson": "ecarts-ventes",
   "related": [
    "Marge sur coûts variables",
    "Quantité standard autorisée"
   ],
   "slides": "179–185, 201–202"
  },
  {
   "term": "Favorable ou défavorable",
   "aliases": [
    "favorable",
    "défavorable",
    "favorables",
    "défavorables"
   ],
   "definition": "Qualification de l’effet d’un écart par rapport à la référence. Une économie de coût est favorable ; une hausse de marge est favorable.",
   "unit": "F pour favorable, D pour défavorable, sans lettre pour un écart nul.",
   "example": "Un coût de −250 € par rapport au standard donne 250 € F ; une marge de −250 € par rapport au budget donne 250 € D.",
   "limit": "La qualification ne prouve aucune cause opérationnelle.",
   "lesson": "exception",
   "related": [
    "Écart",
    "Hypothèse d’enquête"
   ],
   "slides": "141–147, 187–191"
  },
  {
   "term": "Coût standard",
   "aliases": [
    "coûts standards",
    "fiche de coût standard",
    "standard pratique"
   ],
   "definition": "Coût prédéterminé pour fabriquer une unité dans des conditions précisées.",
   "unit": "€/unité fabriquée.",
   "example": "(2 × 5) + (0,5 × 18) + (0,5 × 3) + (0,5 × 15) = 28 €/sac.",
   "limit": "La fiche distingue fabrication et distribution ; les postes comparés doivent couvrir le même périmètre.",
   "lesson": "standard",
   "related": [
    "Inducteur",
    "Main-d’œuvre directe"
   ],
   "slides": "148–153"
  },
  {
   "term": "Inducteur",
   "aliases": [
    "inducteurs",
    "base de répartition",
    "inducteur horaire"
   ],
   "definition": "Grandeur physique à laquelle on rapporte une dépense pour l’expliquer ou la répartir.",
   "unit": "Heures-machine, heures de MOD, mètres ou autre base adaptée.",
   "example": "2 300 h de MOD × 3 €/h donnent 6 900 € de frais variables autorisés pour ces heures.",
   "limit": "Une heure-machine et une heure de travail peuvent avoir des tarifs et des volumes différents.",
   "lesson": "standard",
   "related": [
    "Frais généraux variables",
    "Imputation des frais fixes"
   ],
   "slides": "148–153"
  },
  {
   "term": "Main-d’œuvre directe",
   "aliases": [
    "MOD",
    "main d’œuvre directe",
    "travail direct"
   ],
   "definition": "Temps de travail rattaché à un produit ou à une prestation identifiable.",
   "unit": "h, h/unité et €/h.",
   "example": "0,5 h/sac × 18 €/h = 9 €/sac.",
   "limit": "Les heures d’un service administratif peuvent relever d’un autre budget.",
   "lesson": "main-oeuvre",
   "related": [
    "Écart sur taux",
    "Heures standards autorisées"
   ],
   "slides": "160–165, 195–196"
  },
  {
   "term": "Quantité standard autorisée",
   "aliases": [
    "QS",
    "quantités standards autorisées",
    "quantité standard"
   ],
   "definition": "Quantité de matière qu’aurait dû consommer le volume réellement produit selon la fiche.",
   "unit": "kg, mètres ou autre unité physique de matière.",
   "example": "À 2 m de tissu par sac et 4 500 sacs fabriqués, QS = 9 000 m.",
   "limit": "Une prévision de ventes ne donne pas la production réelle.",
   "lesson": "matieres",
   "related": [
    "Coût standard",
    "Écart sur quantité des matières"
   ],
   "slides": "154–159, 193–194"
  },
  {
   "term": "Écart sur prix des matières",
   "aliases": [
    "écart sur prix des matières premières",
    "prix des matières",
    "EPM"
   ],
   "definition": "Différence entre prix réel et standard, appliquée à la quantité réellement valorisée.",
   "unit": "€ de coût ; (PR − PS) × QR.",
   "example": "(5,20 − 5) × 9 200 = +1 840 € D.",
   "limit": "Vérifiez si la mesure porte sur des achats ou des consommations, notamment en présence de stocks.",
   "lesson": "matieres",
   "related": [
    "Écart sur quantité des matières",
    "Quantité standard autorisée"
   ],
   "slides": "154–159, 193–194"
  },
  {
   "term": "Écart sur quantité des matières",
   "aliases": [
    "EQM",
    "écart sur quantité",
    "écarts sur quantités"
   ],
   "definition": "Valeur au prix standard d’un excédent ou d’une économie de matière par rapport à la quantité autorisée.",
   "unit": "€ de coût ; (QR − QS) × PS.",
   "example": "(9 200 − 9 000) × 5 = +1 000 € D.",
   "limit": "Une surconsommation peut avoir plusieurs causes qui nécessitent des pièces.",
   "lesson": "matieres",
   "related": [
    "Quantité standard autorisée",
    "Hypothèse d’enquête"
   ],
   "slides": "154–159, 193–194"
  },
  {
   "term": "Heures standards autorisées",
   "aliases": [
    "HS",
    "heures standard autorisées",
    "heures standards"
   ],
   "definition": "Temps de référence nécessaire pour fabriquer la quantité réellement produite.",
   "unit": "heures de l’inducteur.",
   "example": "4 500 sacs × 0,5 h/sac = 2 250 h standards.",
   "limit": "Pour les frais fixes, ces heures diffèrent de la capacité normale.",
   "lesson": "main-oeuvre",
   "related": [
    "Capacité normale",
    "Écart de rendement"
   ],
   "slides": "160–165, 195–196"
  },
  {
   "term": "Écart sur taux",
   "aliases": [
    "écart sur taux de MOD",
    "effet taux",
    "taux horaire"
   ],
   "definition": "Effet du coût horaire réel comparé au coût horaire standard sur les heures réellement utilisées.",
   "unit": "€ de coût ; (TR − TS) × HR.",
   "example": "(17,50 − 18) × 2 300 = −1 150 € F.",
   "limit": "Une économie de taux peut s’accompagner de davantage d’heures.",
   "lesson": "main-oeuvre",
   "related": [
    "Main-d’œuvre directe",
    "Écart de rendement"
   ],
   "slides": "160–165, 195–196"
  },
  {
   "term": "Écart de rendement",
   "aliases": [
    "écart sur rendement",
    "rendement horaire",
    "effet heures"
   ],
   "definition": "Valorisation au taux standard de la différence entre les heures réelles et les heures standards autorisées.",
   "unit": "€ de coût ; (HR − HS) × taux standard du poste.",
   "example": "50 heures en plus × 18 €/h = +900 € D de MOD et × 3 €/h = +150 € D de frais variables.",
   "limit": "Un même nombre d’heures n’implique pas le même montant entre deux postes.",
   "lesson": "frais-variables",
   "related": [
    "Heures standards autorisées",
    "Inducteur"
   ],
   "slides": "166–171, 197–198"
  },
  {
   "term": "Frais généraux variables",
   "aliases": [
    "FGV",
    "frais variables",
    "frais indirects variables"
   ],
   "definition": "Coûts indirects que l’on rattache au volume de l’inducteur, comme des consommables d’atelier.",
   "unit": "€ de frais ou €/h d’inducteur.",
   "example": "Les frais réels de 7 360 € se comparent à 2 300 h × 3 €/h pour examiner la dépense.",
   "limit": "Les ressources composant le total peuvent avoir évolué dans des sens opposés.",
   "lesson": "frais-variables",
   "related": [
    "Inducteur",
    "Écart sur dépenses"
   ],
   "slides": "166–171, 197–198"
  },
  {
   "term": "Écart sur dépenses",
   "aliases": [
    "effet dépenses",
    "dépenses des frais variables"
   ],
   "definition": "Écart entre la dépense variable effectivement enregistrée et la dépense autorisée pour les heures réelles.",
   "unit": "€ de coût ; frais réels − HR × taux standard.",
   "example": "7 360 − 2 300 × 3 = +460 € D.",
   "limit": "Avec des frais fixes, la dépense se compare au budget fixe de la période.",
   "lesson": "frais-variables",
   "related": [
    "Frais généraux variables",
    "Écart sur budget"
   ],
   "slides": "166–171, 197–198"
  },
  {
   "term": "Capacité normale",
   "aliases": [
    "activité normale",
    "activité dénominateur"
   ],
   "definition": "Volume de référence retenu lors de la fixation du taux de répartition des frais fixes.",
   "unit": "Heures standards par période ou autre unité d’activité normale.",
   "example": "37 500 € par trimestre pour 2 500 h donnent un taux de 15 €/h.",
   "limit": "Le dénominateur doit être fixé avant le constat de l’activité réelle.",
   "lesson": "frais-fixes",
   "related": [
    "Imputation des frais fixes",
    "Écart de volume des frais fixes"
   ],
   "slides": "172–178, 199–200"
  },
  {
   "term": "Imputation des frais fixes",
   "aliases": [
    "frais fixes imputés",
    "imputation",
    "sous-imputation"
   ],
   "definition": "Part des frais fixes affectée à la production au taux standard et aux heures standards autorisées.",
   "unit": "€ ; HS × taux prédéterminé.",
   "example": "2 250 h × 15 €/h = 33 750 € imputés.",
   "limit": "Une somme imputée n’est pas nécessairement décaissée dans la période.",
   "lesson": "frais-fixes",
   "related": [
    "Capacité normale",
    "Heures standards autorisées"
   ],
   "slides": "172–178, 199–200"
  },
  {
   "term": "Écart sur budget",
   "aliases": [
    "écart sur budget des frais fixes",
    "dépassement du budget fixe"
   ],
   "definition": "Part de l’écart de frais fixes liée au montant réellement engagé par rapport au budget fixe.",
   "unit": "€ de coût ; fixe réel − fixe budgété.",
   "example": "38 200 − 37 500 = +700 € D.",
   "limit": "Il est distinct de la sous-imputation liée à la capacité.",
   "lesson": "frais-fixes",
   "related": [
    "Écart de volume des frais fixes",
    "Imputation des frais fixes"
   ],
   "slides": "172–178, 199–200"
  },
  {
   "term": "Écart de volume des frais fixes",
   "aliases": [
    "volume de capacité",
    "écart sur volume des frais fixes"
   ],
   "definition": "Part du budget de frais fixes non imputée ou imputée en excès selon la production réelle.",
   "unit": "€ de coût ; fixe budgété − fixe imputé.",
   "example": "37 500 − 33 750 = +3 750 € D de sous-imputation.",
   "limit": "Un écart défavorable sur capacité ne signifie pas que les dépenses ont augmenté.",
   "lesson": "frais-fixes",
   "related": [
    "Capacité normale",
    "Écart sur budget"
   ],
   "slides": "172–178, 199–200"
  },
  {
   "term": "Marge sur coûts variables",
   "aliases": [
    "MCV",
    "marge unitaire",
    "marge standard"
   ],
   "definition": "Écart entre le prix de vente et les coûts variables par unité, ou entre les montants correspondants pour l’ensemble des ventes.",
   "unit": "€/unité vendue ou € sur la période.",
   "example": "80 − 24,50 = 55,50 € par sac vendu.",
   "limit": "Précisez si le coût variable inclut les frais de distribution, comme chez Meridian.",
   "lesson": "ecarts-ventes",
   "related": [
    "Écart sur volume des ventes",
    "Budget flexible"
   ],
   "slides": "179–185, 201–202"
  },
  {
   "term": "Écart sur prix de vente",
   "aliases": [
    "effet prix de vente",
    "écart prix de vente"
   ],
   "definition": "Effet du prix réellement facturé comparé au prix budgété sur le volume effectivement vendu.",
   "unit": "€ de marge ; (prix réel − prix budgété) × quantité vendue.",
   "example": "(78 − 80) × 4 300 = −8 600 € D.",
   "limit": "Le pont prix/volume suppose les autres facteurs inchangés ou traités séparément.",
   "lesson": "ecarts-ventes",
   "related": [
    "Écart sur volume des ventes",
    "Marge sur coûts variables"
   ],
   "slides": "179–185, 201–202"
  },
  {
   "term": "Écart sur volume des ventes",
   "aliases": [
    "effet volume des ventes",
    "écart volume des ventes"
   ],
   "definition": "Effet de la variation des quantités vendues, valorisé à la marge sur coûts variables unitaire prévue.",
   "unit": "€ de marge ; (ventes réelles − ventes budgétées) × MCV unitaire budgétée.",
   "example": "(4 300 − 4 000) × 55,50 = +16 650 € F.",
   "limit": "Les ventes se distinguent de la production utilisée pour la capacité.",
   "lesson": "ecarts-ventes",
   "related": [
    "Écart sur prix de vente",
    "Écart de volume des frais fixes"
   ],
   "slides": "179–185, 201–202"
  },
  {
   "term": "Hypothèse d’enquête",
   "aliases": [
    "hypothèse",
    "pièce justificative",
    "preuve",
    "pièce"
   ],
   "definition": "Explication provisoire que les pièces disponibles ou une observation supplémentaire permettent de tester.",
   "unit": "Associer le montant, la période, le lot et le service qui peut contrôler la pièce.",
   "example": "Croiser les rebuts d’un lot avec la facture de farine de ce même lot.",
   "limit": "Un écart favorable ou défavorable ne désigne à lui seul aucune faute.",
   "lesson": "enquete",
   "related": [
    "Gestion par exception",
    "Favorable ou défavorable"
   ],
   "slides": "186–191, 203–205"
  }
 ],
 "questions": [
  {
   "id": "p-tri-cout",
   "group": "practice",
   "lesson": "exception",
   "case": "Studio Nacré",
   "doc": {
    "caption": "Studio Nacré · Synthèse des coûts du mois simulé",
    "headers": [
     "Poste",
     "Référence au volume réel",
     "Réel"
    ],
    "rows": [
     [
      "Formation",
      "8 000 €",
      "8 960 €"
     ],
     [
      "Assurance",
      "5 000 €",
      "5 100 €"
     ]
    ]
   },
   "prompt": "De quel pourcentage la dépense de formation dépasse-t-elle le standard ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 141–147, 187–191.",
   "hints": [
    "Repérez le coût de référence de la même ligne.",
    "Divisez la différence des deux coûts par le standard, puis multipliez par 100."
   ],
   "solution": "(8 960 − 8 000) ÷ 8 000 × 100 = +12 %. L’action à examiner dépend ensuite de la tendance et de la cause.",
   "micro": {
    "prompt": "Le coût standard pour le volume réel est de 24 000 €, contre 25 200 € engagés. De quel pourcentage dépasse-t-il la référence ?",
    "type": "number",
    "unit": "%",
    "answer": 5,
    "precision": 0,
    "solution": "1 200 ÷ 24 000 × 100 = +5 %.",
    "formula": "Écart relatif de coût = (Coût réel − Coût de référence) ÷ Coût de référence × 100.",
    "reading": "Le dénominateur est le coût de référence. Le pourcentage indique la taille du dépassement ou de l’économie."
   },
   "points": 1,
   "pick": [
    0,
    1
   ],
   "pickPrompt": "Sélectionnez le coût standard des formations.",
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": 12,
   "format": "Unité attendue : %. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart relatif de coût = (Coût réel − Coût de référence) ÷ Coût de référence × 100.",
   "reading": "Le dénominateur est le coût de référence. Le pourcentage indique la taille du dépassement ou de l’économie."
  },
  {
   "id": "p-tri-choix",
   "group": "practice",
   "lesson": "exception",
   "case": "Atelier Lise",
   "doc": {
    "caption": "Atelier Lise · Écarts sur dépenses simulés en fin de mois",
    "headers": [
     "Poste",
     "Écart ce mois",
     "Écarts relatifs sur trois mois",
     "Action immédiate faisable"
    ],
    "rows": [
     [
      "Reprises de couture",
      "+1 200 € D",
      "+3 %, +5 %, +9 %",
      "Oui, régler la machine"
     ],
     [
      "Bail",
      "+1 500 € D",
      "+2 %, +2 %, +2 %",
      "Non, avenant déjà signé"
     ],
     [
      "Fournitures",
      "+100 € D",
      "+11 %, +7 %, +2 %",
      "Oui, ajuster la commande"
     ]
    ]
   },
   "prompt": "La direction recherche d’abord un poste contrôlable dont le pourcentage de surcoût augmente depuis trois mois. Quelle action répond à sa demande ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 141–147, 187–191.",
   "hints": [
    "Repérez les postes sur lesquels une action est faisable.",
    "Lisez les trois pourcentages dans l’ordre et repérez la hausse continue."
   ],
   "solution": "Retenez les reprises. Le montant justifie d’examiner l’évolution. La preuve attendue serait par exemple un relevé de rebuts avant et après réglage.",
   "micro": {
    "prompt": "Un poste passe d’un coût de référence de 4 000 € à un coût réel de 4 360 €. Quel est son pourcentage de dépassement ?",
    "type": "number",
    "unit": "%",
    "answer": 9,
    "precision": 0,
    "solution": "360 ÷ 4 000 × 100 = 9 %.",
    "formula": "Écart relatif de coût = (Coût réel − Coût de référence) ÷ Coût de référence × 100.",
    "reading": "Le dénominateur est le coût de référence. Le pourcentage indique la taille du dépassement ou de l’économie."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Examiner le bail qui présente le plus gros écart en euros.",
    "Analyser les reprises avec l’atelier.",
    "Examiner les fournitures car elles avaient atteint 11 %.",
    "Suspendre toutes les commandes dès ce mois."
   ],
   "answer": [
    1
   ],
   "explanations": [
    "Le bail a un taux stable et aucune action immédiate recensée.",
    "Les reprises dérivent de 3 à 9 % et l’atelier peut tester un réglage.",
    "Le taux des fournitures redescend à 2 %.",
    "La suspension générale dépasse les faits et le critère choisi."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon."
  },
  {
   "id": "p-ligne",
   "group": "practice",
   "lesson": "standard",
   "case": "Atelier Lin",
   "doc": {
    "caption": "Atelier Lin · Fiche d’une pièce, simulation",
    "headers": [
     "Poste",
     "Quantité standard par pièce",
     "Taux standard"
    ],
    "rows": [
     [
      "Matière",
      "4 kg",
      "3 €/kg"
     ],
     [
      "MOD",
      "0,75 h",
      "16 €/h"
     ],
     [
      "Frais indirects variables",
      "0,25 h-machine",
      "8 €/h-machine"
     ],
     [
      "Frais fixes imputés",
      "0,25 h-machine",
      "12 €/h-machine"
     ]
    ]
   },
   "prompt": "Quel coût de MOD standard faut-il retenir pour une pièce ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 148–153.",
   "hints": [
    "Utilisez la ligne consacrée au travail direct.",
    "Multipliez le temps de montage par son taux horaire."
   ],
   "solution": "0,75 × 16 = 12 €/pièce. Les tarifs par heure-machine s’appliquent aux frais indirects.",
   "micro": {
    "prompt": "Un kit utilise 0,4 heure de montage à 30 €/h. Quel coût direct par kit ?",
    "type": "number",
    "unit": "€/unité",
    "answer": 12,
    "precision": 0,
    "solution": "0,4 × 30 = 12 €/kit.",
    "formula": "Coût standard de main-d’œuvre par unité = Durée standard par unité × Taux horaire standard.",
    "reading": "Ce montant concerne une unité produite. Le coût total dépend du nombre d’unités."
   },
   "points": 1,
   "pick": [
    1,
    2
   ],
   "pickPrompt": "Sélectionnez le tarif de la main-d’œuvre directe.",
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 12,
   "format": "Unité attendue : €/unité. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Coût standard de main-d’œuvre par unité = Durée standard par unité × Taux horaire standard.",
   "reading": "Ce montant concerne une unité produite. Le coût total dépend du nombre d’unités."
  },
  {
   "id": "p-fiche",
   "group": "practice",
   "lesson": "standard",
   "case": "Atelier Lin",
   "doc": {
    "caption": "Atelier Lin · Fiche d’une pièce, simulation",
    "headers": [
     "Poste",
     "Quantité standard par pièce",
     "Taux standard"
    ],
    "rows": [
     [
      "Matière",
      "4 kg",
      "3 €/kg"
     ],
     [
      "MOD",
      "0,75 h",
      "16 €/h"
     ],
     [
      "Frais indirects variables",
      "0,25 h-machine",
      "8 €/h-machine"
     ],
     [
      "Frais fixes imputés",
      "0,25 h-machine",
      "12 €/h-machine"
     ]
    ]
   },
   "prompt": "En ajoutant les quatre lignes de la fiche, quel est le coût standard complet de fabrication d’une pièce ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 148–153.",
   "hints": [
    "Chiffrez séparément matière, travail, frais variables et fixes imputés.",
    "Additionnez 4 × 3, 0,75 × 16, 0,25 × 8 et 0,25 × 12."
   ],
   "solution": "12 + 12 + 2 + 3 = 29 €/pièce. Chaque composante a été convertie en euros par pièce avant l’addition.",
   "micro": {
    "prompt": "Un étui utilise 2 m de tissu à 4 €/m, 0,5 h à 18 €/h et 3 € de frais imputés par étui. Quel coût standard donne la fiche ?",
    "type": "number",
    "unit": "€/unité",
    "answer": 20,
    "precision": 0,
    "solution": "2 × 4 + 0,5 × 18 + 3 = 20 €/étui.",
    "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
    "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
   },
   "points": 1,
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 29,
   "format": "Unité attendue : €/unité. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
   "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
  },
  {
   "id": "p-bois-prix",
   "group": "practice",
   "lesson": "matieres",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Bois des chaises du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Chaises produites",
      "2 400"
     ],
     [
      "Standard de bois par chaise",
      "5 pieds-planche"
     ],
     [
      "Prix standard du bois",
      "3 €/pied-planche"
     ],
     [
      "Bois réellement utilisé",
      "12 500 pieds-planche"
     ],
     [
      "Prix réel du bois utilisé",
      "3,10 €/pied-planche"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé sur prix du bois ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "Le prix est comparé sur les achats utilisés dans le cas.",
    "Multipliez la différence de prix par la quantité réelle."
   ],
   "solution": "(3,10 − 3) × 12 500 = +1 250 € D. Le prix réel dépasse le tarif prévu.",
   "micro": {
    "prompt": "320 kg effectivement consommés ont coûté 2,10 €/kg au lieu de 2,30 €/kg. Quel est l’écart signé de prix sur le coût ?",
    "type": "number",
    "unit": "€",
    "answer": -64,
    "precision": 0,
    "solution": "(2,10 − 2,30) × 320 = −64 € F.",
    "formula": "Écart de prix matière = (Prix réel − Prix standard) × Quantité réelle.",
    "reading": "On isole le tarif en gardant la quantité achetée ou consommée constante selon les données du cas."
   },
   "points": 1,
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez la quantité réellement utilisée pour l’écart sur prix.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 1250,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de prix matière = (Prix réel − Prix standard) × Quantité réelle.",
   "reading": "On isole le tarif en gardant la quantité achetée ou consommée constante selon les données du cas."
  },
  {
   "id": "p-bois-quantite",
   "group": "practice",
   "lesson": "matieres",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Bois des chaises du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Chaises produites",
      "2 400"
     ],
     [
      "Standard de bois par chaise",
      "5 pieds-planche"
     ],
     [
      "Prix standard du bois",
      "3 €/pied-planche"
     ],
     [
      "Bois réellement utilisé",
      "12 500 pieds-planche"
     ],
     [
      "Prix réel du bois utilisé",
      "3,10 €/pied-planche"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé sur quantité de bois ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "Le standard de bois doit être ramené aux chaises effectivement produites.",
    "Comparez au réel, puis valorisez la différence au prix standard."
   ],
   "solution": "QS = 2 400 × 5 = 12 000 pieds-planche. (12 500 − 12 000) × 3 = +1 500 € D. Total matière = +1 250 + 1 500 = +2 750 € D, soit 38 750 − 36 000.",
   "micro": {
    "prompt": "Il faut normalement 4 m de tissu par lot. Pour 300 lots on a consommé 1 180 m. À 6 €/m standard, quel est l’écart signé sur quantité ?",
    "type": "number",
    "unit": "€",
    "answer": -120,
    "precision": 0,
    "solution": "QS = 1 200 m. (1 180 − 1 200) × 6 = −120 € F.",
    "formula": "Écart de quantité matière = (Quantité réelle − Quantité standard autorisée pour la production réelle) × Prix standard.",
    "reading": "L’écart mesure le coût du supplément ou de l’économie de matière, au prix de référence."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 1500,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de quantité matière = (Quantité réelle − Quantité standard autorisée pour la production réelle) × Prix standard.",
   "reading": "L’écart mesure le coût du supplément ou de l’économie de matière, au prix de référence."
  },
  {
   "id": "p-chaise-taux",
   "group": "practice",
   "lesson": "main-oeuvre",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Montage des chaises du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Chaises effectivement fabriquées",
      "2 400"
     ],
     [
      "Standard de temps",
      "1,2 h/chaise"
     ],
     [
      "Taux standard",
      "16 €/h"
     ],
     [
      "Heures effectivement payées",
      "2 900 h"
     ],
     [
      "Taux moyen effectivement payé",
      "15,80 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé sur taux de la MOD ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Comparez les deux tarifs sur la même quantité d’heures.",
    "Appliquez le changement de taux à toutes les heures payées."
   ],
   "solution": "(15,80 − 16) × 2 900 = −580 € F. L’économie concerne le tarif horaire.",
   "micro": {
    "prompt": "Un centre paie 320 h à 21 €/h, contre un standard de 20 €/h. Quel est l’écart signé de taux ?",
    "type": "number",
    "unit": "€",
    "answer": 320,
    "precision": 0,
    "solution": "(21 − 20) × 320 = +320 € D.",
    "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
    "reading": "Le nombre d’heures reste constant pour isoler l’effet du tarif."
   },
   "points": 1,
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez le nombre d’heures effectivement payées.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": -580,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
   "reading": "Le nombre d’heures reste constant pour isoler l’effet du tarif."
  },
  {
   "id": "p-chaise-rendement",
   "group": "practice",
   "lesson": "main-oeuvre",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Montage des chaises du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Chaises effectivement fabriquées",
      "2 400"
     ],
     [
      "Standard de temps",
      "1,2 h/chaise"
     ],
     [
      "Taux standard",
      "16 €/h"
     ],
     [
      "Heures effectivement payées",
      "2 900 h"
     ],
     [
      "Taux moyen effectivement payé",
      "15,80 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé de rendement sur la MOD ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Reliez le temps par chaise à la quantité produite.",
    "Prenez les heures réelles moins les heures autorisées et valorisez au taux standard."
   ],
   "solution": "HS = 2 400 × 1,2 = 2 880 h. (2 900 − 2 880) × 16 = +320 € D. Avec le taux à −580 €, le total vaut −260 € F ; contrôle : 45 820 − 46 080 = −260 €.",
   "micro": {
    "prompt": "450 unités autorisent 0,5 h chacune. Le pointage indique 240 h. À 20 €/h standard, quel écart signé vient des heures ?",
    "type": "number",
    "unit": "€",
    "answer": 300,
    "precision": 0,
    "solution": "(240 − 450 × 0,5) × 20 = +300 € D.",
    "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
    "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 320,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
   "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
  },
  {
   "id": "p-frais-depense",
   "group": "practice",
   "lesson": "frais-variables",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Atelier, frais indirects variables du mois",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Coûts réellement engagés",
      "7 250 €"
     ],
     [
      "Taux standard",
      "2,50 €/h de MOD"
     ],
     [
      "Heures effectivement travaillées",
      "2 900 h"
     ],
     [
      "Heures standards autorisées",
      "2 880 h"
     ]
    ]
   },
   "prompt": "Quel écart signé sur dépenses des frais variables constatez-vous ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 166–171, 197–198.",
   "hints": [
    "Établissez d’abord le coût autorisé pour les heures réelles.",
    "Comparez le coût constaté au produit 2 900 × 2,50."
   ],
   "solution": "7 250 − (2 900 × 2,50) = 0 €. La dépense rejoint exactement le coût autorisé pour les heures effectuées. Le rendement reste à examiner.",
   "micro": {
    "prompt": "Des frais variables de 1 660 € sont relevés pour 400 h effectivement utilisées. La référence est de 4 €/h. Quel est l’écart signé sur dépenses ?",
    "type": "number",
    "unit": "€",
    "answer": 60,
    "precision": 0,
    "solution": "1 660 − (400 × 4) = +60 € D.",
    "formula": "Écart de dépense des frais variables = Frais variables réels − Heures réelles × Taux variable standard.",
    "reading": "Les deux montants sont comparés sur les mêmes heures réelles."
   },
   "points": 1,
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez les heures sur lesquelles établir le coût de la dépense autorisée.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 0,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de dépense des frais variables = Frais variables réels − Heures réelles × Taux variable standard.",
   "reading": "Les deux montants sont comparés sur les mêmes heures réelles."
  },
  {
   "id": "p-frais-rendement",
   "group": "practice",
   "lesson": "frais-variables",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Atelier, frais indirects variables du mois",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Coûts réellement engagés",
      "7 250 €"
     ],
     [
      "Taux standard",
      "2,50 €/h de MOD"
     ],
     [
      "Heures effectivement travaillées",
      "2 900 h"
     ],
     [
      "Heures standards autorisées",
      "2 880 h"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé de rendement des frais variables ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 166–171, 197–198.",
   "hints": [
    "Repérez les heures effectives et les heures autorisées.",
    "Multipliez leur différence par le taux des frais variables."
   ],
   "solution": "(2 900 − 2 880) × 2,50 = +50 € D. Avec les dépenses à zéro, le total est +50 € D : 7 250 − 2 880 × 2,50.",
   "micro": {
    "prompt": "Le standard autorise 650 h-machine. Il en a fallu 620. À 3 €/h, quel est l’écart signé de rendement des frais variables ?",
    "type": "number",
    "unit": "€",
    "answer": -90,
    "precision": 0,
    "solution": "(620 − 650) × 3 = −90 € F.",
    "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
    "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 50,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
   "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
  },
  {
   "id": "p-fixes-budget",
   "group": "practice",
   "lesson": "frais-fixes",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Capacité et frais fixes du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Frais fixes budgétés",
      "24 000 €"
     ],
     [
      "Capacité normale",
      "3 000 h standard"
     ],
     [
      "Heures standards pour la production réelle",
      "2 880 h"
     ],
     [
      "Frais fixes réels",
      "24 800 €"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé de dépense par rapport au budget fixe du mois ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 172–178, 199–200.",
   "hints": [
    "Isolez les montants engagés et budgétés pour le mois.",
    "Soustrayez le budget à la charge fixe réelle."
   ],
   "solution": "24 800 − 24 000 = +800 € D. Les heures de capacité concernent l’autre composante.",
   "micro": {
    "prompt": "Le budget fixe trimestriel est de 31 000 €. Les dépenses sont de 30 900 €. Quel est l’écart signé sur budget ?",
    "type": "number",
    "unit": "€",
    "answer": -100,
    "precision": 0,
    "solution": "30 900 − 31 000 = −100 € F.",
    "formula": "Écart de dépense des frais fixes = Frais fixes réels − Budget fixe.",
    "reading": "Il mesure le respect du budget de dépenses. L’utilisation de la capacité se calcule séparément."
   },
   "points": 1,
   "pick": [
    0,
    1
   ],
   "pickPrompt": "Sélectionnez le montant du budget fixe mensuel.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 800,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de dépense des frais fixes = Frais fixes réels − Budget fixe.",
   "reading": "Il mesure le respect du budget de dépenses. L’utilisation de la capacité se calcule séparément."
  },
  {
   "id": "p-fixes-volume",
   "group": "practice",
   "lesson": "frais-fixes",
   "case": "Cascade Furniture",
   "doc": {
    "caption": "Cascade Furniture · Capacité et frais fixes du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Frais fixes budgétés",
      "24 000 €"
     ],
     [
      "Capacité normale",
      "3 000 h standard"
     ],
     [
      "Heures standards pour la production réelle",
      "2 880 h"
     ],
     [
      "Frais fixes réels",
      "24 800 €"
     ]
    ]
   },
   "prompt": "Quel écart signé de volume de capacité obtient-on (frais fixes budgétés moins frais imputés) ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 172–178, 199–200.",
   "hints": [
    "Déduisez le taux horaire du budget et de la capacité normale.",
    "Appliquez ce taux aux heures standards autorisées pour obtenir les frais fixes imputés."
   ],
   "solution": "Taux = 24 000 ÷ 3 000 = 8 €/h. Écart de volume = 24 000 − (2 880 × 8) = +960 € D. Total fixes = +800 + 960 = +1 760 € D, soit 24 800 − 23 040.",
   "micro": {
    "prompt": "Budget fixe de 14 000 € pour 700 h de capacité. La production réelle autorise 750 h. Quel écart de volume signé (budget moins imputé) ?",
    "type": "number",
    "unit": "€",
    "answer": -1000,
    "precision": 0,
    "solution": "Le taux vaut 20 €/h. 14 000 − 750 × 20 = −1 000 € F.",
    "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
    "reading": "Un montant positif mesure des frais fixes non absorbés par l’activité."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 960,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
   "reading": "Un montant positif mesure des frais fixes non absorbés par l’activité."
  },
  {
   "id": "p-prix-vente",
   "group": "practice",
   "lesson": "ecarts-ventes",
   "case": "Comptoir Quartz",
   "doc": {
    "caption": "Comptoir Quartz · Commandes du mois simulé, coût variable constant",
    "headers": [
     "Indicateur",
     "Budget",
     "Réel"
    ],
    "rows": [
     [
      "Unités vendues",
      "6 000",
      "6 400"
     ],
     [
      "Prix par unité",
      "35 €",
      "34 €"
     ],
     [
      "MCV standard",
      "14 €/unité",
      "Référence conservée"
     ]
    ]
   },
   "prompt": "Quel est l’effet du prix sur la marge ? Donnez l’effet signé sur la marge : positif pour un gain, négatif pour une perte.",
   "source": "Cas simulé, reprise ou adaptation des diapos 179–185, 201–202.",
   "hints": [
    "Isolez la remise par unité réellement vendue.",
    "Utilisez les ventes réelles, puis multipliez par prix réel moins prix prévu."
   ],
   "solution": "(34 − 35) × 6 400 = −6 400 € D. La remise réduit la marge de 1 € pour chaque vente.",
   "micro": {
    "prompt": "Un service vend 200 places à 52 € contre 50 € budgétés. Quel est l’effet prix signé sur la marge ?",
    "type": "number",
    "unit": "€",
    "answer": 400,
    "precision": 0,
    "solution": "(52 − 50) × 200 = +400 € F.",
    "formula": "Effet prix sur la marge = (Prix de vente réel − Prix de vente prévu) × Quantité réellement vendue.",
    "reading": "Une baisse de prix réduit la marge sur toutes les ventes réalisées, à coût variable inchangé."
   },
   "points": 1,
   "pick": [
    0,
    2
   ],
   "pickPrompt": "Sélectionnez les unités réellement vendues.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": -6400,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Effet prix sur la marge = (Prix de vente réel − Prix de vente prévu) × Quantité réellement vendue.",
   "reading": "Une baisse de prix réduit la marge sur toutes les ventes réalisées, à coût variable inchangé."
  },
  {
   "id": "p-volume-marge",
   "group": "practice",
   "lesson": "ecarts-ventes",
   "case": "Comptoir Quartz",
   "doc": {
    "caption": "Comptoir Quartz · Commandes du mois simulé, coût variable constant",
    "headers": [
     "Indicateur",
     "Budget",
     "Réel"
    ],
    "rows": [
     [
      "Unités vendues",
      "6 000",
      "6 400"
     ],
     [
      "Prix par unité",
      "35 €",
      "34 €"
     ],
     [
      "MCV standard",
      "14 €/unité",
      "Référence conservée"
     ]
    ]
   },
   "prompt": "Quel est l’effet du volume sur la marge ? Donnez l’effet signé sur la marge : positif pour un gain, négatif pour une perte.",
   "source": "Cas simulé, reprise ou adaptation des diapos 179–185, 201–202.",
   "hints": [
    "Le volume supplémentaire apporte la marge standard de chaque unité.",
    "Multipliez les 400 unités supplémentaires par la marge budgétée."
   ],
   "solution": "(6 400 − 6 000) × 14 = +5 600 € F. Avec l’effet prix de −6 400 €, la marge baisse de 800 € si le coût variable unitaire reste stable.",
   "micro": {
    "prompt": "Une boutique vend 480 pièces au lieu de 500, la marge prévue est de 7 €/pièce. Quel effet signé le volume a-t-il sur la marge ?",
    "type": "number",
    "unit": "€",
    "answer": -140,
    "precision": 0,
    "solution": "(480 − 500) × 7 = −140 € D.",
    "formula": "Effet volume sur la marge = (Volume réel − Volume prévu) × Marge unitaire standard.",
    "reading": "La contribution de chaque vente supplémentaire est sa marge unitaire."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 5600,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Effet volume sur la marge = (Volume réel − Volume prévu) × Marge unitaire standard.",
   "reading": "La contribution de chaque vente supplémentaire est sa marge unitaire."
  },
  {
   "id": "p-pieces",
   "group": "practice",
   "lesson": "enquete",
   "case": "Tissage Alba",
   "doc": {
    "caption": "Tissage Alba · Dossier du lot M, simulation",
    "headers": [
     "Service",
     "Fait constaté",
     "Information disponible"
    ],
    "rows": [
     [
      "Achats",
      "Tissu du lot M moins cher de 0,30 €/m",
      "Factures par lot, avec prix et quantité"
     ],
     [
      "Production",
      "Rebuts en hausse depuis deux semaines",
      "Bons de sortie et rebuts horodatés"
     ],
     [
      "RH",
      "Créneaux d’équipes archivés",
      "Pointages par jour"
     ]
    ]
   },
   "prompt": "Vous voulez tester l’hypothèse « Le lot M moins cher entraîne davantage de rebuts ». Sélectionnez les deux pièces à rapprocher en premier.",
   "source": "Cas simulé, reprise ou adaptation des diapos 186–191, 203–205.",
   "hints": [
    "Retrouvez un identifiant commun entre prix d’achat et matière consommée.",
    "Choisissez une pièce des achats et une de l’atelier, avec référence du lot et période identique."
   ],
   "solution": "Croisez la facture identifiée et le relevé des rebuts/sorties. Si les pertes se concentrent sur le lot M, vérifiez la qualité sur des articles comparables avant toute décision fournisseur.",
   "micro": {
    "prompt": "Un lot donne 320 € d’économie de prix et 470 € de surconsommation. Quel est l’écart global signé sur le coût ?",
    "type": "number",
    "unit": "€",
    "answer": 150,
    "precision": 0,
    "solution": "−320 + 470 = +150 € D.",
    "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
    "reading": "Sur les coûts, un excédent est défavorable et une économie est favorable. Gardez les signes avant d’additionner."
   },
   "points": 1,
   "pick": [
    1,
    2
   ],
   "pickPrompt": "Sélectionnez la pièce disponible en production pour analyser l’augmentation des pertes.",
   "type": "multiple",
   "options": [
    "La facture détaillée du lot M.",
    "Le bilan annuel de la banque.",
    "Le relevé des rebuts et des sorties de tissu par lot.",
    "Le budget global de formation."
   ],
   "answer": [
    0,
    2
   ],
   "explanations": [
    "Elle documente le prix et identifie le lot reçu.",
    "Le bilan bancaire ne relie pas les rebuts à un lot.",
    "Il relie le lot, les quantités utilisées et les pertes.",
    "Un budget de formation ne mesure ni les prix facturés ni les rebuts du lot."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon."
  },
  {
   "id": "p-avis",
   "group": "practice",
   "lesson": "enquete",
   "case": "Tissage Alba",
   "doc": {
    "caption": "Tissage Alba · Dossier du lot M, simulation",
    "headers": [
     "Service",
     "Fait constaté",
     "Information disponible"
    ],
    "rows": [
     [
      "Achats",
      "Tissu du lot M moins cher de 0,30 €/m",
      "Factures par lot, avec prix et quantité"
     ],
     [
      "Production",
      "Rebuts en hausse depuis deux semaines",
      "Bons de sortie et rebuts horodatés"
     ],
     [
      "RH",
      "Créneaux d’équipes archivés",
      "Pointages par jour"
     ]
    ]
   },
   "prompt": "Quel constat la direction peut-elle présenter dès maintenant ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 186–191, 203–205.",
   "hints": [
    "Séparez ce qui a été réellement mesuré de ce qui reste à tester.",
    "Repérez l’option que les factures et les relevés suffisent à soutenir sans hypothèse supplémentaire."
   ],
   "solution": "Deux constats sont documentés. Les différences de qualité, de gamme, d’équipe et de réglage restent des explications possibles à départager.",
   "micro": {
    "prompt": "Un atelier a compté 120 kg de rebut sur le lot A et 80 kg sur B. Les volumes consommés sont identiques, 2 000 kg par lot. De combien de points le taux de rebut de A dépasse-t-il B ?",
    "type": "number",
    "unit": "points",
    "answer": 2,
    "precision": 0,
    "solution": "Lot A : 120 ÷ 2 000 × 100 = 6 %. Lot B : 80 ÷ 2 000 × 100 = 4 %. Le taux du lot A dépasse celui du lot B de 6 − 4 = 2 points.",
    "formula": "Écart de taux de rebut en points = Taux du lot A − Taux du lot B. Taux de rebut = Masse de rebut ÷ Masse consommée × 100.",
    "reading": "La différence entre deux taux s’exprime en points de pourcentage."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Le fournisseur est la cause certaine des pertes.",
    "Il faut supprimer un poste dès ce mois.",
    "Le changement de fournisseur explique tout surcoût de main-d’œuvre.",
    "La baisse de prix et la hausse des rebuts coexistent ; leur relation reste à vérifier."
   ],
   "answer": [
    3
   ],
   "explanations": [
    "La coïncidence temporelle ne prouve pas une cause.",
    "Les pièces ne justifient aucune décision sur un poste.",
    "Aucun pont sur la MOD n’est établi dans ce dossier.",
    "Les deux faits sont observés et leur lien peut être testé sur les lots."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon."
  },
  {
   "id": "t-pine-prix",
   "group": "transfer",
   "lesson": "matieres",
   "case": "Pinecrest Bakery",
   "doc": {
    "caption": "Pinecrest Bakery · Bulletin mensuel simulé pour 5 000 pains",
    "headers": [
     "Ressource",
     "Standard de fabrication",
     "Utilisation mensuelle",
     "Prix ou taux payé"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg",
      "1,55 €/kg"
     ],
     [
      "Main-d’œuvre",
      "0,2 h/pain à 15 €/h",
      "1 050 h",
      "14,50 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé sur prix de la farine du mois ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "Repérez le prix payé au kilogramme et le prix standard de la fiche du pain.",
    "Utilisez ces deux prix pour les 10 300 kg de farine consommés."
   ],
   "solution": "(1,55 − 1,50) × 10 300 = +515 € D. Le prix réellement payé renchérit la farine de 515 €.",
   "micro": {
    "prompt": "2 100 kg sont consommés à 1,94 €/kg. Le prix standard est 2,00 €/kg. Quel est l’écart signé sur prix ?",
    "type": "number",
    "unit": "€",
    "answer": -126,
    "precision": 0,
    "solution": "(1,94 − 2) × 2 100 = −126 € F.",
    "formula": "Écart de prix matière = (Prix réel − Prix standard) × Quantité réelle.",
    "reading": "On isole le tarif en gardant la quantité achetée ou consommée constante selon les données du cas."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 515,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de prix matière = (Prix réel − Prix standard) × Quantité réelle.",
   "reading": "On isole le tarif en gardant la quantité achetée ou consommée constante selon les données du cas."
  },
  {
   "id": "t-pine-quantite",
   "group": "transfer",
   "lesson": "matieres",
   "case": "Pinecrest Bakery",
   "doc": {
    "caption": "Pinecrest Bakery · Bulletin mensuel simulé pour 5 000 pains",
    "headers": [
     "Ressource",
     "Standard de fabrication",
     "Utilisation mensuelle",
     "Prix ou taux payé"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg",
      "1,55 €/kg"
     ],
     [
      "Main-d’œuvre",
      "0,2 h/pain à 15 €/h",
      "1 050 h",
      "14,50 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’écart signé sur consommation de farine ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "La consommation autorisée est calculée pour les 5 000 pains du mois.",
    "Soustrayez cette quantité à 10 300 kg et valorisez au tarif standard."
   ],
   "solution": "QS = 5 000 × 2 = 10 000 kg. (10 300 − 10 000) × 1,50 = +450 € D. Avec +515 € de prix, le surcoût total vaut +965 €.",
   "micro": {
    "prompt": "Une production de 800 biscuits autorise 0,10 kg par biscuit ; 83 kg sont consommés. Le standard vaut 4 €/kg. Quel est l’écart signé sur consommation ?",
    "type": "number",
    "unit": "€",
    "answer": 12,
    "precision": 0,
    "solution": "(83 − 800 × 0,10) × 4 = +12 € D.",
    "formula": "Écart de quantité matière = (Quantité réelle − Quantité standard autorisée pour la production réelle) × Prix standard.",
    "reading": "L’écart mesure le coût du supplément ou de l’économie de matière, au prix de référence."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 450,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de quantité matière = (Quantité réelle − Quantité standard autorisée pour la production réelle) × Prix standard.",
   "reading": "L’écart mesure le coût du supplément ou de l’économie de matière, au prix de référence."
  },
  {
   "id": "t-pine-taux",
   "group": "transfer",
   "lesson": "main-oeuvre",
   "case": "Pinecrest Bakery",
   "doc": {
    "caption": "Pinecrest Bakery · Bulletin mensuel simulé pour 5 000 pains",
    "headers": [
     "Ressource",
     "Standard de fabrication",
     "Utilisation mensuelle",
     "Prix ou taux payé"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg",
      "1,55 €/kg"
     ],
     [
      "Main-d’œuvre",
      "0,2 h/pain à 15 €/h",
      "1 050 h",
      "14,50 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’effet signé du taux horaire de la MOD ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Lisez la ligne consacrée au travail et comparez les deux tarifs.",
    "Utilisez les heures réellement payées avec le changement de taux."
   ],
   "solution": "(14,50 − 15) × 1 050 = −525 € F. Sur le même nombre d’heures, le tarif payé est inférieur au standard.",
   "micro": {
    "prompt": "Une équipe travaille 135 h à 22 € au lieu de 20 €/h. Quel est l’écart signé sur taux ?",
    "type": "number",
    "unit": "€",
    "answer": 270,
    "precision": 0,
    "solution": "(22 − 20) × 135 = +270 € D.",
    "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
    "reading": "Le nombre d’heures reste constant pour isoler l’effet du tarif."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": -525,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
   "reading": "Isolez la ligne « Main-d’œuvre » (MOD). Le taux s’applique aux 1 050 h réelles. Pour le rendement, les 5 000 pains réellement produits autorisent HS = 5 000 × 0,2 = 1 000 h."
  },
  {
   "id": "t-pine-heures",
   "group": "transfer",
   "lesson": "main-oeuvre",
   "case": "Pinecrest Bakery",
   "doc": {
    "caption": "Pinecrest Bakery · Bulletin mensuel simulé pour 5 000 pains",
    "headers": [
     "Ressource",
     "Standard de fabrication",
     "Utilisation mensuelle",
     "Prix ou taux payé"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg",
      "1,55 €/kg"
     ],
     [
      "Main-d’œuvre",
      "0,2 h/pain à 15 €/h",
      "1 050 h",
      "14,50 €/h"
     ]
    ]
   },
   "prompt": "Quel est l’effet signé des heures de MOD consommées ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Les 5 000 pains doivent être convertis en heures standards autorisées.",
    "Multipliez la différence d’heures par le taux standard par heure."
   ],
   "solution": "HS = 5 000 × 0,2 = 1 000 h. (1 050 − 1 000) × 15 = +750 € D. L’économie de taux −525 € compense une partie de ce dépassement ; le total MOD est +225 € D.",
   "micro": {
    "prompt": "Produire 900 unités requiert normalement 0,5 h chacune. À 440 h réellement travaillées et 18 €/h standard, quel est l’écart signé de rendement ?",
    "type": "number",
    "unit": "€",
    "answer": -180,
    "precision": 0,
    "solution": "(440 − 900 × 0,5) × 18 = −180 € F.",
    "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
    "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 750,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
   "reading": "Retenez uniquement la ligne « Main-d’œuvre » (MOD). Calculez HS sur les 5 000 pains réellement produits. Les 50 h de dépassement se valorisent au taux standard de 15 €/h."
  },
  {
   "id": "t-pine-enquete",
   "group": "transfer",
   "lesson": "enquete",
   "case": "Pinecrest Bakery",
   "doc": {
    "caption": "Pinecrest Bakery · Bulletin mensuel simulé pour 5 000 pains",
    "headers": [
     "Ressource",
     "Standard de fabrication",
     "Utilisation mensuelle",
     "Prix ou taux payé"
    ],
    "rows": [
     [
      "Farine",
      "2 kg/pain à 1,50 €/kg",
      "10 300 kg",
      "1,55 €/kg"
     ],
     [
      "Main-d’œuvre",
      "0,2 h/pain à 15 €/h",
      "1 050 h",
      "14,50 €/h"
     ]
    ]
   },
   "prompt": "Sélectionnez les deux démarches qui permettent d’expliquer les résultats farine et MOD.",
   "source": "Cas simulé, reprise ou adaptation des diapos 186–191, 203–205.",
   "hints": [
    "Revenez aux deux composantes de chaque total.",
    "Choisissez les démarches qui précisent au moins une pièce permettant de tester une hypothèse."
   ],
   "solution": "Discutez prix avec les achats, utilisation et pertes avec l’atelier, composition des taux avec les RH. Le total de 965 € sur la farine et le total de 225 € sur la MOD appellent des vérifications distinctes.",
   "micro": {
    "prompt": "Une hausse de taux de 160 € D s’accompagne d’un gain de rendement de 240 € F. Quel écart global signé de coût présenter ?",
    "type": "number",
    "unit": "€",
    "answer": -80,
    "precision": 0,
    "solution": "+160 − 240 = −80 € F.",
    "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
    "reading": "Sur les coûts, un excédent est défavorable et une économie est favorable. Gardez les signes avant d’additionner."
   },
   "points": 1,
   "type": "multiple",
   "options": [
    "Vérifier prix et lots facturés avec les achats, puis pesées et rebuts des mêmes lots avec l’atelier.",
    "Attribuer aux achats les 965 € du surcoût de farine dès la lecture du total.",
    "Rapprocher pointages et opérations de production pour expliquer les 50 heures en plus malgré le taux moyen plus bas.",
    "Retenir comme économie globale de MOD les 525 € du seul écart de taux."
   ],
   "answer": [
    0,
    2
   ],
   "explanations": [
    "Les 515 € de prix et 450 € de quantité justifient d’examiner les deux composantes.",
    "Le total mêle prix et quantités ; une cause reste à démontrer.",
    "Le rendement coûte 750 € tandis que le taux économise 525 € ; il reste un surcoût de 225 €.",
    "Les heures supplémentaires au standard représentent 750 € et modifient le total."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon."
  },
  {
   "id": "t-solis-global",
   "group": "transfer",
   "lesson": "frais-variables",
   "case": "Atelier Solis",
   "doc": {
    "caption": "Atelier Solis · Frais variables du mois · Cas simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Coût horaire standard",
      "4 €/h-machine"
     ],
     [
      "Heures-machine réelles",
      "1 800 h"
     ],
     [
      "Heures-machine autorisées",
      "1 700 h"
     ],
     [
      "Frais variables réels",
      "7 560 €"
     ]
    ]
   },
   "prompt": "Réconciliez dépenses et rendement des frais variables. Quel total signé obtenez-vous ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 166–171, 197–198.",
   "hints": [
    "Utilisez le taux de l’heure-machine, dans les deux budgets intermédiaires.",
    "Comparez le coût réel au coût autorisé pour les heures standards ; retrouvez-le aussi par les deux composantes."
   ],
   "solution": "Dépenses = 7 560 − 1 800 × 4 = +360 € D. Rendement = (1 800 − 1 700) × 4 = +400 € D. Le total de +760 € D correspond à 7 560 − 1 700 × 4.",
   "micro": {
    "prompt": "Des frais variables de 1 100 € sont engagés. Le volume réalisé autorise 300 h à 4 €/h. Quel est l’écart global signé ?",
    "type": "number",
    "unit": "€",
    "answer": -100,
    "precision": 0,
    "solution": "1 100 − 300 × 4 = −100 € F.",
    "formula": "Écart global des frais variables = Frais variables réels − Heures standard autorisées × Taux variable standard.",
    "reading": "L’écart global réunit la dépense et le rendement."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 760,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart global des frais variables = Frais variables réels − Heures standard autorisées × Taux variable standard.",
   "reading": "L’écart global réunit la dépense et le rendement."
  },
  {
   "id": "t-vitra-global",
   "group": "transfer",
   "lesson": "frais-fixes",
   "case": "Atelier Vitra",
   "doc": {
    "caption": "Atelier Vitra · Budget mensuel simulé, activité supérieure à la capacité normale",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Frais fixes budgétés",
      "60 000 €"
     ],
     [
      "Heures de capacité normale",
      "4 000 h"
     ],
     [
      "Heures standards autorisées",
      "4 200 h"
     ],
     [
      "Coûts fixes engagés",
      "61 500 €"
     ]
    ]
   },
   "prompt": "Quel écart global signé entre frais fixes réels et frais fixes imputés présentez-vous ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 172–178, 199–200.",
   "hints": [
    "Le taux d’imputation vient du budget et de la capacité normale.",
    "Calculez l’imputation avec les 4 200 h, puis rapprochez avec la dépense réelle."
   ],
   "solution": "Taux = 15 €/h. Budget : 61 500 − 60 000 = +1 500 € D. Volume : 60 000 − (4 200 × 15) = −3 000 € F. Total = −1 500 € F. Le favorable net coexiste avec un dépassement de dépense.",
   "micro": {
    "prompt": "Un budget fixe de 12 000 € correspond à 800 h normales ; 820 h standards sont autorisées et 12 050 € sont engagés. Quel est le total signé réel moins imputé ?",
    "type": "number",
    "unit": "€",
    "answer": -250,
    "precision": 0,
    "solution": "Taux = 15 €/h ; 12 050 − (820 × 15) = −250 € F.",
    "formula": "Écart global des frais fixes = Frais fixes réels − Heures standard autorisées × Taux d’imputation.",
    "reading": "Additionnez l’écart de dépense et l’écart de volume en conservant leurs signes."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": -1500,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart global des frais fixes = Frais fixes réels − Heures standard autorisées × Taux d’imputation.",
   "reading": "Additionnez l’écart de dépense et l’écart de volume en conservant leurs signes."
  },
  {
   "id": "t-rive-ventes",
   "group": "transfer",
   "lesson": "ecarts-ventes",
   "case": "Studio Rive",
   "doc": {
    "caption": "Studio Rive · Dossier commercial simulé du mois",
    "headers": [
     "Grandeur",
     "Référence",
     "Réel"
    ],
    "rows": [
     [
      "Ventes",
      "10 000 unités",
      "9 500 unités"
     ],
     [
      "Prix de vente",
      "50 €/unité",
      "52 €/unité"
     ],
     [
      "Coût variable",
      "28 €/unité",
      "28 €/unité"
     ]
    ]
   },
   "prompt": "Quelle est l’évolution totale de marge expliquée par le prix et le volume ? Donnez l’effet signé sur la marge : positif pour un gain, négatif pour une perte.",
   "source": "Cas simulé, reprise ou adaptation des diapos 179–185, 201–202.",
   "hints": [
    "Valorisez les unités perdues avec la MCV budgétée.",
    "Ajoutez l’effet du prix pratiqué sur les ventes réelles à l’effet des unités vendues en moins."
   ],
   "solution": "Prix = (52 − 50) × 9 500 = +19 000 € F. Volume = (9 500 − 10 000) × 22 = −11 000 € D. Total = +8 000 € F. Vérification : 9 500 × 24 − 10 000 × 22 = +8 000 €.",
   "micro": {
    "prompt": "Un commerce gagne 750 € grâce au volume mais perd 1 200 € par les remises. Quel effet signé les deux facteurs ont-ils sur sa marge ?",
    "type": "number",
    "unit": "€",
    "answer": -450,
    "precision": 0,
    "solution": "+750 − 1 200 = −450 € D.",
    "formula": "Variation de marge à coût variable unitaire constant = Effet prix + Effet volume. Effet prix = Variation de prix × Ventes réelles. Effet volume = Variation de volume × Marge unitaire standard.",
    "reading": "Une hausse de volume peut compenser une baisse de prix. Le solde est favorable s’il augmente la marge."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 8000,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Variation de marge à coût variable unitaire constant = Effet prix + Effet volume. Effet prix = Variation de prix × Ventes réelles. Effet volume = Variation de volume × Marge unitaire standard.",
   "reading": "Ici, la hausse de prix (+19 000 € F) compense largement le recul du volume (−11 000 € D). Le solde est favorable s’il augmente la marge."
  },
  {
   "id": "t-iris-priorite",
   "group": "transfer",
   "lesson": "exception",
   "case": "Agence Iris",
   "doc": {
    "caption": "Agence de services Iris · Comparaison au mois simulé",
    "headers": [
     "Ligne de dépense",
     "Écart par rapport au standard du volume réel",
     "Historique relatif et possibilité de vérification"
    ],
    "rows": [
     [
      "Saisie supplémentaire",
      "+260 € D",
      "+2 %, +6 %, +12 % ; journal des doubles saisies disponible"
     ],
     [
      "Assurance du site",
      "+500 € D",
      "+2 %, +2 %, +2 % ; contrat annuel en cours"
     ],
     [
      "Envois urgents",
      "+140 € D",
      "+9 %, +4 %, +1 % ; bordereaux disponibles"
     ]
    ]
   },
   "prompt": "Vous disposez d’une heure pour examiner une dérive récente qui s’aggrave et qu’un relevé permet de vérifier. Quel poste retenez-vous ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 141–147, 187–191.",
   "hints": [
    "Comparez d’abord la tendance des trois mois.",
    "Sélectionnez le poste dont le pourcentage monte et pour lequel la pièce citée vérifie une cause précise."
   ],
   "solution": "Le journal de saisie permet d’examiner l’évolution constatée avant de modifier les consignes ou l’outil. Le résultat de l’enquête guidera l’action.",
   "micro": {
    "prompt": "Un surcoût contrôlable de 400 € est observé sur un standard de 8 000 €. À combien s’élève le taux de dépassement ?",
    "type": "number",
    "unit": "%",
    "answer": 5,
    "precision": 0,
    "solution": "400 ÷ 8 000 × 100 = 5 %.",
    "formula": "Écart relatif de coût = (Coût réel − Coût de référence) ÷ Coût de référence × 100.",
    "reading": "Le dénominateur est le coût de référence. Le pourcentage indique la taille du dépassement ou de l’économie."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Les envois urgents dont le taux diminue.",
    "L’assurance car le montant en euros est le plus élevé.",
    "La double saisie, avec vérification du journal des opérations.",
    "Toutes les lignes avec exactement le même temps."
   ],
   "answer": [
    2
   ],
   "explanations": [
    "Le taux d’envois urgents redescend de 9 % à 1 %.",
    "L’assurance présente le plus gros écart en euros. Son taux reste stable à 2 %.",
    "Le taux de saisie progresse de 2 % à 12 % ; le journal peut vérifier la fréquence des doubles saisies.",
    "Le temps disponible et la hiérarchie des signaux justifient un ordre de priorité."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon."
  },
  {
   "id": "t-opale-fiche",
   "group": "transfer",
   "lesson": "standard",
   "case": "Atelier Opale",
   "doc": {
    "caption": "Atelier Opale · Dossier simulé d’une prestation de gravure",
    "headers": [
     "Pièce du dossier",
     "Standard par commande",
     "Règle de valorisation"
    ],
    "rows": [
     [
      "Feuille de poste",
      "0,3 h de technicien",
      "30 €/h de technicien"
     ],
     [
      "Relevé de la machine",
      "0,8 h-machine",
      "6 €/h-machine de frais variables"
     ],
     [
      "Clé de frais fixes",
      "0,8 h-machine",
      "4 €/h-machine de frais fixes"
     ]
    ]
   },
   "prompt": "Quel coût standard complet obtient-on par prestation de gravure ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 148–153.",
   "hints": [
    "La feuille de poste et la machine utilisent deux types d’heures distincts.",
    "Valorisez chaque consommation par le tarif de sa propre colonne, puis additionnez les euros."
   ],
   "solution": "0,3 × 30 + 0,8 × 6 + 0,8 × 4 = 9 + 4,80 + 3,20 = 17 €/prestation. Une imputation horaire fixe est comprise dans ce coût standard.",
   "micro": {
    "prompt": "Le temps standard d’une intervention est de 0,5 h à 24 €/h, auquel s’ajoutent 3 € de fournitures. Quel coût par intervention ?",
    "type": "number",
    "unit": "€/unité",
    "answer": 15,
    "precision": 0,
    "solution": "0,5 × 24 + 3 = 15 €/intervention.",
    "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
    "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
   },
   "points": 1,
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 17,
   "format": "Unité attendue : €/unité. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
   "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
  },
  {
   "id": "q-seve-std",
   "group": "quiz",
   "lesson": "standard",
   "case": "Atelier Sève",
   "doc": {
    "caption": "Atelier Sève · Fiche du kit simulée",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Matière par kit",
      "3 kg à 2 €/kg"
     ],
     [
      "Travail direct par kit",
      "0,4 h à 20 €/h"
     ],
     [
      "Frais indirects par kit",
      "2 €"
     ]
    ]
   },
   "prompt": "Quel coût standard de production donne la fiche pour un kit ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 148–153.",
   "hints": [
    "Ramenez chaque ligne à un seul kit.",
    "Multipliez kg par €/kg et heures par €/h, puis ajoutez les frais indirects par kit."
   ],
   "solution": "3 × 2 + 0,4 × 20 + 2 = 16 €/kit. Les coûts sont désormais dans la même unité.",
   "micro": {
    "prompt": "Un article consomme 2,5 kg à 4 €/kg et 0,5 h à 16 €/h ; aucune autre charge ne lui est imputée. Quel coût unitaire ?",
    "type": "number",
    "unit": "€/unité",
    "answer": 18,
    "precision": 0,
    "solution": "2,5 × 4 + 0,5 × 16 = 18 €/article.",
    "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
    "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
   },
   "points": 1,
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 16,
   "format": "Unité attendue : €/unité. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Coût standard unitaire = Somme des coûts standard de matière, de travail et de frais applicables à une unité.",
   "reading": "Ramenez chaque ligne en euros par article ou par prestation avant l’addition."
  },
  {
   "id": "q-aster-mat",
   "group": "quiz",
   "lesson": "matieres",
   "case": "Cabinet Aster",
   "doc": {
    "caption": "Cabinet Aster · Dossiers traités au cours du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Dossiers traités",
      "500"
     ],
     [
      "Papier standard",
      "0,4 kg/dossier à 5 €/kg"
     ],
     [
      "Papier consommé",
      "215 kg au coût de 4,80 €/kg"
     ]
    ]
   },
   "prompt": "Quel est l’écart global signé sur le coût du papier ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "Déterminez le poids standard autorisé pour 500 dossiers.",
    "Comparez le coût des 215 kg réels au coût des kg standards."
   ],
   "solution": "215 × 4,80 − (500 × 0,4 × 5) = 1 032 − 1 000 = +32 € D. Le prix économise 43 € ; la consommation coûte 75 € en plus.",
   "micro": {
    "prompt": "Un atelier utilise 95 kg à 4 €, pour 100 kg autorisés à 4 €. Quel écart global signé sur matière ?",
    "type": "number",
    "unit": "€",
    "answer": -20,
    "precision": 0,
    "solution": "95 × 4 − 100 × 4 = −20 € F.",
    "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
    "reading": "Sur les coûts, un excédent est défavorable et une économie est favorable. Gardez les signes avant d’additionner."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 32,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
   "reading": "Effet de compensation. Le faible surcoût de +32 € D masque un achat moins cher (−43 € F) et une surconsommation (+75 € D). Ce papier produit-il davantage de chutes ? Vérifiez les rebuts par lot selon la méthode de la Leçon 8."
  },
  {
   "id": "q-saphir-taux",
   "group": "quiz",
   "lesson": "main-oeuvre",
   "case": "Équipe Saphir",
   "doc": {
    "caption": "Équipe Saphir · Bulletin horaire simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Heures réelles",
      "840 h à 19 €/h"
     ],
     [
      "Standard pour le volume réalisé",
      "800 h à 20 €/h"
     ]
    ]
   },
   "prompt": "Quel est le seul effet signé du changement de taux sur la MOD ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Prenez les deux taux horaires de la pièce.",
    "Valorisez leur différence sur les heures réellement payées."
   ],
   "solution": "(19 − 20) × 840 = −840 € F. Le dépassement de 40 heures a un autre effet, +800 € D au taux standard.",
   "micro": {
    "prompt": "À 19 €/h au réel et 18 €/h au standard pour 150 h payées, quel effet de taux signé constatez-vous ?",
    "type": "number",
    "unit": "€",
    "answer": 150,
    "precision": 0,
    "solution": "(19 − 18) × 150 = +150 € D.",
    "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
    "reading": "Le nombre d’heures reste constant pour isoler l’effet du tarif."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": -840,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de taux horaire = (Taux horaire réel − Taux horaire standard) × Heures réelles.",
   "reading": "Le nombre d’heures reste constant pour isoler l’effet du tarif."
  },
  {
   "id": "q-lilas",
   "group": "quiz",
   "lesson": "frais-variables",
   "case": "Atelier Lilas",
   "doc": {
    "caption": "Atelier Lilas · Frais variables du mois simulé",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Frais réels",
      "4 200 €"
     ],
     [
      "Taux standard",
      "2 €/h"
     ],
     [
      "Heures réelles",
      "2 100 h"
     ],
     [
      "Heures autorisées",
      "2 000 h"
     ]
    ]
   },
   "prompt": "Que montre le rapprochement des frais variables ? Sélectionnez les deux propositions exactes.",
   "source": "Cas simulé, reprise ou adaptation des diapos 166–171, 197–198.",
   "hints": [
    "Établissez une colonne heures réelles et une colonne heures autorisées.",
    "Calculez le coût standard de chacune et comparez la première à la dépense réelle."
   ],
   "solution": "Dépense sur heures réelles : 4 200 − 2 100 × 2 = 0 €. Rendement : (2 100 − 2 000) × 2 = +200 €. Le standard du volume réalisé est 2 000 × 2 = 4 000 €. Les 200 € de surcoût proviennent des 100 heures supplémentaires.",
   "micro": {
    "prompt": "Un poste utilise 700 h au lieu des 730 h autorisées. À 5 €/h standard, quel effet signé de rendement apparaît ?",
    "type": "number",
    "unit": "€",
    "answer": -150,
    "precision": 0,
    "solution": "(700 − 730) × 5 = −150 € F.",
    "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
    "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
   },
   "points": 1,
   "type": "multiple",
   "options": [
    "Dépenses réelles − Coût des heures autorisées → 4 200 − 2 000 × 2 = +200 €, attribués à la dépense.",
    "(Heures réelles − Heures autorisées) × Taux standard → (2 100 − 2 000) × 2 = +200 € de rendement défavorable.",
    "Dépenses réelles − Coût des heures réelles au standard → 4 200 − 2 100 × 2 = 0 € d’écart de dépense.",
    "Heures réelles × Taux standard → 2 100 × 2 = 4 200 €, attribués au standard du volume réalisé."
   ],
   "answer": [
    1,
    2
   ],
   "explanations": [
    "4 200 − 2 100 × 2 = 0 € sur dépenses.",
    "(2 100 − 2 000) × 2 = +200 € D de rendement.",
    "La dépense autorisée sur heures réelles et la dépense constatée valent 4 200 €.",
    "Le budget autorisé pour la production est 2 000 × 2 = 4 000 €."
   ],
   "unit": "",
   "bareme": "1 point(s) pour la sélection exacte, 0 sinon.",
   "formula": "Écart global des frais variables = Frais variables réels − Heures standard autorisées × Taux variable standard.",
   "reading": "L’écart global réunit la dépense et le rendement."
  },
  {
   "id": "q-pollen-capacite",
   "group": "quiz",
   "lesson": "frais-fixes",
   "case": "Centre Pollen",
   "doc": {
    "caption": "Centre Pollen · Frais fixes mensuels simulés",
    "headers": [
     "Donnée",
     "Valeur"
    ],
    "rows": [
     [
      "Budget fixe",
      "20 000 €"
     ],
     [
      "Capacité normale",
      "1 000 h"
     ],
     [
      "Heures réelles",
      "940 h"
     ],
     [
      "Heures standards autorisées",
      "900 h"
     ],
     [
      "Frais fixes réels",
      "20 100 €"
     ]
    ]
   },
   "prompt": "Quelle est la composante de volume, signée en euros (budget moins imputé) ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 172–178, 199–200.",
   "hints": [
    "Calculez le taux sur la capacité normale.",
    "Multipliez les heures standards autorisées par ce taux pour obtenir l’imputation."
   ],
   "solution": "20 000 ÷ 1 000 = 20 €/h. Le volume vaut 20 000 − (900 × 20) = +2 000 € D. Les 100 € de dépense en plus relèvent du budget.",
   "micro": {
    "prompt": "La capacité normale est de 600 h et 620 heures sont autorisées au taux de 10 €/h. Quel est l’écart signé de volume ?",
    "type": "number",
    "unit": "€",
    "answer": -200,
    "precision": 0,
    "solution": "(600 − 620) × 10 = −200 € F.",
    "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
    "reading": "Un montant positif mesure des frais fixes non absorbés par l’activité."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 2000,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
   "reading": "Piège évité : les 940 h réelles n’entrent pas dans l’écart de volume des frais fixes. L’imputation repose toujours sur les heures standards autorisées (HS), ici 900 h."
  },
  {
   "id": "q-cedre",
   "group": "quiz",
   "lesson": "ecarts-ventes",
   "case": "Service Cèdre",
   "doc": {
    "caption": "Service Cèdre · Ventes du même trimestre simulé",
    "headers": [
     "Indicateur",
     "Budget",
     "Réel"
    ],
    "rows": [
     [
      "Places vendues",
      "900",
      "1 000"
     ],
     [
      "Prix de vente",
      "75 €",
      "73 €"
     ],
     [
      "Coût variable unitaire",
      "35 €",
      "35 €"
     ]
    ]
   },
   "prompt": "Quel est l’effet signé du volume des ventes sur la marge ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 179–185, 201–202.",
   "hints": [
    "Déterminez la MCV d’une place prévue.",
    "Valorisez les 100 places en plus à la MCV du budget."
   ],
   "solution": "(1 000 − 900) × (75 − 35) = +4 000 € F. Le prix réel est utile pour la composante prix uniquement.",
   "micro": {
    "prompt": "50 ventes de moins à 16 € de MCV standard : quel effet signé vient du volume ?",
    "type": "number",
    "unit": "€",
    "answer": -800,
    "precision": 0,
    "solution": "−50 × 16 = −800 € D.",
    "formula": "Effet volume sur la marge = (Volume réel − Volume prévu) × Marge unitaire standard.",
    "reading": "La contribution de chaque vente supplémentaire est sa marge unitaire."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 4000,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "1 point(s) pour une réponse exacte.",
   "formula": "Effet volume sur la marge = (Volume réel − Volume prévu) × Marge unitaire standard.",
   "reading": "Piège évité : l’écart de volume se valorise à la MCV unitaire budgétée (75 − 35 = 40 €), jamais au prix de vente (75 €) ni à la MCV réelle (38 €)."
  },
  {
   "id": "d-noroit-mat",
   "group": "dst",
   "lesson": "matieres",
   "case": "Atelier Noroît",
   "doc": {
    "caption": "Atelier Noroît · Dossier de clôture simulé du mois, 1 000 lampes produites",
    "headers": [
     "Poste",
     "Standard ou budget",
     "Réel"
    ],
    "rows": [
     [
      "Métal",
      "2 kg/lampe à 5 €/kg",
      "2 100 kg à 4,80 €/kg"
     ],
     [
      "Montage",
      "0,5 h/lampe à 20 €/h",
      "520 h à 19 €/h"
     ],
     [
      "Frais variables",
      "4 €/h de montage",
      "2 160 €"
     ],
     [
      "Frais fixes",
      "6 000 € pour 600 h normales",
      "6 100 €"
     ],
     [
      "Ventes",
      "900 lampes à 70 €, MCV de 25 €/lampe",
      "950 lampes à 68 €, coût variable par lampe inchangé"
     ]
    ]
   },
   "prompt": "Quel est l’écart global signé sur le métal ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 154–159, 193–194.",
   "hints": [
    "Ramenez la consommation standard au nombre de lampes produites.",
    "Comparez les coûts globaux puis retrouvez la somme de prix et quantité."
   ],
   "solution": "2 100 × 4,80 − 2 000 × 5 = +80 € D. Prix = −420 € F et quantité = +500 € D. Les deux effets se compensent en partie.",
   "micro": {
    "prompt": "Un atelier paie 420 m à 6 €, contre 400 m autorisés à 6,20 €/m. Quel est son écart total signé ?",
    "type": "number",
    "unit": "€",
    "answer": 40,
    "precision": 0,
    "solution": "420 × 6 − 400 × 6,20 = 2 520 − 2 480 = +40 € D.",
    "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
    "reading": "Sur les coûts, un excédent est défavorable et une économie est favorable. Gardez les signes avant d’additionner."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 80,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "4 point(s) pour une réponse exacte.",
   "formula": "Écart global de coût = Somme des écarts de coût signés, soit coût réel moins coût standard autorisé.",
   "reading": "L’effet de compensation limite le surcoût à +80 € D. L’économie à l’achat (−420 € F) masque une surconsommation (+500 € D). Un métal moins cher pourrait générer davantage de chutes. Vérifiez cette hypothèse en rapprochant les factures par lot des relevés de rebuts (Leçon 8)."
  },
  {
   "id": "d-noroit-rend",
   "group": "dst",
   "lesson": "main-oeuvre",
   "case": "Atelier Noroît",
   "doc": {
    "caption": "Atelier Noroît · Dossier de clôture simulé du mois, 1 000 lampes produites",
    "headers": [
     "Poste",
     "Standard ou budget",
     "Réel"
    ],
    "rows": [
     [
      "Métal",
      "2 kg/lampe à 5 €/kg",
      "2 100 kg à 4,80 €/kg"
     ],
     [
      "Montage",
      "0,5 h/lampe à 20 €/h",
      "520 h à 19 €/h"
     ],
     [
      "Frais variables",
      "4 €/h de montage",
      "2 160 €"
     ],
     [
      "Frais fixes",
      "6 000 € pour 600 h normales",
      "6 100 €"
     ],
     [
      "Ventes",
      "900 lampes à 70 €, MCV de 25 €/lampe",
      "950 lampes à 68 €, coût variable par lampe inchangé"
     ]
    ]
   },
   "prompt": "Quel écart signé revient au rendement du montage ? Donnez le coût réel moins la référence : positif pour un surcoût, négatif pour une économie.",
   "source": "Cas simulé, reprise ou adaptation des diapos 160–165, 195–196.",
   "hints": [
    "Lisez le temps standard pour une lampe.",
    "Utilisez les 1 000 lampes produites et le taux standard pour valoriser les heures supplémentaires."
   ],
   "solution": "HS = 1 000 × 0,5 = 500 h. (520 − 500) × 20 = +400 € D. Le taux à 19 €/h apporte −520 € F, donc le total MOD est −120 € F.",
   "micro": {
    "prompt": "Une série autorise 32 h, contre 35 h utilisées. Le standard est de 20 €/h. Quel est le rendement signé ?",
    "type": "number",
    "unit": "€",
    "answer": 60,
    "precision": 0,
    "solution": "(35 − 32) × 20 = +60 € D.",
    "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
    "reading": "Des heures au-delà du standard font augmenter le coût. Employez le taux du poste étudié."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 400,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "4 point(s) pour une réponse exacte.",
   "formula": "Écart de rendement = (Heures réelles − Heures standard autorisées pour la production réalisée) × Taux horaire standard du poste.",
   "reading": "Isolez la ligne « Montage » (MOD). Les 1 000 lampes réellement produites déterminent HS (500 h). Les 950 lampes vendues interviennent uniquement dans l’analyse commerciale."
  },
  {
   "id": "d-noroit-dep",
   "group": "dst",
   "lesson": "frais-variables",
   "case": "Atelier Noroît",
   "doc": {
    "caption": "Atelier Noroît · Dossier de clôture simulé du mois, 1 000 lampes produites",
    "headers": [
     "Poste",
     "Standard ou budget",
     "Réel"
    ],
    "rows": [
     [
      "Métal",
      "2 kg/lampe à 5 €/kg",
      "2 100 kg à 4,80 €/kg"
     ],
     [
      "Montage",
      "0,5 h/lampe à 20 €/h",
      "520 h à 19 €/h"
     ],
     [
      "Frais variables",
      "4 €/h de montage",
      "2 160 €"
     ],
     [
      "Frais fixes",
      "6 000 € pour 600 h normales",
      "6 100 €"
     ],
     [
      "Ventes",
      "900 lampes à 70 €, MCV de 25 €/lampe",
      "950 lampes à 68 €, coût variable par lampe inchangé"
     ]
    ]
   },
   "prompt": "Quels frais variables dépassent le budget calculé sur les heures réelles ? Indiquez l’écart signé sur dépenses.",
   "source": "Cas simulé, reprise ou adaptation des diapos 166–171, 197–198.",
   "hints": [
    "Les frais variables sont imputés aux heures de montage.",
    "Comparez les 2 160 € réels au coût standard des 520 h de montage réellement travaillées."
   ],
   "solution": "2 160 − 520 × 4 = +80 € D. Le rendement représente aussi (520 − 500) × 4 = +80 € D, soit +160 € D au total.",
   "micro": {
    "prompt": "Une facture variable de 1 090 € correspond à 220 h réelles pour un coût standard de 5 €/h. Quel écart signé sur dépenses ?",
    "type": "number",
    "unit": "€",
    "answer": -10,
    "precision": 0,
    "solution": "1 090 − 220 × 5 = −10 € F.",
    "formula": "Écart de dépense des frais variables = Frais variables réels − Heures réelles × Taux variable standard.",
    "reading": "Les deux montants sont comparés sur les mêmes heures réelles."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 80,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "4 point(s) pour une réponse exacte.",
   "formula": "Écart de dépense des frais variables = Frais variables réels − Heures réelles × Taux variable standard.",
   "reading": "Les deux montants sont comparés sur les mêmes heures réelles."
  },
  {
   "id": "d-noroit-volume",
   "group": "dst",
   "lesson": "frais-fixes",
   "case": "Atelier Noroît",
   "doc": {
    "caption": "Atelier Noroît · Dossier de clôture simulé du mois, 1 000 lampes produites",
    "headers": [
     "Poste",
     "Standard ou budget",
     "Réel"
    ],
    "rows": [
     [
      "Métal",
      "2 kg/lampe à 5 €/kg",
      "2 100 kg à 4,80 €/kg"
     ],
     [
      "Montage",
      "0,5 h/lampe à 20 €/h",
      "520 h à 19 €/h"
     ],
     [
      "Frais variables",
      "4 €/h de montage",
      "2 160 €"
     ],
     [
      "Frais fixes",
      "6 000 € pour 600 h normales",
      "6 100 €"
     ],
     [
      "Ventes",
      "900 lampes à 70 €, MCV de 25 €/lampe",
      "950 lampes à 68 €, coût variable par lampe inchangé"
     ]
    ]
   },
   "prompt": "Quel écart signé de volume de capacité obtient-on (budget moins imputé) ?",
   "source": "Cas simulé, reprise ou adaptation des diapos 172–178, 199–200.",
   "hints": [
    "Distinguez le standard de 0,5 h par unité et la capacité normale de 600 h.",
    "Divisez 6 000 € par la capacité normale, puis comparez le budget aux frais imputés aux 1 000 lampes."
   ],
   "solution": "Taux = 6 000 ÷ 600 = 10 €/h. Volume = 6 000 − (1 000 × 0,5 × 10) = +1 000 € D. Le dépassement distinct des dépenses est de +100 € D.",
   "micro": {
    "prompt": "60 000 € de frais fixes sont budgétés sur 3 000 h normales. La production réelle autorise 3 100 h. Quel écart signé de volume constatez-vous ?",
    "type": "number",
    "unit": "€",
    "answer": -2000,
    "precision": 0,
    "solution": "60 000 − 3 100 × 20 = −2 000 € F.",
    "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
    "reading": "Un montant positif mesure des frais fixes non absorbés par l’activité."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 1000,
   "format": "Unité attendue : €. Valeur entière.",
   "bareme": "4 point(s) pour une réponse exacte.",
   "formula": "Écart de volume des frais fixes = Budget fixe − Heures standard autorisées × Taux d’imputation. Taux d’imputation = Budget fixe ÷ Heures de capacité normale.",
   "reading": "Piège évité : les 520 h réelles de montage n’entrent pas dans l’écart de volume des frais fixes. L’imputation repose toujours sur les heures standards autorisées (HS), ici 500 h."
  },
  {
   "id": "d-noroit-avis",
   "group": "dst",
   "lesson": "enquete",
   "case": "Atelier Noroît",
   "doc": {
    "caption": "Atelier Noroît · Dossier de clôture simulé du mois, 1 000 lampes produites",
    "headers": [
     "Poste",
     "Standard ou budget",
     "Réel"
    ],
    "rows": [
     [
      "Métal",
      "2 kg/lampe à 5 €/kg",
      "2 100 kg à 4,80 €/kg"
     ],
     [
      "Montage",
      "0,5 h/lampe à 20 €/h",
      "520 h à 19 €/h"
     ],
     [
      "Frais variables",
      "4 €/h de montage",
      "2 160 €"
     ],
     [
      "Frais fixes",
      "6 000 € pour 600 h normales",
      "6 100 €"
     ],
     [
      "Ventes",
      "900 lampes à 70 €, MCV de 25 €/lampe",
      "950 lampes à 68 €, coût variable par lampe inchangé"
     ]
    ]
   },
   "prompt": "La direction demande deux conclusions étayées. Sélectionnez les deux propositions exactes.",
   "source": "Cas simulé, reprise ou adaptation des diapos 186–191, 203–205.",
   "hints": [
    "Commencez par le prix et le volume vendus ; la production des lampes relève d’un autre dossier.",
    "Valorisez les 50 ventes supplémentaires à 25 € ; chiffrez la remise sur les 950 ventes réelles."
   ],
   "solution": "Le prix et le volume donnent −650 € de marge, à coût variable unitaire constant. Les pièces commerciales peuvent expliquer le prix et les quantités. Les écarts de l’atelier nécessitent leur propre enquête.",
   "micro": {
    "prompt": "Un commerce réalise 1 050 ventes à 38 € au lieu de 1 000 à 40 €. La MCV standard est de 20 € et le coût variable est stable. Quel effet net signé obtient-on sur la marge ?",
    "type": "number",
    "unit": "€",
    "answer": -1100,
    "precision": 0,
    "solution": "Prix = −2 × 1 050 = −2 100 € D ; volume = +50 × 20 = +1 000 € F ; total −1 100 € D.",
    "formula": "Variation de marge à coût variable unitaire constant = Effet prix + Effet volume. Effet prix = Variation de prix × Ventes réelles. Effet volume = Variation de volume × Marge unitaire standard.",
    "reading": "Une hausse de volume peut compenser une baisse de prix. Le solde est favorable s’il augmente la marge."
   },
   "points": 4,
   "type": "multiple",
   "options": [
    "Gain de volume au prix de vente + Effet prix → 50 × 70 + (68 − 70) × 950 = +1 600 €, présentés comme une hausse de marge.",
    "Variation du volume × Marge unitaire prévue → (950 − 900) × 25 = +1 250 € de marge, dont la cause doit être vérifiée.",
    "Variation de prix × Volume vendu → (68 − 70) × 950 = −1 900 € de marge. Les factures peuvent confirmer les remises.",
    "Heures réelles − Heures autorisées → 520 − 1 000 × 0,5 = +20 h : ce dépassement prouverait la cause de la baisse de prix."
   ],
   "answer": [
    1,
    2
   ],
   "explanations": [
    "1 600 € vient de 50 × 70 − 1 900, qui valorise le volume au prix de vente ; le pont sur marge donne +1 250 − 1 900 = −650 € D.",
    "(950 − 900) × 25 = +1 250 € F. Les ventes et les commandes renseignent sur la demande.",
    "(68 − 70) × 950 = −1 900 € D. Les factures peuvent tester l’hypothèse de remise.",
    "Aucun lien de cause à effet entre ces lignes n’est établi."
   ],
   "unit": "",
   "bareme": "4 point(s) pour la sélection exacte, 0 sinon.",
   "formula": "Variation de marge à coût variable unitaire constant = Effet prix + Effet volume. Effet prix = Variation de prix × Ventes réelles. Effet volume = Variation de volume × Marge unitaire standard.",
   "reading": "La proposition A inverse la conclusion managériale. En valorisant les 50 ventes supplémentaires au prix de vente (70 €) au lieu de la MCV budgétée (25 €), elle fait croire à un gain de marge de +1 600 €. En réalité, le gain de volume (+1 250 € F) ne couvre pas la remise (−1 900 € D). La marge recule de −650 € D."
  }
 ]
};
