window.C3DATA = {
 "lessons": [
  {
   "id": "encaissements",
   "title": "Transformer les ventes en encaissements",
   "objectif": "O6",
   "slides": "111–114",
   "mission": "Vous préparez le premier trimestre de Meridian. À partir du calendrier des règlements clients, indiquez à la trésorière combien d’argent arrivera de la clientèle avant la clôture du trimestre.",
   "why": "Une vente à crédit est comptée quand elle est réalisée. Les euros arrivent selon le délai accordé au client. Les ventes du trimestre précédent peuvent donc alimenter la banque aujourd’hui.",
   "terms": "Un échéancier ventile une somme entre ses dates de règlement. Une créance client est une vente déjà réalisée dont le règlement reste à recevoir. T1 désigne le premier trimestre.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Échéancier des ventes encaissées au T1",
    "headers": [
     "Origine des ventes",
     "Ventes à crédit",
     "Part encaissée au T1"
    ],
    "rows": [
     [
      "T4 précédent",
      "380 000 €",
      "30 %"
     ],
     [
      "T1 courant",
      "320 000 €",
      "70 %"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Sur la ligne T4 précédent, croisez la vente de 380 000 € avec les 30 % encaissés au T1. Sur la ligne T1 courant, prenez la fraction de ce trimestre. Chaque pourcentage a sa propre base.",
   "formula": "Encaissements du T1 = ventes du T1 × part payée au T1 + ventes du T4 × part reportée sur le T1.",
   "variables": "Ventes et encaissements s’expriment en euros. Un taux de 70 % se saisit 0,70. Les 30 % de T4 proviennent des factures encore à régler à l’ouverture.",
   "steps": [
    "Pour les ventes du T1, tapez 320 000 × 0,70 = 224 000 € encaissés au T1.",
    "Pour les ventes du T4, tapez 380 000 × 0,30 = 114 000 € encaissés au T1.",
    "Additionnez les arrivées en banque du T1 : 224 000 + 114 000 = 338 000 €. Les ventes au T1 restent de 320 000 €.",
    "Pour les ventes du T1 encore à recevoir au T2, calculez 320 000 × 0,30 = 96 000 €. Vérifiez que 224 000 + 96 000 reconstitue 320 000 €."
   ],
   "meaning": "Encaissements (338 000 €) = Ventes T1 (320 000 €) + Créances initiales encaissées (114 000 €) − Créances finales (96 000 €) : la baisse des créances de 18 000 € génère un supplément de trésorerie équivalent.",
   "limit": "Les calculs sont réalisés hors TVA et supposent l’absence d’impayés. En pratique, les encaissements clients incluent la TVA lorsqu’elle s’applique. Le cas suppose que les clients paient selon l’échéancier et que les pourcentages couvrent 100 % des factures. Si seule la politique des nouvelles ventes change, le montant des créances d’ouverture déjà fixé reste inchangé.",
   "next": "Calculez les encaissements et créances de clôture sur Tissage Alma, puis filtrez les données utiles pour déterminer les encaissements clients de Timberline, Maison Claire et Studio Delta.",
   "glossary": [
    "Encaissement",
    "Échéancier",
    "Créance client",
    "Chiffre d’affaires"
   ],
   "transition": "Vos encaissements clients du T1 sont chiffrés (338 000 €). Vous les confrontez maintenant aux décaissements opérationnels, aux investissements et au solde plancher pour décider s’il faut mobiliser une ligne de crédit."
  },
  {
   "id": "tresorerie",
   "title": "Construire le budget de trésorerie et financer le minimum",
   "objectif": "O6",
   "slides": "112–117, 136–137",
   "mission": "Vous décidez avec la trésorière de Meridian s’il faut mobiliser la ligne de crédit. Utilisez le solde d’ouverture, l’échéancier clients, les paiements annoncés et le minimum exigé.",
   "why": "Pour signer une commande ou payer les salaires, la direction a besoin du solde disponible à la date du paiement. Elle doit parfois emprunter même si son solde reste positif. Le plancher réserve une marge de sécurité pour couvrir les décalages quotidiens entre encaissements et paiements ou respecter un engagement bancaire. Même positif, un solde inférieur au plancher impose de financer la différence.",
   "terms": "Un décaissement est une sortie de banque. Le solde avant financement précède l’emprunt ou le remboursement. Le seuil de trésorerie est le minimum que la direction veut conserver.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Flux de trésorerie du T1",
    "headers": [
     "Rubrique au T1",
     "Objet",
     "Montant"
    ],
    "rows": [
     [
      "Ouverture",
      "Solde initial",
      "50 000 €"
     ],
     [
      "Entrées clients",
      "Encaissements calculés",
      "338 000 €"
     ],
     [
      "Paiements",
      "Matières / main-d’œuvre",
      "44 500 € / 39 600 €"
     ],
     [
      "Paiements",
      "Frais généraux / marketing / administration",
      "34 100 € / 61 000 € / 53 750 €"
     ],
     [
      "Paiement d’investissement",
      "Équipement payé au T1",
      "60 000 €"
     ],
     [
      "Politique financière",
      "Solde minimum en fin de T1",
      "50 000 €"
     ]
    ],
    "focus": [
     5,
     2
    ]
   },
   "locate": "Le minimum se lit sur la dernière ligne. Il sert à comparer deux soldes après avoir totalisé toutes les entrées et toutes les sorties. Il ne faut pas le déduire deux fois.",
   "formula": "Solde avant financement = ouverture + encaissements − décaissements. Emprunt minimal = maximum entre zéro et (minimum − solde avant financement). Solde final = solde avant financement + emprunt − remboursement.",
   "variables": "Tous les montants portent sur le même trimestre et s’expriment en euros. Si un remboursement exigible est déjà intégré aux sorties, ne le retranchez pas une seconde fois.",
   "steps": [
    "Additionnez 44 500 + 39 600 + 34 100 + 61 000 + 53 750 + 60 000 = 292 950 € de décaissements.",
    "Le solde avant financement vaut 50 000 + 338 000 − 292 950 = 95 050 €.",
    "Comparez 95 050 € au minimum de 50 000 €. L’avance disponible est 45 050 €. L’emprunt nécessaire vaut 0 € et la trésorerie finale vaut 95 050 €.",
    "Variante simulée : si le solde avant financement tombait à 42 000 € pour le même minimum, l’emprunt minimal serait 50 000 − 42 000 = 8 000 €. Au minimum exact, il vaut zéro."
   ],
   "meaning": "Dans le scénario Meridian, la direction peut conserver sa ligne de crédit disponible. Si un emprunt devenait nécessaire, il augmenterait la trésorerie et la dette.",
   "limit": "Les 34 100 € de frais généraux correspondent aux 44 100 € d’usine du Module 2 hors 10 000 € d’amortissements ; les 53 750 € représentent le quart du budget annuel d’administration (215 000 € / 4). Par simplification, ces charges sont supposées réglées au trimestre et les charges RH fixes annuelles ne sont pas ventilées sur ce T1. La formule suppose une ligne disponible, sans frais, versée immédiatement, sans tranche minimale. Une franchise de remboursement du capital décale la première échéance de capital. Le contrat précise les intérêts qui peuvent rester dus. Un minimum de fin de trimestre ne garantit pas la liquidité chaque jour.",
   "next": "Établissez le même tableau pour Timberline, puis vérifiez l’effet de ses amortissements et de ses délais clients.",
   "glossary": [
    "Décaissement",
    "Trésorerie",
    "Solde minimum",
    "Emprunt",
    "Franchise de remboursement",
    "Dotation aux amortissements"
   ],
   "transition": "Fin de la Séquence 1 : le budget de trésorerie vérifie la solvabilité à court terme. La Séquence 2 change de lunette pour mesurer la rentabilité annuelle dans le compte de résultat prévisionnel différentiel."
  },
  {
   "id": "resultat",
   "title": "Construire le compte de résultat prévisionnel",
   "objectif": "O6",
   "slides": "118–121, 138–139",
   "mission": "Vous synthétisez les budgets annuels de Meridian pour la direction. Calculez les ventes, les charges variables, la marge et le résultat d’exploitation prévisionnel de l’année.",
   "why": "Chaque service a fourni ses chiffres. La direction veut savoir combien l’activité laissera après consommation des ressources sur l’année et ce qui explique ce montant. Comme dans le compte de résultat différentiel du Module 1, on déduit les coûts variables des ventes, puis les coûts fixes de la marge obtenue.",
   "terms": "Le compte de résultat différentiel regroupe les charges selon leur comportement. La marge sur coûts variables est l’excédent du chiffre d’affaires sur les coûts variables. Elle finance les coûts fixes puis le résultat.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Données annuelles consolidées",
    "headers": [
     "Ligne budgétaire",
     "Base",
     "Valeur"
    ],
    "rows": [
     [
      "Ventes",
      "20 000 sacs vendus",
      "80 €/sac"
     ],
     [
      "Coûts variables",
      "Matières + travail + frais de production + frais commerciaux",
      "10 + 9 + 1,50 + 4 €/sac"
     ],
     [
      "Coûts fixes",
      "Production / RH",
      "150 000 € / 350 000 €"
     ],
     [
      "Coûts fixes",
      "Marketing / administration",
      "180 000 € / 215 000 €"
     ]
    ],
    "focus": [
     1,
     2
    ]
   },
   "locate": "Lisez la ligne coûts variables, colonne Valeur : les quatre montants décrivent un seul sac vendu. Les lignes coûts fixes sont déjà annuelles. Seules les données unitaires sont multipliées par 20 000.",
   "formula": "CA = prix × ventes en unités. Coûts variables = coût variable unitaire × ventes en unités. MCV = CA − coûts variables. Résultat d’exploitation = MCV − coûts fixes.",
   "variables": "CA est le chiffre d’affaires en €/an, MCV la marge totale en €/an. Le coût variable unitaire se lit en €/sac et le volume en sacs/an. Le modèle différentiel s’applique ici à l’activité vendue.",
   "steps": [
    "Calculez les ventes de l’année : 20 000 × 80 = 1 600 000 €.",
    "Additionnez d’abord les coûts par sac : 10 + 9 + 1,50 + 4 = 24,50 €. Puis 20 000 × 24,50 = 490 000 € de coûts variables.",
    "La marge totale vaut 1 600 000 − 490 000 = 1 110 000 €. Les coûts fixes valent 150 000 + 350 000 + 180 000 + 215 000 = 895 000 €.",
    "Le résultat prévu vaut 1 110 000 − 895 000 = 215 000 € pour l’année. Vérifiez avec 20 000 × (80 − 24,50) − 895 000."
   ],
   "meaning": "Les ventes prévues dégagent un bénéfice d’exploitation annuel de 215 000 € si les hypothèses du budget se réalisent.",
   "limit": "Le Module 2 prévoit de produire 20 100 sacs sur l’année. Le compte de résultat porte sur les 20 000 sacs vendus : les 100 sacs supplémentaires fabriqués sur l’année augmentent le stock de produits finis à l’actif du bilan et ne constituent pas encore un coût des ventes. Le résultat annuel de 215 000 € et la trésorerie de fin du T1 de 95 050 € se rapportent à des durées et à des indicateurs différents. Le suivi de trésorerie exige ses propres échéances.",
   "next": "Chez Riverside, établissez les quatre lignes principales avant de calculer le budget au volume réel.",
   "glossary": [
    "Compte de résultat prévisionnel",
    "Chiffre d’affaires",
    "Coût variable unitaire",
    "Coût fixe",
    "Marge sur coûts variables",
    "Résultat d’exploitation"
   ],
   "transition": "Vous disposez désormais des deux états clés — trésorerie et compte de résultat — mais leurs montants ne coïncident presque jamais. La leçon suivante construit le pont chiffré exact qui réconcilie bénéfice et variation de banque sur une même période."
  },
  {
   "id": "rapprochement",
   "title": "Expliquer le décalage entre résultat et trésorerie",
   "objectif": "O6",
   "slides": "111–121, 136–137",
   "mission": "Sur le cas Atelier Sève, vous expliquez à une responsable RH pourquoi un service bénéficiaire termine le mois avec moins d’argent sur son compte. Suivez chaque opération jusqu’au résultat et jusqu’à la banque.",
   "why": "Une vente à crédit, un investissement et un emprunt ont des calendriers différents. Pour rapprocher deux états, commencez par aligner leurs périodes. Avec Atelier Sève, le résultat et les flux bancaires portent sur le même mois, alors que les extraits de Meridian couvrent le T1 pour la trésorerie et l’année pour le résultat.",
   "terms": "Une immobilisation est un bien durable utilisé par l’entreprise. Son achat payé sort de banque. La dotation aux amortissements répartit son coût sur les périodes d’utilisation et constitue une charge de la période. Dans ce cas, le résultat augmenté de la dotation donne la capacité d’autofinancement (CAF) simplifiée. Les créances clients font partie du besoin en fonds de roulement (BFR). Une hausse des créances consomme de la trésorerie, une baisse en libère.",
   "table": {
    "caption": "Atelier Sève · Cas simulé adapté · Rapprochement du mois",
    "headers": [
     "Opération du mois",
     "Montant",
     "Traitement dans le mois"
    ],
    "rows": [
     [
      "Ventes de services",
      "12 000 €",
      "9 000 € encaissés, solde à recevoir"
     ],
     [
      "Charges courantes",
      "7 000 €",
      "Toutes réglées dans le mois"
     ],
     [
      "Dotation aux amortissements",
      "800 €",
      "Charge pour l’utilisation du matériel"
     ],
     [
      "Équipement acheté",
      "5 000 €",
      "Immobilisé et payé dans le mois"
     ],
     [
      "Emprunt bancaire",
      "2 000 €",
      "Capital reçu dans le mois"
     ]
    ],
    "focus": [
     2,
     1
    ]
   },
   "locate": "Lisez la charge d’amortissement de 800 €. Son montant va au résultat. Le paiement de l’équipement figure à la ligne suivante et va en trésorerie. Distinguez également ventes et règlements.",
   "formula": "Résultat = ventes − charges. Variation de trésorerie = encaissements − décaissements. Avec les seules opérations présentées : variation = résultat + amortissement − hausse des créances − investissement payé + emprunt reçu.",
   "variables": "Tous les montants concernent le même mois, en euros. La variation de trésorerie est une différence entre fin et début de mois, distincte du solde final.",
   "steps": [
    "Calculez le résultat : 12 000 − 7 000 − 800 = 4 200 € de bénéfice.",
    "Calculez la variation de trésorerie par les paiements : 9 000 − 7 000 − 5 000 + 2 000 = −1 000 €.",
    "Retrouvez cette variation à partir du résultat : 4 200 + 800 − (12 000 − 9 000) − 5 000 + 2 000 = −1 000 €. Les 3 000 € de créances seront encaissés ultérieurement.",
    "Si la banque contenait 6 000 € à l’ouverture, le solde final serait 6 000 − 1 000 = 5 000 €. Les 4 200 € de bénéfice et les 5 000 € en banque répondent à deux questions différentes."
   ],
   "meaning": "La direction constate simultanément une activité bénéficiaire et une baisse de trésorerie. Elle peut vérifier les délais clients et les échéances d’investissement avant de financer le besoin.",
   "limit": "Le rapprochement suppose ici aucune autre opération, aucun stock et aucune variation de fournisseur. Il faut ajouter les autres mouvements si le dossier réel en comporte.",
   "next": "Rapprochez résultat et variation de trésorerie sur Atelier Pin, puis identifiez dans Maison Claire quelles opérations créent réellement un flux bancaire sur le mois.",
   "glossary": [
    "Immobilisation",
    "Dotation aux amortissements",
    "Créance client",
    "Emprunt",
    "Variation de trésorerie",
    "Résultat d’exploitation"
   ],
   "transition": "Le rapprochement résultat/trésorerie maîtrise le décalage dans le temps. Reste un second biais d’analyse : comparer des coûts réels à un budget prévu pour un autre niveau d’activité. La dernière leçon neutralise cet effet volume grâce au budget flexible."
  },
  {
   "id": "flexible",
   "title": "Comparer budget statique, budget flexible et réel",
   "objectif": "O6",
   "slides": "122–126, 138–140",
   "mission": "Vous analysez les coûts du service marketing de Meridian pour le trimestre étudié. Expliquez au responsable commercial quelle part du dépassement vient du volume vendu et quelle part reste à examiner.",
   "why": "Un volume plus élevé augmente mécaniquement les coûts variables. Pour évaluer une dépense à périmètre comparable, il faut recalculer la référence au volume atteint.",
   "terms": "Un budget statique retient le volume initial. Un budget flexible applique les règles budgétées au volume réel. Le réalisé constate la dépense réellement engagée.",
   "table": {
    "caption": "Meridian Outdoor Gear · Cas simulé · Service marketing, trimestre étudié",
    "headers": [
     "Donnée",
     "Budget initial",
     "Réalisation"
    ],
    "rows": [
     [
      "Unités vendues",
      "5 000",
      "5 500"
     ],
     [
      "Coût variable prévu par unité vendue",
      "4 €",
      "Référence budgétée inchangée"
     ],
     [
      "Coûts fixes prévus",
      "45 000 €",
      "Référence budgétée inchangée"
     ],
     [
      "Coût marketing réellement engagé",
      "Sans objet",
      "69 000 €"
     ]
    ],
    "focus": [
     0,
     2
    ]
   },
   "locate": "Pour le flexible, lisez 5 500 dans la colonne Réalisation. Prenez en revanche 4 € et 45 000 € dans la colonne Budget initial. Le coût réel de 69 000 € sert uniquement à la comparaison finale.",
   "formula": "Budget statique = fixe prévu + taux variable prévu × volume prévu. Budget flexible = fixe prévu + taux variable prévu × volume réel. Écart de dépense = coût réel − coût flexible.",
   "variables": "Les budgets sont en €/trimestre. Le taux est en €/unité. Ne jugez jamais Favorable ou Défavorable au seul signe algébrique : raisonnez toujours sur l’impact sur le résultat (un coût réel supérieur au flexible est défavorable ; un coût réel inférieur est favorable). Pour un produit, l’effet sur le résultat s’interprète en sens inverse.",
   "steps": [
    "Budget statique : 45 000 + 4 × 5 000 = 65 000 €. Budget flexible : 45 000 + 4 × 5 500 = 67 000 €.",
    "Effet du volume sur le coût prévu : 67 000 − 65 000 = +2 000 €. Les 500 ventes de plus expliquent 500 × 4 €.",
    "Écart de dépense au volume réel : 69 000 − 67 000 = +2 000 € défavorables. Les données seules ne permettent pas d’en attribuer la cause.",
    "Réconciliez les colonnes : 69 000 − 65 000 = +4 000 € ; les effets +2 000 € de volume et +2 000 € de dépenses reconstituent ce total."
   ],
   "meaning": "L’écart de dépense de +2 000 € signale une dérive à périmètre comparable. Pour en déterminer la cause, le Module 4 distinguera l’effet prix ou tarif de l’effet quantité ou consommation. Demandez au service les factures, les conditions tarifaires et le détail des consommations avant de proposer une décision.",
   "limit": "Le trimestre d’exemple reprend les paramètres des T3 et T4 de Meridian dans le Module 2 (5 000 sacs prévus, 4 €/sac et 45 000 € de coûts fixes). Au T1, les ventes prévues étaient de 4 000 sacs. Gardez le même service, la même période et les taux prévus. Vérifiez la plage de pertinence (relevant range) du budget. Les coûts fixes restent stables tant que le volume réel ne franchit pas un palier de capacité.",
   "next": "Calculez le budget flexible et l’écart de dépense sur Service Phare et Riverside Apparel, puis examinez le cas Studio Delta où une hausse d’activité masque une économie réelle au volume atteint.",
   "glossary": [
    "Budget statique",
    "Budget flexible",
    "Réalisé",
    "Écart de dépense",
    "Effet du volume",
    "Coût fixe",
    "Coût variable unitaire"
   ],
   "transition": "Le budget flexible a isolé l’écart de dépense à volume comparable, mais il ne dit pas encore si ce dérapage (ou cette économie) vient d’un changement de prix, de tarif ou de consommation de ressources. Le Module 4 (Analyser les écarts et conduire l’enquête) décompose ces écarts standards et détermine quelles pièces demander avant de conclure."
  }
 ],
 "glossary": [
  {
   "term": "Encaissement",
   "aliases": [
    "encaissements",
    "sommes encaissées"
   ],
   "definition": "Entrée effective d’argent en caisse ou sur le compte, à la date du règlement.",
   "unit": "€ sur une période.",
   "example": "Meridian encaisse au T1 224 000 € sur les ventes du T1 et 114 000 € sur les ventes du T4.",
   "limit": "Un emprunt encaissé est une entrée de financement. Son capital ne constitue pas une vente.",
   "lesson": "encaissements",
   "related": [
    "Échéancier",
    "Créance client"
   ],
   "slides": "111–114"
  },
  {
   "term": "Échéancier",
   "aliases": [
    "échéanciers",
    "calendrier des règlements"
   ],
   "definition": "Tableau qui répartit des règlements prévus entre les périodes où on les attend.",
   "unit": "€ par échéance ou % des ventes d’origine.",
   "example": "Avec 70 % au trimestre de vente, 30 % des factures restent pour le trimestre suivant.",
   "limit": "Un retard de paiement modifie le calendrier.",
   "lesson": "encaissements",
   "related": [
    "Encaissement",
    "Créance client"
   ],
   "slides": "111–114"
  },
  {
   "term": "Créance client",
   "aliases": [
    "créances clients",
    "créances d’ouverture",
    "créance de clôture"
   ],
   "definition": "Montant dû par un client au titre d’une vente réalisée et encore impayée.",
   "unit": "€ à une date donnée.",
   "example": "Chez Meridian, les 96 000 € des ventes du T1 encore à recevoir seront encaissés au T2 dans le cas présenté.",
   "limit": "Une créance de clôture n’est pas encore de la trésorerie disponible.",
   "lesson": "encaissements",
   "related": [
    "Chiffre d’affaires",
    "Échéancier"
   ],
   "slides": "111–114"
  },
  {
   "term": "Chiffre d’affaires",
   "aliases": [
    "CA",
    "ventes facturées"
   ],
   "definition": "Valeur des ventes de biens ou services réalisées pendant la période.",
   "unit": "€ par période.",
   "example": "Les 20 000 sacs de Meridian vendus à 80 € donnent un chiffre d’affaires annuel de 1 600 000 €.",
   "limit": "Le calendrier d’encaissement peut différer de la date des ventes.",
   "lesson": "resultat",
   "related": [
    "Créance client",
    "Encaissement"
   ],
   "slides": "118–121, 138–139"
  },
  {
   "term": "Décaissement",
   "aliases": [
    "décaissements",
    "sommes décaissées"
   ],
   "definition": "Sortie d’argent au moment du paiement.",
   "unit": "€ sur une période.",
   "example": "Meridian paie 60 000 € pour un équipement au T1.",
   "limit": "Certaines charges sont enregistrées sans paiement simultané, notamment les dotations.",
   "lesson": "tresorerie",
   "related": [
    "Trésorerie",
    "Dotation aux amortissements"
   ],
   "slides": "112–117, 136–137"
  },
  {
   "term": "Trésorerie",
   "aliases": [
    "solde de trésorerie",
    "liquidités"
   ],
   "definition": "Argent disponible en caisse et en banque à une date donnée dans ces cas simplifiés.",
   "unit": "€ à une date.",
   "example": "Meridian termine le T1 avec 95 050 € en banque.",
   "limit": "Le solde de fin de période ne décrit pas le point le plus bas atteint à l’intérieur de la période.",
   "lesson": "tresorerie",
   "related": [
    "Décaissement",
    "Solde minimum"
   ],
   "slides": "112–117, 136–137"
  },
  {
   "term": "Solde minimum",
   "aliases": [
    "minimum de trésorerie",
    "plancher",
    "seuil de trésorerie"
   ],
   "definition": "Montant de liquidités que l’organisation prévoit de conserver à une date.",
   "unit": "€ à la date de contrôle.",
   "example": "Si le plancher est 50 000 € et le solde avant financement 42 000 €, il manque 8 000 €.",
   "limit": "Vérifiez si le seuil s’applique chaque jour ou seulement en clôture.",
   "lesson": "tresorerie",
   "related": [
    "Trésorerie",
    "Emprunt"
   ],
   "slides": "112–117, 136–137"
  },
  {
   "term": "Emprunt",
   "aliases": [
    "financement bancaire",
    "emprunt minimal",
    "ligne de crédit"
   ],
   "definition": "Capital prêté à l’entreprise qui crée une dette et une entrée d’argent lorsqu’il est versé.",
   "unit": "€ de capital.",
   "example": "Un financement de 8 000 € fait passer un solde de 42 000 à 50 000 €.",
   "limit": "Les intérêts, frais et remboursements se traitent à leur échéance.",
   "lesson": "tresorerie",
   "related": [
    "Franchise de remboursement",
    "Solde minimum"
   ],
   "slides": "112–117, 136–137"
  },
  {
   "term": "Franchise de remboursement",
   "aliases": [
    "différé de remboursement",
    "franchise"
   ],
   "definition": "Période contractuelle durant laquelle le remboursement du capital est différé.",
   "unit": "Durée en mois ou trimestres.",
   "example": "Un capital emprunté en T1 peut n’être remboursé qu’en T2 si le contrat le prévoit.",
   "limit": "Les intérêts peuvent rester exigibles pendant la franchise. Consultez le contrat.",
   "lesson": "tresorerie",
   "related": [
    "Emprunt",
    "Décaissement"
   ],
   "slides": "112–117, 136–137"
  },
  {
   "term": "Dotation aux amortissements",
   "aliases": [
    "amortissement",
    "amortissements",
    "dotations"
   ],
   "definition": "Charge de la période qui traduit l’utilisation d’une immobilisation selon son plan d’amortissement.",
   "unit": "€ par période.",
   "example": "Timberline retranche 5 000 € de dotation de ses 26 944 € de frais généraux pour prévoir les sorties de banque.",
   "limit": "Le décaissement intervient lors du règlement de l’investissement.",
   "lesson": "rapprochement",
   "related": [
    "Immobilisation",
    "Décaissement"
   ],
   "slides": "111–121, 136–137"
  },
  {
   "term": "Compte de résultat prévisionnel",
   "aliases": [
    "compte de résultat différentiel",
    "résultat prévisionnel"
   ],
   "definition": "État qui regroupe les produits et les charges prévus pour une période. Le format différentiel présente les coûts variables puis les coûts fixes.",
   "unit": "€ pour une période indiquée.",
   "example": "Pour son année, Meridian part de 1 600 000 € de ventes pour obtenir 215 000 € de résultat d’exploitation.",
   "limit": "Une opération de financement en capital ne relève pas des produits d’exploitation.",
   "lesson": "resultat",
   "related": [
    "Résultat d’exploitation",
    "Marge sur coûts variables"
   ],
   "slides": "118–121, 138–139"
  },
  {
   "term": "Coût variable unitaire",
   "aliases": [
    "coûts variables",
    "taux variable",
    "coût variable"
   ],
   "definition": "Coût lié à une unité d’activité, retenu comme constant dans la plage analysée.",
   "unit": "€/unité.",
   "example": "En budget marketing, Meridian retient 4 € par unité vendue.",
   "limit": "Le taux budgété reste en place pour construire le flexible.",
   "lesson": "flexible",
   "related": [
    "Coût fixe",
    "Budget flexible"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Coût fixe",
   "aliases": [
    "coûts fixes",
    "charges fixes"
   ],
   "definition": "Montant budgété sur une période qui reste stable dans la plage d’activité étudiée.",
   "unit": "€/période.",
   "example": "Les frais fixes marketing de Meridian sont de 45 000 € pour le trimestre de comparaison.",
   "limit": "Une augmentation de capacité peut conduire à un nouveau palier de coût.",
   "lesson": "flexible",
   "related": [
    "Coût variable unitaire",
    "Budget flexible"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Marge sur coûts variables",
   "aliases": [
    "MCV",
    "marge totale"
   ],
   "definition": "Différence entre le chiffre d’affaires et les coûts variables. Elle sert à couvrir les coûts fixes et à dégager un résultat.",
   "unit": "€ par période.",
   "example": "1 600 000 − 490 000 = 1 110 000 € de marge annuelle chez Meridian.",
   "limit": "Le montant de marge dépend du volume vendu, des prix et des coûts variables.",
   "lesson": "resultat",
   "related": [
    "Coût fixe",
    "Résultat d’exploitation"
   ],
   "slides": "118–121, 138–139"
  },
  {
   "term": "Résultat d’exploitation",
   "aliases": [
    "résultat opérationnel",
    "bénéfice d’exploitation",
    "perte d’exploitation"
   ],
   "definition": "Différence entre produits et charges d’exploitation pour une période.",
   "unit": "€ par période.",
   "example": "Au budget annuel de Meridian, 1 110 000 € de marge moins 895 000 € de fixe donnent 215 000 € de bénéfice.",
   "limit": "Un résultat positif peut coexister avec une baisse de trésorerie.",
   "lesson": "resultat",
   "related": [
    "Compte de résultat prévisionnel",
    "Variation de trésorerie"
   ],
   "slides": "118–121, 138–139"
  },
  {
   "term": "Immobilisation",
   "aliases": [
    "immobilisé",
    "investissement",
    "achat d’équipement"
   ],
   "definition": "Bien durable utilisé par l’entreprise au-delà de la période en cours.",
   "unit": "€ de valeur d’entrée.",
   "example": "L’achat d’équipement de 60 000 € entre dans les paiements du T1 de Meridian.",
   "limit": "Le coût d’un bien amortissable est réparti sur ses périodes d’utilisation.",
   "lesson": "rapprochement",
   "related": [
    "Dotation aux amortissements",
    "Décaissement"
   ],
   "slides": "111–121, 136–137"
  },
  {
   "term": "Variation de trésorerie",
   "aliases": [
    "variation de la trésorerie"
   ],
   "definition": "Différence entre le solde de clôture et le solde d’ouverture.",
   "unit": "€ avec un signe.",
   "example": "Un solde qui passe de 6 000 à 5 000 € correspond à une variation de −1 000 €.",
   "limit": "Pour rapprocher deux états, comparez les mêmes périodes.",
   "lesson": "rapprochement",
   "related": [
    "Trésorerie",
    "Résultat d’exploitation"
   ],
   "slides": "111–121, 136–137"
  },
  {
   "term": "Budget statique",
   "aliases": [
    "budget initial",
    "budget fixé"
   ],
   "definition": "Budget construit au volume initialement prévu.",
   "unit": "€ sur la période au volume prévu.",
   "example": "Au volume de 5 000 sacs, le budget marketing est de 65 000 €.",
   "limit": "Une comparaison au réel combine l’effet du volume et la variation des dépenses.",
   "lesson": "flexible",
   "related": [
    "Budget flexible",
    "Effet du volume"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Budget flexible",
   "aliases": [
    "budget ajusté",
    "budget au volume réel"
   ],
   "definition": "Budget recalculé au volume réellement atteint en conservant les hypothèses initiales de prix et de coûts.",
   "unit": "€ sur la même période, au volume réel.",
   "example": "À 5 500 sacs, le budget marketing devient 45 000 + 5 500 × 4 = 67 000 €.",
   "limit": "Le périmètre et les conditions du coût fixe doivent rester comparables.",
   "lesson": "flexible",
   "related": [
    "Budget statique",
    "Écart de dépense"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Réalisé",
   "aliases": [
    "réelle",
    "coûts réels",
    "coût réel",
    "réalisation"
   ],
   "definition": "Montant ou volume effectivement observé à la clôture.",
   "unit": "€ ou unités selon la ligne.",
   "example": "La dépense marketing réellement constatée est de 69 000 €.",
   "limit": "Un montant constaté signale un effet mais ne révèle pas à lui seul sa cause.",
   "lesson": "flexible",
   "related": [
    "Écart de dépense",
    "Budget flexible"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Écart de dépense",
   "aliases": [
    "écart flexible",
    "écart sur budget flexible",
    "écart de coût"
   ],
   "definition": "Différence entre le coût réel et le coût flexible au même volume.",
   "unit": "€ avec un signe, puis favorable ou défavorable.",
   "example": "69 000 − 67 000 = +2 000 € de coût, défavorables au résultat.",
   "limit": "Pour une ligne de recettes, une hausse est favorable au résultat. Indiquez toujours la nature de la ligne.",
   "lesson": "flexible",
   "related": [
    "Réalisé",
    "Effet du volume"
   ],
   "slides": "122–126, 138–140"
  },
  {
   "term": "Effet du volume",
   "aliases": [
    "effet de volume",
    "effet d’activité"
   ],
   "definition": "Part de l’écart expliquée par le passage du volume prévu au volume réel en gardant les règles budgétées.",
   "unit": "€ sur la période.",
   "example": "Pour 500 ventes de plus, le coût marketing budgété augmente de 500 × 4 = 2 000 €.",
   "limit": "La hausse de coût liée à une activité plus forte ne prouve pas une dérive de prix ou une surconsommation.",
   "lesson": "flexible",
   "related": [
    "Budget statique",
    "Budget flexible"
   ],
   "slides": "122–126, 138–140"
  }
 ],
 "questions": [
  {
   "id": "p-enca-t1",
   "group": "practice",
   "lesson": "encaissements",
   "case": "Tissage Alma",
   "doc": {
    "caption": "Tissage Alma · Échéancier T1 simulé",
    "headers": [
     "Origine des factures",
     "Ventes",
     "Part encaissée au T1"
    ],
    "rows": [
     [
      "T4 précédent",
      "160 000 €",
      "25 %"
     ],
     [
      "T1 courant",
      "200 000 €",
      "75 %"
     ]
    ]
   },
   "prompt": "Quel montant total les clients doivent-ils verser au T1 ?",
   "source": "Adaptation simulée des diapositives 111–114.",
   "hints": [
    "Identifiez les deux générations de factures encaissées au T1.",
    "Appliquez le taux de chaque ligne à sa propre base, puis additionnez les euros."
   ],
   "solution": "160 000 × 0,25 + 200 000 × 0,75 = 40 000 + 150 000 = 190 000 € attendus au T1 si les clients respectent les délais.",
   "micro": {
    "prompt": "90 000 € de ventes du mois sont payés à 60 % immédiatement. Des créances antérieures de 8 000 € arrivent à échéance et sont réglées. Combien entre en banque ?",
    "type": "number",
    "answer": 62000,
    "unit": "€",
    "precision": 0,
    "solution": "90 000 × 0,60 + 8 000 = 62 000 €.",
    "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
    "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
   },
   "points": 1,
   "type": "number",
   "answer": 190000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "pick": [
    0,
    2
   ],
   "pickPrompt": "Sélectionnez la fraction des ventes du T4 encaissée au T1.",
   "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
   "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
  },
  {
   "id": "p-reste-t2",
   "group": "practice",
   "lesson": "encaissements",
   "case": "Tissage Alma",
   "doc": {
    "caption": "Tissage Alma · Échéancier T1 simulé",
    "headers": [
     "Origine des factures",
     "Ventes",
     "Part encaissée au T1"
    ],
    "rows": [
     [
      "T4 précédent",
      "160 000 €",
      "25 %"
     ],
     [
      "T1 courant",
      "200 000 €",
      "75 %"
     ]
    ]
   },
   "prompt": "Quel montant des seules ventes du T1 reste à encaisser au T2, si toutes les factures se règlent en deux trimestres ?",
   "source": "Adaptation simulée des diapositives 111–114.",
   "hints": [
    "Isolez les ventes émises au cours du T1.",
    "Le pourcentage reporté est le complément à 100 % du pourcentage réglé au T1."
   ],
   "solution": "200 000 × (1 − 0,75) = 50 000 € de créances issues de T1 à recevoir au T2. Ce montant suppose le respect du délai convenu.",
   "micro": {
    "prompt": "Un cabinet facture 48 000 € en juin et en reçoit 80 % en juin. Combien reste-t-il à recevoir en juillet ?",
    "type": "number",
    "answer": 9600,
    "unit": "€",
    "precision": 0,
    "solution": "48 000 × 0,20 = 9 600 €.",
    "formula": "Créances restant à encaisser = Ventes de la période × Part non réglée pendant la période.",
    "reading": "Le montant restant est reçu à l’échéance prévue si le client respecte son délai."
   },
   "points": 1,
   "type": "number",
   "answer": 50000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Créances restant à encaisser = Ventes de la période × Part non réglée pendant la période.",
   "reading": "Le montant restant est reçu à l’échéance prévue si le client respecte son délai."
  },
  {
   "id": "p-solde-avant",
   "group": "practice",
   "lesson": "tresorerie",
   "case": "Quai Nord",
   "doc": {
    "caption": "Quai Nord · Financement simulé du mois",
    "headers": [
     "Rubrique",
     "Montant ou condition"
    ],
    "rows": [
     [
      "Trésorerie d’ouverture",
      "12 000 €"
     ],
     [
      "Encaissements clients",
      "59 500 €"
     ],
     [
      "Paiements d’exploitation",
      "54 000 €"
     ],
     [
      "Équipement payé",
      "8 500 €"
     ],
     [
      "Minimum de fin de mois",
      "15 000 €"
     ],
     [
      "Emprunt immédiat disponible",
      "Franchise de capital ce mois, sans frais ni intérêts ce mois"
     ]
    ]
   },
   "prompt": "Quel solde de fin de mois obtient-on avant tout financement ?",
   "source": "Adaptation simulée des diapositives 112–117.",
   "hints": [
    "Commencez par l’argent disponible après les règlements clients.",
    "Retranchez les paiements d’exploitation et le règlement de l’équipement. Gardez le minimum pour la comparaison suivante."
   ],
   "solution": "12 000 + 59 500 − 54 000 − 8 500 = 9 000 €. Ce solde prévisionnel reste positif et se situe sous le minimum de 15 000 €.",
   "micro": {
    "prompt": "L’ouverture est de 4 000 €, les encaissements de 22 000 € et les paiements de 28 000 €. Quel solde signé obtient-on avant financement ?",
    "type": "number",
    "answer": -2000,
    "unit": "€",
    "precision": 0,
    "solution": "4 000 + 22 000 − 28 000 = −2 000 €.",
    "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
    "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
   },
   "points": 1,
   "type": "number",
   "answer": 9000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "pick": [
    3,
    1
   ],
   "pickPrompt": "Sélectionnez le paiement d’investissement à inclure.",
   "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
   "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
  },
  {
   "id": "p-emprunt",
   "group": "practice",
   "lesson": "tresorerie",
   "case": "Quai Nord",
   "doc": {
    "caption": "Quai Nord · Financement simulé du mois",
    "headers": [
     "Rubrique",
     "Montant ou condition"
    ],
    "rows": [
     [
      "Trésorerie d’ouverture",
      "12 000 €"
     ],
     [
      "Encaissements clients",
      "59 500 €"
     ],
     [
      "Paiements d’exploitation",
      "54 000 €"
     ],
     [
      "Équipement payé",
      "8 500 €"
     ],
     [
      "Minimum de fin de mois",
      "15 000 €"
     ],
     [
      "Emprunt immédiat disponible",
      "Franchise de capital ce mois, sans frais ni intérêts ce mois"
     ]
    ]
   },
   "prompt": "Quel emprunt minimal faut-il mobiliser pour respecter le plancher du mois ?",
   "source": "Adaptation simulée des diapositives 112–117.",
   "hints": [
    "Un solde positif peut rester sous le minimum.",
    "Comparez le minimum au solde résultant des flux d’exploitation et d’investissement. Le contrat exonère ici de paiement pendant le mois."
   ],
   "solution": "Le solde avant financement vaut 9 000 €. L’emprunt minimal est 15 000 − 9 000 = 6 000 €. Après versement, la banque atteint 15 000 €, sous les conditions du contrat.",
   "micro": {
    "prompt": "Le solde avant financement est de 25 000 € et le minimum souhaité est exactement 25 000 €. Quel capital faut-il emprunter ?",
    "type": "number",
    "answer": 0,
    "unit": "€",
    "precision": 0,
    "solution": "Le minimum est atteint : maximum entre 0 et (25 000 − 25 000) = 0 € à emprunter.",
    "formula": "Emprunt minimal = Maximum entre zéro et (Minimum de clôture − Solde avant financement).",
    "reading": "Si la trésorerie disponible atteint déjà le minimum demandé, l’emprunt nécessaire est nul."
   },
   "points": 1,
   "type": "number",
   "answer": 6000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Emprunt minimal = Maximum entre zéro et (Minimum de clôture − Solde avant financement).",
   "reading": "Si la trésorerie disponible atteint déjà le minimum demandé, l’emprunt nécessaire est nul."
  },
  {
   "id": "p-marge-rive",
   "group": "practice",
   "lesson": "resultat",
   "case": "Rive Agile",
   "doc": {
    "caption": "Rive Agile · Compte annuel simulé",
    "headers": [
     "Budget annuel",
     "Montant ou volume"
    ],
    "rows": [
     [
      "Interventions vendues",
      "1 200"
     ],
     [
      "Prix par intervention",
      "240 €"
     ],
     [
      "Coûts variables par intervention",
      "150 €"
     ],
     [
      "Coûts fixes annuels",
      "84 000 €"
     ]
    ]
   },
   "prompt": "Quelle marge sur coûts variables annuelle le budget prévoit-il ?",
   "source": "Adaptation simulée des diapositives 118–121.",
   "hints": [
    "Cherchez le prix et le coût associés à une seule intervention.",
    "Multipliez la différence de ces deux montants par le nombre d’interventions de l’année."
   ],
   "solution": "1 200 × (240 − 150) = 108 000 € de marge annuelle. Elle couvre les coûts fixes puis alimente le résultat.",
   "micro": {
    "prompt": "Un studio vend 600 séances à 70 € avec 40 € de coût variable par séance. Quelle marge totale prévoit-il ?",
    "type": "number",
    "answer": 18000,
    "unit": "€",
    "precision": 0,
    "solution": "600 × (70 − 40) = 18 000 € pour la période.",
    "formula": "Marge totale sur coût variable = Somme, pour chaque produit, des quantités vendues × (Prix de vente − Coût variable unitaire).",
    "reading": "Cette marge finance d’abord les coûts fixes."
   },
   "points": 1,
   "type": "number",
   "answer": 108000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez le coût variable d’une intervention.",
   "formula": "Marge sur coûts variables = Volume vendu × (Prix unitaire − Coût variable unitaire).",
   "reading": "Cette marge finance d’abord les coûts fixes."
  },
  {
   "id": "p-resultat-rive",
   "group": "practice",
   "lesson": "resultat",
   "case": "Rive Agile",
   "doc": {
    "caption": "Rive Agile · Compte annuel simulé",
    "headers": [
     "Budget annuel",
     "Montant ou volume"
    ],
    "rows": [
     [
      "Interventions vendues",
      "1 200"
     ],
     [
      "Prix par intervention",
      "240 €"
     ],
     [
      "Coûts variables par intervention",
      "150 €"
     ],
     [
      "Coûts fixes annuels",
      "84 000 €"
     ]
    ]
   },
   "prompt": "Quel résultat d’exploitation annuel reste-t-il après les charges fixes ?",
   "source": "Adaptation simulée des diapositives 118–121.",
   "hints": [
    "Retrouvez d’abord la contribution totale des interventions.",
    "Soustrayez les charges fixes une seule fois au montant (240 − 150) × 1 200."
   ],
   "solution": "Le chiffre d’affaires vaut 1 200 × 240 = 288 000 €. Les coûts variables s’élèvent à 1 200 × 150 = 180 000 €. Le résultat annuel attendu est 288 000 − 180 000 − 84 000 = 24 000 € de bénéfice.",
   "micro": {
    "prompt": "Les ventes prévues valent 72 000 €, les coûts variables 40 000 € et les coûts fixes 35 000 €. Quel résultat signé attendez-vous ?",
    "type": "number",
    "answer": -3000,
    "unit": "€",
    "precision": 0,
    "solution": "72 000 − 40 000 − 35 000 = −3 000 €, soit une perte.",
    "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
    "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
   },
   "points": 1,
   "type": "number",
   "answer": 24000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
   "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
  },
  {
   "id": "p-rap-resultat",
   "group": "practice",
   "lesson": "rapprochement",
   "case": "Atelier Pin",
   "doc": {
    "caption": "Atelier Pin · Rapprochement d’avril simulé",
    "headers": [
     "Opération",
     "Montant du mois",
     "Paiement du mois"
    ],
    "rows": [
     [
      "Ventes de services",
      "30 000 €",
      "24 000 € encaissés"
     ],
     [
      "Charges courantes",
      "18 000 €",
      "18 000 € payés"
     ],
     [
      "Dotation aux amortissements",
      "1 000 €",
      "Sans paiement"
     ],
     [
      "Investissement immobilisé",
      "7 500 €",
      "7 500 € payés"
     ],
     [
      "Emprunt reçu",
      "3 000 €",
      "3 000 € reçus"
     ]
    ]
   },
   "prompt": "Quel résultat d’exploitation l’activité d’avril dégage-t-elle ?",
   "source": "Adaptation simulée des diapositives 111–121 et 136–137.",
   "hints": [
    "Partez des ventes réalisées et des charges du mois.",
    "Incluez la dotation. L’équipement est immobilisé et le capital reçu est un financement."
   ],
   "solution": "30 000 − 18 000 − 1 000 = 11 000 € de bénéfice en avril. Les 6 000 € de ventes restant à encaisser sont déjà comprises dans les ventes. L’investissement immobilisé (7 500 €) et l’emprunt reçu (3 000 €) modifient le bilan et la trésorerie, mais n’entrent pas dans le compte de résultat.",
   "micro": {
    "prompt": "Une activité réalise 15 000 € de ventes, 9 000 € de charges courantes et 500 € d’amortissement. Quel résultat d’exploitation obtient-elle ?",
    "type": "number",
    "answer": 5500,
    "unit": "€",
    "precision": 0,
    "solution": "15 000 − 9 000 − 500 = 5 500 €.",
    "formula": "Résultat = Chiffre d’affaires de la période − Charges de la période, amortissements compris.",
    "reading": "Une vente réalisée contribue au résultat même si son règlement arrive plus tard."
   },
   "points": 1,
   "type": "number",
   "answer": 11000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "pick": [
    2,
    1
   ],
   "pickPrompt": "Sélectionnez la charge d’avril enregistrée sans paiement.",
   "formula": "Résultat = Chiffre d’affaires de la période − Charges de la période, amortissements compris.",
   "reading": "Une vente réalisée contribue au résultat même si son règlement arrive plus tard."
  },
  {
   "id": "p-rap-variation",
   "group": "practice",
   "lesson": "rapprochement",
   "case": "Atelier Pin",
   "doc": {
    "caption": "Atelier Pin · Rapprochement d’avril simulé",
    "headers": [
     "Opération",
     "Montant du mois",
     "Paiement du mois"
    ],
    "rows": [
     [
      "Ventes de services",
      "30 000 €",
      "24 000 € encaissés"
     ],
     [
      "Charges courantes",
      "18 000 €",
      "18 000 € payés"
     ],
     [
      "Dotation aux amortissements",
      "1 000 €",
      "Sans paiement"
     ],
     [
      "Investissement immobilisé",
      "7 500 €",
      "7 500 € payés"
     ],
     [
      "Emprunt reçu",
      "3 000 €",
      "3 000 € reçus"
     ]
    ]
   },
   "prompt": "Quelle est la variation signée de trésorerie sur avril ?",
   "source": "Adaptation simulée des diapositives 111–121 et 136–137.",
   "hints": [
    "Suivez uniquement les flux de la colonne Paiement du mois.",
    "Additionnez encaissements clients et capital reçu, puis retranchez charges réglées et investissement payé."
   ],
   "solution": "24 000 + 3 000 − 18 000 − 7 500 = +1 500 €. Par le résultat : 11 000 + 1 000 − 6 000 − 7 500 + 3 000 = 1 500 €. Il s’agit d’une variation, le solde d’ouverture n’est pas fourni.",
   "micro": {
    "prompt": "Des clients versent 8 000 €, les fournisseurs reçoivent 5 000 € et l’atelier règle 4 000 € pour une machine. Quel est le mouvement net signé ?",
    "type": "number",
    "answer": -1000,
    "unit": "€",
    "precision": 0,
    "solution": "8 000 − 5 000 − 4 000 = −1 000 €.",
    "formula": "Variation de trésorerie = Total des entrées en banque − Total des sorties en banque.",
    "reading": "Le solde initial sert à trouver le solde de clôture ; il n’intervient pas dans la variation elle-même."
   },
   "points": 1,
   "type": "number",
   "answer": 1500,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Variation de trésorerie = Total des entrées en banque − Total des sorties en banque.",
   "reading": "Le solde initial sert à trouver le solde de clôture ; il n’intervient pas dans la variation elle-même."
  },
  {
   "id": "p-flex-calcul",
   "group": "practice",
   "lesson": "flexible",
   "case": "Service Phare",
   "doc": {
    "caption": "Service Phare · Coûts du trimestre simulés",
    "headers": [
     "Donnée",
     "Prévision",
     "Réel"
    ],
    "rows": [
     [
      "Dossiers traités",
      "4 000",
      "4 500"
     ],
     [
      "Coût variable budgété par dossier",
      "8 €",
      "Taux prévu conservé pour le flexible"
     ],
     [
      "Coût fixe budgété",
      "30 000 €",
      "Fixe prévu conservé pour le flexible"
     ],
     [
      "Coût engagé",
      "À construire",
      "67 500 €"
     ]
    ]
   },
   "prompt": "Quel budget de coûts aurait-on prévu pour le volume réellement traité ?",
   "source": "Adaptation du cas chiffré des diapositives 125–126.",
   "hints": [
    "Lisez le volume dans la colonne Réel.",
    "Multipliez ce volume par le coût variable prévu puis ajoutez le fixe de la période."
   ],
   "solution": "30 000 + 4 500 × 8 = 66 000 € pour 4 500 dossiers. Le flexible conserve les taux du budget initial.",
   "micro": {
    "prompt": "Un service a traité 1 600 demandes. Il avait prévu 5 €/demande et 8 000 € fixes. Quel est son budget flexible ?",
    "type": "number",
    "answer": 16000,
    "unit": "€",
    "precision": 0,
    "solution": "1 600 × 5 + 8 000 = 16 000 €.",
    "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
    "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
   },
   "points": 1,
   "type": "number",
   "answer": 66000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "pick": [
    0,
    2
   ],
   "pickPrompt": "Sélectionnez le volume à utiliser pour construire le flexible.",
   "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
   "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
  },
  {
   "id": "p-flex-ecart",
   "group": "practice",
   "lesson": "flexible",
   "case": "Service Phare",
   "doc": {
    "caption": "Service Phare · Coûts du trimestre simulés",
    "headers": [
     "Donnée",
     "Prévision",
     "Réel"
    ],
    "rows": [
     [
      "Dossiers traités",
      "4 000",
      "4 500"
     ],
     [
      "Coût variable budgété par dossier",
      "8 €",
      "Taux prévu conservé pour le flexible"
     ],
     [
      "Coût fixe budgété",
      "30 000 €",
      "Fixe prévu conservé pour le flexible"
     ],
     [
      "Coût engagé",
      "À construire",
      "67 500 €"
     ]
    ]
   },
   "prompt": "Calculez l’écart signé de dépense selon la convention coût réel moins coût flexible.",
   "source": "Adaptation du cas chiffré des diapositives 125–126.",
   "hints": [
    "Comparez deux montants construits au volume réellement traité.",
    "Soustrayez (30 000 + 4 500 × 8) aux 67 500 € constatés."
   ],
   "solution": "67 500 − 66 000 = +1 500 € de coût, défavorables au résultat. Le volume étant tenu identique, la dépense au-delà du flexible doit être expliquée à l’aide de pièces.",
   "micro": {
    "prompt": "Une équipe dépense 24 700 € au volume réel, pour un flexible de 25 500 €. Quel est son écart de coût signé, réel moins flexible ?",
    "type": "number",
    "answer": -800,
    "unit": "€",
    "precision": 0,
    "solution": "24 700 − 25 500 = −800 € : une économie favorable au résultat.",
    "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
    "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
   },
   "points": 1,
   "type": "number",
   "answer": 1500,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
   "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
  },
  {
   "id": "t-tim-enc",
   "group": "transfer",
   "lesson": "encaissements",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Dossier du T1 simulé",
    "headers": [
     "Poste",
     "Donnée financière"
    ],
    "rows": [
     [
      "Ventes T4 et ventes T1",
      "180 000 € puis 150 000 €"
     ],
     [
      "Paiement clients",
      "80 % au trimestre de vente, 20 % au suivant"
     ],
     [
      "Solde d’ouverture et minimum",
      "30 000 € et 40 000 €"
     ],
     [
      "Paiements matières et main-d’œuvre",
      "33 000 € et 21 600 €"
     ],
     [
      "Paiements RH fixes et marketing",
      "18 000 € et 21 250 €"
     ],
     [
      "Frais généraux de T1",
      "26 944 €, dont 5 000 € de dotation aux amortissements"
     ]
    ]
   },
   "prompt": "Combien Timberline doit-elle recevoir de ses clients pendant le T1 ?",
   "source": "Reprise de Timberline Sports, diapositives 136–137.",
   "hints": [
    "Distinguez le trimestre de la facture du trimestre du règlement.",
    "Appliquez 80 % aux ventes du T1 et 20 % aux ventes du T4 précédent."
   ],
   "solution": "150 000 × 0,80 + 180 000 × 0,20 = 156 000 € encaissés au T1 si les paiements suivent l’échéancier. Les décaissements, le solde initial et les amortissements du tableau serviront au budget de trésorerie (Leçon 2), pas au calcul des encaissements clients.",
   "micro": {
    "prompt": "Les ventes passent de 20 000 € le mois passé à 30 000 € ce mois. La règle stable est 90 % immédiatement et 10 % le mois suivant. Quel montant total est encaissé ce mois ?",
    "type": "number",
    "answer": 29000,
    "unit": "€",
    "precision": 0,
    "solution": "30 000 × 0,90 + 20 000 × 0,10 = 29 000 €.",
    "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
    "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
   },
   "points": 1,
   "type": "number",
   "answer": 156000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
   "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
  },
  {
   "id": "t-tim-solde",
   "group": "transfer",
   "lesson": "tresorerie",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Dossier du T1 simulé",
    "headers": [
     "Poste",
     "Donnée financière"
    ],
    "rows": [
     [
      "Ventes T4 et ventes T1",
      "180 000 € puis 150 000 €"
     ],
     [
      "Paiement clients",
      "80 % au trimestre de vente, 20 % au suivant"
     ],
     [
      "Solde d’ouverture et minimum",
      "30 000 € et 40 000 €"
     ],
     [
      "Paiements matières et main-d’œuvre",
      "33 000 € et 21 600 €"
     ],
     [
      "Paiements RH fixes et marketing",
      "18 000 € et 21 250 €"
     ],
     [
      "Frais généraux de T1",
      "26 944 €, dont 5 000 € de dotation aux amortissements"
     ]
    ]
   },
   "prompt": "Reconstituez la trésorerie de fin du T1 avant financement.",
   "source": "Reprise de Timberline Sports, diapositives 136–137.",
   "hints": [
    "Traitez séparément les frais généraux décaissés et la dotation comptable.",
    "Retirez les 5 000 € de dotation une seule fois du total des frais généraux. Additionnez les paiements puis rapprochez-les de l’ouverture et des encaissements."
   ],
   "solution": "Frais généraux payés : 26 944 − 5 000 = 21 944 €. Paiements : 33 000 + 21 600 + 18 000 + 21 250 + 21 944 = 115 794 €. Solde : 30 000 + 156 000 − 115 794 = 70 206 €. Le minimum de 40 000 € est respecté. Point clé : les 5 000 € d’amortissements sont retirés des frais généraux car une dotation ne sort jamais de banque.",
   "micro": {
    "prompt": "La trésorerie initiale est de 3 000 € et les encaissements de 12 000 €. Les seules charges sont de 9 000 € dont 2 000 € d’amortissement, le solde de ces charges étant payé. Quel solde final obtient-on ?",
    "type": "number",
    "answer": 8000,
    "unit": "€",
    "precision": 0,
    "solution": "Les paiements valent 9 000 − 2 000 = 7 000 €. La clôture est 3 000 + 12 000 − 7 000 = 8 000 €.",
    "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
    "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
   },
   "points": 1,
   "type": "number",
   "answer": 70206,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
   "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
  },
  {
   "id": "t-tim-marge",
   "group": "transfer",
   "lesson": "tresorerie",
   "case": "Timberline Sports",
   "doc": {
    "caption": "Timberline Sports · Dossier du T1 simulé",
    "headers": [
     "Poste",
     "Donnée financière"
    ],
    "rows": [
     [
      "Ventes T4 et ventes T1",
      "180 000 € puis 150 000 €"
     ],
     [
      "Paiement clients",
      "80 % au trimestre de vente, 20 % au suivant"
     ],
     [
      "Solde d’ouverture et minimum",
      "30 000 € et 40 000 €"
     ],
     [
      "Paiements matières et main-d’œuvre",
      "33 000 € et 21 600 €"
     ],
     [
      "Paiements RH fixes et marketing",
      "18 000 € et 21 250 €"
     ],
     [
      "Frais généraux de T1",
      "26 944 €, dont 5 000 € de dotation aux amortissements"
     ]
    ]
   },
   "prompt": "Quel montant reste disponible au-dessus du minimum, à la clôture du T1 ?",
   "source": "Reprise de Timberline Sports, diapositives 136–137.",
   "hints": [
    "Retrouvez le solde de clôture à partir des entrées et paiements du trimestre.",
    "Déduisez le minimum de la trésorerie de clôture. La dotation est déjà exclue des décaissements."
   ],
   "solution": "70 206 − 40 000 = 30 206 € de marge au-dessus du minimum de fin de T1. L’emprunt minimal est donc nul. Ce calcul ne décrit pas le point bas en cours de trimestre.",
   "micro": {
    "prompt": "La trésorerie finale est de 18 350 € et le minimum recherché de 15 000 €. Quelle marge reste disponible au-dessus de ce minimum ?",
    "type": "number",
    "answer": 3350,
    "unit": "€",
    "precision": 0,
    "solution": "18 350 − 15 000 = 3 350 €.",
    "formula": "Excédent au-dessus du minimum = Solde de clôture − Minimum de trésorerie exigé.",
    "reading": "Ce montant mesure le disponible au-delà de la réserve de clôture."
   },
   "points": 1,
   "type": "number",
   "answer": 30206,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Excédent au-dessus du minimum = Solde de clôture − Minimum de trésorerie exigé.",
   "reading": "Ce montant mesure le disponible au-delà de la réserve de clôture."
  },
  {
   "id": "t-riv-res",
   "group": "transfer",
   "lesson": "resultat",
   "case": "Riverside Apparel",
   "doc": {
    "caption": "Riverside Apparel · Dossier de l’année simulé",
    "headers": [
     "Donnée",
     "Référence annuelle",
     "Constat annuel"
    ],
    "rows": [
     [
      "T-shirts vendus",
      "50 000",
      "55 000"
     ],
     [
      "Prix budgété par t-shirt",
      "18 €",
      "Sans objet pour le budget de coûts"
     ],
     [
      "Coût variable budgété par t-shirt",
      "9 €",
      "Taux prévu conservé pour le flexible"
     ],
     [
      "Coûts fixes budgétés",
      "280 000 €",
      "Fixe prévu conservé pour le flexible"
     ],
     [
      "Coûts totaux engagés",
      "À construire",
      "780 000 €"
     ]
    ]
   },
   "prompt": "Calculez le résultat d’exploitation du budget initial de Riverside.",
   "source": "Reprise de Riverside Apparel, diapositives 138–139.",
   "hints": [
    "Utilisez le volume prévu dans la colonne Référence annuelle.",
    "Calculez les ventes, déduisez le coût variable des t-shirts prévus puis le fixe annuel."
   ],
   "solution": "Utilisez le volume du budget initial — 50 000 t-shirts — et laissez le volume réel pour le budget flexible de la Leçon 5. 50 000 × 18 = 900 000 € de ventes ; 50 000 × 9 = 450 000 € de charges variables. La marge de 450 000 € moins 280 000 € fixes donne 170 000 € de résultat prévu.",
   "micro": {
    "prompt": "Une activité prévoit 3 000 ventes à 16 €, avec 6 € variables par unité et 22 000 € fixes. Quel résultat d’exploitation en découle ?",
    "type": "number",
    "answer": 8000,
    "unit": "€",
    "precision": 0,
    "solution": "3 000 × (16 − 6) − 22 000 = 8 000 €.",
    "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
    "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
   },
   "points": 1,
   "type": "number",
   "answer": 170000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
   "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
  },
  {
   "id": "t-riv-flex",
   "group": "transfer",
   "lesson": "flexible",
   "case": "Riverside Apparel",
   "doc": {
    "caption": "Riverside Apparel · Dossier de l’année simulé",
    "headers": [
     "Donnée",
     "Référence annuelle",
     "Constat annuel"
    ],
    "rows": [
     [
      "T-shirts vendus",
      "50 000",
      "55 000"
     ],
     [
      "Prix budgété par t-shirt",
      "18 €",
      "Sans objet pour le budget de coûts"
     ],
     [
      "Coût variable budgété par t-shirt",
      "9 €",
      "Taux prévu conservé pour le flexible"
     ],
     [
      "Coûts fixes budgétés",
      "280 000 €",
      "Fixe prévu conservé pour le flexible"
     ],
     [
      "Coûts totaux engagés",
      "À construire",
      "780 000 €"
     ]
    ]
   },
   "prompt": "Quel est le budget flexible des coûts totaux au volume réellement vendu ?",
   "source": "Reprise de Riverside Apparel, diapositives 138–139.",
   "hints": [
    "La dépense constatée servira à l’étape de comparaison.",
    "Conservez le fixe annuel de 280 000 € et multipliez le taux prévu de 9 € par les unités effectivement vendues."
   ],
   "solution": "280 000 + 55 000 × 9 = 775 000 € de coûts au volume réel, selon les conditions initiales.",
   "micro": {
    "prompt": "Une gamme a vendu 4 200 produits. Son coût variable prévu est de 6 € par produit et son coût fixe de 14 000 €. Quel budget flexible obtient-on ?",
    "type": "number",
    "answer": 39200,
    "unit": "€",
    "precision": 0,
    "solution": "4 200 × 6 + 14 000 = 39 200 €.",
    "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
    "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
   },
   "points": 1,
   "type": "number",
   "answer": 775000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
   "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
  },
  {
   "id": "t-riv-pont",
   "group": "transfer",
   "lesson": "flexible",
   "case": "Riverside Apparel",
   "doc": {
    "caption": "Riverside Apparel · Dossier de l’année simulé",
    "headers": [
     "Donnée",
     "Référence annuelle",
     "Constat annuel"
    ],
    "rows": [
     [
      "T-shirts vendus",
      "50 000",
      "55 000"
     ],
     [
      "Prix budgété par t-shirt",
      "18 €",
      "Sans objet pour le budget de coûts"
     ],
     [
      "Coût variable budgété par t-shirt",
      "9 €",
      "Taux prévu conservé pour le flexible"
     ],
     [
      "Coûts fixes budgétés",
      "280 000 €",
      "Fixe prévu conservé pour le flexible"
     ],
     [
      "Coûts totaux engagés",
      "À construire",
      "780 000 €"
     ]
    ]
   },
   "prompt": "Quel montant signé du dépassement de coûts reste à expliquer après neutralisation du volume ?",
   "source": "Reprise de Riverside Apparel, diapositives 138–139.",
   "hints": [
    "L’effet du volume est déjà intégré au flexible.",
    "Soustrayez au réel la somme du fixe prévu et des coûts variables budgétés pour 55 000 unités."
   ],
   "solution": "780 000 − (280 000 + 55 000 × 9) = +5 000 € défavorables. Le dépassement total contre le statique est 780 000 − 730 000 = 50 000 €. Le volume en explique 45 000 € et la dépense 5 000 €. Le prix de vente (18 €) n’intervient pas ici car l’analyse porte uniquement sur le budget flexible des coûts.",
   "micro": {
    "prompt": "Un budget statique de coûts de 10 000 € passe à 11 500 € au volume réel. La dépense réelle vaut 11 100 €. Quel écart de dépense signé reste à expliquer ?",
    "type": "number",
    "answer": -400,
    "unit": "€",
    "precision": 0,
    "solution": "11 100 − 11 500 = −400 €, économie au volume réel.",
    "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
    "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
   },
   "points": 1,
   "type": "number",
   "answer": 5000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
   "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
  },
  {
   "id": "q-claire-enc",
   "group": "quiz",
   "lesson": "encaissements",
   "case": "Maison Claire",
   "doc": {
    "caption": "Maison Claire · Dossier du mois simulé",
    "headers": [
     "Rubrique",
     "Donnée"
    ],
    "rows": [
     [
      "Ventes du mois",
      "120 000 €"
     ],
     [
      "Encaissement des ventes du mois",
      "65 %"
     ],
     [
      "Créances d’ouverture recouvrées ce mois",
      "22 000 €"
     ],
     [
      "Coûts variables du mois",
      "54 000 €"
     ],
     [
      "Coûts fixes du mois",
      "36 000 €, dont 6 000 € d’amortissements"
     ],
     [
      "Achats d’immobilisations payés",
      "18 000 €"
     ],
     [
      "Trésorerie initiale",
      "9 000 €"
     ],
     [
      "Volume prévu et réel",
      "2 000 unités prévues, 2 200 réelles"
     ],
     [
      "Coût variable standard de référence",
      "27 €/unité"
     ],
     [
      "Coût total constaté au réel",
      "97 000 €"
     ]
    ]
   },
   "prompt": "Quel est le montant des encaissements clients prévus ce mois ?",
   "source": "Vérification simulée. Adaptation des diapositives 111–126.",
   "hints": [
    "Une partie des encaissements vient de clients facturés avant ce mois.",
    "Appliquez 65 % aux ventes du mois, puis ajoutez 22 000 € de créances d’ouverture recouvrées."
   ],
   "solution": "120 000 × 0,65 + 22 000 = 100 000 € d’encaissements. Les créances d’ouverture sont déjà données pour leur montant recouvré.",
   "micro": {
    "prompt": "Vos ventes sont de 72 000 €, payées à 50 % immédiatement. Des créances antérieures de 15 000 € sont encaissées. Quel total entre en banque ?",
    "type": "number",
    "answer": 51000,
    "unit": "€",
    "precision": 0,
    "solution": "72 000 × 0,50 + 15 000 = 51 000 €.",
    "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
    "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
   },
   "points": 1,
   "type": "number",
   "answer": 100000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
   "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
  },
  {
   "id": "q-claire-paie",
   "group": "quiz",
   "lesson": "rapprochement",
   "case": "Maison Claire",
   "doc": {
    "caption": "Maison Claire · Dossier du mois simulé",
    "headers": [
     "Rubrique",
     "Donnée"
    ],
    "rows": [
     [
      "Ventes du mois",
      "120 000 €"
     ],
     [
      "Encaissement des ventes du mois",
      "65 %"
     ],
     [
      "Créances d’ouverture recouvrées ce mois",
      "22 000 €"
     ],
     [
      "Coûts variables du mois",
      "54 000 €"
     ],
     [
      "Coûts fixes du mois",
      "36 000 €, dont 6 000 € d’amortissements"
     ],
     [
      "Achats d’immobilisations payés",
      "18 000 €"
     ],
     [
      "Trésorerie initiale",
      "9 000 €"
     ],
     [
      "Volume prévu et réel",
      "2 000 unités prévues, 2 200 réelles"
     ],
     [
      "Coût variable standard de référence",
      "27 €/unité"
     ],
     [
      "Coût total constaté au réel",
      "97 000 €"
     ]
    ]
   },
   "prompt": "Sélectionnez les deux opérations qui provoquent une entrée ou une sortie en banque pendant le mois décrit.",
   "source": "Vérification simulée. Adaptation des diapositives 111–126.",
   "hints": [
    "Cherchez une opération déjà réglée.",
    "Une créance encore ouverte et la dotation du mois ont des incidences comptables différentes d’un paiement."
   ],
   "solution": "Les 22 000 € de créances réellement encaissées entrent en banque et l’investissement réglé de 18 000 € en sort. La dotation est une charge calculée, et les créances de clôture attendent encore leur règlement.",
   "micro": {
    "prompt": "Un équipement de 20 000 € est réglé à 60 % ce mois, le reste le mois suivant. Quel décaissement d’investissement comptabiliser ce mois ?",
    "type": "number",
    "answer": 12000,
    "unit": "€",
    "precision": 0,
    "solution": "20 000 × 0,60 = 12 000 € payés ce mois.",
    "formula": "Paiements de la période = Montant concerné × Part réglée pendant la période.",
    "reading": "Le montant payé dépend du calendrier de règlement."
   },
   "points": 1,
   "type": "multiple",
   "answer": [
    1,
    3
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "options": [
    "La dotation aux amortissements du mois",
    "Le règlement des créances d’ouverture annoncé pour ce mois",
    "La fraction des ventes du mois encore impayée à la clôture",
    "L’investissement réglé pendant le mois"
   ],
   "explanations": [
    "La dotation constate l’utilisation du bien et ne déclenche pas de paiement.",
    "Les 22 000 € recouvrés constituent une entrée effective.",
    "La vente à crédit subsiste en créance à la clôture.",
    "L’achat immobilisé réglé consomme 18 000 € de trésorerie."
   ]
  },
  {
   "id": "q-claire-resultat",
   "group": "quiz",
   "lesson": "resultat",
   "case": "Maison Claire",
   "doc": {
    "caption": "Maison Claire · Dossier du mois simulé",
    "headers": [
     "Rubrique",
     "Donnée"
    ],
    "rows": [
     [
      "Ventes du mois",
      "120 000 €"
     ],
     [
      "Encaissement des ventes du mois",
      "65 %"
     ],
     [
      "Créances d’ouverture recouvrées ce mois",
      "22 000 €"
     ],
     [
      "Coûts variables du mois",
      "54 000 €"
     ],
     [
      "Coûts fixes du mois",
      "36 000 €, dont 6 000 € d’amortissements"
     ],
     [
      "Achats d’immobilisations payés",
      "18 000 €"
     ],
     [
      "Trésorerie initiale",
      "9 000 €"
     ],
     [
      "Volume prévu et réel",
      "2 000 unités prévues, 2 200 réelles"
     ],
     [
      "Coût variable standard de référence",
      "27 €/unité"
     ],
     [
      "Coût total constaté au réel",
      "97 000 €"
     ]
    ]
   },
   "prompt": "Quel résultat d’exploitation est prévu sur la base des ventes et coûts initiaux ?",
   "source": "Vérification simulée. Adaptation des diapositives 111–126.",
   "hints": [
    "La prévision de résultat accueille les charges du mois, y compris les amortissements.",
    "Partez des ventes de 120 000 € et retranchez les coûts variables et fixes déjà totalisés."
   ],
   "solution": "120 000 − 54 000 − 36 000 = 30 000 €. La dotation est déjà dans les coûts fixes. Le règlement d’investissement de 18 000 € relève du budget de trésorerie.",
   "micro": {
    "prompt": "Une activité prévoit 95 000 € de ventes, 48 000 € de charges variables et 33 000 € de charges fixes incluant ses amortissements. Quel est son résultat ?",
    "type": "number",
    "answer": 14000,
    "unit": "€",
    "precision": 0,
    "solution": "95 000 − 48 000 − 33 000 = 14 000 €.",
    "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
    "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
   },
   "points": 1,
   "type": "number",
   "answer": 30000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
   "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
  },
  {
   "id": "q-claire-flex",
   "group": "quiz",
   "lesson": "flexible",
   "case": "Maison Claire",
   "doc": {
    "caption": "Maison Claire · Dossier du mois simulé",
    "headers": [
     "Rubrique",
     "Donnée"
    ],
    "rows": [
     [
      "Ventes du mois",
      "120 000 €"
     ],
     [
      "Encaissement des ventes du mois",
      "65 %"
     ],
     [
      "Créances d’ouverture recouvrées ce mois",
      "22 000 €"
     ],
     [
      "Coûts variables du mois",
      "54 000 €"
     ],
     [
      "Coûts fixes du mois",
      "36 000 €, dont 6 000 € d’amortissements"
     ],
     [
      "Achats d’immobilisations payés",
      "18 000 €"
     ],
     [
      "Trésorerie initiale",
      "9 000 €"
     ],
     [
      "Volume prévu et réel",
      "2 000 unités prévues, 2 200 réelles"
     ],
     [
      "Coût variable standard de référence",
      "27 €/unité"
     ],
     [
      "Coût total constaté au réel",
      "97 000 €"
     ]
    ]
   },
   "prompt": "Au volume réel, quelle conclusion explique correctement les coûts constatés ?",
   "source": "Vérification simulée. Adaptation des diapositives 111–126.",
   "hints": [
    "Choisissez le même volume pour comparer la dépense constatée à sa référence.",
    "Recalculez la référence avec 2 200 unités et le taux prévu de 27 €, puis comparez-la à 97 000 €."
   ],
   "solution": "Le flexible vaut 36 000 + 27 × 2 200 = 95 400 €. Le coût réel dépasse cette référence de 97 000 − 95 400 = 1 600 €, défavorables. Une enquête doit établir la cause.",
   "micro": {
    "prompt": "Une équipe avait un flexible de 42 000 € et dépense 42 650 €. Quel est l’écart de coût signé, réel moins flexible ?",
    "type": "number",
    "answer": 650,
    "unit": "€",
    "precision": 0,
    "solution": "42 650 − 42 000 = +650 € de coût supplémentaire.",
    "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
    "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
   },
   "points": 1,
   "type": "single",
   "answer": [
    2
   ],
   "unit": "",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "options": [
    "Coût réel − Budget initial → 97 000 − (36 000 + 2 000 × 27) = +7 000 €, défavorable",
    "Budget initial − Budget flexible → 90 000 − 95 400 = −5 400 €, économie apparente",
    "Coût réel − Budget flexible → 97 000 − (36 000 + 2 200 × 27) = +1 600 €, défavorable",
    "Budget flexible − Coût réel → 95 400 − 97 000 = −1 600 €, favorable selon ce signe"
   ],
   "explanations": [
    "97 000 − 90 000 = 7 000 € compare au budget statique initial.",
    "27 × (2 200 − 2 000) = 5 400 € représente la hausse attendue liée au volume.",
    "97 000 − 95 400 = +1 600 € de coûts au-delà de la référence ajustée.",
    "Le montant est correct mais un dépassement de coût pèse défavorablement sur le résultat."
   ],
   "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
   "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
  },
  {
   "id": "q-claire-min",
   "group": "quiz",
   "lesson": "tresorerie",
   "case": "Maison Claire",
   "doc": {
    "caption": "Maison Claire · Dossier du mois simulé",
    "headers": [
     "Rubrique",
     "Donnée"
    ],
    "rows": [
     [
      "Ventes du mois",
      "120 000 €"
     ],
     [
      "Encaissement des ventes du mois",
      "65 %"
     ],
     [
      "Créances d’ouverture recouvrées ce mois",
      "22 000 €"
     ],
     [
      "Coûts variables du mois",
      "54 000 €"
     ],
     [
      "Coûts fixes du mois",
      "36 000 €, dont 6 000 € d’amortissements"
     ],
     [
      "Achats d’immobilisations payés",
      "18 000 €"
     ],
     [
      "Trésorerie initiale",
      "9 000 €"
     ],
     [
      "Volume prévu et réel",
      "2 000 unités prévues, 2 200 réelles"
     ],
     [
      "Coût variable standard de référence",
      "27 €/unité"
     ],
     [
      "Coût total constaté au réel",
      "97 000 €"
     ]
    ]
   },
   "prompt": "Supposez toutes les charges du mois payées hors amortissements, sans autre flux. Quel solde final de trésorerie obtenez-vous ?",
   "source": "Vérification simulée. Adaptation des diapositives 111–126.",
   "hints": [
    "Ajoutez les encaissements clients à l’ouverture.",
    "Les coûts fixes payés valent 36 000 − 6 000. Retranchez les coûts variables réglés et l’investissement."
   ],
   "solution": "9 000 + 100 000 − 54 000 − (36 000 − 6 000) − 18 000 = 7 000 €. Le résultat prévu reste nettement supérieur à cette trésorerie finale (vous le chiffrerez en Leçon 3). Le calendrier d’encaissement et l’investissement expliquent l’écart entre les deux états.",
   "micro": {
    "prompt": "Ouverture 8 000 €, encaissements 34 000 €, décaissements d’exploitation 29 000 €, investissement payé 4 500 €. Quel est le solde final ?",
    "type": "number",
    "answer": 8500,
    "unit": "€",
    "precision": 0,
    "solution": "8 000 + 34 000 − 29 000 − 4 500 = 8 500 €.",
    "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
    "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
   },
   "points": 1,
   "type": "number",
   "answer": 7000,
   "unit": "€",
   "bareme": "1 point pour une réussite, attribué une seule fois.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Solde de clôture avant financement = Solde initial + Encaissements − Décaissements.",
   "reading": "Ce montant est le disponible en banque à la fin de la période, avant tout emprunt nouveau."
  },
  {
   "id": "d-delta-enc",
   "group": "dst",
   "lesson": "encaissements",
   "case": "Studio Delta",
   "doc": {
    "caption": "Studio Delta · Dossier mensuel simulé pour le devoir",
    "headers": [
     "Donnée",
     "Prévision du mois",
     "Complément / À la clôture"
    ],
    "rows": [
     [
      "Prestations vendues",
      "500 à 120 € par prestation",
      "550 prestations réalisées"
     ],
     [
      "Coût variable prévu par prestation",
      "60 €",
      "Conserver le taux prévu pour le flexible"
     ],
     [
      "Coûts fixes du mois",
      "18 000 € dont 2 000 € d’amortissements",
      "Conserver le fixe prévu pour le flexible"
     ],
     [
      "Paiements clients",
      "75 % des ventes prévues payées dans le mois",
      "Créances antérieures encaissées prévues : 10 000 €"
     ],
     [
      "Prévision de trésorerie",
      "Ouverture 5 000 €, minimum 12 000 €",
      "Décaissements prévus : 50 000 € au total"
     ],
     [
      "Coûts totaux réellement constatés",
      "Sans objet",
      "50 000 €"
     ]
    ]
   },
   "prompt": "Quel encaissement clients prévoit-on pour le mois sur la base des ventes initiales ?",
   "source": "Devoir simulé Studio Delta. Adaptation des diapositives 111–126 et 136–140.",
   "hints": [
    "Retrouvez le chiffre d’affaires prévu en multipliant le volume prévu par le prix.",
    "Prenez 75 % des ventes prévues, puis ajoutez les créances antérieures dont le règlement est prévu."
   ],
   "solution": "500 × 120 × 0,75 + 10 000 = 55 000 € prévus en banque. Le reste des factures du mois sera encaissé ultérieurement.",
   "micro": {
    "prompt": "Prévision de 350 prestations à 100 €, paiement de 80 % ce mois et règlement de créances antérieures de 4 500 €. Quel encaissement total est prévu ?",
    "type": "number",
    "answer": 32500,
    "unit": "€",
    "precision": 0,
    "solution": "350 × 100 × 0,80 + 4 500 = 32 500 €.",
    "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
    "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
   },
   "points": 4,
   "type": "number",
   "answer": 55000,
   "unit": "€",
   "bareme": "4 points pour une réponse exacte, 0 sinon.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Encaissements clients = Ventes de la période × Part payée pendant la période + Créances antérieures réglées.",
   "reading": "Il s’agit des sommes reçues en banque. Les ventes encore dues seront encaissées ultérieurement."
  },
  {
   "id": "d-delta-emprunt",
   "group": "dst",
   "lesson": "tresorerie",
   "case": "Studio Delta",
   "doc": {
    "caption": "Studio Delta · Dossier mensuel simulé pour le devoir",
    "headers": [
     "Donnée",
     "Prévision du mois",
     "Complément / À la clôture"
    ],
    "rows": [
     [
      "Prestations vendues",
      "500 à 120 € par prestation",
      "550 prestations réalisées"
     ],
     [
      "Coût variable prévu par prestation",
      "60 €",
      "Conserver le taux prévu pour le flexible"
     ],
     [
      "Coûts fixes du mois",
      "18 000 € dont 2 000 € d’amortissements",
      "Conserver le fixe prévu pour le flexible"
     ],
     [
      "Paiements clients",
      "75 % des ventes prévues payées dans le mois",
      "Créances antérieures encaissées prévues : 10 000 €"
     ],
     [
      "Prévision de trésorerie",
      "Ouverture 5 000 €, minimum 12 000 €",
      "Décaissements prévus : 50 000 € au total"
     ],
     [
      "Coûts totaux réellement constatés",
      "Sans objet",
      "50 000 €"
     ]
    ]
   },
   "prompt": "Quel emprunt minimal faut-il prévoir pour atteindre le minimum en fin de mois, sans frais ni remboursement sur le mois ?",
   "source": "Devoir simulé Studio Delta. Adaptation des diapositives 111–126 et 136–140.",
   "hints": [
    "N’utilisez que la prévision de trésorerie et les encaissements prévus.",
    "Le solde avant financement combine ouverture, encaissements et décaissements. Comparez-le à 12 000 €."
   ],
   "solution": "L’encaissement prévu vaut 55 000 €. Solde avant financement : 5 000 + 55 000 − 50 000 = 10 000 €. Il faut emprunter 12 000 − 10 000 = 2 000 € pour respecter le minimum. Les 50 000 € de décaissements prévus intègrent déjà l’exclusion des 2 000 € d’amortissements : ne les soustrayez pas une seconde fois.",
   "micro": {
    "prompt": "Solde d’ouverture 4 000 €, entrées 20 000 €, sorties 26 000 €. Quel emprunt permet d’atteindre un minimum de 3 000 € ?",
    "type": "number",
    "answer": 5000,
    "unit": "€",
    "precision": 0,
    "solution": "Avant financement, le solde vaut −2 000 €. Il faut 3 000 − (−2 000) = 5 000 €.",
    "formula": "Emprunt minimal = Maximum entre zéro et (Minimum de clôture − Solde avant financement).",
    "reading": "Si la trésorerie disponible atteint déjà le minimum demandé, l’emprunt nécessaire est nul."
   },
   "points": 4,
   "type": "number",
   "answer": 2000,
   "unit": "€",
   "bareme": "4 points pour une réponse exacte, 0 sinon.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Emprunt minimal = Maximum entre zéro et (Minimum de clôture − Solde avant financement).",
   "reading": "Si la trésorerie disponible atteint déjà le minimum demandé, l’emprunt nécessaire est nul."
  },
  {
   "id": "d-delta-resultat",
   "group": "dst",
   "lesson": "resultat",
   "case": "Studio Delta",
   "doc": {
    "caption": "Studio Delta · Dossier mensuel simulé pour le devoir",
    "headers": [
     "Donnée",
     "Prévision du mois",
     "Complément / À la clôture"
    ],
    "rows": [
     [
      "Prestations vendues",
      "500 à 120 € par prestation",
      "550 prestations réalisées"
     ],
     [
      "Coût variable prévu par prestation",
      "60 €",
      "Conserver le taux prévu pour le flexible"
     ],
     [
      "Coûts fixes du mois",
      "18 000 € dont 2 000 € d’amortissements",
      "Conserver le fixe prévu pour le flexible"
     ],
     [
      "Paiements clients",
      "75 % des ventes prévues payées dans le mois",
      "Créances antérieures encaissées prévues : 10 000 €"
     ],
     [
      "Prévision de trésorerie",
      "Ouverture 5 000 €, minimum 12 000 €",
      "Décaissements prévus : 50 000 € au total"
     ],
     [
      "Coûts totaux réellement constatés",
      "Sans objet",
      "50 000 €"
     ]
    ]
   },
   "prompt": "Quel résultat d’exploitation mensuel le budget statique prévoit-il ?",
   "source": "Devoir simulé Studio Delta. Adaptation des diapositives 111–126 et 136–140.",
   "hints": [
    "Pour le résultat initial, gardez les 500 prestations prévues.",
    "Multipliez le volume prévu par la marge unitaire, puis retranchez les 18 000 € fixes y compris amortissements."
   ],
   "solution": "Utilisez le volume du budget initial — 500 prestations — et laissez le volume réel pour le budget flexible de la Leçon 5. 500 × (120 − 60) − 18 000 = 12 000 € de bénéfice prévisionnel. La dotation est incluse dans les 18 000 €, et le financement bancaire ne constitue pas un produit.",
   "micro": {
    "prompt": "Un studio prévoit 450 prestations à 90 €, 50 € de coût variable par prestation et 13 000 € fixes. Quel est son résultat prévu ?",
    "type": "number",
    "answer": 5000,
    "unit": "€",
    "precision": 0,
    "solution": "450 × (90 − 50) − 13 000 = 5 000 €.",
    "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
    "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
   },
   "points": 4,
   "type": "number",
   "answer": 12000,
   "unit": "€",
   "bareme": "4 points pour une réponse exacte, 0 sinon.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Résultat = Chiffre d’affaires − Coûts variables − Coûts fixes.",
   "reading": "Un résultat positif est un bénéfice. Un résultat négatif indique une perte sur la période."
  },
  {
   "id": "d-delta-flex",
   "group": "dst",
   "lesson": "flexible",
   "case": "Studio Delta",
   "doc": {
    "caption": "Studio Delta · Dossier mensuel simulé pour le devoir",
    "headers": [
     "Donnée",
     "Prévision du mois",
     "Complément / À la clôture"
    ],
    "rows": [
     [
      "Prestations vendues",
      "500 à 120 € par prestation",
      "550 prestations réalisées"
     ],
     [
      "Coût variable prévu par prestation",
      "60 €",
      "Conserver le taux prévu pour le flexible"
     ],
     [
      "Coûts fixes du mois",
      "18 000 € dont 2 000 € d’amortissements",
      "Conserver le fixe prévu pour le flexible"
     ],
     [
      "Paiements clients",
      "75 % des ventes prévues payées dans le mois",
      "Créances antérieures encaissées prévues : 10 000 €"
     ],
     [
      "Prévision de trésorerie",
      "Ouverture 5 000 €, minimum 12 000 €",
      "Décaissements prévus : 50 000 € au total"
     ],
     [
      "Coûts totaux réellement constatés",
      "Sans objet",
      "50 000 €"
     ]
    ]
   },
   "prompt": "Quel budget flexible de coûts permet de juger les dépenses au volume atteint ?",
   "source": "Devoir simulé Studio Delta. Adaptation des diapositives 111–126 et 136–140.",
   "hints": [
    "Retenez le volume de la colonne À la clôture.",
    "Gardez le taux de 60 € et le montant fixe de 18 000 € dans la colonne Prévision."
   ],
   "solution": "550 × 60 + 18 000 = 51 000 € de coût de référence. Le montant de 50 000 € observé est le coût réel et sert ensuite à mesurer l’écart.",
   "micro": {
    "prompt": "Une activité atteint 640 ventes. Coût budgété de 25 € par vente et 9 000 € fixes. Quel est le budget flexible des coûts ?",
    "type": "number",
    "answer": 25000,
    "unit": "€",
    "precision": 0,
    "solution": "640 × 25 + 9 000 = 25 000 €.",
    "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
    "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
   },
   "points": 4,
   "type": "number",
   "answer": 51000,
   "unit": "€",
   "bareme": "4 points pour une réponse exacte, 0 sinon.",
   "precision": 0,
   "format": "Réponse à l’euro près.",
   "formula": "Budget flexible = Coûts fixes prévus + Volume réellement atteint × Coût variable unitaire prévu.",
   "reading": "Cette référence adapte seulement la part variable au volume réellement traité."
  },
  {
   "id": "d-delta-enquete",
   "group": "dst",
   "lesson": "flexible",
   "case": "Studio Delta",
   "doc": {
    "caption": "Studio Delta · Dossier mensuel simulé pour le devoir",
    "headers": [
     "Donnée",
     "Prévision du mois",
     "Complément / À la clôture"
    ],
    "rows": [
     [
      "Prestations vendues",
      "500 à 120 € par prestation",
      "550 prestations réalisées"
     ],
     [
      "Coût variable prévu par prestation",
      "60 €",
      "Conserver le taux prévu pour le flexible"
     ],
     [
      "Coûts fixes du mois",
      "18 000 € dont 2 000 € d’amortissements",
      "Conserver le fixe prévu pour le flexible"
     ],
     [
      "Paiements clients",
      "75 % des ventes prévues payées dans le mois",
      "Créances antérieures encaissées prévues : 10 000 €"
     ],
     [
      "Prévision de trésorerie",
      "Ouverture 5 000 €, minimum 12 000 €",
      "Décaissements prévus : 50 000 € au total"
     ],
     [
      "Coûts totaux réellement constatés",
      "Sans objet",
      "50 000 €"
     ]
    ]
   },
   "prompt": "Sélectionnez les deux conclusions justifiées sur les dépenses du mois.",
   "source": "Devoir simulé Studio Delta. Adaptation des diapositives 111–126 et 136–140.",
   "hints": [
    "Reconstituez d’abord les trois colonnes statique, flexible et réel.",
    "Comparez successivement réel au flexible et flexible au statique. La nature du poste est un coût."
   ],
   "solution": "Statique : 18 000 + 500 × 60 = 48 000 €. Flexible : 51 000 €. Réel : 50 000 €. Le coût réel dépasse le statique de 2 000 €, dont +3 000 € de volume et −1 000 € de dépense. La cause de l’économie doit être vérifiée.",
   "micro": {
    "prompt": "Un service a budgété 52 000 €, son flexible vaut 55 000 € et il dépense 54 100 €. Quel écart de dépense signé obtient-on au volume réel ?",
    "type": "number",
    "answer": -900,
    "unit": "€",
    "precision": 0,
    "solution": "54 100 − 55 000 = −900 € de coût, favorables.",
    "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
    "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
   },
   "points": 4,
   "type": "multiple",
   "answer": [
    0,
    2
   ],
   "unit": "",
   "bareme": "4 points pour une réponse exacte, 0 sinon.",
   "options": [
    "Coût réel − Budget flexible → 50 000 − 51 000 = −1 000 € : économie au volume atteint.",
    "Coût réel − Budget statique → 50 000 − 48 000 = +2 000 € : cela prouverait une mauvaise maîtrise des dépenses.",
    "Variation de volume × Coût variable standard → (550 − 500) × 60 = +3 000 € de budget liés au volume.",
    "Coût réel − Budget flexible → 50 000 − 51 000 = −1 000 € : cette économie prouverait des tarifs négociés plus bas."
   ],
   "explanations": [
    "50 000 − 51 000 = −1 000 €, économie au volume réel.",
    "Le statique se fonde sur 500 prestations, alors que le service en a réalisé 550.",
    "(550 − 500) × 60 = 3 000 € d’effet volume sur le coût prévu.",
    "Les chiffres signalent une économie. Les contrats et les consommations permettraient d’en rechercher la cause. Isoler si cette économie de 1 000 € vient d’un tarif inférieur ou d’une meilleure efficience relève de la décomposition des écarts du Module 4."
   ],
   "formula": "Écart de dépense = Coût réel − Coût flexible au volume réellement atteint.",
   "reading": "Un écart positif correspond à un surcoût. Un écart négatif est une économie par rapport à la référence."
  }
 ]
};
