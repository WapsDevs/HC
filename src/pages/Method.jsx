import { Note, PageHeader, Section, TableWrap } from '../components/Page.jsx'
import Sources from '../components/Sources.jsx'
import { src } from '../content/sources.js'
import { DIMENSIONS, FAMILIES, SECTOR_WEIGHTS } from '../content/method.js'
import { REPO_URL, useLang } from '../i18n.js'

const T = {
  fr: {
    eyebrow: 'Méthode',
    title: 'Comment on évalue une œuvre',
    lead: 'HC décrit la contribution humaine à travers dix dimensions notées de la même façon, puis pondérées selon le secteur. L’usage de l’IA générative est indiqué à part.',
    principlesTitle: 'Principes',
    principles: [
      ['Neutre sur les méthodes.', 'Aucune façon de créer n’est présentée comme supérieure.'],
      ['Séparé de la qualité.', 'Le niveau ne dit rien du talent ni de l’intérêt de l’œuvre.'],
      ['Contribution et IA séparées.', 'Le niveau décrit le travail humain. L’usage de l’IA est une mention distincte.'],
      ['Fondé sur des faits observables.', 'Chaque note s’appuie sur des éléments que quelqu’un d’autre peut examiner.'],
      ['Prudent.', 'Sans preuve suffisante, on affiche « non vérifié » plutôt qu’un niveau flatteur.'],
      ['Ouvert à la critique.', 'Pondérations, seuils et règles sont publics et peuvent évoluer.'],
    ],
    scopeTitle: 'D’abord, définir le périmètre',
    scope: [
      'On évalue une œuvre précise : un film, une saison, un jeu dans une version donnée, un livre.',
      'Une franchise ou une série de jeux ne reçoit pas un niveau unique. Une mise à jour majeure peut changer le niveau.',
      'Les contenus tiers sont signalés : images, sons ou modèles sous licence, assets achetés, sous-traitance. Un élément repris tel quel ne compte pas comme une contribution propre à l’œuvre, même s’il a été créé par d’autres personnes.',
    ],
    dimsTitle: 'Dix dimensions',
    dimsAside: 'Regroupées en quatre familles pour la lecture.',
    criteria: 'À observer',
    scaleTitle: 'Une même échelle pour toutes',
    scale: [
      ['0', 'Absente', 'Aucune décision humaine identifiable : élément automatisé, généré ou repris tel quel.'],
      ['1', 'Limitée', 'Des personnes lancent, choisissent ou valident, sans vraiment modifier.'],
      ['2', 'Substantielle', 'Des personnes dirigent précisément et transforment de façon visible.'],
      ['3', 'Déterminante', 'Des personnes conçoivent et réalisent l’essentiel ; les outils exécutent.'],
    ],
    scaleNote: 'Une dimension peut être « sans objet ». La transformation des contenus générés, par exemple, ne s’applique que s’il y en a : l’absence d’IA n’est ni récompensée ni pénalisée.',
    weightsTitle: 'Pondération par secteur',
    weightsAside: 'Hypothèses à soumettre aux professionnels de chaque secteur.',
    weightsLegend: '3 déterminant · 2 important · 1 secondaire',
    dimension: 'Dimension',
    weightsNote: 'Pour un documentaire, la recherche passe à 3. Pour la bande dessinée, l’écriture passe à 3. Une déclaration peut ajuster un poids d’un cran si elle le justifie.',
    ruleTitle: 'Du profil au niveau',
    ruleSteps: [
      'Noter chaque dimension applicable, avec une justification courte.',
      'Calculer un indice : somme des notes multipliées par leur poids, divisée par le maximum possible.',
      'Lire le niveau dans le tableau ci-dessous.',
      'Indiquer à part la mention IA générative.',
    ],
    ruleCols: ['Niveau', 'Règle provisoire'],
    rules: [
      ['HC+', 'Indice d’au moins 0,70, et intention notée au moins 2.'],
      ['HC', 'Indice entre 0,40 et 0,70, ou indice d’au moins 0,70 sans intention suffisante.'],
      ['HC−', 'Indice inférieur à 0,40.'],
    ],
    ruleNote: 'Ces seuils sont arbitraires tant qu’ils n’ont pas été testés sur des œuvres réelles. L’indice sert à l’évaluateur : il n’est jamais publié comme un pourcentage de « part humaine ». Si plus de 30 % du poids n’est pas documenté, le niveau est marqué « non vérifié » et ne peut pas être HC+.',
    sheetTitle: 'Exemple de profil',
    sheetAside: 'Film d’animation fictif.',
    sheetCols: ['Dimension', 'Poids', 'Note', 'Justification'],
    sheetRows: [
      ['D1', '3', '3', 'Projet écrit et défendu par la réalisatrice'],
      ['D2', '3', '3', 'Scénario et dialogues écrits par deux scénaristes'],
      ['D3', '1', '2', 'Repérages et documentation sur les marées'],
      ['D4', '3', '3', 'Bible graphique, refus documentés'],
      ['D5', '2', '2', 'Choix parmi des variantes de décors'],
      ['D6', '3', '2', 'Personnages dessinés ; décors de fond générés'],
      ['D7', '2', '3', 'Mise en scène, voix enregistrées par des comédiens'],
      ['D8', '2', '3', 'Décors générés entièrement repeints'],
      ['D9', '2', '3', 'Montage, étalonnage, bruitages'],
      ['D10', '1', '3', 'Validation par la production'],
    ],
    sheetVerdict: 'Indice 60 / 66 ≈ 0,91. Niveau proposé : HC+. Mention IA : ponctuelle (décors de fond).',
    aiTitle: 'Ce qui compte comme IA générative',
    aiAside: 'Pour la mention IA. C’est la fonction de l’outil qui compte, pas son nom commercial.',
    counts: 'Pris en compte',
    countsList: [
      'Texte, image, vidéo, voix ou modèle 3D générés et conservés dans l’œuvre',
      'Code généré qui définit des mécaniques ou des contenus du produit',
      'Réécriture ou transformation générative d’un élément créatif',
      'Contenu généré pendant l’utilisation (dialogues, images produits en direct)',
    ],
    notCounts: 'Pas pris en compte par défaut',
    notCountsList: [
      'Montage, rendu, étalonnage, mixage',
      'Retouche déterministe, débruitage, mise à l’échelle technique',
      'Capture de mouvement, interpolation classique',
      'Automatisation de tâches, correcteur orthographique, gestion de production',
    ],
    toolsNote: 'Cas limite : un outil d’apprentissage automatique entraîné sur le travail de l’équipe pour l’assister (par exemple prédire des traits). Il se déclare, et l’évaluation porte sur ce qu’il produit réellement.',
    assistTitle: 'Génération ou assistance ?',
    assist: [
      'Une image générée et gardée telle quelle n’a pas le même rôle qu’un outil qui nettoie une ligne.',
      'Une sortie générée puis entièrement redessinée s’évalue sur le résultat final et sur le travail de reprise. Elle n’est ni « 100 % IA » ni « 100 % humaine » d’office.',
      'Une voix de synthèse sous licence, produite à partir d’un comédien qui a donné son accord, reste un contenu génératif. Le consentement se signale à part : HC ne mesure pas l’éthique.',
    ],
    changesTitle: 'Ce qui a changé dans la version 0.3',
    changes: [
      'Les niveaux décrivent la contribution humaine, et non plus la part d’éléments générés.',
      'L’usage de l’IA devient une mention distincte, affichée à côté du niveau.',
      'Quatre questions générales sont remplacées par dix dimensions notées et pondérées par secteur.',
    ],
    openTitle: 'Questions encore ouvertes',
    open: [
      'Les pondérations reflètent-elles vraiment les métiers ? Elles doivent être testées secteur par secteur.',
      'Où placer les seuils 0,40 et 0,70 ? Seul un corpus d’œuvres réelles permettra de les calibrer.',
      'Quel niveau de preuve demander à un auteur seul, sans alourdir son travail ?',
      'Comment déclarer un jeu en ligne dont le contenu change chaque saison ?',
    ],
    docLink: 'Méthodologie complète sur GitHub, avec critères, exemples, justificatifs et risques de manipulation pour chaque dimension',
  },
  en: {
    eyebrow: 'Method',
    title: 'How a work is assessed',
    lead: 'HC describes human contribution through ten dimensions scored the same way, then weighted by field. Use of generative AI is shown separately.',
    principlesTitle: 'Principles',
    principles: [
      ['Neutral about methods.', 'No way of creating is presented as superior.'],
      ['Separate from quality.', 'The level says nothing about talent or interest.'],
      ['Contribution and AI kept apart.', 'The level describes human work. AI use is a separate note.'],
      ['Based on observable facts.', 'Each score rests on material someone else can examine.'],
      ['Cautious.', 'Without enough evidence, the work shows “not verified” rather than a flattering level.'],
      ['Open to criticism.', 'Weights, thresholds and rules are public and can change.'],
    ],
    scopeTitle: 'First, define the scope',
    scope: [
      'Assess one specific work: a film, a season, a game in a given version, a book.',
      'A franchise or a game series does not get a single level. A major update can change the level.',
      'Third-party content is listed: licensed images, sounds or models, purchased assets, subcontracted work. An element reused as is does not count as a contribution of this work, even if other people created it.',
    ],
    dimsTitle: 'Ten dimensions',
    dimsAside: 'Grouped into four families for readability.',
    criteria: 'What to look at',
    scaleTitle: 'One scale for all',
    scale: [
      ['0', 'Absent', 'No identifiable human decision: element automated, generated or reused as is.'],
      ['1', 'Limited', 'People start, choose or approve, without really changing anything.'],
      ['2', 'Substantial', 'People direct precisely and visibly rework.'],
      ['3', 'Decisive', 'People design and make most of it; tools carry out.'],
    ],
    scaleNote: 'A dimension can be “not applicable”. Reworking generated content, for example, only applies if there is some: having no AI is neither rewarded nor penalised.',
    weightsTitle: 'Weighting by field',
    weightsAside: 'Hypotheses to be tested with professionals in each field.',
    weightsLegend: '3 decisive · 2 important · 1 secondary',
    dimension: 'Dimension',
    weightsNote: 'For a documentary, research goes up to 3. For comics, writing goes up to 3. A declaration may adjust a weight by one step if it explains why.',
    ruleTitle: 'From profile to level',
    ruleSteps: [
      'Score each applicable dimension, with a short justification.',
      'Compute an index: the sum of scores multiplied by their weight, divided by the maximum possible.',
      'Read the level from the table below.',
      'Add the generative AI note separately.',
    ],
    ruleCols: ['Level', 'Provisional rule'],
    rules: [
      ['HC+', 'Index of at least 0.70, and intent scored at least 2.'],
      ['HC', 'Index between 0.40 and 0.70, or at least 0.70 without enough intent.'],
      ['HC−', 'Index below 0.40.'],
    ],
    ruleNote: 'These thresholds are arbitrary until they have been tested on real works. The index is a tool for assessors: it is never published as a “human share” percentage. If more than 30% of the weight is undocumented, the level is marked “not verified” and cannot be HC+.',
    sheetTitle: 'Sample profile',
    sheetAside: 'Fictional animated film.',
    sheetCols: ['Dimension', 'Weight', 'Score', 'Justification'],
    sheetRows: [
      ['D1', '3', '3', 'Project written and championed by the director'],
      ['D2', '3', '3', 'Script and dialogue by two screenwriters'],
      ['D3', '1', '2', 'Location scouting and research on tides'],
      ['D4', '3', '3', 'Art bible, documented rejections'],
      ['D5', '2', '2', 'Choices among background variants'],
      ['D6', '3', '2', 'Hand-drawn characters; generated background scenes'],
      ['D7', '2', '3', 'Staging, voices recorded by actors'],
      ['D8', '2', '3', 'Generated backgrounds fully repainted'],
      ['D9', '2', '3', 'Editing, grading, sound effects'],
      ['D10', '1', '3', 'Approved by the production team'],
    ],
    sheetVerdict: 'Index 60 / 66 ≈ 0.91. Proposed level: HC+. AI note: localised (background scenes).',
    aiTitle: 'What counts as generative AI',
    aiAside: 'For the AI note. What matters is what the tool does, not what it is called.',
    counts: 'Taken into account',
    countsList: [
      'Generated text, images, video, voice or 3D models kept in the work',
      'Generated code that defines game mechanics or content',
      'Generative rewriting or transformation of a creative element',
      'Content generated during use (live dialogue or images)',
    ],
    notCounts: 'Not counted by default',
    notCountsList: [
      'Editing, rendering, colour grading, mixing',
      'Deterministic retouching, denoising, technical upscaling',
      'Motion capture, conventional interpolation',
      'Task automation, spell-checking, production tracking',
    ],
    toolsNote: 'Edge case: a machine-learning tool trained on the team’s own work to assist them (for example, predicting line work). It is declared, and the assessment looks at what it actually produces.',
    assistTitle: 'Generation or assistance?',
    assist: [
      'An image generated and kept as is does not play the same role as a tool that cleans up a line.',
      'A generated output that is fully redrawn is judged on the final result and the rework. It is not automatically “100% AI” or “100% human”.',
      'A licensed synthetic voice, made from an actor who agreed to it, is still generative content. Consent is noted separately: HC does not measure ethics.',
    ],
    changesTitle: 'What changed in version 0.3',
    changes: [
      'Levels describe human contribution, no longer the share of generated elements.',
      'AI use becomes a separate note, shown next to the level.',
      'Four general questions are replaced by ten scored dimensions, weighted by field.',
    ],
    openTitle: 'Open questions',
    open: [
      'Do the weights really reflect each craft? They need testing field by field.',
      'Where should the 0.40 and 0.70 thresholds sit? Only a corpus of real works can calibrate them.',
      'How much evidence can be asked of a solo author without adding a heavy burden?',
      'How should an online game whose content changes every season be declared?',
    ],
    docLink: 'Full method on GitHub (in French), with criteria, examples, evidence and manipulation risks for each dimension',
  },
}

