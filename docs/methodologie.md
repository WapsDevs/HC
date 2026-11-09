# Méthodologie HC, version 0.3

*Proposition exploratoire, novembre 2026. Ni norme, ni certification, ni méthode validée scientifiquement. Les pondérations et les seuils ci-dessous sont des hypothèses de travail qui doivent être testées et calibrées avec des professionnels.*

Ce document est la référence détaillée. Le site en présente une version courte : <https://wapsdevs.github.io/HC/#/fr/method>.

---

## 1. Ce qui change par rapport à la version 0.2

| Version 0.2 | Version 0.3 | Pourquoi |
|---|---|---|
| Les niveaux étaient définis par la part d’éléments générés dans l’œuvre finale. | Les niveaux décrivent la **contribution humaine**. L’usage de l’IA générative est indiqué **à part**. | Mesurer la quantité d’IA n’est pas mesurer la contribution humaine. Une œuvre très assistée peut reposer sur un travail humain déterminant, et une œuvre sans IA peut reposer surtout sur des éléments repris ou automatisés. |
| Quatre questions générales par étape. | Dix dimensions définies, chacune avec des critères observables et une échelle de 0 à 3. | Rendre deux évaluations indépendantes comparables. |
| Poids des étapes laissé à l’appréciation de l’évaluateur. | Pondération indicative par secteur. | Les métiers n’ont pas les mêmes étapes décisives. |
| Statuts « déclaré », « vérifié », « non vérifié ». | Trois degrés d’assurance : déclaration, évaluation documentée, certification indépendante (qui n’existe pas aujourd’hui). | Distinguer clairement une autoévaluation d’un contrôle. |

Les trois codes **HC−, HC et HC+** sont conservés. Leur sens est précisé, pas remplacé.

---

## 2. Deux dimensions distinctes

**Le niveau HC** répond à une seule question : quelle part de la conception, de la direction et de la réalisation de cette œuvre vient de personnes identifiables ?

**La mention « IA générative »** répond à une autre question : comment des systèmes génératifs ont-ils été utilisés ? Elle prend une de ces valeurs :

| Mention | Sens |
|---|---|
| Aucune déclarée | Aucun contenu génératif conservé dans l’œuvre. |
| Assistance | Outils génératifs utilisés pour préparer, explorer ou assister, sans contenu généré conservé tel quel. |
| Ponctuelle | Contenus générés conservés dans l’œuvre, sur des éléments localisés ou secondaires. |
| Étendue | Contenus générés conservés dans une part importante de l’œuvre. |

Les deux informations s’affichent ensemble mais ne se déduisent pas l’une de l’autre. Exemples :

- **HC+ avec IA étendue** : une équipe écrit, dirige, sélectionne et retravaille en profondeur des milliers de plans générés.
- **HC− sans IA** : un produit assemblé à partir de modèles, de banques d’images et d’automatisations non génératives, avec peu de décisions créatives propres.

Ce qui compte comme IA générative est inchangé : un système qui produit ou transforme du contenu créatif (texte, image, vidéo, voix, modèle 3D, animation, code). Les outils classiques (montage, rendu, étalonnage, mixage, retouche déterministe, capture de mouvement) n’en font pas partie. C’est la fonction de l’outil qui compte.

---

## 3. Les dix dimensions

Chaque dimension est notée sur la même échelle :

| Note | Repère |
|---|---|
| **0, absente** | Aucune décision humaine identifiable : élément automatisé, généré ou repris tel quel. |
| **1, limitée** | Des personnes lancent, choisissent ou valident parmi des propositions, sans les modifier vraiment. |
| **2, substantielle** | Des personnes dirigent précisément et transforment de façon visible, avec des itérations documentées. |
| **3, déterminante** | Des personnes conçoivent et réalisent l’essentiel ; les outils exécutent. |
| **s.o.** | Sans objet pour cette œuvre. |
| **n.r.** | Non renseigné : l’information manque. |

« Des personnes » désigne les auteurs et l’équipe de l’œuvre évaluée. Un élément créé par d’autres humains et repris sans transformation (banque d’images, modèle, asset acheté) compte comme *repris* : il n’apporte pas de contribution propre à cette œuvre, même s’il est d’origine humaine.

