import { Link } from 'react-router-dom'
import { Note, PageHeader, Section, TableWrap } from '../components/Page.jsx'
import Badge from '../components/Badge.jsx'
import { AI_USE, LEVELS, STATUSES, useLang } from '../i18n.js'

// Repères qualitatifs pour la grille « quatre questions ».
const MARK = {
  strong: { glyph: '●', fr: 'Déterminant', en: 'Decisive' },
  strongNa: { glyph: '●', fr: 'Déterminant ou sans objet', en: 'Decisive or not applicable' },
  sub: { glyph: '◐', fr: 'Substantiel', en: 'Substantial' },
  lim: { glyph: '○', fr: 'Limité', en: 'Limited' },
}

const GRID = {
  minus: ['sub', 'lim', 'lim', 'strong'],
  base: ['strong', 'sub', 'sub', 'strong'],
  plus: ['strong', 'strong', 'strongNa', 'strong'],
}

const STATUS_KEYS = ['declared', 'verified', 'unverified']

const T = {
  fr: {
    eyebrow: 'Les niveaux',
    title: 'HC−, HC et HC+',
    lead: 'Chaque niveau résume la part que les personnes ont prise dans la conception, la direction et la réalisation d’une œuvre. Aucun n’est meilleur qu’un autre.',
    detailTitle: 'Chaque niveau en détail',
    observed: 'Ce que l’on observe souvent',
    example: 'Exemple type',
    notMean: 'Ce que cela ne veut pas dire',
    levels: {
      minus: {
        observed: 'Les personnes interviennent surtout pour lancer, choisir et valider. La conception et la fabrication reposent pour l’essentiel sur des éléments générés, automatisés ou repris tels quels.',
        example: 'Un court métrage d’animation produit à partir d’instructions, dont les plans sont choisis et montés sans être retravaillés.',
        notMean: 'Que l’œuvre est moins soignée ou moins personnelle. Ni qu’elle utilise forcément de l’IA.',
      },
      base: {
        observed: 'Les personnes conçoivent ou dirigent une part importante de l’œuvre. Une autre part repose sur des éléments générés, automatisés ou repris sans transformation importante.',
        example: 'Un jeu dont les règles, les niveaux et le code sont conçus par l’équipe, avec de nombreuses illustrations générées et peu retouchées.',
        notMean: 'Un compromis tiède ou un niveau « moyen ».',
      },
      plus: {
        observed: 'Les personnes conçoivent, dirigent et réalisent l’essentiel de l’œuvre, ou transforment en profondeur ce que produisent leurs outils, génératifs ou non.',
        example: 'Une série animée écrite, dessinée et animée par l’équipe. Ou un film dont des milliers de plans générés ont été choisis et retravaillés selon une direction précise.',
        notMean: 'Qu’aucune IA n’a été utilisée, ni que l’œuvre est de meilleure qualité.',
      },
    },
    aiTitle: 'Deux informations distinctes',
    aiAside: 'Utiliser beaucoup d’IA ne veut pas dire contribuer peu.',
    ai: [
      'Le niveau décrit la contribution humaine. L’usage de l’IA générative s’indique à part, par une courte mention.',
      'L’un ne se déduit pas de l’autre. Une équipe peut écrire, diriger et retravailler une œuvre très assistée : HC+ avec une IA étendue. À l’inverse, un produit assemblé à partir de modèles et de banques d’images peut obtenir HC− sans aucune IA.',
    ],
    aiValues: {
      none: 'Aucun contenu génératif conservé dans l’œuvre.',
      assist: 'Outils génératifs utilisés pour préparer ou assister, sans contenu généré conservé tel quel.',
      partial: 'Contenus générés conservés sur des éléments localisés ou secondaires.',
      extensive: 'Contenus générés conservés dans une part importante de l’œuvre.',
    },
    aiLabel: 'Mention IA générative',
    gridTitle: 'Lire un niveau en quatre questions',
    gridAside: 'Profil typique. Une œuvre réelle peut s’en écarter sur une question sans changer de niveau.',
    questions: [
      'Qui prend les décisions créatives ?',
      'Qui conçoit et réalise les éléments ?',
      'Qui transforme ce qui est généré ou repris ?',
      'Qui sélectionne et valide ?',
    ],
    question: 'Question',
    gridNote: 'La validation reste humaine dans les trois cas : quelqu’un décide toujours de publier. Elle pèse donc peu. La conception et la réalisation font la différence.',
    gridLink: 'La méthode détaille dix dimensions et leur pondération par secteur',
    statusTitle: 'Le degré d’assurance',
    statusAside: 'Un niveau s’affiche toujours avec son degré d’assurance.',
    statuses: {
      declared: 'L’auteur ou le producteur a rempli la fiche. Personne d’autre ne l’a contrôlée.',
      verified: 'Une personne extérieure à l’œuvre a examiné la fiche et des justificatifs. C’est une évaluation documentée, pas une certification.',
      unverified: 'Les informations manquent ou n’ont pas pu être confirmées. HC+ n’est jamais attribué par défaut.',
    },
    certNote: 'Une certification indépendante pourrait exister un jour, portée par un organisme dédié. Elle n’existe pas aujourd’hui, et le projet HC ne certifie rien.',
    howVerify: 'Comment se passe l’évaluation',
    noNumbersTitle: 'Pourquoi pas de pourcentage',
    noNumbers: [
      'Un chiffre comme « 80 % humain » semble précis, mais il ne l’est pas. Faut-il compter les heures, les fichiers, les plans, les décisions ?',
      'Une décision de cinq minutes peut orienter tout un film. Des heures d’exécution peuvent peser peu sur le résultat.',
      'L’évaluateur s’aide d’une grille notée, mais le public ne voit qu’un niveau et son profil. Aucun pourcentage de « part humaine » n’est publié.',
    ],
    badgeTitle: 'Le badge',
    badgeRules: [
      'Même couleur et même taille pour les trois niveaux.',
      'Toujours accompagné, sur la fiche, du libellé en toutes lettres et du degré d’assurance.',
      'La mention IA s’affiche à côté, en texte, jamais comme un second badge.',
      'Le signe « − » est un vrai signe moins, plus lisible qu’un tiret. Les lecteurs d’écran annoncent « HC moins ».',
      'Pas d’icône de validation, de bouclier ou de médaille : cela ferait croire à une certification.',
    ],
    badgeNote: 'Changement par rapport à la première version : afficher systématiquement le libellé et le statut à côté du code, pour éviter que « + » soit lu comme « mieux ».',
  },
  en: {
    eyebrow: 'Levels',
    title: 'HC−, HC and HC+',
    lead: 'Each level summarises how much people contributed to the design, direction and making of a work. None is better than another.',
    detailTitle: 'Each level in detail',
    observed: 'What you often see',
    example: 'Typical example',
    notMean: 'What it does not mean',
    levels: {
      minus: {
        observed: 'People mainly start, choose and approve. Design and production rely mostly on elements that are generated, automated or reused as they are.',
        example: 'An animated short produced from prompts, whose shots are picked and edited without being reworked.',
        notMean: 'That the work is less careful or less personal. Nor that it necessarily uses AI.',
      },
      base: {
        observed: 'People design or direct a large part of the work. Another part relies on elements that are generated, automated or reused without much change.',
        example: 'A game whose rules, levels and code are designed by the team, with many illustrations generated and lightly retouched.',
        notMean: 'A lukewarm compromise or an “average” level.',
      },
      plus: {
        observed: 'People design, direct and make most of the work, or deeply rework what their tools produce, generative or not.',
        example: 'An animated series written, drawn and animated by the team. Or a film where thousands of generated shots were selected and reworked to a precise direction.',
        notMean: 'That no AI was used, or that the work is of higher quality.',
      },
    },
    aiTitle: 'Two separate pieces of information',
    aiAside: 'Using a lot of AI does not mean contributing little.',
    ai: [
      'The level describes human contribution. Use of generative AI is shown separately, as a short note.',
      'One does not follow from the other. A team can write, direct and rework a heavily assisted work: HC+ with extensive AI. Conversely, a product assembled from templates and stock images can be HC− with no AI at all.',
    ],
    aiValues: {
      none: 'No generated content kept in the work.',
      assist: 'Generative tools used to prepare or assist, with no generated content kept as is.',
      partial: 'Generated content kept in localised or secondary elements.',
      extensive: 'Generated content kept in a large part of the work.',
    },
    aiLabel: 'Generative AI note',
    gridTitle: 'Reading a level through four questions',
    gridAside: 'Typical profile. A real work can differ on one question without changing level.',
    questions: [
      'Who makes the creative decisions?',
      'Who designs and makes the elements?',
      'Who reworks what is generated or reused?',
      'Who selects and approves?',
    ],
    question: 'Question',
    gridNote: 'Approval stays human at every level: someone always decides to publish. So it carries little weight. Design and making are what set the levels apart.',
    gridLink: 'The method details ten dimensions and how they are weighted by sector',
    statusTitle: 'Level of assurance',
    statusAside: 'A level is always shown with its level of assurance.',
    statuses: {
      declared: 'The author or producer filled in the sheet. No one else has checked it.',
      verified: 'Someone outside the work has reviewed the sheet and supporting records. This is a documented assessment, not a certification.',
      unverified: 'Information is missing or could not be confirmed. HC+ is never given by default.',
    },
    certNote: 'Independent certification could exist one day, run by a dedicated body. It does not exist today, and the HC project certifies nothing.',
    howVerify: 'How assessment works',
    noNumbersTitle: 'Why there is no percentage',
    noNumbers: [
      'A figure like “80% human” looks precise, but it is not. Should we count hours, files, shots or decisions?',
      'A five-minute decision can shape a whole film. Hours of execution can weigh little on the result.',
      'Assessors use a scored grid, but the public only sees a level and its profile. No “human share” percentage is published.',
    ],
    badgeTitle: 'The badge',
    badgeRules: [
      'Same colour and size for all three levels.',
      'Always shown on the title page with the full label and the level of assurance.',
      'The AI note appears next to it as text, never as a second badge.',
      'The “−” is a true minus sign, easier to read than a hyphen. Screen readers announce “HC minus”.',
      'No check mark, shield or medal: these would suggest a certification.',
    ],
    badgeNote: 'Change from the first version: always show the full label and status next to the code, so that “+” is not read as “better”.',
  },
}

