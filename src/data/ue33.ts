import { Subject } from '../types/revision';

export const UE33_SUBJECTS: Subject[] = [
  {
    code: 'GI 331',
    shortTitle: 'Droit et Aspects Juridiques des TIC',
    title: 'Droit et Aspects Juridiques des TIC',
    ueId: 'ue33',
    description:
      'Cadre juridique camerounais des communications électroniques : lois 2010/012 et 2010/013 (mod. 2015), régimes juridiques, ART/ANTIC et protection du consommateur.',
    estimatedMinutes: 20,
    keyPoints: [
      'Source constitutionnelle : liberté d’expression et de communication.',
      'Lois clés au Cameroun : Loi 2010/012 (cybersécurité & cybercriminalité) et Loi 2010/013 (communications électroniques, modifiée en 2015).',
      '3 régimes juridiques : Concession, Autorisation, Déclaration préalable (et homologation des équipements).',
      'Saisine directe des juges : non en principe civil/commercial (conciliation ART/ANTIC d’abord) ; oui en matière pénale.',
    ],
    sections: [
      {
        id: 'gi331-cadre-tic',
        title: 'Sources, principes directeurs & régimes juridiques (SN & RAT)',
        session: 'LES DEUX',
        kind: 'cours',
        summary: 'Synthèse structurée pour répondre efficacement aux questions ouvertes à 2–4 points.',
        blocks: [
          {
            type: 'bullets',
            title: 'Définition & principes directeurs',
            items: [
              'Télécommunications : toute transmission, émission ou réception de signes, signaux, écrits, images ou sons par fil, radioélectricité, optique ou systèmes électromagnétiques.',
              'Liberté constitutionnelle : liberté d’expression et de communication (préambule de la Constitution camerounaise).',
              'Principes directeurs : neutralité technologique des réseaux, accès universel, libre concurrence et égalité de traitement des usagers et opérateurs.',
              'Deux sources législatives (21 décembre 2010) : Loi n° 2010/012 (cybersécurité / cybercriminalité) et Loi n° 2010/013 (communications électroniques, modifiée en 2015).',
            ],
          },
          {
            type: 'table',
            title: 'Les 3 régimes juridiques au Cameroun',
            headers: ['Régime', 'Champ d’application', 'Exemple'],
            rows: [
              ['Concession', 'Réseaux et services ouverts au public d’intérêt national.', 'Opérateurs télécoms nationaux.'],
              ['Autorisation', 'Réseaux indépendants ou services à valeur ajoutée.', 'Fournisseurs d’accès, services spécialisés.'],
              ['Déclaration préalable / Homologation', 'Activités soumises à notification + conformité matérielle.', 'Terminaux et équipements radioélectriques.'],
            ],
          },
          {
            type: 'callout',
            title: 'Protection du consommateur & saisine judiciaire',
            content:
              'Le consommateur bénéficie de l’obligation d’information tarifaire transparente, du droit de rétractation en ligne, de la protection contre les clauses abusives et de la sécurisation des données personnelles. En cas de litige commercial, la conciliation devant l’ART/ANTIC précède le juge — sauf en matière pénale (cybercriminalité, vol de données, diffamation), où la saisine directe du Procureur est possible.',
          },
        ],
      },
    ],
  },
  {
    code: 'GI 332',
    shortTitle: 'Comptabilité et Méthodes de Gestion',
    title: 'Comptabilité et Méthodes de Gestion',
    ueId: 'ue33',
    description:
      'SYSCOHADA, analyse Emploi/Ressource, bilan d’ouverture et bilan de fin d’exercice, double vérification de la situation nette et 30 QCM de rattrapage.',
    estimatedMinutes: 35,
    hasLab: 'ohada-balance',
    keyPoints: [
      'Équation fondamentale du bilan : ACTIF (Emplois) = PASSIF (Ressources de financement).',
      'Dans toute opération, Emploi = utilisation des fonds ; Ressource = origine du financement (principe de la partie double).',
      'Situation Nette (SN) = Actif Total − Dettes = Capitaux propres (Capital + Réserves + Résultat).',
      'Un bilan d’ouverture (création) ne comporte aucun résultat (0 FCFA) car aucune exploitation n’a commencé.',
    ],
    sections: [
      {
        id: 'gi332-bm-emplois',
        title: 'Entreprise BM : écritures en Emploi / Ressource (SN Ex1)',
        session: 'SN',
        kind: 'exercice',
        summary: 'Les 11 opérations comptables enregistrées avec la logique d’équilibre.',
        blocks: [
          {
            type: 'table',
            title: 'Journal simplifié Emploi / Ressource (FCFA)',
            headers: ['Date', 'Opération', 'Emploi (Débit)', 'Ressource (Crédit)', 'Montant'],
            rows: [
              ['01/01/23', 'Achat marchandises à crédit (KAKA)', 'Achats de marchandises', 'Fournisseur KAKA', '270 000'],
              ['02/01/23', 'Achat fournitures bureau par chèque', 'Fournitures de bureau', 'Banque', '60 000'],
              ['03/01/23', 'Vente marchandises en espèces', 'Caisse', 'Ventes de marchandises', '1 000 000'],
              ['04/01/23', 'Achat matières premières par chèque', 'Matières premières', 'Banque', '350 000'],
              ['06/01/23', 'Paiement fournisseur par caisse', 'Fournisseur', 'Caisse', '150 000'],
              ['07/01/23', 'Retrait banque vers CCP', 'CCP', 'Banque', '250 000'],
              ['09/01/23', 'Facture téléphone en espèces', 'Services extérieurs / Tél.', 'Caisse', '90 000'],
              ['10/01/23', 'Vente marchandises par chèque', 'Banque', 'Ventes de marchandises', '1 500 000'],
              ['11/01/23', 'Achat matériel transport par chèque', 'Matériel de transport', 'Banque', '500 000'],
              ['12/01/23', 'Alimentation caisse depuis banque', 'Caisse', 'Banque', '150 000'],
              ['15/01/23', 'Règlement client par virement', 'Banque', 'Client', '600 000'],
            ],
          },
        ],
      },
      {
        id: 'gi332-bilans-abc',
        title: 'Bilans ABC : création & situation nette (SN Ex2 & Ex3)',
        session: 'SN',
        kind: 'cas-pratique',
        summary: 'Masses du bilan OHADA vérifiées au franc près dans le Labo.',
        blocks: [
          {
            type: 'table',
            title: 'Exercice 2 — Bilan d’ouverture au 01/01/07 (Résultat = 0)',
            headers: ['Masse du bilan', 'Composition', 'Total (FCFA)'],
            rows: [
              ['Actif Immobilisé', 'Prospection 1,2M + Clientèle 2M + Terrains 6M + Bâtiments 7,6M + Transport 5,6M + Titres part. 1,4M + Prêts 0,35M', '24 150 000'],
              ['Actif Circulant', 'Marchandises 3,5M + Produits finis 5,6M + Titres placement 1,2M', '10 300 000'],
              ['Trésorerie Actif', 'Banque 3M + CCP 0,265M + Caisse 0,87M', '4 135 000'],
              ['TOTAL ACTIF', 'Somme des 3 masses d’actif', '38 585 000'],
              ['Dettes + Réserves', 'Emprunt 3,5M + Fournisseurs 2,8M + État 1,7M + Org. sociaux 0,2M + Réserves 0,75M', '8 950 000'],
              ['Capital social', 'Total Actif − (Dettes + Réserves)', '29 635 000'],
            ],
          },
          {
            type: 'formula',
            title: 'Exercice 3 — Double vérification de la Situation Nette',
            content:
              'Actif = 8 500 000 + 1 450 000 + 2 300 000 + 730 000 + 165 000 = 13 145 000 FCFA\nPassif hors résultat = 6 800 000 + 4 200 000 + 500 000 = 11 500 000 FCFA\nRésultat net = +1 645 000 FCFA (Bénéfice)\n• Méthode 1 (Actif Net) : 13 145 000 − (4 200 000 + 500 000) = 8 445 000 FCFA\n• Méthode 2 (Capitaux Propres) : 6 800 000 + 1 645 000 = 8 445 000 FCFA ✓',
          },
        ],
      },
    ],
  },
  {
    code: 'GI 333',
    shortTitle: 'E-Commerce',
    title: 'E-Commerce',
    ueId: 'ue33',
    description:
      'Formes de commerce électronique (B2C, B2B, C2C, C2B, G2C), différence e-commerce vs e-business, étapes amont/aval, hébergement, cPanel et WHMCS.',
    estimatedMinutes: 15,
    keyPoints: [
      'E-commerce = transactions d’achat/vente en ligne. E-business = digitalisation globale de l’entreprise (CRM, stocks, RH, achats).',
      'Formes : B2C, B2B, C2C, C2B, G2C / G2B.',
      'cPanel administre le serveur web via interface graphique ; WHMCS automatise facturation, clients et support des hébergeurs.',
      '4 types d’hébergement : Mutualisé, VPS, Dédié et Cloud.',
    ],
    sections: [
      {
        id: 'gi333-synthese',
        title: 'Tout le cours E-Commerce (SN & RAT identiques)',
        session: 'LES DEUX',
        kind: 'cours',
        summary: 'Les 7 questions récurrentes aux examens synthétisées clairement.',
        blocks: [
          {
            type: 'table',
            title: 'Définitions clés & acronymes',
            headers: ['Terme', 'Explication précise'],
            rows: [
              ['Internet', 'Réseau informatique mondial interconnecté reposant sur le protocole IP.'],
              ['E-Commerce', 'Transactions commerciales (achat / vente) réalisées à distance via des réseaux électroniques.'],
              ['E-Business', 'Ensemble plus large incluant l’e-commerce + gestion interne numérisée (stocks, RH, CRM, fournisseurs).'],
              ['B2C / B2B / C2C / C2B / G2C', 'Business-to-Consumer, Business-to-Business, Consumer-to-Consumer, Consumer-to-Business, Government-to-Citizen.'],
              ['cPanel', 'Panneau de contrôle graphique Linux simplifiant la gestion d’hébergement (fichiers, domaines, bases MySQL, emails, SSL).'],
              ['WHMCS', 'Web Host Manager Complete Solution : logiciel de gestion clients, facturation et support automatisé pour hébergeurs.'],
            ],
          },
          {
            type: 'table',
            title: 'Comparatif des 4 types d’hébergement web',
            headers: ['Type', 'Ressources', 'Avantage clé', 'Cas d’usage'],
            rows: [
              ['Mutualisé', 'Partagées entre plusieurs sites', 'Prix bas, maintenance déléguée', 'Sites vitrines, petits blogs'],
              ['VPS', 'Serveur virtuel isolé', 'Bon compromis coût / contrôle root', 'E-commerce en croissance, API'],
              ['Dédié', 'Machine physique exclusive', 'Puissance et sécurité maximales', 'Trafic fort, données sensibles'],
              ['Cloud', 'Cluster élastique réparti', 'Haute disponibilité et scalabilité', 'Applications critiques / SaaS'],
            ],
          },
          {
            type: 'bullets',
            title: 'Étapes de la vente : Amont vs Aval',
            items: [
              'En amont (avant la vente) : étude de marché, prospection, référencement/SEO, présentation catalogue, ajout au panier et paiement sécurisé.',
              'En aval (après la vente) : préparation commande, logistique/expédition, livraison, service après-vente (SAV), retours et fidélisation.',
            ],
          },
        ],
      },
    ],
  },
];