Les dimensions sont regroupées en quatre familles pour la lecture publique.

### A. Concevoir

**D1. Intention et conception initiale**
- *Définition.* Le choix du sujet, du propos, de la forme et des contraintes de l’œuvre.
- *Critères observables.* Note d’intention, pitch, dossier de développement, premières versions datées, choix de forme argumentés.
- *Exemples.* Un réalisateur qui définit le ton et la structure d’un court métrage (3). Une campagne qui reprend telle quelle une idée existante (1 ou 2 selon l’adaptation).
- *Justificatifs.* Documents de développement datés, échanges de validation, témoignages croisés.
- *Limites et manipulation.* Facile à revendiquer après coup ; une intention écrite a posteriori se reconnaît mal. Exiger des documents antérieurs à la production.

**D2. Écriture et narration**
- *Définition.* Scénario, dialogues, textes, structure narrative, narrative design.
- *Critères observables.* Versions successives, part du texte final rédigée ou réécrite par des personnes, choix de structure.
- *Exemples.* Un scénario écrit par une équipe (3). Des dialogues générés puis réécrits ligne à ligne (2). Des textes générés publiés tels quels (0 ou 1).
- *Justificatifs.* Historique des versions, comparaison entre sorties générées et texte final.
- *Limites et manipulation.* La frontière entre « réécrire » et « retoucher » est floue. Évaluer sur un échantillon de passages, pas sur l’ensemble déclaré.

**D3. Recherche et documentation**
- *Définition.* Le travail d’enquête, de référence et de vérification qui nourrit l’œuvre.
- *Critères observables.* Sources consultées, repérages, entretiens, validation par des spécialistes.
- *Exemples.* Un documentaire fondé sur des entretiens (3). Une documentation entièrement résumée par un outil génératif sans vérification (0 ou 1).
- *Justificatifs.* Bibliographie, notes, autorisations, comptes rendus.
- *Limites et manipulation.* Souvent invisible et difficile à prouver pour un auteur seul. Ne pas pénaliser l’absence de traces formelles quand la dimension pèse peu.

### B. Diriger

**D4. Direction artistique**
- *Définition.* La définition et le maintien d’une identité visuelle, sonore ou interactive cohérente.
- *Critères observables.* Bible graphique, planches de référence, chartes, retours de direction sur les productions.
- *Exemples.* Une direction artistique qui fixe palette, style et règles, et refuse ce qui s’en écarte (3). Un style imposé par les réglages par défaut d’un outil (1).
- *Justificatifs.* Bible, chartes, annotations de retours.
- *Limites et manipulation.* Un style « obtenu » par une requête peut être présenté comme une direction. Demander les critères de rejet, pas seulement les choix retenus.

**D5. Sélection et arbitrage**
- *Définition.* Les choix parmi des alternatives : prises, variantes, propositions générées, versions.
- *Critères observables.* Volume de propositions examinées, critères de sélection, traces de rejets.
- *Exemples.* Choisir quelques plans parmi des milliers générés selon une intention précise (2). Garder la première sortie (0).
- *Justificatifs.* Planches de sélection, journaux de rendus, comptes rendus de visionnage.
- *Limites et manipulation.* La sélection seule ne suffit pas à faire une œuvre : sa pondération reste modérée.

### C. Réaliser

**D6. Création graphique et modélisation**
- *Définition.* La fabrication des éléments visuels : dessin, peinture, modélisation, texturing, rigging, maquette.
- *Critères observables.* Fichiers sources natifs, couches et historiques, temps de fabrication déclarés par poste.
- *Exemples.* Personnages dessinés et animés par l’équipe (3). Décors générés puis repeints (2). Illustrations générées publiées telles quelles (0).
- *Justificatifs.* Fichiers de travail, captures d’étapes, métadonnées de provenance (C2PA) quand elles existent.
- *Limites et manipulation.* Des fichiers « de travail » peuvent être fabriqués a posteriori. Croiser avec l’historique des outils et des versions.

