# Rapport de recherche HC, novembre 2026

*Rédigé le 9 novembre 2026. Les faits sont sourcés et datés. Les hypothèses et les recommandations sont signalées comme telles. Aucune des initiatives citées n’a été consultée ni n’a validé ce document.*

Sommaire :
1. Cinéthikia et la CST
2. ImpactBench (MIT Media Lab)
3. Autres initiatives pertinentes
4. Audit de HC (version 0.2)
5. Comparaison et positionnement
6. Questions ouvertes
7. Évaluation

---

## 1. Cinéthikia et la CST

### Faits établis

- **Porteur.** La CST (Commission supérieure technique de l’image et du son), association de techniciens du cinéma et de l’audiovisuel créée en 1944, principalement financée par le CNC. Le projet a été présenté par Frédéric Fermon, chargé de missions à la CST, responsable du département Immersion et Temps réel. [CST, « Les permanents de la CST prennent la parole », 8 juillet 2026](https://cst.fr/prise-parole-2026/) ; [Wikipédia, CST](https://fr.wikipedia.org/wiki/Commission_sup%C3%A9rieure_technique_de_l'image_et_du_son).
- **Présentation publique.** Rencontres Creative Machines, Rennes, 7 avril 2026. [Creative Machines, tables rondes 2026](https://creative-machines.fr/evenements/tablesrondes2026/).
- **Objectif annoncé.** « Évaluer les outils d’intelligence artificielle utilisés dans la production cinématographique », donner aux professionnels des repères objectifs pour une utilisation éclairée et responsable, permettre à la filière de comparer les outils et de partager ses connaissances. (CST, 8 juillet 2026.)
- **Axes annoncés.** Impacts sur la qualité des œuvres, propriété intellectuelle, environnement, emploi, aspects juridiques. (CST, 8 juillet 2026.)
- **Méthode annoncée.** Analyse de nombreux cas d’usage sur plusieurs années ; publication en accès ouvert des méthodes, des données de référence et des résultats. (CST, 8 juillet 2026.)
- **Partenaires.** « Plusieurs partenaires académiques et professionnels », non nommés publiquement à ce jour.
- **Contexte CST.** Cycle de rencontres « pIzzA » sur l’IA générative, dont une édition intitulée « Un auteur le reste-t-il avec l’IA générative ? » (2025) ; état des lieux de l’IA dans l’exploitation et la distribution (septembre 2025) ; journée sur le temps réel et l’IA avec l’École Méliès (octobre 2026). [CST, IA générative](https://cst.fr/ia-generative/). Le bilan d’activité 2025 de la CST ne mentionne pas Cinéthikia.

### Ce qui n’est pas établi

- Aucun critère, indicateur, grille ou résultat publié n’a été trouvé.
- Aucun label ni référentiel public n’est annoncé.
- La place de la contribution humaine ou des métiers dans l’évaluation n’est pas décrite. Le point « emploi » laisse penser qu’elle est abordée sous l’angle économique, mais c’est une hypothèse.

### Lecture pour HC (hypothèses)

- Cinéthikia évalue des **outils** dans des cas d’usage de production. HC décrit des **œuvres**. Les deux sont complémentaires : des données Cinéthikia sur ce que fait réellement un outil aideraient à noter D6 à D9 de façon plus fiable.
- Le périmètre de Cinéthikia est le cinéma. HC reste multisectoriel.
- Difficultés probables, communes aux deux projets : évolution rapide des outils (une évaluation vieillit vite), accès aux données de production des studios (secret industriel), qualification juridique (propriété intellectuelle), financement d’un travail long et indépendant.

---

## 2. ImpactBench (MIT Media Lab)

### Faits établis

Source principale : [ImpactBench, page « About »](https://impactbench.media.mit.edu/about), version 1.0.1, consultée le 9 novembre 2026 ; article [arXiv:2610.20690](https://arxiv.org/abs/2610.20690), soumis le 14 octobre 2026.

- **Problème.** Les bancs d’essai classiques mesurent ce que les modèles d’IA savent faire, pas leurs effets sur les personnes qui les utilisent (dépendance, perte de compétences, effets psychologiques).
- **Porteurs.** MIT Media Lab (groupe Advancing Humans with AI), avec des chercheurs de l’USC, de Berkeley et d’autres universités ; soutien de Google.org ; lancé lors d’un atelier d’octobre 2025 réunissant environ 80 experts.
- **Méthode.** Chaque métrique est un critère comportemental observable assorti d’une polarité (comportement souhaitable ou nuisible). 809 métriques, chacune testée dans six scénarios (trois situations, deux profils : adolescent et adulte), soit 48 540 conversations simulées sur dix modèles. Un modèle juge chaque conversation selon une grille.
- **Validation.** Revue humaine d’un échantillon : 80,5 % d’accord entre experts et juge automatique ; panel externe à 83,3 % (kappa de Cohen 0,667) ; accord entre panelistes très variable selon les métriques (alpha de Krippendorff de 0,121 à 0,538) ; tests de robustesse par rééchantillonnage.
- **Présentation.** Résultats positifs et négatifs publiés séparément ; vue d’ensemble en roue par domaine, fiche synthétique de type « étiquette nutritionnelle », et accès possible jusqu’aux conversations et justifications individuelles. Pas de classement unique agrégé.
- **Limites affichées.** Conditions de test contrôlées, comportements comme indicateurs indirects, juge automatique, couverture culturelle partielle, désaccords d’experts sur certaines métriques.

### Différences avec HC

ImpactBench évalue des **modèles d’IA** et leurs effets sur les utilisateurs. Il ne dit rien de la contribution humaine dans les œuvres. La comparaison porte uniquement sur la méthode.

### Idées transposables (recommandations)

1. **Critères observables.** Chaque dimension HC doit renvoyer à quelque chose de vérifiable. Appliqué dans la méthodologie 0.3.
2. **Séparer ce qui ne s’additionne pas.** ImpactBench sépare bénéfices et risques ; HC sépare contribution humaine et usage de l’IA. Appliqué.
3. **Publier l’accord entre évaluateurs**, y compris quand il est faible. Inscrit dans le protocole de fiabilité.
4. **Lecture à plusieurs niveaux.** Un code court pour le public, un profil par dimension pour les curieux, les justifications pour les experts. Appliqué au principe ; l’interface reste à construire.
5. **Afficher ses limites en clair.** Déjà dans l’esprit de HC ; renforcé.

À ne pas transposer : l’évaluation automatique par un modèle juge. Pour HC, elle serait difficile à justifier auprès des créateurs et peu fiable sur des documents de production.

---

## 3. Autres initiatives pertinentes

| Initiative | Objet | Date | Source |
|---|---|---|---|
| **CNC, délibération 2026/CA/28** | Conditionne les aides au développement et à la production à la justification de l’intervention d’au moins un auteur humain (scénario et bible ; auteur graphique en animation). Interdit aux commissions de verser les dossiers dans des outils d’IA. | Adoptée le 14 octobre 2026, JO du 31 octobre 2026 | [Juriguide, 1er novembre 2026](https://www.juriguide.com/2026/11/01/cnc-aides-intelligence-artificielle-auteurs-conditions-financement-novembre-2026/) |
| **Authors Guild, « Human Authored »** | Mention pour les livres écrits par des humains ; correcteurs autorisés, brainstorming par IA exclu depuis 2025. Repose sur l’honneur, sans contrôle des manuscrits. | Lancée en janvier 2025, ouverte à tous les auteurs publiés aux États-Unis en 2026 | [Publishers Weekly, mars 2026](https://www.publishersweekly.com/pw/print/20260309/99836-authors-guild-opens-human-authored-certification-to-all-u-s-authors-and-publishers.html) ; [Authors Guild](https://authorsguild.org/news/clarifications-regarding-the-human-authored-certification-terms/) |
| **Not By AI** | Badges autoattribués si au moins 90 % du contenu est estimé humain. Aucune vérification. | 2023 | [Hackaday, 2024](https://hackaday.com/2024/02/17/a-badge-for-ai-free-content-100-human) |
| **IBM AI Attribution Toolkit** | Questionnaire pour rédiger une déclaration d’attribution humain / IA, inspiré de CRediT. Présenté comme une première ébauche de standard volontaire. | Mai 2025 | [IBM Research](https://www.research.ibm.com/blog/AI-attribution-toolkit) |
| **CRediT (ANSI/NISO Z39.104-2022)** | Taxonomie de 14 rôles de contribution en recherche, avec qualificatifs « principal », « égal », « secondaire ». | 2022 | [CRediT](https://casrai.org/credit/) |
| **AID Framework** | Déclaration structurée de l’usage de l’IA dans l’écriture scientifique, adaptée de CRediT. | 2024 | [arXiv:2408.01904](https://arxiv.org/abs/2408.01904) |
| **AI Assessment Scale (AIAS)** | Échelle à cinq niveaux d’usage de l’IA dans les évaluations scolaires ; la version révisée abandonne les couleurs pour ne pas suggérer de hiérarchie. | 2024 | [arXiv:2412.09029](https://arxiv.org/abs/2412.09029) |
| **C2PA et vocabulaire IPTC** | Historique technique de création attaché aux fichiers, y compris l’usage d’IA générative. | Spécification 2.3, 2026 | [C2PA](https://spec.c2pa.org/specifications/specifications/2.3/specs/C2PA_Specification.html) |
| **Règlement européen sur l’IA, article 50** | Obligations de transparence pour certains contenus générés ou manipulés. | Applicable depuis le 2 août 2026 | [AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) |
| **Steam, déclarations IA** | Les développeurs déclarent les contenus générés présents dans le jeu et ceux générés en direct. | Depuis 2024, révisé en 2026 | [PC Gamer](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/) |
| **Règles des Oscars** | Interprétation et scénario doivent être humains pour concourir, à partir des films de 2026. | Mai 2026 | [TechCrunch](https://techcrunch.com/2026/05/02/ai-generated-actors-and-scripts-are-now-ineligible-for-oscars/) |

Constat : presque toutes ces initiatives traitent soit de **l’usage de l’IA** (déclaration, provenance, transparence), soit d’un **seuil binaire** (humain ou non, éligible ou non). Aucune ne propose un profil gradué de la contribution humaine applicable à plusieurs secteurs.

---

## 4. Audit de HC (version 0.2)

### Forces

- Séparation nette entre niveau et qualité, rappelée partout.
- Lecture par étapes de production plutôt qu’un chiffre global.
- Règle de prudence (pas de HC+ par défaut) et statut affiché avec le niveau.
- Périmètre précis (une œuvre, une version), contenus tiers signalés.
- Neutralité vis-à-vis des méthodes, positionnement non commercial et exploratoire.
- Présentation accessible, études de cas sourcées avec leurs limites.

### Faiblesses

1. **Confusion centrale.** Les définitions de HC− et HC+ reposaient sur la part d’éléments générés. Le niveau mesurait donc surtout l’usage de l’IA, pas la contribution humaine. C’était la faiblesse principale.
2. **Contribution « sans IA » non examinée.** Une œuvre assemblée à partir de banques d’images, de modèles ou d’automatisations non génératives obtenait implicitement HC+.
3. **Faible reproductibilité.** Quatre questions générales et une pondération laissée à l’appréciation de chacun : deux évaluateurs pouvaient diverger sans règle pour trancher.
4. **Statuts ambigus.** « Vérifié » laissait penser qu’un contrôle existait, alors qu’aucune structure ne vérifie.
5. **Pas de protocole de calibration** : aucun moyen de mesurer si la grille fonctionne.
6. **Justificatifs vagues** : « traces proportionnées » sans lien avec ce qu’elles doivent prouver.

### Ce qui reste fragile après la version 0.3

- Les pondérations et les seuils ne sont pas testés.
- La notation reste un jugement humain, documenté mais discutable.
- La preuve dépend du déclarant.
- Aucun évaluateur indépendant n’existe.

---

## 5. Comparaison et positionnement

| | HC | Cinéthikia (CST) | ImpactBench (MIT) | CNC 2026/CA/28 | Human Authored | C2PA |
|---|---|---|---|---|---|---|
| **Objet** | Contribution humaine dans une œuvre | Outils d’IA en production | Effets des modèles d’IA sur les utilisateurs | Condition d’auteur humain pour les aides | Livres écrits par des humains | Provenance technique des fichiers |
| **Périmètre** | Multisectoriel | Cinéma | Modèles conversationnels | Cinéma, audiovisuel, jeu vidéo (aides) | Édition | Tous fichiers |
| **Méthode** | Grille à 10 dimensions, pondérée par secteur | Cas d’usage pluriannuels (non publiée) | Métriques comportementales, simulations, juge automatique, revue humaine | Justification documentaire | Déclaration sur l’honneur | Métadonnées signées |
| **Points forts** | Gradué, lisible, sépare usage et contribution | Ancrage professionnel, accès aux techniciens | Validation chiffrée, transparence des limites | Force réglementaire | Simple, adopté | Vérifiable techniquement |
| **Limites** | Non testé, preuve déclarative | Pas encore de résultats publics | Ne concerne pas les œuvres | Binaire, limité aux aides | Binaire, non vérifié | Décrit l’outil, pas la contribution |
| **Leçon pour HC** | | Évaluer les outils réels aide à noter la réalisation | Critères observables, accord inter-évaluateurs, présentation à plusieurs niveaux | Raisonner par rôles d’auteur | La simplicité favorise l’adoption | Utiliser la provenance comme justificatif |

### Valeur spécifique de HC (recommandation)

HC n’a pas vocation à devenir un standard concurrent. Sa contribution possible à un futur référentiel commun :

1. **Une grammaire de la contribution humaine** à l’échelle de l’œuvre, distincte de la transparence sur l’IA. Les autres initiatives disent si de l’IA a été utilisée ou si un humain est intervenu ; HC propose de décrire *où* et *comment* les personnes ont contribué.
2. **Une approche multisectorielle** avec une base commune et des pondérations adaptées.
3. **Un format public court** (un code, une mention IA, un statut) relié à un profil détaillé.
4. **Une méthode ouverte et critiquable**, utilisable comme module par d’autres : une commission d’aide, un festival, une plateforme ou un projet de recherche comme Cinéthikia pourraient reprendre la grille, la modifier ou n’en garder qu’une partie.

---

## 6. Questions ouvertes

Elles demandent des professionnels, des chercheurs ou des juristes :

1. Les pondérations sectorielles reflètent-elles les métiers ? À tester secteur par secteur.
2. Où placer les seuils 0,40 et 0,70 ? À calibrer sur un corpus.
3. Quel accord entre évaluateurs est acceptable pour publier un niveau ?
4. Comment traiter les contributions humaines de tiers (assets achetés, sous-traitance) ?
5. Quel niveau de preuve exiger d’un auteur seul sans le décourager ?
6. Comment articuler HC avec la condition d’auteur du CNC, les métadonnées C2PA et l’article 50 du règlement européen ?
7. Qui pourrait porter une évaluation indépendante, avec quel financement et quelles garanties contre les conflits d’intérêts ?
8. Comment déclarer les œuvres qui évoluent (jeux en ligne, séries longues) ?

---

## 7. Évaluation

Notes sur 10, données avec prudence.

| Critère | Avant (v0.2) | Après (v0.3) | Commentaire |
|---|---|---|---|
| Crédibilité actuelle | 3 | 4 | Présentation honnête et sourcée, mais aucune validation externe ni test. |
| Maturité méthodologique | 3 | 5 | Dimensions, critères, pondération et protocole existent ; ils restent à éprouver. |
| Potentiel de développement | 6 | 7 | La séparation entre contribution et usage de l’IA répond à un manque réel ; le potentiel dépend d’une adoption par des acteurs reconnus. |

La prochaine étape la plus utile n’est pas d’enrichir la méthode, mais de la **tester** : un corpus de 10 à 20 œuvres, trois évaluateurs, et la publication des désaccords.
