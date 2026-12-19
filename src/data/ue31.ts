import { Subject } from '../types/revision';

export const UE31_SUBJECTS: Subject[] = [
  {
    code: 'GI 311',
    shortTitle: 'POO (Java & Python)',
    title: 'Programmation Orientée Objet',
    ueId: 'ue31',
    description:
      'Encapsulation, agrégation vs composition, surcharge et redéfinition, polymorphisme, classes abstraites vs interfaces, implémentation UML Java et exercices Python.',
    estimatedMinutes: 35,
    keyPoints: [
      'Encapsulation : attributs private + getters/setters pour protéger les invariants.',
      'Agrégation (losange blanc) : cycle de vie indépendant. Composition (losange noir) : cycle de vie lié.',
      'Surcharge (Overloading) : même nom, paramètres différents. Redéfinition (Overriding) : même signature dans une sous-classe.',
      'Lien dynamique : la méthode appelée dépend du type réel de l’objet à l’exécution, pas du type déclaré de la référence.',
    ],
    sections: [
      {
        id: 'gi311-sn-cours',
        title: 'Questions de cours fondamentales (SN)',
        session: 'SN',
        kind: 'cours',
        summary: 'Les 8 notions clés de la POO expliquées avec exemples concrets en Java.',
        blocks: [
          {
            type: 'table',
            title: 'Synthèse comparative des concepts clés',
            headers: ['Notion', 'Principe exact', 'Exemple rapide'],
            rows: [
              [
                'Encapsulation',
                'Regrouper données (attributs private) et traitements (méthodes public) en masquant la représentation interne.',
                'Un setter vérifie que age >= 0 avant de modifier this.age.',
              ],
              [
                'Agrégation',
                'Relation « a un » faible : la partie survit à la destruction du tout.',
                'Université ◇— Enseignant (si l’université ferme, l’enseignant existe encore).',
              ],
              [
                'Composition',
                'Relation « est composé de » forte : la partie est détruite avec le tout.',
                'Bâtiment ◆— Pièce (détruire le bâtiment détruit ses pièces).',
              ],
              [
                'Surcharge (Overloading)',
                'Même classe, même nom de méthode, signatures (types/nombre de paramètres) différentes.',
                'add(int a, int b) et add(double a, double b).',
              ],
              [
                'Redéfinition (Overriding)',
                'Classe fille réécrit une méthode héritée avec la même signature (@Override).',
                'Chien.crier() remplace Animal.crier().',
              ],
              [
                'Surclassement (Upcasting)',
                'Référencer un objet enfant avec un type parent plus général.',
                'Animal a = new Chien();',
              ],
              [
                'Lien dynamique',
                'Résolution à l’exécution (runtime) de la vraie méthode correspondant à l’instance en mémoire.',
                'a.crier() appelle Chien.crier() et non Animal.crier().',
              ],
              [
                'Classe abstraite vs Interface',
                'Classe abstraite : attributs d’état + constructeurs + méthodes concrètes, héritage simple (extends). Interface : contrat comportemental + constantes, héritage multiple (implements / extends entre interfaces).',
                'interface Volant extends Mobile, Localisable {}',
              ],
            ],
          },
          {
            type: 'callout',
            title: 'Pourquoi surclassement + lien dynamique créent le polymorphisme',
            content:
              'Le surclassement permet d’écrire du code générique (par exemple parcourir une List<Forme>). Le lien dynamique assure qu’à l’exécution, chaque objet appelle sa propre implémentation de aire() ou dessiner(). Résultat : un seul appel polymorphe, plusieurs comportements spécialisés sans cascade de if/else.',
          },
        ],
      },
      {
        id: 'gi311-sn-uml',
        title: 'Cas pratique UML Java : Point & Rectangle',
        session: 'SN',
        kind: 'cas-pratique',
        summary: 'Implémentation complète de l’association 1..1 Rectangle → Point avec note d’encapsulation renforcée.',
        blocks: [
          {
            type: 'code',
            title: 'Point.java & Rectangle.java (Java propre)',
            language: 'java',
            content: `public class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() { return x; }
    public int getY() { return y; }
    public void setX(int x) { this.x = x; }
    public void setY(int y) { this.y = y; }

    // Distance à l'origine O(0,0)
    public double distance() {
        return Math.sqrt(x * x + y * y);
    }

    // Bonus utile : distance vers un autre point
    public double distance(Point autre) {
        int dx = this.x - autre.x;
        int dy = this.y - autre.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    public void translater(int dx, int dy) {
        this.x += dx;
        this.y += dy;
    }
}

public class Rectangle {
    private int largeur;
    private int hauteur;
    private Point position;

    public Rectangle(int largeur, int hauteur, Point position) {
        this.largeur = largeur;
        this.hauteur = hauteur;
        // Copie défensive recommandée pour éviter la fuite de référence
        this.position = new Point(position.getX(), position.getY());
    }

    public int getLargeur() { return largeur; }
    public int getHauteur() { return hauteur; }
    public void setLargeur(int l) { if (l >= 0) this.largeur = l; }
    public void setHauteur(int h) { if (h >= 0) this.hauteur = h; }

    public int perimetre() { return 2 * (largeur + hauteur); }
    public int surface() { return largeur * hauteur; }

    public void deplacer(int x, int y) {
        this.position.setX(x);
        this.position.setY(y);
    }

    public Point getPosition() {
        return new Point(position.getX(), position.getY());
    }
}`,
          },
          {
            type: 'callout',
            title: 'Amélioration sur l’encapsulation (question 2.3)',
            content:
              'Le corrigé initial se contente des modificateurs private. En pratique, retourner directement this.position expose la référence interne : un appelant externe pourrait écrire r.getPosition().setX(999). La copie défensive (new Point(...)) dans le constructeur et le getter garantit une vraie encapsulation.',
          },
        ],
      },
      {
        id: 'gi311-rat-python',
        title: 'Cas pratiques Python : Tarif réduit & Classe Personne',
        session: 'RAT',
        kind: 'exercice',
        summary: 'Solutions Python propres pour la session de rattrapage avec gestion de validation.',
        blocks: [
          {
            type: 'code',
            title: 'Exercice 1 & Exercice 2 (Python 3)',
            language: 'python',
            content: `# Exercice 1 : Tarif réduit (< 26 ans ou > 65 ans)
age = int(input("Entrez votre âge : "))
if age < 26 or age > 65:
    print("Vous avez droit au tarif réduit.")
else:
    print("Vous devez payer le tarif plein.")

# Exercice 2 : Classe Personne avec attributs privés (name mangling)
class Personne:
    def __init__(self, nom: str, age: int):
        self.__nom = nom
        self.__age = max(0, age)

    def getNom(self) -> str:
        return self.__nom

    def getAge(self) -> int:
        return self.__age

    def setNom(self, nom: str) -> None:
        if nom.strip():
            self.__nom = nom.strip()

    def feterAnniv(self) -> None:
        self.__age += 1

if __name__ == "__main__":
    p = Personne("Alice", 24)
    p.feterAnniv()
    print(f"{p.getNom()} a maintenant {p.getAge()} ans.")`,
          },
        ],
      },
    ],
  },
  {
    code: 'GI 312',
    shortTitle: 'ACSI / MERISE',
    title: 'Analyse et Conception des Systèmes d’Information II',
    ueId: 'ue31',
    description:
      'Fondamentaux de MERISE, 3 niveaux d’abstraction, 3 sous-systèmes de l’organisation, diagramme de flux, MCT et MOT appliqués à l’inscription universitaire.',
    estimatedMinutes: 25,
    keyPoints: [
      'MERISE : Méthode d’Étude et de Réalisation Informatique pour les Systèmes d’Entreprise.',
      'Séparation stricte Données / Traitements sur 3 niveaux : Conceptuel (MCD/MCT), Organisationnel (MLD/MOT), Physique (MPD/MPT).',
      '3 sous-systèmes : Décision (pilotage), Information (liaison & traitement), Opérant (production/exécution).',
      'Dans un MCT, une opération est déclenchée par un événement (+ synchronisation logique) et produit un résultat selon des règles d’émission.',
    ],
    sections: [
      {
        id: 'gi312-merise-base',
        title: 'Les 3 niveaux & sous-systèmes de l’entreprise',
        session: 'LES DEUX',
        kind: 'cours',
        summary: 'Question tombée à l’identique en SN et en Rattrapage — à connaître par cœur.',
        blocks: [
          {
            type: 'table',
            title: 'Architecture à 3 niveaux de la méthode MERISE',
            headers: ['Niveau', 'Question clé', 'Données', 'Traitements'],
            rows: [
              ['Conceptuel', 'Quoi ? (indépendant de l’organisation)', 'MCD (Entités / Associations)', 'MCT (Événements / Opérations)'],
              ['Organisationnel / Logique', 'Qui ? Quand ? Où ? (organisation humaine)', 'MLD / MOD (Tables / Clés)', 'MOT (Postes / Phases / Nature)'],
              ['Physique / Technique', 'Comment ? (logiciel & matériel)', 'MPD (SGBD, index, types SQL)', 'MPT (Scripts, programmes, écrans)'],
            ],
          },
          {
            type: 'bullets',
            title: 'Les 3 composantes de MERISE & les 3 sous-systèmes',
            items: [
              'Composantes MERISE : (1) Démarche / cycle de vie (conception, réalisation, maintenance), (2) Raisonnement / cycle d’abstraction (conceptuel, organisationnel, physique), (3) Conduite de projet / cycle de décision.',
              'Sous-système de décision (pilotage) : fixe les objectifs, alloue les ressources et contrôle les résultats.',
              'Sous-système d’information : collecte, stocke, traite et diffuse l’information entre pilotage et opérant.',
              'Sous-système opérant : réalise concrètement la production, les ventes ou les prestations.',
            ],
          },
        ],
      },
      {
        id: 'gi312-cas-inscription',
        title: 'Étude de cas : Inscription universitaire (Flux, MCT, MOT)',
        session: 'LES DEUX',
        kind: 'cas-pratique',
        summary: 'Schéma de flux, enchaînement MCT et tableau MOT complet.',
        blocks: [
          {
            type: 'diagram',
            title: 'Diagramme des flux & Modèle Conceptuel des Traitements (MCT)',
            diagramId: 'merise-inscription',
          },
          {
            type: 'table',
            title: 'Modèle Organisationnel des Traitements (MOT)',
            headers: ['Poste / Intervenant', 'Procédure / Phase', 'Nature', 'Enchaînement & Actions'],
            rows: [
              [
                'Service d’inscription (Secrétariat)',
                'Instruction du dossier de candidature',
                'Semi-automatisée (vérification BDD + envoi courrier)',
                'Entrée : Candidature reçue → Vérifier la disponibilité du cours dans le catalogue. Si disponible : inscrire l’étudiant + éditer lettre d’acceptation. Sinon : éditer lettre de rejet.',
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'GI 313',
    shortTitle: 'BDD, Excel, ML & UX',
    title: 'Bases de Données, Statistiques/ML et Ergonomie UX/UI',
    ueId: 'ue31',
    description:
      'Fonctions BD Excel, MCD/MLD Commissariat, SQL avancé (avec correction CREATE VIEW), dépendances fonctionnelles, régression linéaire/logistique et lois UX/UI.',
    estimatedMinutes: 40,
    keyPoints: [
      'Excel BD : syntaxe =BDxxx(base_avec_titres; "Nom_Colonne"; zone_de_critères).',
      'Attention : en SQL standard on écrit CREATE VIEW (et non CREATE VUE comme dans la coquille du corrigé RAT).',
      'Design Thinking : 5 étapes dans l’ordre exact : Empathie → Définition → Idéation → Prototypage → Test.',
      'Régression linéaire : variable continue (R², MSE). Régression logistique : classe/probabilité (sigmoïde, Accuracy, F1, matrice de confusion).',
    ],
    sections: [
      {
        id: 'gi313-excel-sql',
        title: 'Excel fonctions BD & SQL avancé (SN & RAT)',
        session: 'LES DEUX',
        kind: 'exercice',
        summary: 'Formules Excel corrigées et requêtes SQL prêtes à exécuter.',
        blocks: [
          {
            type: 'table',
            title: 'SN Sujet 1 — Fonctions Excel de base de données (tableau joueurs)',
            headers: ['Objectif', 'Formule exacte', 'Subtilité importante'],
            rows: [
              ['Total des buts des attaquants', '=BDSOMME(A1:G9; "Buts"; Criteres_Att)', 'La zone Criteres_Att contient 2 cellules empilées : Position / Attaquant.'],
              ['Moyenne des passes des milieux', '=BDMOYENNE(A1:G9; "Passes Décisives"; Criteres_Mil)', 'En-tête exact identique à la colonne (accents inclus).'],
              ['Nombre de matchs où Haaland a marqué', '=BDNB(A1:G9; "Buts"; Criteres_Haaland_Pos)', 'Pour compter uniquement quand Buts > 0, il faut ajouter un critère Buts / >0.'],
              ['Meilleur buteur du Match 2', '=BDMAX(A1:G9; "Buts"; Criteres_M2)', 'Retourne la valeur numérique max (3 buts pour Mbappé).'],
              ['Performance de Benzema au Match 3', '=BDLIRE(A1:G9; "Buts"; Criteres_Benz_M3)', 'BDLIRE renvoie la valeur si une seule ligne correspond (sinon #NOMBRE!).'],
            ],
          },
          {
            type: 'correction',
            title: 'Coquille SQL corrigée (RAT Sujet 1 — Partie 2)',
            content:
              'Le corrigé PDF du rattrapage écrivait « CREATE VUE Vue_Admins AS ... ». En SQL standard (PostgreSQL, MySQL, SQLite), le mot-clé est obligatoirement en anglais : CREATE VIEW.',
          },
          {
            type: 'code',
            title: 'Requêtes SQL vérifiées (Utilisateurs, Connexions, Logs)',
            language: 'sql',
            content: `-- 1. Liste des utilisateurs avec leur dernier statut de connexion
SELECT u.id_user, u.nom, c.statut, c.date_connexion
FROM Utilisateurs u
JOIN Connexions c ON u.id_user = c.id_user
WHERE c.date_connexion = (
    SELECT MAX(c2.date_connexion)
    FROM Connexions c2
    WHERE c2.id_user = u.id_user
);

-- 2. Adresses IP avec plus de 3 connexions échouées le même jour
SELECT adresse_IP, DATE(date_connexion) AS jour, COUNT(*) AS nb_echecs
FROM Connexions
WHERE statut = 'ECHOUE'
GROUP BY adresse_IP, DATE(date_connexion)
HAVING COUNT(*) > 3;

-- 3. Vue des administrateurs (mot-clé SQL VIEW correct)
CREATE VIEW Vue_Admins AS
SELECT id_user, nom, email
FROM Utilisateurs
WHERE role = 'ADMIN';

-- 4. Suppression des logs de plus de 90 jours (PostgreSQL)
DELETE FROM Logs
WHERE horodatage < CURRENT_TIMESTAMP - INTERVAL '90 days';`,
          },
        ],
      },
      {
        id: 'gi313-df-ml',
        title: 'Dépendances fonctionnelles & Machine Learning (RAT)',
        session: 'RAT',
        kind: 'cours',
        summary: 'Clé candidate, transitivité d’Armstrong et interprétation de R² = 0,64.',
        blocks: [
          {
            type: 'bullets',
            title: 'Relation Ventes(num_facture, date, client_id, nom_client, produit_id, quantite, prix_unitaire)',
            items: [
              'DF1 : num_facture → date, client_id',
              'DF2 : client_id → nom_client',
              'DF3 : (num_facture, produit_id) → quantite, prix_unitaire',
              'Clé candidate minimale : (num_facture, produit_id), car elle détermine fonctionnellement tous les attributs de la relation.',
              'Transitivité d’Armstrong : de num_facture → client_id et client_id → nom_client, on déduit num_facture → nom_client.',
            ],
          },
          {
            type: 'formula',
            title: 'Interprétation du modèle Y = 15 + 0,25·X₁ + 0,08·X₂ avec R² = 0,64',
            content:
              'Type : Régression linéaire multiple.\n• β₀ = 15 : ordonnée à l’origine (valeur prédite de Y lorsque X₁ = X₂ = 0).\n• β₁ = 0,25 : +1 unité de X₁ augmente Y de 0,25 en moyenne (X₂ constant).\n• β₂ = 0,08 : +1 unité de X₂ augmente Y de 0,08 en moyenne (X₁ constant).\n• R² = 0,64 (Coefficient de détermination) : 64 % de la variance de Y est expliquée par X₁ et X₂.',
          },
        ],
      },
      {
        id: 'gi313-ux-ui',
        title: 'Ergonomie, Lois UX & Design Thinking (SN & RAT)',
        session: 'LES DEUX',
        kind: 'qcm-corrige',
        summary: 'Distinction UX/UI, lois cognitives, heuristiques de Nielsen et étude de cas.',
        blocks: [
          {
            type: 'table',
            title: 'Repères essentiels UX / UI',
            headers: ['Concept', 'Définition précise à retenir'],
            rows: [
              ['UX vs UI', 'UX = expérience globale (parcours, utilité, ressenti). UI = couche tangible visuelle et interactive.'],
              ['Utilité vs Utilisabilité', 'Utilité : répond au besoin métier (bonnes fonctions). Utilisabilité : facile et agréable à utiliser.'],
              ['Design Thinking', 'Empathie → Définition → Idéation (Brainstorm/MindMap) → Prototypage → Test (approche centrée humain).'],
              ['Loi de Hick', 'Plus il y a de choix, plus le temps de décision augmente → simplifier les menus.'],
              ['Loi de Fitts', 'Le temps pour atteindre une cible dépend de sa distance et de sa taille → gros boutons accessibles.'],
              ['Visibilité de l’état (Nielsen)', 'Fournir un feedback clair en temps réel (chargement, confirmation, erreur explicite).'],
              ['Card Sorting (Tri de cartes)', 'Méthode pour structurer l’architecture de l’information avec de vrais utilisateurs.'],
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'GI 314',
    shortTitle: 'Réseaux & Télécoms',
    title: 'Réseaux et Technologie de la Communication',
    ueId: 'ue31',
    description:
      'Modèle OSI / TCP-IP, trames Ethernet, IEEE 802.11, IPv4/IPv6, calcul de sous-réseaux et passerelles du schéma d’examen.',
    estimatedMinutes: 30,
    hasLab: 'subnet-ipv4',
    keyPoints: [
      'Modèle OSI : 7 couches (Physique, Liaison, Réseau, Transport, Session, Présentation, Application).',
      'IPv4 Classe B : 2¹⁶ − 2 = 65 534 hôtes. IPv6 : 128 bits (16 octets).',
      'MAC broadcast : FF-FF-FF-FF-FF-FF. Dans Ethernet, l’adresse de destination précède la source ; le dernier champ est le FCS.',
      'Orbite GEO ≈ 35 786 km (couverture fixe). Orbite LEO ≈ 500–2 000 km (faible latence).',
    ],
    sections: [
      {
        id: 'gi314-topologie-sn',
        title: 'Schéma réseau & passerelles H1 / H2 (SN Q16–Q17)',
        session: 'SN',
        kind: 'cas-pratique',
        summary: 'Lecture précise des sous-réseaux /25 et /24 de la topologie d’examen.',
        blocks: [
          {
            type: 'diagram',
            title: 'Topologie exacte de l’examen SN UE 31',
            diagramId: 'network-topology',
          },
          {
            type: 'bullets',
            title: 'Explication des passerelles par défaut',
            items: [
              'H1 (128.96.34.15/25) appartient au sous-réseau 128.96.34.0/25 (plage .1 à .126). Le seul routeur présent sur ce sous-réseau est R1 (128.96.34.1).',
              'H2 (128.96.34.139/25) appartient au sous-réseau 128.96.34.128/25 (plage .129 à .254). Deux interfaces routeurs partagent ce lien : R1 (128.96.34.130) et R2 (128.96.34.129).',
              'Pour atteindre H3 (128.96.33.0/24), H2 doit passer par R2 (128.96.34.129). Pour atteindre H1, H2 passe par R1 (128.96.34.130).',
            ],
          },
        ],
      },
      {
        id: 'gi314-synthese-qcm',
        title: 'Points clés OSI, Ethernet, Radio & Satellites (SN + RAT)',
        session: 'LES DEUX',
        kind: 'qcm-corrige',
        summary: 'Mémo rapide couvrant les 30 questions de réseau des deux sessions.',
        blocks: [
          {
            type: 'table',
            title: 'Équipements, câbles et standards à retenir',
            headers: ['Élément', 'Couche / Valeur', 'Rôle essentiel'],
            rows: [
              ['Hub / Répéteur', 'Couche 1 (Physique)', 'Diffuse les bits sur tous les ports (domaine de collision unique).'],
              ['Switch (Commutateur)', 'Couche 2 (Liaison)', 'Filtre et commute les trames selon les adresses MAC.'],
              ['Routeur', 'Couche 3 (Réseau)', 'Achemine les paquets entre sous-réseaux IP distincts.'],
              ['Sous-couche MAC', 'Couche 2 (Liaison)', 'Adressage physique (MAC) et contrôle d’accès au médium.'],
              ['WLAN / Wi-Fi', 'IEEE 802.11', 'Réseau local sans fil (vs 802.3 Ethernet).'],
              ['Paire torsadée UTP', 'Non blindée', 'Plus sensible aux interférences électromagnétiques que STP ou fibre optique.'],
              ['BTS (Cellulaire)', 'Base Transceiver Station', 'Station de base reliant le mobile au réseau cellulaire.'],
              ['Taille d’antenne', '∝ λ et ∝ 1/f', 'Proportionnelle à la longueur d’onde, inversement proportionnelle à la fréquence.'],
              ['IP privées Classe A', '10.0.0.0/8', 'De 10.0.0.0 à 10.255.255.255.'],
            ],
          },
        ],
      },
    ],
  },
];