**D7. Composition et réalisation**
- *Définition.* La mise en forme de l’œuvre : mise en scène, cadrage, prise de vue, interprétation, voix, mise en page, level design, programmation des systèmes de jeu.
- *Critères observables.* Plans de tournage, feuilles de service, mises en page, prototypes jouables, enregistrements.
- *Exemples.* Des comédiens qui jouent et enregistrent les voix (3). Des voix de synthèse sous licence (0 ou 1, la licence se signale à part). Un level design généré puis ajusté (2).
- *Justificatifs.* Feuilles de service, contrats, prototypes, historique du code.
- *Limites et manipulation.* Dimension très différente selon les secteurs : c’est elle qui justifie la pondération sectorielle.

**D8. Transformation des productions générées**
- *Définition.* Le travail humain appliqué à des contenus générés pour les intégrer à l’œuvre.
- *Critères observables.* Écart visible entre sortie brute et résultat final, nombre d’itérations, retouches.
- *Exemples.* Une image générée entièrement redessinée (3). Une correction de couleurs sur une vidéo générée (1).
- *Justificatifs.* Paires « sortie brute / version finale » sur un échantillon.
- *Limites et manipulation.* Sans objet si rien n’est généré : l’absence d’IA n’est ni récompensée ni pénalisée par cette dimension.

### D. Finaliser

**D9. Montage et finition**
- *Définition.* L’assemblage final, le rythme, l’étalonnage, le mixage, l’intégration, la mise au point.
- *Critères observables.* Versions de montage, notes de finition, tests.
- *Exemples.* Un montage construit par une monteuse (3). Un montage automatique accepté tel quel (0 ou 1).
- *Justificatifs.* Versions successives, projets de montage.
- *Limites et manipulation.* Les outils classiques n’abaissent pas la note : seule compte la part de décision humaine.

**D10. Contrôle qualité et validation finale**
- *Définition.* La relecture, les tests, la responsabilité de publier.
- *Critères observables.* Procédures de validation, signataires, corrections suite aux tests.
- *Exemples.* Une équipe de test qui fait corriger un jeu (3). Une publication automatique sans relecture (0).
- *Justificatifs.* Rapports de test, validations signées.
- *Limites et manipulation.* Presque toujours humaine, donc peu discriminante : sa pondération est faible pour ne pas gonfler les niveaux.

---

## 4. Pondération indicative par secteur

Poids : **3** déterminant, **2** important, **1** secondaire. Ces valeurs sont des hypothèses à soumettre à des professionnels de chaque secteur.

| Dimension | Cinéma | Animation | Jeu vidéo | Illustration et BD | Photographie | Design graphique | Publicité | Architecture |
|---|---|---|---|---|---|---|---|---|
| D1 Intention et conception | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| D2 Écriture et narration | 3 | 3 | 2 | 2 | 1 | 1 | 2 | 1 |
| D3 Recherche et documentation | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |
| D4 Direction artistique | 2 | 3 | 3 | 3 | 2 | 3 | 3 | 2 |
| D5 Sélection et arbitrage | 2 | 2 | 2 | 2 | 3 | 2 | 2 | 2 |
| D6 Création graphique et modélisation | 1 | 3 | 3 | 3 | 1 | 3 | 2 | 2 |
| D7 Composition et réalisation | 3 | 2 | 3 | 3 | 3 | 2 | 2 | 3 |
| D8 Transformation des productions générées | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| D9 Montage et finition | 3 | 2 | 1 | 1 | 2 | 1 | 3 | 1 |
| D10 Contrôle et validation | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Pour un documentaire, D3 passe à 3. Pour la bande dessinée, D2 passe à 3. Une déclaration peut ajuster un poids d’un cran si elle le justifie par écrit.

---

## 5. Du profil au niveau

1. Noter chaque dimension applicable (0 à 3), avec une justification courte.
2. Calculer l’indice pondéré : somme des (poids × note) divisée par somme des (poids × 3), sur les seules dimensions notées.
3. Lire le niveau :

