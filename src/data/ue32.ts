import { Subject } from '../types/revision';

export const UE32_SUBJECTS: Subject[] = [
  {
    code: 'GI 321',
    shortTitle: 'Maths Discrètes',
    title: 'Mathématiques Discrètes',
    ueId: 'ue32',
    description:
      'Théorie des ensembles, diagrammes de Venn, principe d’inclusion-exclusion (erreur corrigée du PDF), multigraphes et poignées de main K₁₀.',
    estimatedMinutes: 25,
    hasLab: 'venn-graph',
    keyPoints: [
      'Un ensemble est une collection d’objets bien définis selon un critère objectif (pas subjectif comme « honnête » ou « efficace »).',
      'Inclusion-Exclusion (3 ensembles) : |A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|.',
      'Correction SN Q5 : sur 120 élèves (pairs, ÷5, ÷7), |A∪B∪C| = 79 donc 41 n’en choisissent aucune (le corrigé PDF donnait 45 par erreur).',
      'Poignées de main entre n personnes = taille (nombre d’arêtes) du graphe complet Kn = n(n − 1) / 2. Pour n = 10 → 45.',
    ],
    sections: [
      {
        id: 'gi321-correction-q5',
        title: 'Inclusion-Exclusion : démonstration corrigée (SN Q5 & Q6)',
        session: 'SN',
        kind: 'exercice',
        summary: 'Vérification complète de la question des 120 élèves et de celle des langues.',
        blocks: [
          {
            type: 'correction',
            title: 'Erreur détectée dans le corrigé PDF officiel (SN GI 321 Q5)',
            content:
              'Le corrigé officiel donnait 120 − 75 = 45 en omettant les intersections exactes. Le vrai calcul donne |A ∪ B ∪ C| = 60 + 24 + 17 − 12 − 8 − 3 + 1 = 79, soit 120 − 79 = 41 élèves sans aucune des 3 matières.',
          },
          {
            type: 'formula',
            title: 'Détail exact étape par étape (N = 120)',
            content:
              '|P| = ⌊120/2⌋ = 60   |C| = ⌊120/5⌋ = 24   |M| = ⌊120/7⌋ = 17\n|P ∩ C| = ⌊120/10⌋ = 12   |P ∩ M| = ⌊120/14⌋ = 8   |C ∩ M| = ⌊120/35⌋ = 3\n|P ∩ C ∩ M| = ⌊120/70⌋ = 1\n|P ∪ C ∪ M| = (60 + 24 + 17) − (12 + 8 + 3) + 1 = 101 − 23 + 1 = 79\nAucune matière = 120 − 79 = 41 élèves.',
          },
          {
            type: 'diagram',
            title: 'Diagramme de Venn SN Q3 — Indian, Chinese, Italian, Mexican',
            diagramId: 'venn-languages',
          },
        ],
      },
      {
        id: 'gi321-graphes',
        title: 'Graphes, multigraphes et poignées de main (SN Q7–Q10)',
        session: 'SN',
        kind: 'cours',
        summary: 'Identifier un multigraphe non simple et compter les arêtes d’un graphe complet.',
        blocks: [
          {
            type: 'diagram',
            title: 'Multigraphe non simple (arêtes parallèles e₄/e₅ + boucles e₆/e₇)',
            diagramId: 'multigraph-gi321',
          },
          {
            type: 'bullets',
            title: 'Vocabulaire indispensable',
            items: [
              'Graphe simple : ni boucle, ni arête multiple entre deux mêmes sommets.',
              'Multigraphe non simple : contient à la fois des arêtes parallèles (e₄, e₅ entre v₁ et v₄) ET des boucles (e₆ sur v₄, e₇ sur v₂).',
              'Ordre d’un graphe : nombre de sommets |V|. Taille d’un graphe : nombre d’arêtes |E|.',
              'Poignées de main (10 personnes) : taille du graphe complet K₁₀ = 10 × 9 / 2 = 45.',
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'GI 322',
    shortTitle: 'Méthodes Numériques',
    title: 'Méthodes Numériques',
    ueId: 'ue32',
    description:
      'IEEE 754 simple précision, Dichotomie (tableau corrigé exact), Newton-Raphson, Point fixe, Lagrange, différences divisées et quadrature.',
    estimatedMinutes: 35,
    hasLab: 'dichotomy-ieee',
    keyPoints: [
      'IEEE 754 simple précision (32 bits) : 1 bit signe + 8 bits exposant biaisé (+127) + 23 bits mantisse (bit 1 implicite).',
      'Dichotomie : cn = (an + bn) / 2 (et non 2an + bn). Repose sur le Théorème des Valeurs Intermédiaires (TVI).',
      'Convergence du point fixe : |g′(x)| < 1 au voisinage de la racine.',
      'Polynôme d’interpolation passant par N points distincts : degré au plus N − 1.',
    ],
    sections: [
      {
        id: 'gi322-dichotomie',
        title: 'Dichotomie exacte sur f(x) = x³ − 4x + 1 (RAT Ex1)',
        session: 'RAT',
        kind: 'exercice',
        summary: 'Tableau recalculé sans faute sur [0, 1] — testez-le dans le Labo.',
        blocks: [
          {
            type: 'correction',
            title: 'Deux erreurs corrigées dans le PDF RAT GI 322',
            content:
              'Le corrigé officiel affichait la formule erronée « cn = 2an + bn » (au lieu de (an + bn)/2) et donnait f(0,3125) = −0,2233. La valeur exacte est f(0,3125) = −0,219482. Notez aussi que f(0) = 1 > 0, f(1) = −2 < 0 et f(2) = 1 > 0 : il existe donc DEUX racines dans [0, 2] (α₁ ≈ 0,2541 et α₂ ≈ 1,8608).',
          },
          {
            type: 'table',
            title: 'Itérations exactes sur [0, 1]',
            headers: ['n', 'aₙ', 'bₙ', 'cₙ = (aₙ+bₙ)/2', 'f(cₙ)', 'Signe'],
            rows: [
              ['0', '0,0000', '1,0000', '0,5000', '−0,875000', 'Négatif (< 0)'],
              ['1', '0,0000', '0,5000', '0,2500', '+0,015625', 'Positif (> 0)'],
              ['2', '0,2500', '0,5000', '0,3750', '−0,447266', 'Négatif (< 0)'],
              ['3', '0,2500', '0,3750', '0,3125', '−0,219482', 'Négatif (< 0)'],
            ],
          },
          {
            type: 'text',
            content:
              'Après l’itération n = 3, le changement de signe se situe dans l’intervalle [0,2500 ; 0,3125]. La vraie racine α₁ ≈ 0,25410 est bien encadrée (amplitude 0,0625).',
          },
        ],
      },
      {
        id: 'gi322-ieee-newton',
        title: 'IEEE 754, Newton-Raphson & Interpolation (SN)',
        session: 'SN',
        kind: 'cours',
        summary: 'Conversions binaires vérifiées et formules exactes.',
        blocks: [
          {
            type: 'formula',
            title: 'Conversion de 85,125 en IEEE 754 simple précision',
            content:
              '85 = 64 + 16 + 4 + 1 = (1010101)₂   |   0,125 = 1/8 = (0,001)₂\n85,125 = 1010101,001₂ = 1,010101001₂ × 2⁶\n• Signe : 0 (positif)\n• Exposant biaisé : 6 + 127 = 133 = (10000101)₂\n• Mantisse (23 bits) : 01010100100000000000000\nRésultat : 0 10000101 01010100100000000000000 (choix B)',
          },
          {
            type: 'correction',
            title: 'Typographie corrigée sur Newton-Raphson (SN Q3 & Q4)',
            content:
              'Q3 : xₙ₊₁ = ½ (xₙ + R/xₙ) calcule √R. Q4 : xₙ₊₁ = xₙ/2 + 9/(8xₙ) avec x₀ = 0,5 donne x₁ = 0,25 + 9/4 = 0,25 + 2,25 = 2,50 (et converge vers √(9/4) = 1,5). Aucun des choix A–D du sujet ne contenait 2,50.',
          },
          {
            type: 'bullets',
            title: 'Rappels rapides (Lagrange, Gauss-Seidel, Intégration)',
            items: [
              'Lagrange : pₙ(x) = Σ Lₖ(x) · fₖ pour k = 0 à n (et non n + 1).',
              'Gauss-Seidel : méthode itérative de résolution de systèmes linéaires Ax = b (uniquement si det(A) ≠ 0 pour une solution unique).',
              'Intégration numérique : Trapèzes (segments linéaires) < Simpson (paraboles, plus précise).',
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'GI 323',
    shortTitle: 'Probabilités & Stats',
    title: 'Probabilités et Statistiques',
    ueId: 'ue32',
    description:
      'Séries discrètes et regroupées en classes, moyenne, médiane, quartiles, variance, écart-type et asymétrie — avec recalcul exact des deux corrigés.',
    estimatedMinutes: 30,
    hasLab: 'stats-grouped',
    keyPoints: [
      'Formule de König-Huygens : V(X) = (1/N) Σ nᵢ xᵢ² − x̄². L’écart-type est σ = √V(X).',
      'Pour une série continue en classes, l’histogramme corrige les hauteurs selon l’amplitude (hᵢ = fᵢ / aᵢ).',
      'Médiane & quartiles continus : interpolation linéaire dans la classe cible.',
      'Correction majeure : sur le tableau des 40 tailles (RAT Ex2), la vraie variance est 62,25 cm² (σ = 7,89 cm) et non 114,28.',
    ],
    sections: [
      {
        id: 'gi323-correction-sn-rat',
        title: 'Recalcul exact des séries en classes (SN & RAT)',
        session: 'LES DEUX',
        kind: 'exercice',
        summary: 'Comparez vos calculs avec les valeurs vérifiées au centième près dans le Labo.',
        blocks: [
          {
            type: 'correction',
            title: 'Erreurs arithmétiques corrigées dans les deux PDF',
            content:
              '• SN Salaires (N = 17) : le PDF indiquait Me ≈ 188, V = 661,89 et Q3 ≈ 209,58. Les vraies valeurs par interpolation continue sont : x̄ = 188,82 FCFA, Me = 190,00 FCFA, V = 613,32 (σ = 24,77), Q1 = 174,17, Q3 = 208,75.\n• RAT Tailles (N = 40) : le PDF avait mal calculé Σnᵢxᵢ² (notamment 3 × 152,5² = 69 768,75 et non 111 812,5). Les vraies valeurs sont : x̄ = 167,00 cm, V = 62,25 cm², σ = 7,89 cm.',
          },
          {
            type: 'table',
            title: 'RAT Ex1 — Nombre de livres lus (N = 15 étudiants)',
            headers: ['Nombre de livres (xᵢ)', 'Effectif (nᵢ)', 'Fréquence (fᵢ)', 'Pourcentage'],
            rows: [
              ['2', '3', '0,200', '20,0 %'],
              ['3', '4', '0,267', '26,7 %'],
              ['4', '3', '0,200', '20,0 %'],
              ['5', '3', '0,200', '20,0 %'],
              ['6', '2', '0,133', '13,3 %'],
              ['Total', '15', '1,000', '100 %'],
            ],
          },
          {
            type: 'formula',
            title: 'Indicateurs de tendance centrale (RAT Ex1)',
            content:
              'Moyenne x̄ = (3×2 + 4×3 + 3×4 + 3×5 + 2×6) / 15 = 57 / 15 = 3,80 livres\nMode Mo = 3 livres (effectif maximal = 4)\nMédiane Me = 8ᵉ valeur de la série ordonnée = 4 livres',
          },
        ],
      },
    ],
  },
  {
    code: 'GI 324',
    shortTitle: 'Optimisation / Simplexe',
    title: 'Méthodes d’Optimisation',
    ueId: 'ue32',
    description:
      'Modélisation de programmes linéaires, mise sous forme standard, variables d’écart et résolution par la méthode du Simplexe (correction de la solution inadmissible du RAT).',
    estimatedMinutes: 35,
    hasLab: 'simplex-2d',
    keyPoints: [
      'Forme standard : transformer les inégalités ≤ en égalités en ajoutant des variables d’écart eᵢ ≥ 0.',
      'Règle du pivot (maximisation) : variable entrante = plus grand coefficient négatif dans Z ; variable sortante = plus petit ratio positif (RHS / coeff > 0).',
      'SN Agriculteur : (x = 3 concombres, y = 2 oignons) → Zmax = 22 (et non 26 comme écrit dans le PDF !).',
      'Correction RAT Ex1 : le PDF proposait x₁=6, x₃=6 (Z=150) qui viole la ressource B (18 > 17) ! L’optimum exact est x₁=3, x₃=7 (Z=147).',
    ],
    sections: [
      {
        id: 'gi324-sn-farmer',
        title: 'Étude de cas : Agriculteur (concombres & oignons, SN)',
        session: 'SN',
        kind: 'cas-pratique',
        summary: 'Modélisation, standardisation et région admissible graphique.',
        blocks: [
          {
            type: 'formula',
            title: 'Programme linéaire (SN)',
            content:
              'Variables : x = surface concombres (m²), y = surface oignons (m²)\nObjectif : Max Z = 4x + 5y\nContraintes :\n  2x + y + e₁ = 8   (Fertilisant A)\n  x + 2y + e₂ = 7   (Fertilisant B)\n  y + e₃ = 3        (Anti-parasite)\n  x, y, e₁, e₂, e₃ ≥ 0',
          },
          {
            type: 'diagram',
            title: 'Polygone des contraintes et sommet optimal D(3, 2)',
            diagramId: 'simplex-farmer',
          },
        ],
      },
      {
        id: 'gi324-rat-correction',
        title: 'Correction critique : Simplexe 4 produits (RAT Ex1 & Ex2)',
        session: 'RAT',
        kind: 'exercice',
        summary: 'Pourquoi (x₁=6, x₃=6) est impossible et vérification exacte de l’optimum.',
        blocks: [
          {
            type: 'correction',
            title: 'Solution inadmissible corrigée dans le PDF RAT GI 324 Ex1',
            content:
              'Le corrigé officiel concluait x₁ = 6, x₃ = 6, Zmax = 150. Or dans la contrainte B : x₁ + x₂ + 2x₃ + 2x₄ ≤ 17, on obtient 6 + 2(6) = 18 > 17 ! Cette solution n’est donc pas admissible. Par énumération exacte des sommets et pivotage du Simplexe, le véritable optimum est x₁ = 3, x₂ = 0, x₃ = 7, x₄ = 0 → Zmax = 147.',
          },
          {
            type: 'table',
            title: 'Vérification des contraintes pour x = (3, 0, 7, 0)',
            headers: ['Contrainte', 'Calcul', 'Limite', 'Statut'],
            rows: [
              ['Ressource A', '2(3) + 4(0) + 5(7) + 7(0) = 41', '≤ 42', 'Respectée (marge 1)'],
              ['Ressource B', '1(3) + 1(0) + 2(7) + 2(0) = 17', '≤ 17', 'Saturée (e₂ = 0)'],
              ['Ressource C', '1(3) + 2(0) + 3(7) + 3(0) = 24', '≤ 24', 'Saturée (e₃ = 0)'],
              ['Objectif Z', '7(3) + 9(0) + 18(7) + 17(0) = 147', 'Max', 'Optimum exact'],
            ],
          },
          {
            type: 'formula',
            title: 'RAT Ex2 — Min Z = −2x₁ − x₂',
            content:
              'Sommets du domaine borné (x₁ − 3x₂ ≥ −1 ; x₁ − x₂ ≤ 1 ; x₁, x₂ ≥ 0) :\n• (0, 0) → Z = 0\n• (0, 1/3) → Z = −0,33\n• (1, 0) → Z = −2\n• (2, 1) → Z = −2(2) − 1 = −5  (optimum vérifié !)',
          },
        ],
      },
    ],
  },
];