export default function Levels() {
  const lang = useLang()
  const t = T[lang]

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section title={t.detailTitle}>
        <div className="space-y-10">
          {Object.keys(LEVELS).map((key) => (
            <article key={key} aria-labelledby={`lvl-${key}`}>
              <div className="flex items-center gap-3">
                <Badge level={key} lang={lang} size="lg" />
                <h3 id={`lvl-${key}`} className="text-xl font-semibold">{LEVELS[key].label[lang]}</h3>
              </div>
              <dl className="mt-4 grid gap-4 sm:grid-cols-3 text-[0.95rem] leading-6">
                <div><dt className="text-muted text-sm mb-1">{t.observed}</dt><dd>{t.levels[key].observed}</dd></div>
                <div><dt className="text-muted text-sm mb-1">{t.example}</dt><dd>{t.levels[key].example}</dd></div>
                <div><dt className="text-muted text-sm mb-1">{t.notMean}</dt><dd>{t.levels[key].notMean}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t.aiTitle} aside={t.aiAside}>
        <div className="space-y-3 leading-7">{t.ai.map((p) => <p key={p}>{p}</p>)}</div>
        <h3 className="font-sans text-sm font-semibold mt-6 mb-2">{t.aiLabel}</h3>
        <dl className="space-y-2 text-[0.95rem] leading-6">
          {Object.keys(AI_USE).map((k) => (
            <div key={k} className="grid sm:grid-cols-[9rem_1fr] gap-x-4">
              <dt className="font-medium">{AI_USE[k][lang]}</dt>
              <dd className="text-muted">{t.aiValues[k]}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={t.gridTitle} aside={t.gridAside}>
        <TableWrap label={t.gridTitle}>
          <table className="table-hc min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col">{t.question}</th>
                {Object.keys(LEVELS).map((k) => (
                  <th key={k} scope="col" className="text-center"><Badge level={k} lang={lang} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.questions.map((q, i) => (
                <tr key={q}>
                  <th scope="row" className="!normal-case !tracking-normal !text-[0.95rem] !text-ink !font-normal !border-line">{q}</th>
                  {Object.keys(LEVELS).map((k) => {
                    const m = MARK[GRID[k][i]]
                    return (
                      <td key={k} className="text-center">
                        <span aria-hidden="true" className="block text-lg leading-none text-accent">{m.glyph}</span>
                        <span className="text-xs text-muted">{m[lang]}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <p className="mt-5 leading-7">{t.gridNote}</p>
        <p className="mt-3"><Link to={`/${lang}/method`} className="link">{t.gridLink}</Link></p>
      </Section>

      <Section title={t.statusTitle} aside={t.statusAside}>
        <dl className="space-y-4 leading-7">
          {STATUS_KEYS.map((s) => (
            <div key={s}>
              <dt className="font-medium">{STATUSES[s][lang]}</dt>
              <dd className="text-muted">{t.statuses[s]}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6"><Note>{t.certNote}</Note></div>
        <p className="mt-5"><Link to={`/${lang}/verification`} className="link">{t.howVerify}</Link></p>
      </Section>

      <Section title={t.noNumbersTitle}>
        <div className="space-y-3 leading-7">{t.noNumbers.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>

      <Section title={t.badgeTitle}>
        <div className="flex flex-wrap items-center gap-6 mb-6" aria-hidden="true">
          <span className="flex gap-2"><Badge level="minus" lang={lang} /><Badge level="base" lang={lang} /><Badge level="plus" lang={lang} /></span>
          <span className="flex gap-2 bg-ink rounded px-3 py-2"><Badge level="minus" lang={lang} tone="dark" /><Badge level="base" lang={lang} tone="dark" /><Badge level="plus" lang={lang} tone="dark" /></span>
        </div>
        <ul className="list-disc pl-5 space-y-2 leading-7">{t.badgeRules.map((r) => <li key={r}>{r}</li>)}</ul>
        <div className="mt-6"><Note>{t.badgeNote}</Note></div>
      </Section>
    </>
  )
}