| Niveau | Règle provisoire |
|---|---|
| **HC+**, contribution humaine dominante | Indice ≥ 0,70 **et** D1 noté au moins 2. |
| **HC**, contribution humaine partagée | Indice entre 0,40 et 0,70, ou indice ≥ 0,70 avec D1 inférieur à 2. |
| **HC−**, contribution humaine limitée | Indice inférieur à 0,40. |

4. Garde-fous :
   - Si les dimensions **non renseignées** représentent plus de 30 % du poids total, le niveau s’affiche avec la mention « non vérifié » et ne peut pas être HC+.
   - L’indice est un **outil de travail pour l’évaluateur**. Il n’est pas publié comme un pourcentage de « part humaine », qui n’aurait pas de sens.
   - Les seuils 0,40 et 0,70 sont arbitraires à ce stade. Ils doivent être calibrés sur un corpus d’œuvres réelles (voir section 7).

**Exemple (publicité, cas réel de la page Études de cas, notes hypothétiques).** Concept repris d’une campagne existante et adapté (D1 = 2), script court (D2 = 2), documentation non renseignée, direction artistique (D4 = 2), images générées (D6 = 0), réalisation limitée (D7 = 1), sélection parmi des milliers de plans (D5 = 3), transformation légère (D8 = 1), montage humain (D9 = 3), validation (D10 = 3). Indice = 38 / 60 ≈ 0,63 : **HC**, avec la mention **IA étendue**.

---

## 6. Degrés d’assurance

| Degré | Qui | Ce qui est vérifié | Affichage |
|---|---|---|---|
| **Déclaration** | L’auteur ou le producteur | Rien. La fiche est publique et engage son signataire. | « Déclaré » |
| **Évaluation documentée** | Un évaluateur qui n’a pas participé à l’œuvre et n’en dépend pas | La cohérence de la fiche avec des justificatifs proportionnés, sur échantillon. | « Évalué » |
| **Certification indépendante** | Un organisme indépendant, s’il est un jour créé | Procédure publique, évaluateurs formés, audits, recours. | N’existe pas aujourd’hui |

« Non vérifié » s’ajoute quand l’information est insuffisante, quel que soit le degré.

Aucune œuvre n’est aujourd’hui évaluée ou certifiée selon HC. Le projet HC ne certifie rien.

---

## 7. Fiabilité

**Reproductibilité.** Deux évaluateurs notent la même fiche sans se consulter. On mesure leur accord par dimension (par exemple avec l’alpha de Krippendorff) et sur le niveau final. Les désaccords sont discutés, puis la règle ou le repère concerné est précisé.

**Corpus de référence.** Avant toute utilisation large : 10 à 20 œuvres aux méthodes variées, notées par au moins trois évaluateurs de profils différents. Les notes, les désaccords et les révisions sont publiés.

**Déclarations trompeuses.** Justificatifs datés antérieurs à la publication, contrôle par échantillon, croisement avec les métadonnées de provenance quand elles existent, procédure de contestation, retrait de la mention en cas de fausse déclaration.

**Contributions invisibles.** Journal de production léger, captures d’étapes, témoignages croisés de l’équipe. Pour un auteur seul, une preuve proportionnée suffit.

**Ne pas pénaliser l’IA par principe.** Le niveau ne dépend pas de la mention IA. La dimension D8 valorise le travail de transformation. Une œuvre très assistée peut être HC+.

**Conflits d’intérêts.** Un évaluateur déclare ses liens avec l’œuvre, le studio ou les fournisseurs d’outils. Personne n’évalue ses propres œuvres ni celles d’un client.

**Transparence.** Méthode, pondérations, seuils, corpus de calibration et historique des versions sont publics et ouverts à la critique.

---

## 8. Limites connues

- Les notes restent des jugements. La grille réduit l’arbitraire sans le supprimer.
- Les pondérations sectorielles sont des hypothèses non testées.
- La preuve repose en grande partie sur des documents fournis par le déclarant.
- HC ne dit rien de la qualité, du droit d’auteur, des données d’entraînement, du consentement des personnes ni des conditions de travail.
- Une évaluation lourde découragerait les auteurs seuls : le niveau de preuve exigé doit rester proportionné.

Ces points sont détaillés dans le rapport de recherche : [`recherche-2026-11.md`](recherche-2026-11.md).