export default function Method() {
  const lang = useLang()
  const t = T[lang]

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section title={t.principlesTitle}>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 leading-7">
          {t.principles.map(([a, b]) => <li key={a}><span className="font-medium">{a}</span> <span className="text-muted">{b}</span></li>)}
        </ul>
      </Section>

      <Section title={t.scopeTitle}>
        <ul className="list-disc pl-5 space-y-2 leading-7">{t.scope.map((s) => <li key={s}>{s}</li>)}</ul>
      </Section>

      <Section title={t.dimsTitle} aside={t.dimsAside}>
        <div className="space-y-8">
          {FAMILIES.map((f) => (
            <div key={f.id}>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wide text-muted mb-3">{f.name[lang]}</h3>
              <dl className="space-y-4">
                {DIMENSIONS.filter((d) => d.family === f.id).map((d) => (
                  <div key={d.id} className="grid grid-cols-[2.5rem_1fr] gap-x-2">
                    <span className="font-serif text-accent leading-7">{d.id}</span>
                    <div>
                      <dt className="font-medium leading-7">{d.name[lang]}</dt>
                      <dd className="text-[0.95rem] leading-6">{d.def[lang]}</dd>
                      <dd className="text-sm text-muted leading-6 mt-0.5">{t.criteria} : {d.observe[lang]}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t.scaleTitle}>
        <dl className="divide-y divide-line border-y border-line">
          {t.scale.map(([n, name, text]) => (
            <div key={n} className="grid grid-cols-[2.5rem_8rem_1fr] max-sm:grid-cols-[2.5rem_1fr] gap-x-2 py-3">
              <dt className="font-serif text-accent text-lg leading-6">{n}</dt>
              <dd className="font-medium leading-6">{name}</dd>
              <dd className="text-muted leading-6 max-sm:col-start-2">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6"><Note>{t.scaleNote}</Note></div>
      </Section>

      <Section title={t.weightsTitle} aside={t.weightsAside}>
        <TableWrap label={t.weightsTitle}>
          <table className="table-hc min-w-[44rem] text-sm">
            <thead>
              <tr>
                <th scope="col">{t.dimension}</th>
                {SECTOR_WEIGHTS.sectors.map((s) => <th key={s.id} scope="col" className="text-center !normal-case !tracking-normal">{s.name[lang]}</th>)}
              </tr>
            </thead>
            <tbody>
              {DIMENSIONS.map((d) => (
                <tr key={d.id}>
                  <th scope="row" className="!normal-case !tracking-normal !text-ink !font-normal !text-sm !border-line">
                    <span className="text-accent font-serif mr-1.5">{d.id}</span>{d.short[lang]}
                  </th>
                  {SECTOR_WEIGHTS.sectors.map((s) => {
                    const w = SECTOR_WEIGHTS.weights[d.id][s.id]
                    return <td key={s.id} className={`text-center tabular-nums ${w === 3 ? 'font-semibold' : w === 1 ? 'text-muted' : ''}`}>{w}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <p className="mt-3 text-sm text-muted">{t.weightsLegend}</p>
        <p className="mt-3 text-[0.95rem] leading-6">{t.weightsNote}</p>
      </Section>

      <Section title={t.ruleTitle}>
        <ol className="list-decimal pl-5 space-y-2 leading-7">{t.ruleSteps.map((s) => <li key={s}>{s}</li>)}</ol>
        <TableWrap label={t.ruleTitle}>
          <table className="table-hc mt-5 min-w-[26rem]">
            <thead><tr>{t.ruleCols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>{t.rules.map(([l, r]) => <tr key={l}><td className="font-semibold w-20">{l}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </TableWrap>
        <div className="mt-6"><Note>{t.ruleNote}</Note></div>
      </Section>

      <Section title={t.sheetTitle} aside={t.sheetAside}>
        <TableWrap label={t.sheetTitle}>
          <table className="table-hc min-w-[32rem]">
            <thead><tr>{t.sheetCols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {t.sheetRows.map(([d, w, n, why]) => (
                <tr key={d}>
                  <td className="font-serif text-accent">{d}</td>
                  <td className="tabular-nums text-muted">{w}</td>
                  <td className="tabular-nums font-medium">{n}</td>
                  <td>{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <p className="mt-5 leading-7">{t.sheetVerdict}</p>
      </Section>

      <Section title={t.aiTitle} aside={t.aiAside}>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-sans text-sm font-semibold mb-2">{t.counts}</h3>
            <ul className="list-disc pl-5 space-y-1.5 leading-6 text-[0.95rem]">{t.countsList.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold mb-2 text-muted">{t.notCounts}</h3>
            <ul className="list-disc pl-5 space-y-1.5 leading-6 text-[0.95rem] text-muted">{t.notCountsList.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="mt-6"><Note>{t.toolsNote}</Note></div>
      </Section>

      <Section title={t.assistTitle}>
        <div className="space-y-3 leading-7">{t.assist.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>

      <Section title={t.changesTitle}>
        <ul className="list-disc pl-5 space-y-2 leading-7">{t.changes.map((s) => <li key={s}>{s}</li>)}</ul>
      </Section>

      <Section title={t.openTitle}>
        <ul className="list-disc pl-5 space-y-2 leading-7">{t.open.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="mt-6"><a href={REPO_URL + '/blob/main/docs/methodologie.md'} className="link">{t.docLink}</a></p>
        <Sources lang={lang} items={src('steam', 'usco', 'impactbench')} />
      </Section>
    </>
  )
}
