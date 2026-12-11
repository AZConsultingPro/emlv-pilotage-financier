window.C3DATA = {
 "lessons": [
  {
   "id": "couts",
   "title": "Reconnaître un coût fixe, variable ou mixte",
   "objectif": "O1",
   "slides": "7–10",
   "mission": "Vous conseillez la responsable de l’atelier de Coral Bay. À partir du tableau des charges, montrez-lui lesquelles augmentent si la production passe de 5 000 à 6 000 vélos par an.",
   "why": "Pour prévoir une dépense, il faut savoir ce qui la fait changer. Une facture de matières et un loyer réagissent différemment à une commande supplémentaire.",
   "terms": "Le volume est le nombre de vélos produits. Un coût variable évolue au total avec ce volume. Un coût fixe garde le même montant total dans une plage d’activité donnée. Un coût mixte réunit un forfait fixe et une part variable.\n\nPiège fréquent : un coût fixe est fixe AU TOTAL, donc sa part PAR UNITÉ baisse quand le volume augmente. Inversement, un coût variable augmente AU TOTAL, mais reste constant PAR UNITÉ.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Charges de l’atelier sur un an, à capacité inchangée",
    "headers": [
     "Charge de l’atelier",
     "Règle de facturation",
     "Volume de référence"
    ],
    "rows": [
     [
      "Matières pour les vélos",
      "80 € par vélo produit",
      "5 000 vélos/an"
     ],
     [
      "Loyer de l’usine",
      "180 000 € par an",
      "Jusqu’à 8 000 vélos/an"
     ],
     [
      "Maintenance",
      "Forfait mensuel + montant selon l’utilisation",
      "Relevé de l’activité de chaque mois"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Lisez la ligne « Matières », colonne « Règle de facturation ». Les 80 € concernent un vélo. Les 5 000 vélos de la même ligne permettent de passer au montant annuel.",
   "formula": "Coût variable total = coût variable unitaire × volume. Part du loyer par vélo = loyer annuel ÷ volume annuel. Coût mixte total = Forfait fixe + (Coût variable unitaire × Volume).",
   "variables": "Le coût unitaire se lit en €/vélo. Le volume se lit en vélos/an. Le produit des deux donne des €/an. L’activité qui explique une dépense est son inducteur.",
   "steps": [
    "À 5 000 vélos, tapez 80 × 5 000 = 400 000 € de matières par an. À 6 000 vélos, tapez 80 × 6 000 = 480 000 €. Les 1 000 vélos supplémentaires demandent 80 000 € de matières.",
    "Le loyer reste de 180 000 € par an. Par vélo, tapez 180 000 ÷ 5 000 = 36 €, puis 180 000 ÷ 6 000 = 30 €. Le même loyer est réparti sur davantage de vélos.",
    "Pour la maintenance, repérez les deux éléments du contrat. Le forfait existe même lorsque l’atelier est à l’arrêt. La part liée à l’utilisation augmente quand les machines tournent davantage."
   ],
   "meaning": "Pour budgéter 6 000 vélos, la responsable prévoit 480 000 € de matières et 180 000 € de loyer. Pour la maintenance, elle doit connaître les deux éléments du contrat.",
   "limit": "Le loyer indiqué vaut jusqu’à 8 000 vélos par an. Si un second site devient nécessaire, le coût fixe peut augmenter par palier. Le volume pertinent peut aussi être le nombre d’heures-machine selon le contrat.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. À l’Atelier du Canal, repérez le coût mixte parmi les charges liées aux colis. Au Cabinet Sillage, calculez la facture mensuelle de la plateforme de recrutement.",
   "glossary": [
    "Coût fixe",
    "Coût variable",
    "Coût mixte",
    "Coût unitaire",
    "Inducteur",
    "Zone de pertinence",
    "Volume"
   ],
   "comparison": {
    "caption": "Coûts fixes et variables · Total et coût par unité",
    "headers": [
     "Type de coût",
     "Total",
     "Par unité"
    ],
    "rows": [
     [
      "Coût fixe",
      "Stable dans la zone de pertinence",
      "Diminue quand le volume augmente"
     ],
     [
      "Coût variable",
      "Augmente proportionnellement au volume",
      "Constant"
     ]
    ]
   },
   "transition": "Dans un contrat lisible, le forfait et le tarif unitaire sont écrits noir sur blanc. Sur le terrain, vous recevez souvent une facture globale mensuelle : la leçon 2 montre comment séparer part fixe et part variable à partir de relevés d'activité."
  },
  {
   "id": "points-extremes",
   "title": "Partager une facture entre forfait et coût à l’usage",
   "objectif": "O1",
   "slides": "11–15, 51–52",
   "mission": "Vous préparez le budget de maintenance pour la responsable de l’atelier. Utilisez six relevés mensuels pour estimer le forfait et le coût supplémentaire d’un vélo produit.",
   "why": "Une facture unique peut cacher deux éléments. Si l’activité redescend, le forfait reste à payer. Séparer ces éléments permet d’estimer une autre facture.",
   "terms": "La méthode des points extrêmes utilise les mois d’activité la plus haute et la plus basse. Chaque point associe une quantité et la facture observée pendant le même mois.\n\nRègle impérative : choisissez toujours les deux points extrêmes d'après la colonne Activité (X, ici les vélos produits), jamais d'après la colonne Facture.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Relevé mensuel de maintenance",
    "headers": [
     "Mois",
     "Vélos produits",
     "Facture de maintenance"
    ],
    "rows": [
     [
      "Janvier",
      "380",
      "11 600 €"
     ],
     [
      "Février",
      "300",
      "10 000 €"
     ],
     [
      "Mars",
      "450",
      "13 000 €"
     ],
     [
      "Avril",
      "500",
      "14 000 €"
     ],
     [
      "Mai",
      "420",
      "12 400 €"
     ],
     [
      "Juin",
      "350",
      "11 000 €"
     ]
    ],
    "focus": [
     3,
     1
    ]
   },
   "locate": "Parcourez la colonne « Vélos produits ». Avril donne le maximum de 500 et février le minimum de 300. Sur chacune de ces deux lignes, déplacez-vous vers la facture de maintenance.",
   "formula": "b = (facture haute − facture basse) ÷ (activité haute − activité basse). Puis a = facture haute − b × activité haute. Facture estimée = a + b × X.",
   "variables": "X est le nombre de vélos produits pendant le mois. b mesure le coût variable en €/vélo. a représente le forfait mensuel en €. Les parenthèses conservent les deux différences au moment de la division.\n\nRègle impérative : choisissez toujours les deux points extrêmes d'après la colonne Activité (X, ici les vélos produits), jamais d'après la colonne Facture.",
   "steps": [
    "Comparez les deux mois. Le supplément de facture est de 14 000 − 10 000 = 4 000 €. Le supplément d’activité est de 500 − 300 = 200 vélos.",
    "Tapez (14 000 − 10 000) ÷ (500 − 300) = 20 €/vélo. Une fois la partie fixe commune aux deux mois éliminée, chaque vélo supplémentaire représente 20 €.",
    "Revenez au point haut et tapez 14 000 − (20 × 500) = 4 000 € de forfait mensuel. Contrôlez avec le point bas : 4 000 + (20 × 300) = 10 000 €.",
    "Pour un mois à 420 vélos, tapez 4 000 + (20 × 420) = 12 400 €. Retrouvez le montant observé en mai."
   ],
   "meaning": "Pour préparer le budget, inscrivez 4 000 € par mois, puis ajoutez 20 € pour chaque vélo produit pendant ce même mois.",
   "limit": "L’estimation repose sur deux observations et sur une relation linéaire. Un incident exceptionnel sur l’un des deux mois peut fausser le résultat. Des activités identiques aux deux points empêchent la division.\n\nDans cet exemple d'apprentissage, tous les mois intermédiaires tombent exactement sur la droite pour faciliter le contrôle ; en entreprise, les observations réelles s'écartent légèrement de cette droite, ce qui rend la méthode sensible à un mois exceptionnel.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Chez Sunrise Bakery, repérez les mois de plus forte et de plus faible activité. Reconstituez le coût variable par fournée et le forfait mensuel d’électricité.",
   "glossary": [
    "Méthode des points extrêmes",
    "Coût mixte",
    "Coût fixe",
    "Coût variable",
    "Inducteur"
   ],
   "transition": "Vous savez maintenant classer toutes les charges et décomposer les factures mixtes. En leçon 3, vous rassemblez l'ensemble des coûts variables et fixes pour mesurer ce que chaque vélo rapporte réellement : la marge sur coûts variables."
  },
  {
   "id": "marge",
   "title": "Calculer ce qu’une vente apporte à l’entreprise",
   "objectif": "O1",
   "slides": "16–21",
   "mission": "Vous expliquez à la direction commerciale de Coral Bay ce qu’apporte chaque vélo vendu, puis ce qu’il reste à l’année. Utilisez les données du modèle standard pour construire le compte de résultat différentiel.",
   "why": "Le prix encaissable sur une vente doit d’abord couvrir les ressources consommées pour cette vente. Ce qui reste sert à payer les coûts fixes puis, lorsqu’ils sont couverts, à dégager un résultat.",
   "terms": "La marge sur coûts variables (MCV) est la différence entre les ventes et leurs coûts variables. Elle s’exprime par unité ou en total. Le taux de MCV indique la fraction du chiffre d’affaires disponible après les coûts variables.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Fiche annuelle du vélo standard",
    "headers": [
     "Donnée",
     "Montant ou quantité",
     "Base"
    ],
    "rows": [
     [
      "Prix de vente",
      "250 €",
      "Par vélo vendu"
     ],
     [
      "Coût variable",
      "150 €",
      "Par vélo vendu"
     ],
     [
      "Ventes prévues",
      "5 000 vélos",
      "Sur l’année"
     ],
     [
      "Coûts fixes totaux",
      "300 000 €",
      "Sur l’année"
     ]
    ],
    "focus": [
     0,
     1
    ]
   },
   "locate": "Les deux premières lignes donnent des montants par vélo. La troisième donne le volume annuel. La dernière rassemble tous les coûts fixes de l’année.\n\nBouclage avec les leçons 1 et 2 : les 150 € de coût variable réunissent les matières (80 €, leçon 1), la maintenance variable (20 €, leçon 2) et 50 € d'autres charges variables (assemblage, emballage). Les 300 000 € de coûts fixes réunissent le loyer annuel (180 000 €, leçon 1), le forfait annuel de maintenance (4 000 € × 12 = 48 000 €, leçon 2) et 72 000 € d'autres frais fixes (administration, assurances).",
   "formula": "MCV unitaire = P − v. Taux de MCV = (P − v) ÷ P. MCV totale = (P − v) × Q. Résultat d’exploitation = MCV totale − F.",
   "variables": "P désigne le prix de vente en €/vélo, v le coût variable en €/vélo, Q le nombre de vélos vendus et F les coûts fixes annuels en €. Pour lire le taux en pourcentage, multipliez la fraction décimale par 100.",
   "steps": [
    "Pour un vélo, tapez 250 − 150 = 100 €/vélo. Pour le taux, tapez (100 ÷ 250) × 100 = 40 %. Ainsi 0,40 € reste disponible par euro vendu.",
    "Construisez le compte annuel. Chiffre d’affaires : 5 000 × 250 = 1 250 000 €. Coûts variables : 5 000 × 150 = 750 000 €.",
    "Retirez les coûts variables du chiffre d’affaires : 1 250 000 − 750 000 = 500 000 € de MCV totale. Contrôlez par l’unité : 5 000 × 100 = 500 000 €.",
    "Terminez le compte avec les coûts fixes totaux : 500 000 − 300 000 = 200 000 € de résultat d’exploitation."
   ],
   "meaning": "Sur 250 € de vente, 100 € contribuent à couvrir les coûts fixes. Sur l’année, après cette couverture, Coral Bay dégage 200 000 € de résultat d’exploitation.",
   "limit": "Ces calculs supposent ici un prix et un coût variable unitaire stables et des volumes produits et vendus identiques. Une remise, une variation de stock ou un changement de capacité impose de revoir les hypothèses.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. À l’Atelier des carnets, calculez la marge unitaire, le taux de marge sur coûts variables et le résultat annuel pour 2 000 carnets vendus à 45 €, avec un coût variable de 27 € par carnet et 24 000 € de coûts fixes.",
   "glossary": [
    "Marge sur coûts variables",
    "MCV unitaire",
    "Taux de MCV",
    "Chiffre d’affaires",
    "Coût variable",
    "Coût fixe",
    "Compte de résultat différentiel",
    "Résultat d’exploitation"
   ],
   "statement": {
    "caption": "Coral Bay • Compte de résultat différentiel annuel",
    "headers": [
     "Poste",
     "Unitaire (€/vélo)",
     "Total annuel (5 000 vélos)",
     "% du CA"
    ],
    "rows": [
     [
      "Chiffre d'affaires (CA)",
      "250 €",
      "1 250 000 €",
      "100 %"
     ],
     [
      "− Coûts variables (CV)",
      "− 150 €",
      "− 750 000 €",
      "− 60 %"
     ],
     [
      "= Marge sur coûts variables (MCV)",
      "100 €",
      "500 000 €",
      "40 %"
     ],
     [
      "− Coûts fixes (CF)",
      "—",
      "− 300 000 €",
      "− 24 %"
     ],
     [
      "= Résultat d'exploitation",
      "—",
      "200 000 €",
      "16 %"
     ]
    ]
   },
   "transition": "À 5 000 vélos, Coral Bay dégage 200 000 € de résultat. Mais en dessous de quel volume l'entreprise bascule-t-elle en perte ? C'est l'objet de la leçon 4 : le seuil de rentabilité."
  },
  {
   "id": "seuil",
   "title": "Trouver les ventes qui couvrent tous les coûts",
   "objectif": "O2",
   "slides": "22–27, 43, 53–54",
   "mission": "La direction de Coral Bay souhaite connaître le minimum annuel à vendre pour couvrir les frais du vélo standard. Indiquez un nombre de vélos et un chiffre d’affaires, puis contrôlez le point sur le graphique.",
   "why": "Chaque vélo apporte 100 € de marge sur coûts variables. On cherche combien de contributions de 100 € sont nécessaires pour couvrir 300 000 € de coûts fixes.",
   "terms": "Le seuil de rentabilité est le volume ou le chiffre d’affaires qui rend le résultat d’exploitation nul. Le coût total rassemble tous les coûts variables et tous les coûts fixes de la période.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Points du graphique coût-volume-profit sur un an",
    "headers": [
     "Vélos vendus",
     "Chiffre d’affaires",
     "Coût total",
     "Coûts fixes"
    ],
    "rows": [
     [
      "0",
      "0 €",
      "300 000 €",
      "300 000 €"
     ],
     [
      "2 000",
      "500 000 €",
      "600 000 €",
      "300 000 €"
     ],
     [
      "3 000",
      "750 000 €",
      "750 000 €",
      "300 000 €"
     ],
     [
      "5 000",
      "1 250 000 €",
      "1 050 000 €",
      "300 000 €"
     ]
    ],
    "focus": [
     2,
     1
    ]
   },
   "locate": "Lisez la ligne 3 000 vélos, colonnes « Chiffre d’affaires » et « Coût total ». Les deux valeurs sont égales. Les axes du graphique donnent le nombre de vélos horizontalement et les montants verticalement. Dans le support, 750 sur l’axe en milliers d’euros représente 750 000 €.",
   "formula": "Seuil en unités = F ÷ m. Seuil en euros = F ÷ t. Sur le graphique, chiffre d’affaires = P × Q et coût total = F + v × Q.",
   "variables": "F représente 300 000 € de coûts fixes annuels, m la MCV de 100 €/vélo et t son taux, soit 0,40. P vaut 250 €/vélo et v vaut 150 €/vélo. Q est le volume annuel de ventes.\n\nAttention : dans CAs = F ÷ t, convertissez toujours le taux en décimal (40 % s'écrit 0,40). Contrôle rapide : CAs = Qs × P.",
   "steps": [
    "Pour les unités, tapez 300 000 ÷ 100 = 3 000 vélos. Pour les euros, tapez 300 000 ÷ 0,40 = 750 000 €. Autre chemin : 3 000 × 250 = 750 000 €.",
    "Contrôlez le résultat : (3 000 × 100) − 300 000 = 0 €. La marge totale permet exactement de payer les coûts fixes.",
    "Sur le graphique, à 2 000 vélos, le coût total dépasse les ventes de 100 000 € : 500 000 − 600 000 = −100 000 €. À 3 000 vélos, les droites se croisent. À 5 000 vélos, l’écart vertical devient un bénéfice de 200 000 €.",
    "Reconstruisez une valeur du graphique : pour 5 000 vélos, le coût total vaut 300 000 + (150 × 5 000) = 1 050 000 €. La droite des coûts fixes reste à 300 000 €."
   ],
   "meaning": "La direction peut retenir 3 000 vélos vendus dans l’année comme seuil. À prix et coûts inchangés, chaque vélo vendu au-delà augmente le résultat de 100 €.",
   "limit": "La formule du seuil suppose une MCV unitaire positive. Avec une MCV nulle ou négative et des coûts fixes positifs, aucun volume positif ne couvre ces frais. Pour des unités indivisibles, gardez le quotient exact puis arrondissez vers le haut pour atteindre au moins l’équilibre.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Harbor Toys vend un bateau-jouet 40 €, supporte 24 € de coût variable par bateau et 192 000 € de coûts fixes. Retrouvez son seuil en bateaux puis en euros. Chez Maison Orme, lisez le résultat au croisement des deux droites.",
   "glossary": [
    "Seuil de rentabilité",
    "Graphique coût-volume-profit",
    "Coût total",
    "MCV unitaire",
    "Taux de MCV",
    "Chiffre d’affaires"
   ],
   "transition": "Ne pas perdre d'argent est un plancher, pas un objectif de direction. La leçon 5 adapte la formule du seuil pour traduire un bénéfice visé en objectif de ventes."
  },
  {
   "id": "cible",
   "title": "Traduire un objectif de bénéfice en ventes",
   "objectif": "O2",
   "slides": "28–31, 35–36, 53–54",
   "mission": "La direction de Coral Bay vise 250 000 € de résultat d’exploitation pour l’année prochaine. À partir de la fiche du vélo standard, donnez à l’équipe commerciale un objectif annuel en vélos et en euros.",
   "why": "Pour obtenir un bénéfice, les ventes doivent à la fois couvrir les coûts fixes et produire le résultat demandé. Ces deux montants s’additionnent avant de chercher un volume.",
   "terms": "Le résultat cible est le montant de résultat d’exploitation souhaité pour la période. Le volume cible est le nombre d’unités à vendre pour l’atteindre. Le chiffre d’affaires cible traduit ces ventes en euros.\n\nSi l'objectif de bénéfice R* vaut 0 €, la formule redonne exactement le seuil de rentabilité de la leçon 4. Le bénéfice cible s'ajoute donc simplement aux coûts fixes comme un montant supplémentaire à financer par la marge.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Objectif de la direction pour l’année à venir",
    "headers": [
     "Donnée",
     "Valeur",
     "Lecture"
    ],
    "rows": [
     [
      "Coûts fixes à financer",
      "300 000 €",
      "Année"
     ],
     [
      "Résultat cible",
      "250 000 €",
      "Année"
     ],
     [
      "MCV unitaire",
      "100 €",
      "Par vélo standard"
     ],
     [
      "Taux de MCV",
      "40 %",
      "Par euro vendu"
     ],
     [
      "Prix de vente",
      "250 €",
      "Par vélo standard"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Repérez le résultat cible à la deuxième ligne. Les deux premières lignes doivent être couvertes par la MCV totale. Utilisez la troisième pour obtenir des vélos ou la quatrième pour obtenir des euros.",
   "formula": "Volume cible = (F + R*) ÷ m. Chiffre d’affaires cible = (F + R*) ÷ t.",
   "variables": "F est le montant annuel des coûts fixes, R* le résultat annuel visé, tous deux en euros. m représente la MCV en €/vélo. t est le taux de MCV sous forme décimale, ici 0,40.",
   "steps": [
    "Additionnez 300 000 + 250 000 = 550 000 € de MCV totale à dégager.",
    "Tapez (300 000 + 250 000) ÷ 100 = 5 500 vélos. Les parenthèses forcent l’addition avant la division.",
    "Pour le chiffre d’affaires, tapez (300 000 + 250 000) ÷ 0,40 = 1 375 000 €. Contrôlez avec 5 500 × 250 = 1 375 000 €.",
    "Réinjectez le volume obtenu : (5 500 × 100) − 300 000 = 250 000 € de résultat annuel."
   ],
   "meaning": "Le seuil était de 3 000 vélos. Les 2 500 vélos supplémentaires apportent ensemble les 250 000 € de résultat souhaités.",
   "limit": "Un objectif calculé doit rester réalisable commercialement et dans la capacité disponible. Pour un résultat cible nul, la formule redonne le seuil. Pour un quotient non entier, vérifiez l’objectif après arrondi au volume entier supérieur.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Reprenez les prix et les coûts de Harbor Toys. Calculez combien de bateaux et quel chiffre d’affaires permettront d’obtenir 96 000 € de résultat.",
   "glossary": [
    "Résultat cible",
    "Résultat d’exploitation",
    "Seuil de rentabilité",
    "MCV unitaire",
    "Taux de MCV",
    "Chiffre d’affaires"
   ],
   "transition": "Fin de la séance 1 : vous savez fixer un objectif de ventes. En séance 2, vous changez de posture pour évaluer le risque : quelle baisse d'activité l'entreprise peut-elle encaisser avant de perdre de l'argent ? (Leçon 6)"
  },
  {
   "id": "securite",
   "title": "Mesurer la baisse des ventes supportable",
   "objectif": "O3",
   "slides": "32–36, 55–56",
   "mission": "La direction de Coral Bay anticipe un recul des commandes. Utilisez les ventes actuelles et le seuil annuel pour indiquer quelle baisse l’entreprise pourrait absorber avant la première perte.",
   "why": "Le seuil donne un point de repère. Pour mesurer le risque à partir de la situation actuelle, il faut mesurer la distance entre les ventes actuelles et ce point.",
   "terms": "La marge de sécurité mesure l’excédent des ventes actuelles sur le seuil. L'indice de sécurité (également appelé marge de sécurité en %) exprime cet écart en pourcentage des ventes actuelles.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Ventes annuelles et niveau d’équilibre",
    "headers": [
     "Situation annuelle",
     "Quantité vendue",
     "Chiffre d’affaires"
    ],
    "rows": [
     [
      "Ventes actuelles",
      "5 000 vélos",
      "1 250 000 €"
     ],
     [
      "Ventes au seuil",
      "3 000 vélos",
      "750 000 €"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Dans la colonne « Chiffre d’affaires », lisez 1 250 000 € pour les ventes actuelles. C’est la base du pourcentage de baisse. Les 750 000 € de la ligne suivante représentent le seuil.",
   "formula": "Sécurité en unités = Q actuel − Q au seuil. Sécurité en euros = CA actuel − CA au seuil. Indice de sécurité = (sécurité en euros ÷ CA actuel) × 100.",
   "variables": "Q désigne un nombre de vélos sur l’année. CA désigne le chiffre d’affaires annuel en euros. Une différence se calcule entre deux montants exprimés dans la même unité.",
   "steps": [
    "Pour les quantités, tapez 5 000 − 3 000 = 2 000 vélos. Pour les euros, tapez 1 250 000 − 750 000 = 500 000 €. Vérifiez avec 2 000 × 250 €.",
    "Pour l’indice, tapez (500 000 ÷ 1 250 000) × 100 = 40 %. Avec un prix unitaire inchangé, on retrouve (2 000 ÷ 5 000) × 100 = 40 %.",
    "Testez la baisse limite : 5 000 × (1 − 0,40) = 3 000 vélos. À ce volume, (3 000 × 100) − 300 000 = 0 €."
   ],
   "meaning": "Les ventes peuvent diminuer de 2 000 vélos, soit 500 000 € ou 40 % des ventes actuelles, jusqu’à atteindre exactement l’équilibre. Toute baisse supplémentaire crée une perte dans ce scénario.",
   "limit": "Une marge de sécurité négative signifie que l’activité est déjà sous le seuil. Une baisse permise en pourcentage suppose des ventes de départ positives et des conditions de prix, de coût et de mix inchangées.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Chez Vantage Electronics, partez de 10 000 appareils vendus à 80 € et d’un seuil de 6 000 appareils. Exprimez la marge de sécurité en unités, en pourcentage et en euros.",
   "glossary": [
    "Marge de sécurité",
    "Indice de sécurité",
    "Seuil de rentabilité",
    "Chiffre d’affaires",
    "Volume"
   ],
   "transition": "Une baisse de 40 % des ventes annule le résultat de Coral Bay. Mais avant d'atteindre zéro, quel est l'impact d'une variation plus courante de +10 % ou −10 % ? La leçon 7 introduit le levier opérationnel pour mesurer cette sensibilité."
  },
  {
   "id": "levier",
   "title": "Relier la variation des ventes à celle du résultat",
   "objectif": "O3",
   "slides": "37–43, 55–56",
   "mission": "Le directeur de Coral Bay envisage une hausse des ventes de 10 %. Servez-vous du compte différentiel pour prévoir la variation du résultat, puis contrôlez le montant en recalculant le nouveau compte.",
   "why": "Quand la production reste dans la capacité existante, les coûts fixes restent stables. Un volume supplémentaire apporte de la marge à un résultat de départ plus petit que la marge totale. Le résultat peut donc évoluer plus vite que les ventes.",
   "terms": "Le degré de levier opérationnel (DLO) mesure cette sensibilité à un volume de départ donné. Une variation relative exprime l’écart entre une nouvelle valeur et sa valeur de départ, rapporté à cette dernière.\n\nLien direct avec la leçon 6 : DLO = 1 ÷ Indice de sécurité (en décimal). Chez Coral Bay, 1 ÷ 0,40 = 2,5 : puisqu'une baisse de 40 % des ventes annule 100 % du résultat, chaque baisse de 1 % ampute le résultat de 2,5 %. Plus une entreprise a de coûts fixes élevés, plus son levier est fort : elle amplifie ses gains en croissance, mais plonge plus vite en cas de baisse d'activité.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Situation annuelle de départ à 5 000 vélos",
    "headers": [
     "Grandeur",
     "Valeur",
     "Période ou base"
    ],
    "rows": [
     [
      "MCV totale",
      "500 000 €",
      "Année, 5 000 vélos"
     ],
     [
      "Résultat d’exploitation",
      "200 000 €",
      "Même année, même volume"
     ],
     [
      "Ventes envisagées",
      "+10 %",
      "Par rapport aux 5 000 vélos"
     ],
     [
      "MCV unitaire et coûts fixes",
      "100 €/vélo et 300 000 €/an",
      "Conditions inchangées"
     ]
    ],
    "focus": [
     1,
     1
    ]
   },
   "locate": "Repérez 200 000 € sur la ligne « Résultat d’exploitation ». C’est le montant de départ du résultat à faire varier. La MCV de 500 000 € provient du même compte et de la même année.",
   "formula": "DLO = MCV totale ÷ résultat d’exploitation initial. Variation du résultat en % = DLO × variation des ventes en %. Nouveau résultat = résultat initial × (1 + variation décimale).",
   "variables": "Le DLO est un coefficient sans unité. La variation de ventes porte ici sur les quantités, à prix constant. +10 % s’écrit +0,10 dans une multiplication. Pour une baisse, utilisez le signe moins.",
   "steps": [
    "Calculez 500 000 ÷ 200 000 = 2,5. Pour une hausse de 10 % du volume, le résultat augmente de 2,5 × 10 % = 25 %.",
    "Transformez le taux en montant : 200 000 × (1 + 0,25) = 250 000 €. La hausse vaut 50 000 €.",
    "Vérifiez par le volume : 5 000 × 1,10 = 5 500 vélos. Avec les mêmes conditions, (5 500 × 100) − 300 000 = 250 000 €.",
    "Lisez le même mécanisme sur le graphique coût-volume-profit. À 5 000 vélos, les ventes atteignent 1 250 000 € et le coût total 1 050 000 €. L’écart vertical entre les deux droites vaut 200 000 €. À 5 500 vélos il atteint 250 000 €."
   ],
   "meaning": "Au niveau de départ étudié, une variation de 1 % des quantités vendues entraîne une variation de 2,5 % du résultat dans le même sens. Cette amplification fonctionne aussi en cas de baisse.",
   "limit": "Au seuil, le résultat de départ est nul et la division qui donne le DLO est impossible. Le coefficient change avec le volume de départ. Recalculez-le si le prix, les coûts ou le mix changent.\n\nLimite clé en décision commerciale : dès qu'une action modifie les coûts fixes (ex. campagne publicitaire), le DLO ne s'applique plus. Utilisez alors le raisonnement marginal : Variation du résultat = (Ventes supplémentaires × MCV unitaire) − Coûts fixes supplémentaires.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Chez Vantage Electronics, calculez le levier opérationnel, puis prévoyez l’effet d’une hausse de 10 % des ventes. Vérifiez votre prévision en recalculant le résultat à partir du nouveau volume.",
   "glossary": [
    "Degré de levier opérationnel",
    "Variation relative",
    "Marge sur coûts variables",
    "Résultat d’exploitation",
    "Graphique coût-volume-profit"
   ],
   "transition": "Jusqu'ici, nous raisonnions sur un seul modèle de vélo. La leçon 8 lève cette simplification : comment recalculer le seuil lorsque l'entreprise vend plusieurs gammes aux marges différentes ?"
  },
  {
   "id": "mix",
   "title": "Calculer un seuil pour deux produits vendus ensemble",
   "objectif": "O3",
   "slides": "44–49, 57–58",
   "mission": "Coral Bay commercialise un vélo standard et un vélo électrique. La direction vise trois standard pour un électrique. Calculez la marge moyenne puis le premier ensemble entier de ventes qui couvre 300 000 € de coûts fixes annuels.",
   "why": "Deux gammes vendues en quantités différentes ne contribuent pas de la même façon au résultat. Le nombre total de vélos nécessaires dépend du type de vélos que les clients achètent.",
   "terms": "Le mix de ventes décrit la répartition des unités vendues entre les modèles. La MCV moyenne pondérée tient compte de la part de chaque modèle. Un lot désigne ici un groupe de calcul qui respecte exactement la répartition prévue.\n\nAstuce de méthode : plutôt que de manipuler directement une somme pondérée, commencez par raisonner sur un « lot commercial » (ici 3 standard + 1 électrique = 4 vélos). Calculez la marge totale du lot, puis divisez par le nombre d'unités du lot : vous obtenez exactement la MCV moyenne pondérée.",
   "table": {
    "caption": "Coral Bay • Cas simulé • Prix, coûts et composition d’un lot de quatre vélos",
    "headers": [
     "Modèle",
     "Prix de vente par vélo",
     "Coût variable par vélo",
     "Quantité dans un lot"
    ],
    "rows": [
     [
      "Standard",
      "250 €",
      "150 €",
      "3"
     ],
     [
      "Électrique",
      "600 €",
      "360 €",
      "1"
     ]
    ],
    "focus": [
     0,
     3
    ]
   },
   "locate": "La dernière colonne donne des quantités. Sur quatre vélos, trois sont standard. La part de ce modèle vaut 3 ÷ 4 = 75 % des unités. Utilisez les deux colonnes en euros pour calculer la marge propre à chaque modèle.",
   "formula": "MCV moyenne pondérée = somme des produits (part en unités × MCV unitaire du modèle). Seuil théorique en unités = F ÷ MCV moyenne pondérée. Lots nécessaires = arrondi supérieur de (F ÷ MCV par lot).",
   "variables": "F représente les coûts fixes annuels en euros. Les parts s’écrivent 0,75 et 0,25 et totalisent 1. La MCV moyenne est en €/vélo. La MCV d’un lot inclut quatre vélos et s’exprime en €/lot.\n\nChiffre d'affaires au seuil ou cible en mix = Nombre de lots nécessaires × Prix de vente d'un lot. (Attention : on pondère par les quantités pour obtenir une MCV unitaire moyenne, mais par les parts de CA pour obtenir un taux de MCV moyen.)",
   "steps": [
    "Calculez les marges unitaires : 250 − 150 = 100 €/vélo standard et 600 − 360 = 240 €/vélo électrique.",
    "Tapez (3 ÷ 4 × 100) + (1 ÷ 4 × 240) = 135 €/vélo. Pour quatre vélos, (3 × 100) + 240 = 540 €/lot. Vérifiez : 540 ÷ 4 = 135 €/vélo.",
    "Le seuil théorique vaut 300 000 ÷ 135 = 2 222,22… vélos. Un arrondi simple donnerait 2 223 vélos, mais 2 223 n'est pas un multiple de 4 et briserait la proportion 3 pour 1. On arrondit donc toujours le nombre de lots à l'entier supérieur avant de convertir en vélos.",
    "Tapez 300 000 ÷ 540 = 555,55… lots. Arrondissez au lot supérieur : 556 lots, soit 1 668 vélos standard et 556 électriques, donc 2 224 vélos. Vérifiez les deux côtés : 555 × 540 = 299 700 € de marge ; 556 × 540 = 300 240 €."
   ],
   "meaning": "Au mix strict, 555 lots laissent une perte de 300 € et 556 lots procurent 240 € de résultat. Si les clients choisissent davantage le modèle électrique à marge plus élevée, la marge moyenne augmente et le seuil théorique en nombre de vélos diminue.",
   "limit": "La pondération utilise les proportions en quantités. Les parts de chiffre d’affaires donneraient une autre mesure. Le seuil calculé suppose ce mix et des prix et coûts stables. Arrondissez les lots seulement à la dernière étape.",
   "next": "Passez maintenant à l’entraînement pour appliquer cette méthode hors de Coral Bay. Utilisez le simulateur pour prévoir l’effet d’une modification du mix. Chez Lakeside Furniture, calculez la marge moyenne et le seuil pour un lot de quatre chaises et une table, puis étudiez l’effet d’un autre mix.",
   "glossary": [
    "Mix de ventes",
    "MCV moyenne pondérée",
    "Lot",
    "Seuil théorique",
    "MCV unitaire",
    "Seuil de rentabilité"
   ],
   "transition": "Fin du Module 1 : vous maîtrisez l'équilibre coûts-volume-profit. Après le transfert final, le Module 2 vous fera passer du calcul d'un volume cible à son déploiement opérationnel dans tous les services (production, achats, RH, marketing) via le budget directeur."
  }
 ],
 "glossary": [
  {
   "term": "Coût fixe",
   "aliases": [
    "coûts fixes",
    "charge fixe",
    "charges fixes",
    "coût fixe total",
    "forfait fixe"
   ],
   "definition": "Montant total qui reste identique pour une période et une plage d’activité données. Lorsqu’on répartit ce total entre davantage d’unités, la part par unité diminue.",
   "unit": "€ par période. F représente le total des coûts fixes de cette période.",
   "example": "Le loyer annuel de 180 000 € représente 36 € par vélo à 5 000 vélos et 30 € par vélo à 6 000 vélos.",
   "limit": "Un second atelier ou une nouvelle équipe peuvent créer un palier. Le budget annuel et le budget mensuel ont des périodes différentes.",
   "lesson": "couts",
   "related": [
    "Zone de pertinence",
    "Coût variable",
    "Coût mixte"
   ],
   "slides": "7–10"
  },
  {
   "term": "Coût variable",
   "aliases": [
    "coûts variables",
    "charge variable",
    "charges variables",
    "coût variable unitaire",
    "coût variable total",
    "part variable"
   ],
   "definition": "Dépense dont le total évolue en proportion du volume. Dans le modèle étudié, la dépense par unité reste constante.",
   "unit": "v en €/unité. Le total v × Q s’exprime en €.",
   "example": "À 80 € de matières par vélo, 5 000 vélos demandent 400 000 € de matières. Une unité supplémentaire demande 80 € supplémentaires.",
   "limit": "Une remise sur les achats ou des pertes de matières peuvent modifier le coût variable unitaire.",
   "lesson": "couts",
   "related": [
    "Coût unitaire",
    "Inducteur",
    "Coût fixe"
   ],
   "slides": "7–10, 16–19"
  },
  {
   "term": "Coût mixte",
   "aliases": [
    "coûts mixtes",
    "charge mixte",
    "charges mixtes",
    "facture mixte",
    "coût semi-variable"
   ],
   "definition": "Dépense qui comprend un montant indépendant de l’activité et un montant calculé selon l’utilisation.",
   "unit": "€ par période. Dans a + b × X, a est le forfait, b le coût par unité et X le niveau d’activité.",
   "example": "Avec 4 000 € par mois et 20 € par vélo, un mois à 420 vélos coûte 4 000 + 20 × 420 = 12 400 €.",
   "limit": "Les deux composantes doivent être établies pour la même activité et la même période.",
   "lesson": "points-extremes",
   "related": [
    "Méthode des points extrêmes",
    "Coût fixe",
    "Coût variable"
   ],
   "slides": "9–15"
  },
  {
   "term": "Coût unitaire",
   "aliases": [
    "coûts unitaires",
    "montant unitaire",
    "par unité"
   ],
   "definition": "Montant correspondant à une seule unité. Précisez s’il s’agit des seules charges variables ou d’un total de charges réparti entre les unités.",
   "unit": "€/vélo, €/fournée, €/heure selon la pièce consultée.",
   "example": "80 €/vélo × 5 000 vélos = 400 000 € de matières. La multiplication donne un total.",
   "limit": "Diviser un montant annuel par un volume mensuel mélange deux bases.",
   "lesson": "couts",
   "related": [
    "Volume",
    "Coût variable",
    "Coût fixe"
   ],
   "slides": "7–10, 16–19"
  },
  {
   "term": "Inducteur",
   "aliases": [
    "inducteurs",
    "inducteur de coût",
    "base d’activité",
    "activité de référence"
   ],
   "definition": "Grandeur choisie pour expliquer une charge. Pour la trouver, demandez-vous quelle activité déclenche la dépense.",
   "unit": "Vélos produits, commandes traitées, fournées cuites ou heures-machine.",
   "example": "Un coût de 20 €/vélo utilise les vélos comme inducteur. Pour une facture liée au temps d’utilisation, cherchez les heures-machine.",
   "limit": "Le nombre de ventes et les heures de production ne sont interchangeables que si une relation explicite les relie.",
   "lesson": "couts",
   "related": [
    "Volume",
    "Méthode des points extrêmes"
   ],
   "slides": "7–15"
  },
  {
   "term": "Zone de pertinence",
   "aliases": [
    "plage d’activité",
    "capacité disponible",
    "plage de validité",
    "palier",
    "capacité"
   ],
   "definition": "Intervalle de niveaux d’activité dans lequel les hypothèses de prix et de comportement des charges restent valables.",
   "unit": "Unités de l’activité sur une période, par exemple vélos/an.",
   "example": "Le loyer annuel de 180 000 € correspond à un atelier capable de produire jusqu’à 8 000 vélos par an.",
   "limit": "Au-delà de la capacité, un nouveau bail peut changer le total des coûts fixes.",
   "lesson": "couts",
   "related": [
    "Coût fixe",
    "Inducteur"
   ],
   "slides": "7–8"
  },
  {
   "term": "Volume",
   "aliases": [
    "volumes",
    "quantité",
    "quantités",
    "volume des ventes",
    "unités vendues",
    "unités produites"
   ],
   "definition": "Nombre d’unités correspondant à une activité et à une période. Précisez si l’on compte des unités vendues ou produites.",
   "unit": "Q s’exprime ici en vélos/an. Dans le tableau de maintenance, X se lit en vélos/mois.",
   "example": "Coral Bay vend 5 000 vélos sur l’année. Son atelier produit 500 vélos au mois d’avril dans le relevé de maintenance.",
   "limit": "La production et les ventes peuvent diverger en présence de stocks. Le modèle simplifié suppose ici des quantités produites et vendues identiques pour le compte annuel.",
   "lesson": "couts",
   "related": [
    "Inducteur",
    "Chiffre d’affaires"
   ],
   "slides": "7–12, 16–19"
  },
  {
   "term": "Méthode des points extrêmes",
   "aliases": [
    "points extrêmes",
    "point haut",
    "point bas",
    "niveau haut",
    "niveau bas",
    "facture haute",
    "facture basse"
   ],
   "definition": "Méthode qui estime la part variable d’un coût mixte en divisant l’écart de facture entre deux périodes par l’écart d’activité correspondant. Les deux périodes choisies ont les niveaux d’activité extrêmes.",
   "unit": "(€ − €) ÷ (unités − unités), soit €/unité. Le forfait reconstitué s’exprime en €/période.",
   "example": "Février compte 300 vélos pour 10 000 € et avril 500 pour 14 000 €. (14 000 − 10 000) ÷ (500 − 300) donne 20 €/vélo.",
   "limit": "Deux niveaux d’activité distincts sont nécessaires. Un incident sur un point extrême réduit la fiabilité de l’estimation.",
   "lesson": "points-extremes",
   "related": [
    "Coût mixte",
    "Inducteur",
    "Coût variable"
   ],
   "slides": "11–15, 51–52"
  },
  {
   "term": "Chiffre d’affaires",
   "aliases": [
    "CA",
    "ventes en euros",
    "chiffre d’affaires cible",
    "CA cible",
    "CA actuel",
    "CA au seuil"
   ],
   "definition": "Montant des ventes sur une période. Pour un seul modèle, multipliez la quantité vendue par son prix de vente.",
   "unit": "€ pour la période. CA = P × Q, où P est le prix par unité et Q le volume vendu.",
   "example": "À 250 € par vélo, vendre 5 000 vélos donne 1 250 000 € de chiffre d’affaires.",
   "limit": "La date de vente peut différer de la date d’encaissement. Les coûts doivent encore être déduits pour obtenir le résultat.",
   "lesson": "marge",
   "related": [
    "Volume",
    "Prix de vente",
    "Résultat d’exploitation"
   ],
   "slides": "16–25"
  },
  {
   "term": "Prix de vente",
   "aliases": [
    "prix de vente unitaire",
    "prix unitaire"
   ],
   "definition": "Montant facturé par l’entreprise pour une unité vendue.",
   "unit": "P en €/unité.",
   "example": "Un vélo standard vendu 250 € apporte 250 € au chiffre d’affaires et 100 € de MCV si ses coûts variables atteignent 150 €.",
   "limit": "Une remise modifie la marge unitaire et impose de recalculer le seuil.",
   "lesson": "marge",
   "related": [
    "Chiffre d’affaires",
    "MCV unitaire"
   ],
   "slides": "16–19, 24–25"
  },
  {
   "term": "Marge sur coûts variables",
   "aliases": [
    "MCV",
    "marges sur coûts variables",
    "marge totale",
    "MCV totale",
    "marge sur coûts variables totale",
    "contribution totale"
   ],
   "definition": "Montant des ventes qui reste après déduction des coûts variables. La marge totale sert à couvrir les coûts fixes puis à former le résultat.",
   "unit": "€ par période pour la MCV totale. Par unité, il s’agit de la MCV unitaire.",
   "example": "Coral Bay réalise 1 250 000 € de ventes pour 750 000 € de coûts variables. La MCV de 500 000 € couvre 300 000 € de coûts fixes puis dégage 200 000 € de résultat.",
   "limit": "L’expression « marge » seule ne précise ni la base ni les coûts déduits. Repérez la mention « sur coûts variables ».",
   "lesson": "marge",
   "related": [
    "MCV unitaire",
    "Taux de MCV",
    "Résultat d’exploitation"
   ],
   "slides": "16–21"
  },
  {
   "term": "MCV unitaire",
   "aliases": [
    "marge sur coûts variables unitaire",
    "marge unitaire",
    "marges unitaires",
    "marge par unité",
    "contribution unitaire"
   ],
   "definition": "Ce qui reste sur la vente d’une unité après déduction de son coût variable. Multipliez ce montant par le volume pour obtenir la MCV totale.",
   "unit": "m = P − v en €/unité.",
   "example": "250 € de prix − 150 € de coût variable = 100 € de MCV par vélo.",
   "limit": "Une valeur positive est nécessaire à la couverture progressive de coûts fixes positifs.",
   "lesson": "marge",
   "related": [
    "Marge sur coûts variables",
    "Prix de vente",
    "Seuil de rentabilité"
   ],
   "slides": "16–25"
  },
  {
   "term": "Taux de MCV",
   "aliases": [
    "taux de marge sur coûts variables",
    "taux de MCV unitaire",
    "taux de contribution"
   ],
   "definition": "Part d’un euro de ventes restant après les coûts variables. Divisez la MCV par les ventes en utilisant soit deux grandeurs unitaires, soit deux grandeurs totales.",
   "unit": "t est une fraction sans unité, le plus souvent exprimée en %. 0,40 correspond à 40 %.",
   "example": "100 € de MCV ÷ 250 € de prix = 0,40. Sur 1 € de chiffre d’affaires, 0,40 € reste pour les coûts fixes puis le résultat.",
   "limit": "Dans F ÷ t, saisissez 0,40 ou la touche 40 %. Diviser par 40 divise le seuil en euros par cent.",
   "lesson": "marge",
   "related": [
    "MCV unitaire",
    "Chiffre d’affaires",
    "Pourcentage"
   ],
   "slides": "16–25"
  },
  {
   "term": "Pourcentage",
   "aliases": [
    "pourcentages",
    "fraction décimale",
    "taux décimal",
    "pour cent",
    "proportion"
   ],
   "definition": "Quantité exprimée pour cent unités de référence. Identifiez la base avant de diviser ou de multiplier.",
   "unit": "% ; 40 % = 40 ÷ 100 = 0,40.",
   "example": "Pour 100 € de MCV et 250 € de ventes, (100 ÷ 250) × 100 = 40 %. Pour calculer 40 % de 250 €, utilisez 0,40 × 250.",
   "limit": "Le taux de MCV et l’indice de sécurité peuvent donner le même nombre sur un cas, tout en mesurant des phénomènes différents.",
   "lesson": "marge",
   "related": [
    "Taux de MCV",
    "Indice de sécurité",
    "Variation relative"
   ],
   "slides": "17–21, 32–34"
  },
  {
   "term": "Compte de résultat différentiel",
   "aliases": [
    "compte différentiel",
    "compte de résultat en coûts variables"
   ],
   "definition": "Présentation de gestion qui regroupe d’abord les charges variables pour obtenir la marge, puis déduit les charges fixes pour obtenir le résultat de la période.",
   "unit": "€ par période pour les totaux, €/unité pour les montants unitaires et % du chiffre d’affaires pour les taux.",
   "example": "Ventes 1 250 000 €, coûts variables 750 000 €, MCV 500 000 €, coûts fixes 300 000 €, résultat 200 000 €.",
   "limit": "Respectez le même périmètre et la même période tout au long du compte.",
   "lesson": "marge",
   "related": [
    "Marge sur coûts variables",
    "Coût fixe",
    "Résultat d’exploitation"
   ],
   "slides": "16–21"
  },
  {
   "term": "Résultat d’exploitation",
   "aliases": [
    "résultat opérationnel",
    "bénéfice d’exploitation",
    "résultat annuel",
    "résultat de départ",
    "résultat initial"
   ],
   "definition": "Montant dégagé par l’activité après prise en compte des charges d’exploitation. Dans le modèle différentiel, il reste après déduction des coûts fixes de la MCV totale.",
   "unit": "€ par période. R = m × Q − F.",
   "example": "À 5 000 vélos, (100 × 5 000) − 300 000 = 200 000 € de bénéfice d’exploitation sur l’année.",
   "limit": "Un résultat comptable positif peut coexister avec un décalage d’encaissement.",
   "lesson": "marge",
   "related": [
    "Compte de résultat différentiel",
    "Résultat cible",
    "Seuil de rentabilité"
   ],
   "slides": "16–25, 28–31"
  },
  {
   "term": "Coût total",
   "aliases": [
    "coûts totaux",
    "charges totales"
   ],
   "definition": "Somme de toutes les charges prises en compte sur la période, pour un volume donné.",
   "unit": "€ par période. F + v × Q dans le modèle à un produit.",
   "example": "À 5 000 vélos, 300 000 + (150 × 5 000) = 1 050 000 € sur l’année.",
   "limit": "Sur le graphique, la droite des coûts fixes et la droite du coût total ont des significations différentes.",
   "lesson": "seuil",
   "related": [
    "Coût fixe",
    "Coût variable",
    "Graphique coût-volume-profit"
   ],
   "slides": "22–25, 43"
  },
  {
   "term": "Seuil de rentabilité",
   "aliases": [
    "seuil",
    "SR",
    "seuil en unités",
    "seuil en valeur",
    "seuil en euros",
    "seuil en quantités",
    "niveau d’équilibre"
   ],
   "definition": "Niveau de ventes pour lequel la marge sur coûts variables totale couvre exactement les coûts fixes. Le résultat y est nul.",
   "unit": "Unités avec F ÷ m. Euros avec F ÷ t, t étant exprimé en fraction décimale.",
   "example": "300 000 ÷ 100 = 3 000 vélos. Ces vélos représentent 3 000 × 250 = 750 000 € de chiffre d’affaires.",
   "limit": "La formule suppose une MCV positive et des conditions stables. Un résultat fractionnaire peut exiger un arrondi supérieur pour des unités indivisibles.",
   "lesson": "seuil",
   "related": [
    "MCV unitaire",
    "Taux de MCV",
    "Seuil théorique"
   ],
   "slides": "22–27, 43"
  },
  {
   "term": "Graphique coût-volume-profit",
   "aliases": [
    "graphique CVP",
    "analyse CVP",
    "CVP",
    "graphique coût-volume-résultat",
    "coût-volume-profit"
   ],
   "definition": "Représentation qui relie le nombre d’unités vendues au chiffre d’affaires et au coût total. À un volume donné, l’écart vertical entre les deux droites représente le résultat.",
   "unit": "Axe horizontal en vélos. Axe vertical en euros ou en milliers d’euros selon la légende.",
   "example": "À 3 000 vélos, les droites se croisent à 750 000 €. À 5 000 vélos, 1 250 000 − 1 050 000 = 200 000 € de résultat.",
   "limit": "Vérifiez l’échelle de l’axe vertical. Une lecture visuelle approximative doit être confirmée par calcul si une décision dépend de l’unité près.",
   "lesson": "seuil",
   "related": [
    "Chiffre d’affaires",
    "Coût total",
    "Seuil de rentabilité"
   ],
   "slides": "22–25, 37–43"
  },
  {
   "term": "Résultat cible",
   "aliases": [
    "résultat visé",
    "bénéfice cible",
    "objectif de résultat",
    "objectif de bénéfice",
    "volume cible"
   ],
   "definition": "Résultat d’exploitation qu’une organisation souhaite atteindre sur une période. Additionnez-le aux coûts fixes avant de calculer les ventes nécessaires.",
   "unit": "Résultat cible R* en €. Le volume cible (F + R*) ÷ m s’exprime en unités.",
   "example": "Pour viser 250 000 € avec 300 000 € de coûts fixes et 100 € de marge par vélo, il faut vendre 5 500 vélos.",
   "limit": "Une cible théoriquement calculée doit rester compatible avec la demande et la capacité physique.",
   "lesson": "cible",
   "related": [
    "Résultat d’exploitation",
    "MCV unitaire",
    "Seuil de rentabilité"
   ],
   "slides": "28–31, 35–36"
  },
  {
   "term": "Marge de sécurité",
   "aliases": [
    "MS",
    "sécurité en unités",
    "sécurité en euros",
    "baisse supportable"
   ],
   "definition": "Différence entre le niveau actuel ou prévu des ventes et le seuil de rentabilité. Elle indique la baisse que l’activité peut absorber avant la perte.",
   "unit": "Unités lorsque les ventes sont des quantités, euros lorsqu’il s’agit de chiffre d’affaires.",
   "example": "5 000 vélos vendus moins un seuil de 3 000 vélos donnent 2 000 vélos de sécurité, soit 500 000 € à 250 €/vélo.",
   "limit": "Une valeur négative indique un niveau de ventes déjà inférieur au seuil.",
   "lesson": "securite",
   "related": [
    "Indice de sécurité",
    "Seuil de rentabilité",
    "Chiffre d’affaires"
   ],
   "slides": "32–36, 55–56"
  },
  {
   "term": "Indice de sécurité",
   "aliases": [
    "taux de sécurité",
    "marge de sécurité en pourcentage",
    "indice de sécurité en %"
   ],
   "definition": "Marge de sécurité rapportée aux ventes de départ. Le pourcentage indique la baisse relative qui amène au seuil.",
   "unit": "% des ventes actuelles ou prévues, avec une base positive.",
   "example": "(500 000 ÷ 1 250 000) × 100 = 40 %. La baisse maximale jusqu’à l’équilibre représente ici quatre dixièmes des ventes initiales.",
   "limit": "Changer le dénominateur pour le seuil répond à une autre question. Conservez les ventes de départ comme base.",
   "lesson": "securite",
   "related": [
    "Marge de sécurité",
    "Pourcentage",
    "Seuil de rentabilité"
   ],
   "slides": "32–36, 55–56"
  },
  {
   "term": "Degré de levier opérationnel",
   "aliases": [
    "DLO",
    "levier opérationnel",
    "levier d’exploitation",
    "sensibilité du résultat"
   ],
   "definition": "Coefficient qui relie la variation relative du volume vendu à celle du résultat, à partir d’une situation donnée. Il se calcule en divisant la MCV totale par le résultat de départ.",
   "unit": "Coefficient sans unité. Une valeur de 2,5 multiplie la variation des ventes exprimée en %.",
   "example": "500 000 ÷ 200 000 = 2,5. À conditions inchangées, +10 % de ventes donnent +25 % de résultat, soit 250 000 € au lieu de 200 000 €.",
   "limit": "Le résultat initial doit être différent de zéro. Le coefficient dépend du niveau initial. L’exemple du cours part d’un résultat positif.",
   "lesson": "levier",
   "related": [
    "Marge sur coûts variables",
    "Résultat d’exploitation",
    "Variation relative"
   ],
   "slides": "37–43, 55–56"
  },
  {
   "term": "Variation relative",
   "aliases": [
    "taux de variation",
    "variation en pourcentage",
    "hausse relative",
    "baisse relative"
   ],
   "definition": "Écart entre une nouvelle valeur et une ancienne, divisé par l’ancienne. La base du calcul doit être indiquée.",
   "unit": "Fraction décimale ou %. Nouvelle valeur = ancienne valeur × (1 + variation décimale).",
   "example": "Passer de 200 000 à 250 000 € fait (250 000 − 200 000) ÷ 200 000 = 0,25, soit +25 %.",
   "limit": "Une valeur initiale nulle rend ce taux non calculable. Pour une baisse de 8 %, le multiplicateur vaut 0,92.",
   "lesson": "levier",
   "related": [
    "Pourcentage",
    "Degré de levier opérationnel"
   ],
   "slides": "37–43"
  },
  {
   "term": "Mix de ventes",
   "aliases": [
    "mix",
    "répartition des ventes",
    "composition des ventes",
    "mix multiproduit",
    "mix fixe"
   ],
   "definition": "Répartition des unités vendues entre les modèles. Pour chaque produit, divisez ses unités par les unités totales des produits concernés.",
   "unit": "Parts ou % du nombre d’unités. La somme des parts vaut 1 ou 100 %.",
   "example": "Trois vélos standard et un électrique donnent 3 ÷ 4 = 75 % de standard et 1 ÷ 4 = 25 % d’électrique.",
   "limit": "Dans ce calcul de seuil en nombre d’unités, les poids viennent des quantités vendues. Un mix en euros correspondrait à une autre base.",
   "lesson": "mix",
   "related": [
    "MCV moyenne pondérée",
    "Lot",
    "Volume"
   ],
   "slides": "44–49, 57–58"
  },
  {
   "term": "MCV moyenne pondérée",
   "aliases": [
    "marge moyenne pondérée",
    "MCV pondérée",
    "MCV unitaire moyenne pondérée",
    "marge pondérée"
   ],
   "definition": "Moyenne des marges unitaires qui tient compte de la part de chaque produit dans le mix de ventes.",
   "unit": "€/unité moyenne. Multipliez chaque MCV unitaire par sa part en unités, puis additionnez.",
   "example": "(0,75 × 100) + (0,25 × 240) = 135 €/vélo. Cette marge moyenne décrit l’ensemble vendu dans ces proportions.",
   "limit": "Un changement de mix modifie la moyenne et le seuil. Lorsque les parts diffèrent, donner un poids identique à chaque modèle fausse le résultat.",
   "lesson": "mix",
   "related": [
    "Mix de ventes",
    "MCV unitaire",
    "Seuil théorique"
   ],
   "slides": "44–49, 57–58"
  },
  {
   "term": "Lot",
   "aliases": [
    "lots",
    "lot entier",
    "mix strict",
    "lot de calcul",
    "lots complets"
   ],
   "definition": "Groupe de calcul réunissant les produits dans les proportions imposées. Chercher des lots entiers permet de conserver exactement ces proportions.",
   "unit": "Lot, unités/lot et €/lot pour la contribution d’un lot.",
   "example": "Un lot de trois vélos standard et un électrique apporte 3 × 100 + 240 = 540 €. 556 lots correspondent à 2 224 vélos.",
   "limit": "Cette convention s’applique si la répartition doit être tenue exactement. Le lot peut servir uniquement au calcul, même lorsque les clients achètent les produits un par un.",
   "lesson": "mix",
   "related": [
    "Mix de ventes",
    "MCV moyenne pondérée",
    "Seuil théorique"
   ],
   "slides": "44–49"
  },
  {
   "term": "Seuil théorique",
   "aliases": [
    "seuil continu",
    "volume théorique",
    "premier volume entier",
    "volume réalisable",
    "arrondi supérieur",
    "premier lot réalisable"
   ],
   "definition": "Valeur exacte du quotient qui donne l’équilibre dans le modèle. Pour prendre une décision sur des unités indivisibles, appliquez la contrainte d’unité ou de lot au résultat final.",
   "unit": "Unités théoriques, puis unités entières ou lots entiers.",
   "example": "300 000 ÷ 135 = 2 222,22… vélos. Avec un rapport strict de trois standard pour un électrique, 555 lots ne suffisent pas. 556 lots, soit 2 224 vélos, couvrent les coûts fixes.",
   "limit": "Arrondir chaque famille séparément peut rompre le mix imposé. Vérifiez le dernier lot insuffisant et le premier lot suffisant.",
   "lesson": "mix",
   "related": [
    "Seuil de rentabilité",
    "Lot",
    "MCV moyenne pondérée"
   ],
   "slides": "45–47"
  }
 ],
 "questions": [
  {
   "id": "p-couts-contrat",
   "group": "practice",
   "lesson": "couts",
   "case": "Atelier du Canal",
   "doc": {
    "caption": "Atelier du Canal · Charges mensuelles simulées",
    "headers": [
     "Poste",
     "Conditions du contrat"
    ],
    "rows": [
     [
      "Collecte des cartons",
      "90 € par mois et 0,40 € par colis"
     ],
     [
      "Loyer",
      "1 200 € par mois pour le local actuel"
     ],
     [
      "Étiquettes",
      "0,30 € par colis"
     ],
     [
      "Assurance",
      "110 € par mois pour le local actuel"
     ]
    ]
   },
   "prompt": "Quel poste constitue un coût mixte par rapport au nombre de colis ?",
   "source": "Adaptation simulée des diapositives 7–10.",
   "hints": [
    "Cherchez une facture qui aurait encore un montant à zéro colis.",
    "Parmi les forfaits, repérez celui auquel s’ajoute un montant pour chaque colis."
   ],
   "solution": "La collecte vaut 90 € + 0,40 € × le nombre de colis. La part fixe et la part proportionnelle en font un coût mixte tant que le contrat reste identique.",
   "micro": {
    "prompt": "Un contrat facture 150 € par mois et 0,50 € par dossier. Quel montant reste à payer dans un mois sans dossier ?",
    "type": "number",
    "answer": 150,
    "unit": "€",
    "precision": 0,
    "solution": "150 + 0,50 × 0 = 150 €. Le forfait reste dû.",
    "formula": "Coût total = Forfait fixe + Quantité utilisée × Tarif variable unitaire.",
    "reading": "Le forfait reste dû même si le volume est nul."
   },
   "points": 1,
   "type": "single",
   "options": [
    "L’assurance du local",
    "Les étiquettes",
    "La collecte des cartons",
    "Le loyer du local"
   ],
   "answer": [
    2
   ],
   "explanations": [
    "L’assurance coûte 110 € chaque mois dans les conditions indiquées.",
    "Les étiquettes coûtent 0,30 € × le nombre de colis.",
    "La facture de collecte additionne 90 € de forfait et 0,40 € par colis.",
    "Le loyer reste à 1 200 € par mois dans le local actuel."
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois."
  },
  {
   "id": "p-couts-facture",
   "group": "practice",
   "lesson": "couts",
   "case": "Cabinet Sillage",
   "doc": {
    "caption": "Cabinet Sillage · Recrutement, exercice simulé",
    "headers": [
     "Condition pour le mois",
     "Valeur"
    ],
    "rows": [
     [
      "Abonnement à la plateforme",
      "400 €"
     ],
     [
      "Tarif par candidature traitée",
      "2 €"
     ],
     [
      "Candidatures prévues",
      "300"
     ],
     [
      "Capacité du forfait",
      "Jusqu’à 500 candidatures"
     ]
    ]
   },
   "prompt": "Quel coût mensuel le cabinet doit-il prévoir pour traiter les candidatures annoncées ?",
   "source": "Adaptation simulée des diapositives 7–10.",
   "hints": [
    "Distinguez le montant dû une seule fois du prix appliqué à chaque candidature.",
    "Multipliez le tarif par le nombre de candidatures, puis ajoutez l’abonnement mensuel."
   ],
   "solution": "400 + 2 × 300 = 1 000 € pour le mois. Ce coût comprend le forfait et l’usage. À 300 candidatures, le cabinet reste dans la capacité de 500.",
   "micro": {
    "prompt": "Un stand paie 75 € par jour et 3 € par colis. Combien coûte une journée à 40 colis ?",
    "type": "number",
    "answer": 195,
    "unit": "€",
    "precision": 0,
    "solution": "75 + 3 × 40 = 195 € dans les conditions du contrat.",
    "formula": "Coût total = Forfait fixe + Quantité utilisée × Tarif variable unitaire.",
    "reading": "Le forfait reste dû même si le volume est nul."
   },
   "points": 1,
   "pick": [
    1,
    1
   ],
   "pickPrompt": "Sélectionnez le prix facturé pour chaque candidature.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 1000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Coût total = Forfait fixe + Quantité utilisée × Tarif variable unitaire.",
   "reading": "Le forfait reste dû même si le volume est nul."
  },
  {
   "id": "p-extremes-variable",
   "group": "practice",
   "lesson": "points-extremes",
   "case": "Sunrise Bakery",
   "doc": {
    "caption": "Sunrise Bakery · Factures d’électricité mensuelles simulées",
    "headers": [
     "Mois",
     "Fournées cuites",
     "Facture"
    ],
    "rows": [
     [
      "Janvier",
      "200",
      "2 600 €"
     ],
     [
      "Février",
      "150",
      "2 200 €"
     ],
     [
      "Mars",
      "280",
      "3 240 €"
     ],
     [
      "Avril",
      "320",
      "3 560 €"
     ],
     [
      "Mai",
      "260",
      "3 080 €"
     ],
     [
      "Juin",
      "180",
      "2 440 €"
     ]
    ]
   },
   "prompt": "Estimez le coût variable d’électricité par fournée.",
   "source": "Reprise de Sunrise Bakery, diapositives 51–52 ; méthode des diapositives 11–15.",
   "hints": [
    "Repérez les mois où le nombre de fournées est le plus élevé et le plus faible.",
    "Divisez l’écart de facture d’avril à février par l’écart correspondant de fournées. Gardez les parenthèses."
   ],
   "solution": "(3 560 − 2 200) ÷ (320 − 150) = 1 360 ÷ 170 = 8 €/fournée. Le nombre de fournées est l’inducteur retenu pour l’électricité. Une fournée supplémentaire ajoute environ 8 € dans la plage observée.",
   "micro": {
    "prompt": "Les factures mensuelles de maintenance d’un atelier sont de 1 500 € pour 100 pièces produites et de 2 100 € pour 200 pièces produites. Estimez le coût variable de maintenance par pièce.",
    "type": "number",
    "answer": 6,
    "unit": "€/pièce",
    "precision": 0,
    "solution": "(2 100 − 1 500) ÷ (200 − 100) = 6 €/pièce. Cette estimation utilise uniquement les deux volumes.",
    "formula": "Coût variable unitaire = Variation du coût total ÷ Variation du volume.",
    "reading": "La part fixe commune disparaît par différence. Un coût moyen inclurait le fixe."
   },
   "points": 1,
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez le volume d’activité le plus élevé.",
   "type": "number",
   "unit": "€/fournée",
   "precision": 0,
   "answer": 8,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€/fournée).",
   "formula": "Coût variable unitaire = Variation du coût total ÷ Variation du volume.",
   "reading": "La part fixe commune disparaît par différence. Un coût moyen inclurait le fixe."
  },
  {
   "id": "p-extremes-fixe",
   "group": "practice",
   "lesson": "points-extremes",
   "case": "Sunrise Bakery",
   "doc": {
    "caption": "Sunrise Bakery · Factures d’électricité mensuelles simulées",
    "headers": [
     "Mois",
     "Fournées cuites",
     "Facture"
    ],
    "rows": [
     [
      "Janvier",
      "200",
      "2 600 €"
     ],
     [
      "Février",
      "150",
      "2 200 €"
     ],
     [
      "Mars",
      "280",
      "3 240 €"
     ],
     [
      "Avril",
      "320",
      "3 560 €"
     ],
     [
      "Mai",
      "260",
      "3 080 €"
     ],
     [
      "Juin",
      "180",
      "2 440 €"
     ]
    ]
   },
   "prompt": "Estimez la part fixe mensuelle de la facture d’électricité.",
   "source": "Reprise de Sunrise Bakery, diapositives 51–52 ; méthode des diapositives 11–15.",
   "hints": [
    "Une facture contient une part liée aux fournées et une part qui reste après sa déduction.",
    "Calculez le coût par fournée par les deux extrêmes. Sur avril, soustrayez à la facture ce coût multiplié par les fournées."
   ],
   "solution": "(3 560 − 2 200) ÷ (320 − 150) = 8 €/fournée. En avril, 3 560 − 320 × 8 = 1 000 € fixes par mois. En février, 2 200 − 150 × 8 redonne 1 000 €. Gardez le modèle dans sa plage d’activité.",
   "micro": {
    "prompt": "La facture totale de 160 heures est de 2 800 €. La part variable s’élève à 10 €/h. Quel est le montant fixe du mois ?",
    "type": "number",
    "answer": 1200,
    "unit": "€",
    "precision": 0,
    "solution": "2 800 − 160 × 10 = 1 200 € de forfait mensuel.",
    "formula": "Part fixe = Coût total − Volume × Coût variable unitaire.",
    "reading": "Ce montant est le forfait prévu même sans utilisation, dans la zone observée."
   },
   "points": 1,
   "pick": [
    1,
    2
   ],
   "pickPrompt": "Sélectionnez la facture du mois de plus faible activité.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 1000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Part fixe = Coût total − Volume × Coût variable unitaire.",
   "reading": "Ce montant est le forfait prévu même sans utilisation, dans la zone observée."
  },
  {
   "id": "p-marge-unitaire",
   "group": "practice",
   "lesson": "marge",
   "case": "Atelier des carnets",
   "doc": {
    "caption": "Atelier des carnets · Compte différentiel annuel simulé",
    "headers": [
     "Indicateur",
     "Donnée annuelle ou unitaire"
    ],
    "rows": [
     [
      "Ventes",
      "2 000 carnets"
     ],
     [
      "Prix de vente",
      "45 €/carnet"
     ],
     [
      "Coût variable",
      "27 €/carnet"
     ],
     [
      "Coûts fixes",
      "24 000 €/an"
     ]
    ]
   },
   "prompt": "Quelle marge sur coûts variables la vente d’un carnet apporte-t-elle ?",
   "source": "Adaptation du cas chiffré des diapositives 20–21 ; méthode des diapositives 16–19.",
   "hints": [
    "Restez dans les deux lignes données par carnet.",
    "Partez du prix payé par le client et retranchez le coût variable d’un carnet."
   ],
   "solution": "45 − 27 = 18 €/carnet. Chaque vente apporte 18 € pour couvrir les coûts fixes puis alimenter le résultat, tant que les conditions unitaires restent stables.",
   "micro": {
    "prompt": "Une prestation est vendue 85 € et consomme 49 € de coûts variables. Quelle marge apporte une prestation ?",
    "type": "number",
    "answer": 36,
    "unit": "€/unité",
    "precision": 0,
    "solution": "85 − 49 = 36 € de marge par prestation.",
    "formula": "Marge unitaire sur coût variable = Prix de vente − Coût variable par unité.",
    "reading": "Chaque vente apporte cette somme pour couvrir les frais fixes, puis dégager un bénéfice."
   },
   "points": 1,
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez le coût variable d’un carnet.",
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 18,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€/unité).",
   "formula": "Marge unitaire sur coût variable = Prix de vente − Coût variable par unité.",
   "reading": "Chaque vente apporte cette somme pour couvrir les frais fixes, puis dégager un bénéfice."
  },
  {
   "id": "p-marge-taux",
   "group": "practice",
   "lesson": "marge",
   "case": "Atelier des carnets",
   "doc": {
    "caption": "Atelier des carnets · Compte différentiel annuel simulé",
    "headers": [
     "Indicateur",
     "Donnée annuelle ou unitaire"
    ],
    "rows": [
     [
      "Ventes",
      "2 000 carnets"
     ],
     [
      "Prix de vente",
      "45 €/carnet"
     ],
     [
      "Coût variable",
      "27 €/carnet"
     ],
     [
      "Coûts fixes",
      "24 000 €/an"
     ]
    ]
   },
   "prompt": "Quel pourcentage du chiffre d’affaires reste disponible après les coûts variables ?",
   "source": "Adaptation du cas chiffré des diapositives 20–21 ; méthode des diapositives 16–19.",
   "hints": [
    "Le pourcentage demandé se rapporte au prix de vente.",
    "Divisez la différence entre 45 € et 27 € par 45 €, puis multipliez par 100."
   ],
   "solution": "(45 − 27) ÷ 45 × 100 = 40 %. Pour 100 € de ventes au même prix et au même coût unitaire, 40 € restent pour couvrir le fixe et le résultat.",
   "micro": {
    "prompt": "Un article se vend 80 € et coûte 44 € en charges variables. Quel pourcentage des ventes représente sa marge sur coûts variables ?",
    "type": "number",
    "answer": 45,
    "unit": "%",
    "precision": 0,
    "solution": "(80 − 44) ÷ 80 × 100 = 45 %.",
    "formula": "Taux de marge sur coût variable = Marge unitaire ÷ Prix de vente × 100.",
    "reading": "Le taux indique combien d’euros restent disponibles pour 100 € de ventes."
   },
   "points": 1,
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": 40,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (%).",
   "formula": "Taux de marge sur coût variable = Marge unitaire ÷ Prix de vente × 100.",
   "reading": "Le taux indique combien d’euros restent disponibles pour 100 € de ventes."
  },
  {
   "id": "p-marge-resultat",
   "group": "practice",
   "lesson": "marge",
   "case": "Atelier des carnets",
   "doc": {
    "caption": "Atelier des carnets · Compte différentiel annuel simulé",
    "headers": [
     "Indicateur",
     "Donnée annuelle ou unitaire"
    ],
    "rows": [
     [
      "Ventes",
      "2 000 carnets"
     ],
     [
      "Prix de vente",
      "45 €/carnet"
     ],
     [
      "Coût variable",
      "27 €/carnet"
     ],
     [
      "Coûts fixes",
      "24 000 €/an"
     ]
    ]
   },
   "prompt": "Quel résultat d’exploitation reste-t-il à la fin de l’année ?",
   "source": "Adaptation du cas chiffré des diapositives 20–21 ; méthode des diapositives 16–19.",
   "hints": [
    "Le résultat utilise la marge de tous les carnets et les coûts fixes de l’année.",
    "Multipliez (45 − 27) par 2 000, puis retranchez 24 000."
   ],
   "solution": "Les ventes valent 2 000 × 45 = 90 000 €. Les coûts variables valent 2 000 × 27 = 54 000 €. La marge totale de 36 000 € couvre 24 000 € fixes et laisse 12 000 € de résultat annuel.",
   "micro": {
    "prompt": "Une boutique vend 300 sacs qui apportent chacun 12 € de marge. Elle supporte 2 400 € de charges fixes sur la période. Quel résultat dégage-t-elle ?",
    "type": "number",
    "answer": 1200,
    "unit": "€",
    "precision": 0,
    "solution": "300 × 12 − 2 400 = 1 200 € de résultat sur la période.",
    "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
    "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 12000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
   "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
  },
  {
   "id": "p-seuil-volume",
   "group": "practice",
   "lesson": "seuil",
   "case": "Harbor Toys",
   "doc": {
    "caption": "Harbor Toys · Budget annuel simulé des bateaux-jouets",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Prix de vente par bateau",
      "40 €"
     ],
     [
      "Coût variable par bateau",
      "24 €"
     ],
     [
      "Coûts fixes annuels",
      "192 000 €"
     ],
     [
      "Résultat d’exploitation visé",
      "96 000 €"
     ]
    ]
   },
   "prompt": "Combien de bateaux-jouets faut-il vendre dans l’année pour obtenir un résultat nul ?",
   "source": "Reprise de Harbor Toys, diapositives 53–54 ; méthode des diapositives 22–31.",
   "hints": [
    "Déterminez la somme laissée par un bateau vendu pour payer les coûts fixes.",
    "Divisez les 192 000 € fixes par (40 − 24), en euros par bateau."
   ],
   "solution": "192 000 ÷ (40 − 24) = 12 000 bateaux. Vérification : 12 000 × 16 − 192 000 = 0 €. L’égalité suppose des prix et coûts stables dans la plage étudiée.",
   "micro": {
    "prompt": "Une entreprise paie 36 000 € de charges fixes et gagne 12 € de marge par boîte. Quel volume donne un résultat nul ?",
    "type": "number",
    "answer": 3000,
    "unit": "unités",
    "precision": 0,
    "solution": "36 000 ÷ 12 = 3 000 boîtes. Leur marge totale couvre les 36 000 € fixes.",
    "formula": "Volume au seuil = Coûts fixes ÷ Marge unitaire sur coût variable.",
    "reading": "À ce niveau, la marge totale couvre exactement le fixe. Pour des unités indivisibles, arrondir au supérieur si nécessaire."
   },
   "points": 1,
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez le montant qui doit être couvert sur l’année.",
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 12000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Volume au seuil = Coûts fixes ÷ Marge unitaire sur coût variable.",
   "reading": "À ce niveau, la marge totale couvre exactement le fixe. Pour des unités indivisibles, arrondir au supérieur si nécessaire."
  },
  {
   "id": "p-seuil-valeur",
   "group": "practice",
   "lesson": "seuil",
   "case": "Harbor Toys",
   "doc": {
    "caption": "Harbor Toys · Budget annuel simulé des bateaux-jouets",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Prix de vente par bateau",
      "40 €"
     ],
     [
      "Coût variable par bateau",
      "24 €"
     ],
     [
      "Coûts fixes annuels",
      "192 000 €"
     ],
     [
      "Résultat d’exploitation visé",
      "96 000 €"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires annuel correspond au seuil de rentabilité ?",
   "source": "Reprise de Harbor Toys, diapositives 53–54 ; méthode des diapositives 22–31.",
   "hints": [
    "Vous pouvez convertir le nombre de bateaux au seuil en chiffre d’affaires.",
    "Multipliez 192 000 ÷ (40 − 24) par le prix de vente de 40 €."
   ],
   "solution": "Le seuil est de 12 000 bateaux, soit 12 000 × 40 = 480 000 € de ventes. À un taux de marge de 40 %, ces ventes génèrent 192 000 € de marge et couvrent les charges fixes.",
   "micro": {
    "prompt": "Des coûts fixes de 48 000 € doivent être couverts avec un taux de marge sur coûts variables de 30 %. Calculez le seuil en euros de ventes.",
    "type": "number",
    "answer": 160000,
    "unit": "€",
    "precision": 0,
    "solution": "48 000 ÷ 0,30 = 160 000 € de ventes. À ce niveau, 30 % des ventes couvrent le fixe.",
    "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
    "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 40 % s’écrit 0,40."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 480000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
   "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 40 % s’écrit 0,40."
  },
  {
   "id": "p-seuil-courbes",
   "group": "practice",
   "lesson": "seuil",
   "case": "Maison Orme",
   "doc": {
    "caption": "Maison Orme · Données du graphique annuel simulé",
    "headers": [
     "Volume vendu (unités)",
     "Droite du chiffre d’affaires (k€)",
     "Droite du coût total (k€)"
    ],
    "rows": [
     [
      "0",
      "0",
      "30"
     ],
     [
      "500",
      "25",
      "40"
     ],
     [
      "1 000",
      "50",
      "50"
     ],
     [
      "1 500",
      "75",
      "60"
     ]
    ]
   },
   "prompt": "Les deux droites se croisent à 1 000 unités. Quel résultat d’exploitation, en euros, correspond à ce point ?",
   "source": "Adaptation simulée du graphique de Coral Bay, diapositive 43.",
   "hints": [
    "Les valeurs des deux courbes sont exprimées en milliers d’euros. Le résultat est leur écart vertical au même volume.",
    "Repérez les deux valeurs de la ligne « 1 000 ». Soustrayez le coût total du chiffre d’affaires, puis convertissez les milliers en euros."
   ],
   "solution": "Au croisement (1 000 unités), les valeurs du tableau sont exprimées en milliers d'euros : 50 000 € − 50 000 € = 0 €. Les ventes couvrent exactement le coût total. À gauche du seuil le coût dépasse les ventes ; au-delà, les ventes dépassent le coût tant que les droites gardent leur pente.",
   "micro": {
    "prompt": "Sur un autre graphique, à 900 unités, la droite des ventes est à 54 k€ et celle des coûts à 58 k€. Quel est le résultat signé en euros ?",
    "type": "number",
    "answer": -4000,
    "unit": "€",
    "precision": 0,
    "solution": "(54 − 58) × 1 000 = −4 000 €. À ce volume, l’entreprise est en perte.",
    "formula": "Résultat = Chiffre d'affaires − Coût total.",
    "reading": "L’écart entre ventes et coûts détermine si l’activité gagne ou perd de l’argent."
   },
   "points": 1,
   "pick": [
    2,
    2
   ],
   "pickPrompt": "Sélectionnez le coût total lu à 1 000 unités.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 0,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Résultat = Chiffre d'affaires − Coût total.",
   "reading": "L’écart entre ventes et coûts détermine si l’activité gagne ou perd de l’argent."
  },
  {
   "id": "p-cible-volume",
   "group": "practice",
   "lesson": "cible",
   "case": "Harbor Toys",
   "doc": {
    "caption": "Harbor Toys · Budget annuel simulé des bateaux-jouets",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Prix de vente par bateau",
      "40 €"
     ],
     [
      "Coût variable par bateau",
      "24 €"
     ],
     [
      "Coûts fixes annuels",
      "192 000 €"
     ],
     [
      "Résultat d’exploitation visé",
      "96 000 €"
     ]
    ]
   },
   "prompt": "Combien de bateaux-jouets permettent d’atteindre le résultat d’exploitation visé ?",
   "source": "Reprise de Harbor Toys, diapositives 53–54 ; méthode des diapositives 22–31.",
   "hints": [
    "La marge annuelle doit couvrir les coûts fixes et laisser le bénéfice demandé.",
    "Additionnez 192 000 € et 96 000 €, puis divisez par la marge d’un bateau."
   ],
   "solution": "(192 000 + 96 000) ÷ (40 − 24) = 18 000 bateaux. La marge de 288 000 € laisse 96 000 € après le fixe, sous les conditions du budget.",
   "micro": {
    "prompt": "Une série apporte 20 € de marge par article. Les coûts fixes valent 60 000 € et le résultat visé 10 000 €. Combien d’articles faut-il vendre ?",
    "type": "number",
    "answer": 3500,
    "unit": "unités",
    "precision": 0,
    "solution": "(60 000 + 10 000) ÷ 20 = 3 500 articles.",
    "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
    "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
   },
   "points": 1,
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez le résultat demandé par la direction.",
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 18000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
   "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
  },
  {
   "id": "p-cible-valeur",
   "group": "practice",
   "lesson": "cible",
   "case": "Harbor Toys",
   "doc": {
    "caption": "Harbor Toys · Budget annuel simulé des bateaux-jouets",
    "headers": [
     "Indicateur",
     "Valeur"
    ],
    "rows": [
     [
      "Prix de vente par bateau",
      "40 €"
     ],
     [
      "Coût variable par bateau",
      "24 €"
     ],
     [
      "Coûts fixes annuels",
      "192 000 €"
     ],
     [
      "Résultat d’exploitation visé",
      "96 000 €"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires annuel correspond à l’objectif de bénéfice de Harbor Toys ?",
   "source": "Reprise de Harbor Toys, diapositives 53–54 ; méthode des diapositives 22–31.",
   "hints": [
    "Un objectif exprimé en euros de résultat se convertit en euros de ventes par le taux de marge.",
    "Calculez (192 000 + 96 000) ÷ ((40 − 24) ÷ 40)."
   ],
   "solution": "La marge à obtenir est 288 000 €. Le taux de marge vaut 16 ÷ 40 = 0,40. Le chiffre d’affaires cible vaut 288 000 ÷ 0,40 = 720 000 €, soit 18 000 bateaux au prix annoncé.",
   "micro": {
    "prompt": "Coûts fixes 50 000 €, bénéfice visé 10 000 €, taux de marge sur coûts variables 25 %. Quel chiffre d’affaires faut-il viser ?",
    "type": "number",
    "answer": 240000,
    "unit": "€",
    "precision": 0,
    "solution": "(50 000 + 10 000) ÷ 0,25 = 240 000 € de ventes.",
    "formula": "Chiffre d’affaires cible = (Coûts fixes + Résultat visé) ÷ Taux de marge en écriture décimale.",
    "reading": "Le bénéfice souhaité s’ajoute à la marge à dégager pour couvrir les coûts fixes."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 720000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Chiffre d’affaires cible = (Coûts fixes + Résultat visé) ÷ Taux de marge en écriture décimale.",
   "reading": "Le bénéfice souhaité s’ajoute à la marge à dégager pour couvrir les coûts fixes."
  },
  {
   "id": "p-securite-unites",
   "group": "practice",
   "lesson": "securite",
   "case": "Vantage Electronics",
   "doc": {
    "caption": "Vantage Electronics · Prévision annuelle simulée",
    "headers": [
     "Quantité vendue",
     "Prix de vente unitaire",
     "Coût variable unitaire",
     "Coûts fixes annuels"
    ],
    "rows": [
     [
      "10 000 appareils",
      "80 €",
      "50 €",
      "180 000 €"
     ]
    ]
   },
   "prompt": "De combien d’appareils les ventes annuelles peuvent-elles baisser avant d’atteindre le seuil ?",
   "source": "Reprise de Vantage Electronics, diapositives 55–56 ; méthode des diapositives 32–43.",
   "hints": [
    "Comparez les ventes actuelles à la quantité qui donne un résultat nul.",
    "Trouvez le seuil avec 180 000 ÷ (80 − 50), puis retranchez-le aux 10 000 ventes actuelles."
   ],
   "solution": "Le seuil est de 6 000 appareils. La marge de sécurité vaut 10 000 − 6 000 = 4 000 appareils. À ce recul, le résultat atteint zéro si les conditions de marge restent identiques.",
   "micro": {
    "prompt": "Un magasin vend 750 articles par mois. Son seuil est de 620 articles. De combien de ventes peut-il reculer pour atteindre le seuil ?",
    "type": "number",
    "answer": 130,
    "unit": "unités",
    "precision": 0,
    "solution": "750 − 620 = 130 articles de marge de sécurité.",
    "formula": "Marge de sécurité en unités = Volume actuel − Volume au seuil.",
    "reading": "Ce nombre d’unités mesure le recul des ventes supportable avant la perte."
   },
   "points": 1,
   "pick": [
    0,
    0
   ],
   "pickPrompt": "Sélectionnez le niveau de ventes à partir duquel mesurer la baisse.",
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 4000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Marge de sécurité en unités = Volume actuel − Volume au seuil.",
   "reading": "Ce nombre d’unités mesure le recul des ventes supportable avant la perte."
  },
  {
   "id": "p-securite-pourcent",
   "group": "practice",
   "lesson": "securite",
   "case": "Vantage Electronics",
   "doc": {
    "caption": "Vantage Electronics · Prévision annuelle simulée",
    "headers": [
     "Quantité vendue",
     "Prix de vente unitaire",
     "Coût variable unitaire",
     "Coûts fixes annuels"
    ],
    "rows": [
     [
      "10 000 appareils",
      "80 €",
      "50 €",
      "180 000 €"
     ]
    ]
   },
   "prompt": "Quel pourcentage des ventes actuelles représente la marge de sécurité ?",
   "source": "Reprise de Vantage Electronics, diapositives 55–56 ; méthode des diapositives 32–43.",
   "hints": [
    "La marge de sécurité se rapporte au niveau de départ des ventes.",
    "Retirez le seuil aux ventes actuelles, divisez par les ventes actuelles, puis multipliez par 100."
   ],
   "solution": "Le seuil vaut 180 000 ÷ (80 − 50) = 6 000 appareils. (10 000 − 6 000) ÷ 10 000 × 100 = 40 %. Une baisse de 40 % des volumes amènerait le résultat à zéro au même prix.",
   "micro": {
    "prompt": "Une activité réalise 240 000 € de ventes pour un seuil de 180 000 €. Quel est son indice de sécurité ?",
    "type": "number",
    "answer": 25,
    "unit": "%",
    "precision": 0,
    "solution": "(240 000 − 180 000) ÷ 240 000 × 100 = 25 %.",
    "formula": "Marge de sécurité en pourcentage = (Ventes actuelles − Ventes au seuil) ÷ Ventes actuelles × 100.",
    "reading": "Prenez pour base les ventes actuelles. Les deux valeurs comparées doivent être exprimées dans la même unité."
   },
   "points": 1,
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": 40,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (%).",
   "formula": "Marge de sécurité en pourcentage = (Ventes actuelles − Ventes au seuil) ÷ Ventes actuelles × 100.",
   "reading": "Prenez pour base les ventes actuelles. Les deux valeurs comparées doivent être exprimées dans la même unité."
  },
  {
   "id": "p-securite-euros",
   "group": "practice",
   "lesson": "securite",
   "case": "Vantage Electronics",
   "doc": {
    "caption": "Vantage Electronics · Prévision annuelle simulée",
    "headers": [
     "Quantité vendue",
     "Prix de vente unitaire",
     "Coût variable unitaire",
     "Coûts fixes annuels"
    ],
    "rows": [
     [
      "10 000 appareils",
      "80 €",
      "50 €",
      "180 000 €"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires annuel sépare les ventes actuelles du seuil de rentabilité ?",
   "source": "Reprise de Vantage Electronics, diapositives 55–56 ; méthode des diapositives 32–43.",
   "hints": [
    "Évaluez en euros les ventes qui dépassent le seuil.",
    "Calculez l’écart de volume entre 10 000 et 180 000 ÷ (80 − 50), puis multipliez par 80."
   ],
   "solution": "Le seuil est de 6 000 appareils. L’écart de 4 000 ventes, au prix de 80 €, représente 320 000 € de chiffre d’affaires. Ce montant mesure la baisse possible dans les hypothèses initiales.",
   "micro": {
    "prompt": "Un service vend 900 interventions, avec un seuil de 700 et un prix de 80 €. Quelle est sa marge de sécurité en euros ?",
    "type": "number",
    "answer": 16000,
    "unit": "€",
    "precision": 0,
    "solution": "(900 − 700) × 80 = 16 000 € de chiffre d’affaires au-dessus du seuil.",
    "formula": "Marge de sécurité en euros = (Volume actuel − Volume au seuil) × Prix de vente.",
    "reading": "Il s’agit du chiffre d’affaires que l’on peut perdre avant d’atteindre l’équilibre."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 320000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Marge de sécurité en euros = (Volume actuel − Volume au seuil) × Prix de vente.",
   "reading": "Il s’agit du chiffre d’affaires que l’on peut perdre avant d’atteindre l’équilibre."
  },
  {
   "id": "p-levier-coefficient",
   "group": "practice",
   "lesson": "levier",
   "case": "Vantage Electronics",
   "doc": {
    "caption": "Vantage Electronics · Prévision annuelle simulée",
    "headers": [
     "Quantité vendue",
     "Prix de vente unitaire",
     "Coût variable unitaire",
     "Coûts fixes annuels"
    ],
    "rows": [
     [
      "10 000 appareils",
      "80 €",
      "50 €",
      "180 000 €"
     ]
    ]
   },
   "prompt": "Quel est le degré de levier opérationnel au volume actuel ?",
   "source": "Reprise de Vantage Electronics, diapositives 55–56 ; méthode des diapositives 32–43.",
   "hints": [
    "Il s’agit d’un rapport entre la marge totale et le résultat d’exploitation du même volume.",
    "Calculez 10 000 × (80 − 50), puis divisez par cette marge totale diminuée de 180 000 €."
   ],
   "solution": "La marge totale vaut 300 000 € et le résultat 120 000 €. Le levier vaut 300 000 ÷ 120 000 = 2,5 fois. À ce niveau d’activité, une variation de 1 % des quantités fait varier le résultat de 2,5 % si les autres conditions restent constantes.",
   "micro": {
    "prompt": "Une entreprise réalise 84 000 € de marge sur coûts variables et 28 000 € de résultat. Calculez son levier.",
    "type": "number",
    "answer": 3,
    "unit": "fois",
    "precision": 0,
    "solution": "84 000 ÷ 28 000 = 3 fois au volume considéré.",
    "formula": "Levier opérationnel = Marge totale sur coût variable ÷ Résultat initial.",
    "reading": "Ce coefficient indique la variation relative du résultat pour une variation de 1 % des ventes, à prix et coûts inchangés."
   },
   "points": 1,
   "type": "number",
   "unit": "fois",
   "precision": 1,
   "answer": 2.5,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse au dixième (fois).",
   "formula": "Levier opérationnel = Marge totale sur coût variable ÷ Résultat initial.",
   "reading": "Ce coefficient indique la variation relative du résultat pour une variation de 1 % des ventes, à prix et coûts inchangés."
  },
  {
   "id": "p-levier-hausse",
   "group": "practice",
   "lesson": "levier",
   "case": "Vantage Electronics",
   "doc": {
    "caption": "Vantage Electronics · Prévision annuelle simulée",
    "headers": [
     "Quantité vendue",
     "Prix de vente unitaire",
     "Coût variable unitaire",
     "Coûts fixes annuels"
    ],
    "rows": [
     [
      "10 000 appareils",
      "80 €",
      "50 €",
      "180 000 €"
     ]
    ]
   },
   "prompt": "Si le volume vendu augmente de 10 %, quel nouveau résultat annuel obtient-on ?",
   "source": "Reprise de Vantage Electronics, diapositives 55–56 ; méthode des diapositives 32–43.",
   "hints": [
    "Reconstituez la marge au nouveau volume en maintenant le prix, le coût variable unitaire et les coûts fixes.",
    "Multipliez 10 000 par 1,10, puis par (80 − 50) et retranchez le montant fixe annuel."
   ],
   "solution": "11 000 × (80 − 50) − 180 000 = 150 000 €. Le résultat initial était 120 000 € : la hausse de 30 000 € représente 25 %, soit 2,5 × 10 %. Le raisonnement suppose une capacité suffisante.",
   "micro": {
    "prompt": "Un résultat de 50 000 € s’accompagne d’un levier de 2 au volume initial. Les ventes baissent de 5 % sans autre changement. Quel nouveau résultat obtient-on ?",
    "type": "number",
    "answer": 45000,
    "unit": "€",
    "precision": 0,
    "solution": "Le résultat baisse de 2 × 5 % = 10 %. Il devient 50 000 × 0,90 = 45 000 €.",
    "formula": "Nouveau résultat = Nouveau volume × Marge unitaire − Coûts fixes. On peut aussi multiplier le résultat initial par un plus la variation relative du résultat.",
    "reading": "Les coûts fixes restent identiques. Une baisse du volume amplifie la baisse du résultat lorsque le levier dépasse un."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 150000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Nouveau résultat = Nouveau volume × Marge unitaire − Coûts fixes. On peut aussi multiplier le résultat initial par un plus la variation relative du résultat.",
   "reading": "Les coûts fixes restent identiques. Une baisse du volume amplifie la baisse du résultat lorsque le levier dépasse un."
  },
  {
   "id": "p-mix-moyenne",
   "group": "practice",
   "lesson": "mix",
   "case": "Lakeside Furniture",
   "doc": {
    "caption": "Lakeside Furniture · Catalogue et hypothèses annuelles simulés",
    "headers": [
     "Donnée",
     "Chaise",
     "Table"
    ],
    "rows": [
     [
      "Prix unitaire",
      "150 €",
      "400 €"
     ],
     [
      "Coût variable unitaire",
      "90 €",
      "250 €"
     ],
     [
      "Quantité par lot de vente",
      "4",
      "1"
     ],
     [
      "Coûts fixes communs aux deux produits",
      "234 000 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Quelle est la marge sur coûts variables moyenne par meuble vendu avec le mix prévu ?",
   "source": "Reprise de Lakeside Furniture, diapositives 57–58 ; méthode des diapositives 44–49.",
   "hints": [
    "Établissez d’abord la marge unitaire d’une chaise et d’une table.",
    "Additionnez la marge de quatre chaises et d’une table, puis divisez par le nombre total de meubles du lot."
   ],
   "solution": "Une chaise apporte 150 − 90 = 60 € et une table 400 − 250 = 150 €. La marge moyenne vaut (4 × 60 + 150) ÷ 5 = 78 €/meuble tant que le mix reste de quatre chaises pour une table.",
   "micro": {
    "prompt": "Un lot comporte deux gourdes apportant 9 € chacune et un mug apportant 6 €. Quelle est la marge moyenne par article ?",
    "type": "number",
    "answer": 8,
    "unit": "€/unité",
    "precision": 0,
    "solution": "(2 × 9 + 6) ÷ 3 = 8 €/article pour ce mix.",
    "formula": "Marge moyenne par article = Somme des marges de chaque produit du lot ÷ Nombre total d’articles du lot.",
    "reading": "Les deux gourdes comptent deux fois dans la moyenne, le mug une seule fois."
   },
   "points": 1,
   "type": "number",
   "unit": "€/unité",
   "precision": 0,
   "answer": 78,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€/unité).",
   "formula": "Marge moyenne par article = Somme des marges de chaque produit du lot ÷ Nombre total d’articles du lot.",
   "reading": "Un produit vendu quatre fois dans un lot pèse quatre fois dans la moyenne."
  },
  {
   "id": "p-mix-seuil",
   "group": "practice",
   "lesson": "mix",
   "case": "Lakeside Furniture",
   "doc": {
    "caption": "Lakeside Furniture · Catalogue et hypothèses annuelles simulés",
    "headers": [
     "Donnée",
     "Chaise",
     "Table"
    ],
    "rows": [
     [
      "Prix unitaire",
      "150 €",
      "400 €"
     ],
     [
      "Coût variable unitaire",
      "90 €",
      "250 €"
     ],
     [
      "Quantité par lot de vente",
      "4",
      "1"
     ],
     [
      "Coûts fixes communs aux deux produits",
      "234 000 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Combien de meubles faut-il vendre au seuil en respectant les lots complets ?",
   "source": "Reprise de Lakeside Furniture, diapositives 57–58 ; méthode des diapositives 44–49.",
   "hints": [
    "Calculez la marge de tout un lot avant de convertir le nombre de lots en meubles.",
    "Divisez le montant fixe commun par la marge de quatre chaises et d’une table. Multipliez le nombre de lots nécessaires par cinq."
   ],
   "solution": "Un lot génère 4 × (150 − 90) + (400 − 250) = 390 €. 234 000 ÷ 390 = 600 lots, donc 600 × 5 = 3 000 meubles : 2 400 chaises et 600 tables. La marge obtenue couvre les coûts fixes.",
   "micro": {
    "prompt": "Un lot comprend trois kits à 10 € de marge et un étui à 20 €. Il faut couvrir 1 270 € de charges fixes. Combien d’articles faut-il vendre en lots entiers ?",
    "type": "number",
    "answer": 104,
    "unit": "unités",
    "precision": 0,
    "solution": "Le lot apporte 50 €. 1 270 ÷ 50 = 25,4 lots. Il faut 26 lots, soit 26 × 4 = 104 articles.",
    "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
    "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
   },
   "points": 1,
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez le nombre de chaises imposé par lot.",
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 3000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
   "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
  },
  {
   "id": "p-mix-direction",
   "group": "practice",
   "lesson": "mix",
   "case": "Lakeside Furniture",
   "doc": {
    "caption": "Lakeside Furniture · Catalogue et hypothèses annuelles simulés",
    "headers": [
     "Donnée",
     "Chaise",
     "Table"
    ],
    "rows": [
     [
      "Prix unitaire",
      "150 €",
      "400 €"
     ],
     [
      "Coût variable unitaire",
      "90 €",
      "250 €"
     ],
     [
      "Quantité par lot de vente",
      "4",
      "1"
     ],
     [
      "Coûts fixes communs aux deux produits",
      "234 000 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Si les ventes passent de quatre chaises pour une table à une chaise pour une table, comment évolue le seuil théorique en nombre de meubles, à coûts fixes inchangés ?",
   "source": "Reprise de Lakeside Furniture, diapositives 57–58 ; méthode des diapositives 44–49.",
   "hints": [
    "Comparez les deux marges unitaires.",
    "Comparez la marge moyenne d’un lot de cinq meubles et celle d’un lot de deux. Relisez le dénominateur du seuil."
   ],
   "solution": "La part des tables augmente et la marge moyenne passe de 78 à 105 €/meuble. Le seuil théorique descend de 3 000 à environ 2 228,57 meubles ; en lots complets d’une chaise et d’une table, il faut 1 115 lots, soit 2 230 meubles.",
   "micro": {
    "prompt": "Un lot contenait une petite lampe à 10 € de marge et une grande à 30 €. Il contient maintenant une petite et trois grandes. Quelle est la nouvelle marge moyenne par lampe ?",
    "type": "number",
    "answer": 25,
    "unit": "€/unité",
    "precision": 0,
    "solution": "(10 + 3 × 30) ÷ 4 = 25 €/lampe.",
    "formula": "Marge moyenne par article = Somme des marges de chaque produit du lot ÷ Nombre total d’articles du lot.",
    "reading": "Un produit vendu trois fois pèse trois fois dans la moyenne."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Il augmente, car la table a le prix de vente le plus élevé.",
    "Il reste identique, car les coûts fixes restent au même niveau.",
    "Il augmente, car il y a moins de chaises dans le lot.",
    "Il diminue, car la part du produit à plus forte marge augmente."
   ],
   "answer": [
    3
   ],
   "explanations": [
    "Le prix seul ne donne pas la contribution. La table apporte 150 € et la chaise 60 €.",
    "Le seuil combine les coûts fixes et la marge moyenne. Cette dernière évolue avec les proportions.",
    "Le nombre de chaises par lot ne permet pas de conclure sans comparer les marges.",
    "Avec une chaise pour une table, la marge moyenne devient (60 + 150) ÷ 2 = 105 €, contre 78 € auparavant."
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois."
  },
  {
   "id": "t-coast-seuil",
   "group": "transfer",
   "lesson": "seuil",
   "case": "Coastal Kayaks",
   "doc": {
    "caption": "Coastal Kayaks · Note de direction annuelle simulée",
    "headers": [
     "Hypothèse",
     "Situation actuelle",
     "Projet de campagne"
    ],
    "rows": [
     [
      "Ventes annuelles en kayaks",
      "2 800",
      "Hausse prévue de 15 %"
     ],
     [
      "Prix par kayak",
      "500 €",
      "Prix maintenu"
     ],
     [
      "Coût variable par kayak",
      "250 €",
      "Coût unitaire maintenu"
     ],
     [
      "Coûts fixes annuels",
      "450 000 €",
      "Ajouter 40 000 €"
     ],
     [
      "Résultat minimum exigé (plancher annuel)",
      "150 000 €",
      "Objectif inchangé"
     ]
    ]
   },
   "prompt": "À quel chiffre d’affaires la situation actuelle atteint-elle son seuil de rentabilité ?",
   "source": "Reprise de Coastal Kayaks, diapositives 59–61. Le dossier et les opérations sont redisposés pour le transfert.",
   "hints": [
    "Retenez la colonne de la situation actuelle.",
    "Divisez les coûts fixes actuels par le taux (prix − coût variable) ÷ prix."
   ],
   "solution": "La marge unitaire vaut 500 − 250 = 250 €, soit 50 % du prix. Le seuil annuel est 450 000 ÷ 0,50 = 900 000 € de ventes, soit 1 800 kayaks dans les conditions actuelles.",
   "micro": {
    "prompt": "Une activité doit couvrir 21 000 € de fixe avec un taux de marge de 35 %. Quel chiffre d’affaires marque le seuil ?",
    "type": "number",
    "answer": 60000,
    "unit": "€",
    "precision": 0,
    "solution": "21 000 ÷ 0,35 = 60 000 € de ventes au seuil.",
    "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
    "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 35 % s’écrit 0,35."
   },
   "points": 1,
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez les coûts fixes de la situation à analyser.",
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 900000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
   "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 50 % s'écrit 0,50."
  },
  {
   "id": "t-coast-cible",
   "group": "transfer",
   "lesson": "cible",
   "case": "Coastal Kayaks",
   "doc": {
    "caption": "Coastal Kayaks · Note de direction annuelle simulée",
    "headers": [
     "Hypothèse",
     "Situation actuelle",
     "Projet de campagne"
    ],
    "rows": [
     [
      "Ventes annuelles en kayaks",
      "2 800",
      "Hausse prévue de 15 %"
     ],
     [
      "Prix par kayak",
      "500 €",
      "Prix maintenu"
     ],
     [
      "Coût variable par kayak",
      "250 €",
      "Coût unitaire maintenu"
     ],
     [
      "Coûts fixes annuels",
      "450 000 €",
      "Ajouter 40 000 €"
     ],
     [
      "Résultat minimum exigé (plancher annuel)",
      "150 000 €",
      "Objectif inchangé"
     ]
    ]
   },
   "prompt": "Sans campagne, combien de kayaks permettent d’atteindre le résultat annuel visé ?",
   "source": "Reprise de Coastal Kayaks, diapositives 59–61. Le dossier et les opérations sont redisposés pour le transfert.",
   "hints": [
    "Séparez l’objectif de bénéfice de la dépense de campagne.",
    "Additionnez le fixe actuel au résultat visé et divisez par la marge apportée par un kayak."
   ],
   "solution": "(450 000 + 150 000) ÷ (500 − 250) = 2 400 kayaks. À ce volume, 600 000 € de marge couvrent 450 000 € fixes et laissent les 150 000 € souhaités.",
   "micro": {
    "prompt": "Un guide gagne 45 € de marge par participant, avec 9 000 € de frais fixes. Combien de participants donnent 2 250 € de bénéfice ?",
    "type": "number",
    "answer": 250,
    "unit": "unités",
    "precision": 0,
    "solution": "(9 000 + 2 250) ÷ 45 = 250 participants.",
    "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
    "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 2400,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
   "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
  },
  {
   "id": "t-coast-securite",
   "group": "transfer",
   "lesson": "securite",
   "case": "Coastal Kayaks",
   "doc": {
    "caption": "Coastal Kayaks · Note de direction annuelle simulée",
    "headers": [
     "Hypothèse",
     "Situation actuelle",
     "Projet de campagne"
    ],
    "rows": [
     [
      "Ventes annuelles en kayaks",
      "2 800",
      "Hausse prévue de 15 %"
     ],
     [
      "Prix par kayak",
      "500 €",
      "Prix maintenu"
     ],
     [
      "Coût variable par kayak",
      "250 €",
      "Coût unitaire maintenu"
     ],
     [
      "Coûts fixes annuels",
      "450 000 €",
      "Ajouter 40 000 €"
     ],
     [
      "Résultat minimum exigé (plancher annuel)",
      "150 000 €",
      "Objectif inchangé"
     ]
    ]
   },
   "prompt": "Dans la situation actuelle, de quel pourcentage les ventes peuvent-elles baisser avant d’atteindre le seuil ?",
   "source": "Reprise de Coastal Kayaks, diapositives 59–61. Le dossier et les opérations sont redisposés pour le transfert.",
   "hints": [
    "Dans la colonne « Situation actuelle », repérez le prix, le coût variable et les coûts fixes utiles au calcul du seuil en kayaks.",
    "Calculez l’écart avec 2 800 ventes, divisez cet écart par 2 800 puis exprimez-le en pourcentage."
   ],
   "solution": "Le seuil actuel est de 1 800 kayaks. (2 800 − 1 800) ÷ 2 800 × 100 = 35,714… %, soit 35,7 %. Cette baisse amènerait au résultat nul pour des prix et coûts inchangés.",
   "micro": {
    "prompt": "Le seuil est à 900 prestations et le volume actuel à 1 200. Quel pourcentage des ventes actuelles constitue la marge de sécurité ?",
    "type": "number",
    "answer": 25,
    "unit": "%",
    "precision": 0,
    "solution": "(1 200 − 900) ÷ 1 200 × 100 = 25 %.",
    "formula": "Marge de sécurité en pourcentage = (Ventes actuelles − Ventes au seuil) ÷ Ventes actuelles × 100.",
    "reading": "Prenez pour base les ventes actuelles. Les deux valeurs comparées doivent être exprimées dans la même unité."
   },
   "points": 1,
   "type": "number",
   "unit": "%",
   "precision": 1,
   "answer": 35.7,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse au dixième (%).",
   "formula": "Marge de sécurité en pourcentage = (Ventes actuelles − Ventes au seuil) ÷ Ventes actuelles × 100.",
   "reading": "Prenez pour base les ventes actuelles. Les deux valeurs comparées doivent être exprimées dans la même unité."
  },
  {
   "id": "t-coast-gain",
   "group": "transfer",
   "lesson": "levier",
   "case": "Coastal Kayaks",
   "doc": {
    "caption": "Coastal Kayaks · Note de direction annuelle simulée",
    "headers": [
     "Hypothèse",
     "Situation actuelle",
     "Projet de campagne"
    ],
    "rows": [
     [
      "Ventes annuelles en kayaks",
      "2 800",
      "Hausse prévue de 15 %"
     ],
     [
      "Prix par kayak",
      "500 €",
      "Prix maintenu"
     ],
     [
      "Coût variable par kayak",
      "250 €",
      "Coût unitaire maintenu"
     ],
     [
      "Coûts fixes annuels",
      "450 000 €",
      "Ajouter 40 000 €"
     ],
     [
      "Résultat minimum exigé (plancher annuel)",
      "150 000 €",
      "Objectif inchangé"
     ]
    ]
   },
   "prompt": "De combien d’euros le résultat annuel augmenterait-il grâce à la campagne, selon les hypothèses de la direction ?",
   "source": "Reprise de Coastal Kayaks, diapositives 59–61. Le dossier et les opérations sont redisposés pour le transfert.",
   "hints": [
    "La marge sur les ventes supplémentaires doit couvrir le coût additionnel de la campagne.",
    "Calculez 15 % du volume actuel, valorisez ces ventes à la marge par kayak, puis déduisez le nouveau coût fixe de campagne."
   ],
   "solution": "2 800 × 15 % = 420 ventes supplémentaires. Elles apportent 420 × (500 − 250) = 105 000 € de marge. Après 40 000 € de campagne, le gain de résultat est 65 000 €. Le résultat passerait de 250 000 € à 315 000 € si les ventes suivent.",
   "micro": {
    "prompt": "Une campagne à 6 000 € pourrait apporter 80 ventes de plus, chacune laissant 100 € de marge. Calculez la hausse prévue du résultat.",
    "type": "number",
    "answer": 2000,
    "unit": "€",
    "precision": 0,
    "solution": "80 × 100 − 6 000 = 2 000 € de hausse prévisionnelle.",
    "formula": "Variation du résultat = Ventes supplémentaires en unités × Marge unitaire − Coûts fixes supplémentaires.",
    "reading": "La dépense additionnelle est couverte par la marge des ventes nouvelles."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 65000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Variation du résultat = Ventes supplémentaires en unités × Marge unitaire − Coûts fixes supplémentaires.",
   "reading": "La dépense additionnelle est couverte par la marge des ventes nouvelles."
  },
  {
   "id": "t-coast-decision",
   "group": "transfer",
   "lesson": "levier",
   "case": "Coastal Kayaks",
   "doc": {
    "caption": "Coastal Kayaks · Note de direction annuelle simulée",
    "headers": [
     "Hypothèse",
     "Situation actuelle",
     "Projet de campagne"
    ],
    "rows": [
     [
      "Ventes annuelles en kayaks",
      "2 800",
      "Hausse prévue de 15 %"
     ],
     [
      "Prix par kayak",
      "500 €",
      "Prix maintenu"
     ],
     [
      "Coût variable par kayak",
      "250 €",
      "Coût unitaire maintenu"
     ],
     [
      "Coûts fixes annuels",
      "450 000 €",
      "Ajouter 40 000 €"
     ],
     [
      "Résultat minimum exigé (plancher annuel)",
      "150 000 €",
      "Objectif inchangé"
     ]
    ]
   },
   "prompt": "Quelle recommandation la direction peut-elle défendre avec ce dossier ?",
   "source": "Reprise de Coastal Kayaks, diapositives 59–61. Le dossier et les opérations sont redisposés pour le transfert.",
   "hints": [
    "Demandez quelle donnée de prévision doit se réaliser pour que le coût de campagne soit couvert.",
    "Comparez la quantité supplémentaire nécessaire, obtenue en divisant 40 000 € par la marge d’un kayak, aux ventes supplémentaires prévues."
   ],
   "solution": "La campagne apporterait 65 000 € de résultat supplémentaire à +15 % de volume. Avec 160 ventes supplémentaires, elle couvre exactement son coût. Il faut dépasser ce volume pour améliorer le résultat ; la demande et la capacité méritent vérification.",
   "micro": {
    "prompt": "Une opération coûte 9 600 € et rapporte 80 € de marge par vente supplémentaire. Combien de ventes supplémentaires couvrent exactement l’opération ?",
    "type": "number",
    "answer": 120,
    "unit": "unités",
    "precision": 0,
    "solution": "9 600 ÷ 80 = 120 ventes pour couvrir exactement le coût engagé.",
    "formula": "Volume au seuil = Coûts fixes ÷ Marge unitaire sur coût variable.",
    "reading": "À ce niveau, la marge totale couvre exactement le fixe. Pour des unités indivisibles, arrondir au supérieur si nécessaire."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Renoncer car toute hausse du fixe fait baisser le résultat.",
    "Lancer si la prévision de ventes additionnelles est crédible et la capacité suffisante.",
    "Lancer dès que le chiffre d’affaires supplémentaire dépasse le coût de la publicité.",
    "Renoncer tant que le nombre annuel de clients n’a pas doublé."
   ],
   "answer": [
    1
   ],
   "explanations": [
    "L’effet du fixe se compare à la marge additionnelle attendue.",
    "La prévision de 420 ventes supplémentaires dépasse les 160 nécessaires pour couvrir 40 000 € à 250 € de marge par kayak. Vérifiez demande et capacité.",
    "Il faut déduire le coût variable des ventes supplémentaires avant de comparer au coût de campagne.",
    "Le dossier situe le volume supplémentaire nécessaire à 40 000 ÷ 250 = 160 kayaks. Le doublement des ventes serait une autre hypothèse."
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois."
  },
  {
   "id": "t-balise-mix",
   "group": "transfer",
   "lesson": "mix",
   "case": "Maison Balise",
   "doc": {
    "caption": "Maison Balise · Catalogue de lampes simulé",
    "headers": [
     "Article",
     "Quantité dans chaque lot",
     "Coût variable par pièce",
     "Prix par pièce"
    ],
    "rows": [
     [
      "Lampe de bureau",
      "2 pièces",
      "28 €",
      "48 €"
     ],
     [
      "Lampe de lecture",
      "1 pièce",
      "35 €",
      "85 €"
     ],
     [
      "Coûts fixes annuels de la gamme",
      "9 050 €",
      "Sans objet",
      "Sans objet"
     ]
    ]
   },
   "prompt": "Combien de lampes vendues en lots complets couvrent les coûts fixes annuels ?",
   "source": "Transfert simulé des diapositives 44–49 et 57–58.",
   "hints": [
    "Commencez par la contribution d’un lot de deux lampes de bureau et d’une lampe de lecture.",
    "Divisez les coûts fixes par la marge du lot. Arrondissez le nombre de lots au supérieur avant de multiplier par trois."
   ],
   "solution": "Un lot apporte 2 × (48 − 28) + (85 − 35) = 90 €. 9 050 ÷ 90 = 100,55… lots. Il faut 101 lots, donc 303 lampes, dont 202 de bureau et 101 de lecture. Cent lots laisseraient encore 50 € à couvrir.",
   "micro": {
    "prompt": "Un lot de quatre carnets génère 32 € de marge. Quel nombre minimal de carnets, vendus en lots entiers, couvre 970 € de coûts fixes ?",
    "type": "number",
    "answer": 124,
    "unit": "unités",
    "precision": 0,
    "solution": "970 ÷ 32 = 30,3125 lots. Il faut 31 lots, donc 124 carnets.",
    "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
    "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 303,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
   "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
  },
  {
   "id": "q-cout-classe",
   "group": "quiz",
   "lesson": "couts",
   "case": "Comptoir Lison",
   "doc": {
    "caption": "Comptoir Lison · Conditions de vente mensuelles simulées",
    "headers": [
     "Élément",
     "Condition"
    ],
    "rows": [
     [
      "Ventes mensuelles",
      "1 000 commandes"
     ],
     [
      "Prix de vente",
      "60 €/commande"
     ],
     [
      "Coût variable",
      "36 €/commande"
     ],
     [
      "Coûts fixes",
      "12 000 €/mois"
     ],
     [
      "Étiquettes, incluses dans le coût variable",
      "Une étiquette par commande"
     ],
     [
      "Loyer, inclus dans les coûts fixes",
      "Forfait mensuel"
     ]
    ]
   },
   "prompt": "Sélectionnez les deux affirmations compatibles avec ces contrats, dans le local actuel.",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 7–10.",
   "hints": [
    "Distinguez le montant de toute la facture du prix d’une seule étiquette.",
    "Suivez successivement le contrat de loyer et la quantité d’étiquettes lorsque le volume double."
   ],
   "solution": "Le loyer total reste fixe et la facture des étiquettes varie avec le nombre de commandes à prix constant. Un changement de local ou de tarif demanderait de réexaminer ce classement.",
   "micro": {
    "prompt": "L’emballage coûte 0,40 € par commande. Quel est le montant total consommé pour 250 commandes, au même tarif ?",
    "type": "number",
    "answer": 100,
    "unit": "€",
    "precision": 0,
    "solution": "250 × 0,40 = 100 €. Le coût total varie avec le nombre de commandes.",
    "formula": "Coût variable total = Nombre d’unités × Coût variable par unité.",
    "reading": "Le tarif unitaire reste identique lorsque le volume change."
   },
   "points": 1,
   "type": "multiple",
   "options": [
    "Le loyer mensuel total reste fixe quand le nombre de commandes augmente.",
    "La facture totale d’étiquettes diminue quand les commandes augmentent.",
    "Une étiquette par commande donne un coût total proportionnel aux commandes si son prix reste stable.",
    "L’augmentation des commandes fait automatiquement monter le prix d’une étiquette."
   ],
   "answer": [
    0,
    2
   ],
   "explanations": [
    "Le contrat précise un forfait mensuel pour le local actuel.",
    "Chaque commande de plus consomme une étiquette en plus. À prix stable, la facture totale augmente.",
    "Une consommation d’une étiquette par commande, au même prix unitaire, varie proportionnellement au volume.",
    "Le prix unitaire dépend du contrat ; le volume n’entraîne aucune hausse automatique indiquée."
   ],
   "unit": "",
   "bareme": "1 point pour la combinaison exacte, 0 sinon."
  },
  {
   "id": "q-marge-taux",
   "group": "quiz",
   "lesson": "marge",
   "case": "Comptoir Lison",
   "doc": {
    "caption": "Comptoir Lison · Conditions de vente mensuelles simulées",
    "headers": [
     "Élément",
     "Condition"
    ],
    "rows": [
     [
      "Ventes mensuelles",
      "1 000 commandes"
     ],
     [
      "Prix de vente",
      "60 €/commande"
     ],
     [
      "Coût variable",
      "36 €/commande"
     ],
     [
      "Coûts fixes",
      "12 000 €/mois"
     ],
     [
      "Étiquettes, incluses dans le coût variable",
      "Une étiquette par commande"
     ],
     [
      "Loyer, inclus dans les coûts fixes",
      "Forfait mensuel"
     ]
    ]
   },
   "prompt": "Quelle part du prix de chaque commande reste disponible pour couvrir le fixe et le résultat ?",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 16–21.",
   "hints": [
    "Calculez d’abord la différence en euros par commande.",
    "Rapportez (60 − 36) au prix et multipliez par 100."
   ],
   "solution": "(60 − 36) ÷ 60 × 100 = 40 %. Chaque vente au prix courant contribue pour 24 €, soit 40 % des ventes, avant déduction du fixe.",
   "micro": {
    "prompt": "Un billet se vend 40 € avec 18 € de frais variables. Quel pourcentage du prix reste après ces frais ?",
    "type": "number",
    "answer": 55,
    "unit": "%",
    "precision": 0,
    "solution": "(40 − 18) ÷ 40 × 100 = 55 %.",
    "formula": "Taux de marge sur coût variable = Marge unitaire ÷ Prix de vente × 100.",
    "reading": "Le taux indique combien d’euros restent disponibles pour 100 € de ventes."
   },
   "points": 1,
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": 40,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (%).",
   "formula": "Taux de marge sur coût variable = Marge unitaire ÷ Prix de vente × 100.",
   "reading": "Le taux indique combien d’euros restent disponibles pour 100 € de ventes."
  },
  {
   "id": "q-seuil-ca",
   "group": "quiz",
   "lesson": "seuil",
   "case": "Comptoir Lison",
   "doc": {
    "caption": "Comptoir Lison · Conditions de vente mensuelles simulées",
    "headers": [
     "Élément",
     "Condition"
    ],
    "rows": [
     [
      "Ventes mensuelles",
      "1 000 commandes"
     ],
     [
      "Prix de vente",
      "60 €/commande"
     ],
     [
      "Coût variable",
      "36 €/commande"
     ],
     [
      "Coûts fixes",
      "12 000 €/mois"
     ],
     [
      "Étiquettes, incluses dans le coût variable",
      "Une étiquette par commande"
     ],
     [
      "Loyer, inclus dans les coûts fixes",
      "Forfait mensuel"
     ]
    ]
   },
   "prompt": "Quel seuil de rentabilité mensuel, en euros de chiffre d’affaires, donne cette fiche ?",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 22–27.",
   "hints": [
    "Divisez le fixe par le taux de marge exprimé en fraction.",
    "Retrouvez (60 − 36) ÷ 60, puis utilisez ce nombre au dénominateur de 12 000 €."
   ],
   "solution": "Le taux de marge vaut 24 ÷ 60 = 0,40. Le seuil en valeur est 12 000 ÷ 0,40 = 30 000 € par mois. La marge de 12 000 € couvre le forfait à ce volume.",
   "micro": {
    "prompt": "Avec 8 000 € de coûts fixes et un taux de marge de 32 %, quel chiffre d’affaires correspond au seuil ?",
    "type": "number",
    "answer": 25000,
    "unit": "€",
    "precision": 0,
    "solution": "8 000 ÷ 0,32 = 25 000 € de ventes.",
    "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
    "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 40 % s’écrit 0,40."
   },
   "points": 1,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 30000,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (€).",
   "formula": "Chiffre d’affaires au seuil = Coûts fixes ÷ Taux de marge sur coût variable en écriture décimale.",
   "reading": "Ce montant mesure les ventes nécessaires à l’équilibre. Dans une division, 40 % s’écrit 0,40."
  },
  {
   "id": "q-cible",
   "group": "quiz",
   "lesson": "cible",
   "case": "Atelier Minuit",
   "doc": {
    "caption": "Atelier Minuit · Fiche mensuelle simulée",
    "headers": [
     "Indicateur",
     "Montant"
    ],
    "rows": [
     [
      "Ventes actuelles",
      "1 000 unités"
     ],
     [
      "Prix unitaire",
      "50 €"
     ],
     [
      "Coût variable unitaire",
      "20 €"
     ],
     [
      "Coûts fixes mensuels",
      "18 000 €"
     ]
    ]
   },
   "prompt": "Combien d’unités permettent d’atteindre 9 000 € de résultat mensuel ?",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 28–31.",
   "hints": [
    "La marge de la période doit dépasser les coûts fixes du montant de l’objectif.",
    "Additionnez le fixe de 18 000 € et la cible, puis divisez par la marge d’une unité."
   ],
   "solution": "(18 000 + 9 000) ÷ (50 − 20) = 900 unités. À ce niveau, 27 000 € de marge laissent les 9 000 € demandés si prix et coûts restent stables.",
   "micro": {
    "prompt": "Un produit apporte 15 € de marge. Avec 3 000 € fixes et 750 € de bénéfice visé, combien d’unités faut-il vendre ?",
    "type": "number",
    "answer": 250,
    "unit": "unités",
    "precision": 0,
    "solution": "(3 000 + 750) ÷ 15 = 250 unités.",
    "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
    "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 900,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Volume cible = (Coûts fixes + Résultat visé) ÷ Marge par unité.",
   "reading": "Chaque unité doit contribuer à la fois au financement des frais fixes et au bénéfice visé."
  },
  {
   "id": "q-securite",
   "group": "quiz",
   "lesson": "securite",
   "case": "Atelier Minuit",
   "doc": {
    "caption": "Atelier Minuit · Fiche mensuelle simulée",
    "headers": [
     "Indicateur",
     "Montant"
    ],
    "rows": [
     [
      "Ventes actuelles",
      "1 000 unités"
     ],
     [
      "Prix unitaire",
      "50 €"
     ],
     [
      "Coût variable unitaire",
      "20 €"
     ],
     [
      "Coûts fixes mensuels",
      "18 000 €"
     ]
    ]
   },
   "prompt": "En supposant les mêmes prix et coûts, quelle baisse en unités mènerait du volume actuel au résultat nul ?",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 32–36.",
   "hints": [
    "Le seuil s’obtient à partir du fixe et de la marge unitaire.",
    "Retranchez le volume au seuil aux 1 000 unités actuellement vendues."
   ],
   "solution": "18 000 ÷ (50 − 20) = 600 unités au seuil. 1 000 − 600 = 400 unités de marge de sécurité. Une baisse supplémentaire conduirait à une perte.",
   "micro": {
    "prompt": "Une activité vend 1 600 unités et son seuil en quantité est de 1 350 unités. Quelle est la marge de sécurité en unités ?",
    "type": "number",
    "answer": 250,
    "unit": "unités",
    "precision": 0,
    "solution": "1 600 − 1 350 = 250 unités.",
    "formula": "Marge de sécurité en unités = Volume actuel − Volume au seuil.",
    "reading": "Ce nombre d’unités mesure le recul des ventes supportable avant la perte."
   },
   "points": 1,
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 400,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Marge de sécurité en unités = Volume actuel − Volume au seuil.",
   "reading": "Ce nombre d’unités mesure le recul des ventes supportable avant la perte."
  },
  {
   "id": "q-levier",
   "group": "quiz",
   "lesson": "levier",
   "case": "Atelier Minuit",
   "doc": {
    "caption": "Atelier Minuit · Fiche mensuelle simulée",
    "headers": [
     "Indicateur",
     "Montant"
    ],
    "rows": [
     [
      "Ventes actuelles",
      "1 000 unités"
     ],
     [
      "Prix unitaire",
      "50 €"
     ],
     [
      "Coût variable unitaire",
      "20 €"
     ],
     [
      "Coûts fixes mensuels",
      "18 000 €"
     ]
    ]
   },
   "prompt": "Si les quantités vendues reculent de 8 %, de quel pourcentage le résultat varie-t-il ? Saisissez une variation signée.",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 37–43.",
   "hints": [
    "Cherchez le levier au volume initial puis conservez le sens de variation des ventes.",
    "Avec 1 000 unités, calculez le rapport de la marge totale au résultat, puis multipliez ce rapport par −8 %."
   ],
   "solution": "La marge initiale vaut 30 000 € et le résultat, 12 000 €. Le levier est 2,5. À prix et coûts inchangés, 2,5 × (−8 %) = −20 %. Le résultat passe de 12 000 à 9 600 €.",
   "micro": {
    "prompt": "Au volume de départ le levier vaut 3. Les ventes baissent de 4 % à prix constant. Quel est le pourcentage signé de variation du résultat ?",
    "type": "number",
    "answer": -12,
    "unit": "%",
    "precision": 0,
    "solution": "3 × (−4 %) = −12 % pour le résultat.",
    "formula": "Variation relative du résultat = Levier opérationnel × Variation relative du volume.",
    "reading": "Conservez le signe de la variation du volume. Les pourcentages portent sur le résultat initial."
   },
   "points": 1,
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": -20,
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "format": "Réponse à l’unité (%).",
   "formula": "Variation relative du résultat = Levier opérationnel × Variation relative du volume.",
   "reading": "Conservez le signe de la variation du volume. Les pourcentages portent sur le résultat initial."
  },
  {
   "id": "q-mix",
   "group": "quiz",
   "lesson": "mix",
   "case": "Atelier des couleurs",
   "doc": {
    "caption": "Atelier des couleurs · Mix annuel simulé",
    "headers": [
     "Produit",
     "MCV par pièce",
     "Pièces par lot"
    ],
    "rows": [
     [
      "Cadre",
      "12 €",
      "3"
     ],
     [
      "Tirage",
      "30 €",
      "1"
     ]
    ]
   },
   "prompt": "Quelle marge moyenne par pièce ce mix procure-t-il ?",
   "source": "Cas simulé de vérification individuelle. Adaptation des diapositives 44–49.",
   "hints": [
    "Comptez les pièces dans un lot complet.",
    "Additionnez les contributions des trois cadres et du tirage avant de diviser par le total des pièces."
   ],
   "solution": "Un lot contient trois cadres et un tirage. Sa marge vaut 3 × 12 + 1 × 30 = 66 €. Rapportée à quatre pièces, elle représente 66 ÷ 4 = 16,50 €/pièce.",
   "micro": {
    "prompt": "Deux petits formats apportent chacun 9 € et deux grands chacun 15 €. Quelle est la marge moyenne par format du lot ?",
    "type": "number",
    "answer": 12,
    "unit": "€/unité",
    "precision": 0,
    "solution": "(2 × 9 + 2 × 15) ÷ 4 = 12 €/pièce.",
    "formula": "Marge moyenne par article = Somme des marges de chaque produit du lot ÷ Nombre total d’articles du lot.",
    "reading": "Un produit vendu trois fois pèse trois fois dans la moyenne."
   },
   "points": 1,
   "type": "single",
   "options": [
    "Moyenne simple des deux marges → (12 + 30) ÷ 2 = 21 €/pièce",
    "Somme des marges des quatre articles → 3 × 12 + 30 = 66 €/lot",
    "Marge du lot ÷ Nombre de pièces → (3 × 12 + 30) ÷ 4 = 16,50 €/pièce",
    "Marge du lot ÷ Nombre de cadres → (3 × 12 + 30) ÷ 3 = 22 € par cadre compté"
   ],
   "answer": [
    2
   ],
   "explanations": [
    "(12 + 30) ÷ 2 = 21 € donne une moyenne à parts égales. Trois pièces sur quatre sont des cadres.",
    "3 × 12 + 30 = 66 € donne la marge de tout le lot.",
    "(3 × 12 + 30) ÷ 4 = 16,50 € rapporte la marge du lot au nombre total de pièces.",
    "66 ÷ 3 = 22 € omet le tirage dans le nombre de pièces."
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "formula": "Marge moyenne par article = Somme des marges de chaque produit du lot ÷ Nombre total d’articles du lot.",
   "reading": "Un produit vendu trois fois pèse trois fois dans la moyenne."
  },
  {
   "id": "d-aube-marge",
   "group": "dst",
   "lesson": "marge",
   "case": "Maison Aube",
   "doc": {
    "caption": "Maison Aube · Dossier mensuel simulé de la gamme textile",
    "headers": [
     "Hypothèse du mois",
     "Cabas",
     "Pochette"
    ],
    "rows": [
     [
      "Prix de vente par article",
      "56 €",
      "32 €"
     ],
     [
      "Coût variable par article",
      "32 €",
      "20 €"
     ],
     [
      "Ventes prévues",
      "600 articles",
      "600 articles"
     ],
     [
      "Quantité dans chaque lot commercial",
      "1 cabas",
      "1 pochette"
     ],
     [
      "Coûts fixes du mois pour toute la gamme",
      "14 400 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Calculez la marge sur coûts variables totale du mois pour les quantités prévues.",
   "source": "Devoir d’entraînement simulé, Maison Aube. Adaptation des diapositives 16–21 et 44–49.",
   "hints": [
    "Calculez la contribution d’un article de chaque type.",
    "Multipliez la marge de chaque article par ses 600 ventes et additionnez les contributions."
   ],
   "solution": "Cabas : (56 − 32) × 600 = 14 400 €. Pochettes : (32 − 20) × 600 = 7 200 €. La marge totale de 21 600 € sert à couvrir les coûts fixes mensuels, puis à former le résultat.",
   "micro": {
    "prompt": "Un atelier vend 100 sacs à 18 € de marge et 80 trousses à 9 € de marge. Quelle est la marge totale ?",
    "type": "number",
    "answer": 2520,
    "unit": "€",
    "precision": 0,
    "solution": "100 × 18 + 80 × 9 = 2 520 €.",
    "formula": "Marge totale sur coût variable = Somme, pour chaque produit, des quantités vendues × (Prix de vente − Coût variable unitaire).",
    "reading": "Cette marge finance d’abord les coûts fixes."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 21600,
   "bareme": "4 points pour la valeur correcte à la précision annoncée, 0 sinon.",
   "format": "Réponse à l’unité (€).",
   "formula": "Marge totale sur coût variable = Somme, pour chaque produit, des quantités vendues × (Prix de vente − Coût variable unitaire).",
   "reading": "Cette marge finance d’abord les coûts fixes."
  },
  {
   "id": "d-aube-seuil",
   "group": "dst",
   "lesson": "mix",
   "case": "Maison Aube",
   "doc": {
    "caption": "Maison Aube · Dossier mensuel simulé de la gamme textile",
    "headers": [
     "Hypothèse du mois",
     "Cabas",
     "Pochette"
    ],
    "rows": [
     [
      "Prix de vente par article",
      "56 €",
      "32 €"
     ],
     [
      "Coût variable par article",
      "32 €",
      "20 €"
     ],
     [
      "Ventes prévues",
      "600 articles",
      "600 articles"
     ],
     [
      "Quantité dans chaque lot commercial",
      "1 cabas",
      "1 pochette"
     ],
     [
      "Coûts fixes du mois pour toute la gamme",
      "14 400 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Combien d’articles au total, en lots complets, faut-il vendre au seuil mensuel ?",
   "source": "Devoir d’entraînement simulé, Maison Aube. Adaptation des diapositives 22–27 et 44–49.",
   "hints": [
    "La marge d’un lot additionne la contribution d’un cabas et celle d’une pochette.",
    "Divisez le fixe commun par la marge d’un lot complet puis convertissez les lots en articles."
   ],
   "solution": "Un lot apporte (56 − 32) + (32 − 20) = 36 €. 14 400 ÷ 36 = 400 lots, soit 800 articles. Les 400 cabas et les 400 pochettes couvrent exactement le fixe.",
   "micro": {
    "prompt": "Un lot de trois articles apporte 60 € de marge. Quel nombre d’articles vendus par lots entiers couvre 1 220 € de coûts fixes ?",
    "type": "number",
    "answer": 63,
    "unit": "unités",
    "precision": 0,
    "solution": "1 220 ÷ 60 = 20,33… lots. Il faut 21 lots entiers, soit 63 articles.",
    "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
    "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
   },
   "points": 4,
   "type": "number",
   "unit": "unités",
   "precision": 0,
   "answer": 800,
   "bareme": "4 points pour la valeur correcte à la précision annoncée, 0 sinon.",
   "format": "Réponse à l’unité (unités).",
   "formula": "Articles nécessaires = Nombre de lots entiers nécessaires × Articles par lot. Lots nécessaires = Coûts fixes ÷ Marge du lot, arrondis à l’entier supérieur.",
   "reading": "L’arrondi porte sur les lots avant la conversion en articles, pour respecter la composition des ventes."
  },
  {
   "id": "d-aube-cible",
   "group": "dst",
   "lesson": "cible",
   "case": "Maison Aube",
   "doc": {
    "caption": "Maison Aube · Dossier mensuel simulé de la gamme textile",
    "headers": [
     "Hypothèse du mois",
     "Cabas",
     "Pochette"
    ],
    "rows": [
     [
      "Prix de vente par article",
      "56 €",
      "32 €"
     ],
     [
      "Coût variable par article",
      "32 €",
      "20 €"
     ],
     [
      "Ventes prévues",
      "600 articles",
      "600 articles"
     ],
     [
      "Quantité dans chaque lot commercial",
      "1 cabas",
      "1 pochette"
     ],
     [
      "Coûts fixes du mois pour toute la gamme",
      "14 400 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Quel chiffre d’affaires mensuel faut-il atteindre pour dégager 3 600 € de résultat en conservant le mix ?",
   "source": "Devoir d’entraînement simulé, Maison Aube. Adaptation des diapositives 28–31 et 44–49.",
   "hints": [
    "Calculez d’abord combien de lots permettront de couvrir le fixe et la cible.",
    "Chaque lot rapporte la somme des deux marges et se vend au prix cumulé des deux articles. Multipliez les lots cibles par ce prix."
   ],
   "solution": "(14 400 + 3 600) ÷ [(56 − 32) + (32 − 20)] = 500 lots. Un lot se vend 56 + 32 = 88 €. Le chiffre d’affaires cible vaut 500 × 88 = 44 000 €, à prix et mix constants.",
   "micro": {
    "prompt": "Un lot apporte 24 € de marge et se vend 72 €. Pour couvrir 3 600 € fixes et dégager 1 200 € de résultat, quel chiffre d’affaires faut-il obtenir ?",
    "type": "number",
    "answer": 14400,
    "unit": "€",
    "precision": 0,
    "solution": "(3 600 + 1 200) ÷ 24 = 200 lots. 200 × 72 = 14 400 € de ventes.",
    "formula": "Chiffre d’affaires cible = Lots nécessaires × Prix du lot. Lots nécessaires = (Coûts fixes + Résultat visé) ÷ Marge du lot, arrondis au supérieur si nécessaire.",
    "reading": "Le nombre de lots fixe simultanément les quantités de chaque article."
   },
   "points": 4,
   "type": "number",
   "unit": "€",
   "precision": 0,
   "answer": 44000,
   "bareme": "4 points pour la valeur correcte à la précision annoncée, 0 sinon.",
   "format": "Réponse à l’unité (€).",
   "formula": "Chiffre d’affaires cible = Lots nécessaires × Prix du lot. Lots nécessaires = (Coûts fixes + Résultat visé) ÷ Marge du lot, arrondis au supérieur si nécessaire.",
   "reading": "Le nombre de lots fixe simultanément les quantités de chaque article."
  },
  {
   "id": "d-aube-levier",
   "group": "dst",
   "lesson": "levier",
   "case": "Maison Aube",
   "doc": {
    "caption": "Maison Aube · Dossier mensuel simulé de la gamme textile",
    "headers": [
     "Hypothèse du mois",
     "Cabas",
     "Pochette"
    ],
    "rows": [
     [
      "Prix de vente par article",
      "56 €",
      "32 €"
     ],
     [
      "Coût variable par article",
      "32 €",
      "20 €"
     ],
     [
      "Ventes prévues",
      "600 articles",
      "600 articles"
     ],
     [
      "Quantité dans chaque lot commercial",
      "1 cabas",
      "1 pochette"
     ],
     [
      "Coûts fixes du mois pour toute la gamme",
      "14 400 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "Si les ventes des deux articles baissent de 10 % en volume dans les mêmes proportions, quelle sera la variation signée du résultat, en pourcentage ?",
   "source": "Devoir d’entraînement simulé, Maison Aube. Adaptation des diapositives 32–43.",
   "hints": [
    "Calculez le résultat initial puis le levier correspondant aux ventes de départ.",
    "La marge totale initiale vaut 600 × [(56 − 32) + (32 − 20)]. Divisez-la par le résultat initial puis appliquez le recul de 10 %."
   ],
   "solution": "Le résultat initial vaut 21 600 − 14 400 = 7 200 €. Le levier est 21 600 ÷ 7 200 = 3. La baisse de 10 % des volumes entraîne une variation de −30 % du résultat. Le résultat tombe à 5 040 € si le mix et les coûts restent identiques.",
   "micro": {
    "prompt": "À prix constant, des ventes reculent de 6 %. Le levier initial vaut 2,5. Quelle est la variation signée du résultat en pourcentage ?",
    "type": "number",
    "answer": -15,
    "unit": "%",
    "precision": 0,
    "solution": "2,5 × (−6 %) = −15 %.",
    "formula": "Variation relative du résultat = Levier opérationnel × Variation relative du volume.",
    "reading": "Conservez le signe de la variation du volume. Les pourcentages portent sur le résultat initial."
   },
   "points": 4,
   "type": "number",
   "unit": "%",
   "precision": 0,
   "answer": -30,
   "bareme": "4 points pour la valeur correcte à la précision annoncée, 0 sinon.",
   "format": "Réponse à l’unité (%).",
   "formula": "Variation relative du résultat = Levier opérationnel × Variation relative du volume.",
   "reading": "Conservez le signe de la variation du volume. Les pourcentages portent sur le résultat initial."
  },
  {
   "id": "d-aube-decision",
   "group": "dst",
   "lesson": "mix",
   "case": "Maison Aube",
   "doc": {
    "caption": "Maison Aube · Dossier mensuel simulé de la gamme textile",
    "headers": [
     "Hypothèse du mois",
     "Cabas",
     "Pochette"
    ],
    "rows": [
     [
      "Prix de vente par article",
      "56 €",
      "32 €"
     ],
     [
      "Coût variable par article",
      "32 €",
      "20 €"
     ],
     [
      "Ventes prévues",
      "600 articles",
      "600 articles"
     ],
     [
      "Quantité dans chaque lot commercial",
      "1 cabas",
      "1 pochette"
     ],
     [
      "Coûts fixes du mois pour toute la gamme",
      "14 400 € au total",
      "Inclus dans le total commun"
     ]
    ]
   },
   "prompt": "La direction envisage de vendre davantage de pochettes dans le mix. Sélectionnez les deux conclusions justifiées à coûts fixes et prix inchangés.",
   "source": "Devoir d’entraînement simulé, Maison Aube. Adaptation des diapositives 32–36 et 44–49.",
   "hints": [
    "Comparez les marges unitaires des deux articles.",
    "Écrivez le seuil théorique en quantité, puis imaginez une baisse de son dénominateur à numérateur constant."
   ],
   "solution": "Les marges sont de 24 € par cabas et de 12 € par pochette. Si la part des pochettes augmente, la marge moyenne diminue et le seuil en articles monte. La rentabilité réelle dépendra aussi du volume vendu.",
   "micro": {
    "prompt": "Une nouvelle composition apporte 15 € de marge moyenne par article. Le coût fixe est de 9 000 €. Quel seuil théorique en articles obtient-on ?",
    "type": "number",
    "answer": 600,
    "unit": "unités",
    "precision": 0,
    "solution": "9 000 ÷ 15 = 600 articles au mix indiqué.",
    "formula": "Volume au seuil = Coûts fixes ÷ Marge unitaire sur coût variable.",
    "reading": "À ce niveau, la marge totale couvre exactement le fixe. Pour des unités indivisibles, arrondir au supérieur si nécessaire."
   },
   "points": 4,
   "type": "multiple",
   "options": [
    "La marge moyenne par article baisse si la part des pochettes augmente.",
    "Le seuil théorique exprimé en nombre total d’articles augmente.",
    "Le seuil reste identique car le coût fixe mensuel est inchangé.",
    "Un recul de la part des cabas suffit à prouver que le résultat réel sera négatif."
   ],
   "answer": [
    0,
    1
   ],
   "explanations": [
    "La pochette apporte 32 − 20 = 12 € de marge et le cabas 56 − 32 = 24 €. La moyenne baisse si les pochettes sont plus nombreuses dans le mix.",
    "Un fixe inchangé divisé par une marge unitaire moyenne plus faible exige un volume plus élevé pour atteindre le seuil.",
    "Le seuil en quantité dépend à la fois du fixe et de la contribution par article.",
    "Le résultat dépend aussi du volume total que la gamme vendra. Cette information reste à prévoir."
   ],
   "unit": "",
   "bareme": "4 points pour la combinaison exacte des deux choix, 0 sinon."
  }
 ]
};
