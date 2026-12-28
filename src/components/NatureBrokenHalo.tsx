import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Feather,
  Flame,
  MessageSquare,
  Scale,
  ShieldAlert,
} from 'lucide-react';

interface PillarItem {
  num: string;
  title: string;
  subtitle: string;
  points: string[];
}

interface CommentTheme {
  theme: string;
  sampleHandle: string;
  summary: string;
  tag: string;
}

const THREE_PILLARS: PillarItem[] = [
  {
    num: '01',
    title: 'The Sprawling Brand Family & High-Fee OA Pipeline',
    subtitle: 'Blurred prestige turned into a commercial revenue engine',
    points: [
      'A bewildering hierarchy—flagship Nature alongside Nature Communications, Nature Medicine, Nature Physics, Nature Human Behaviour, and dozens more—lets institutions and authors blur sub-journals into a vague “Nature-series” badge.',
      'Intermediaries and promotional PR exploit this ambiguity, repackaging lower-barrier sister-journal publications as “top-tier Nature breakthroughs” for career titles and talent awards.',
      'Per the December 2026 Toutiao commentary, commercialized OA models prioritize article processing charges (APCs) over rigorous verification—noting reports that the Chinese Academy of Sciences halted public-fund APC payments for 30+ high-priced journals including Nature Communications in March 2026 (citing USD 7,350 per paper and roughly RMB 240 million annually from Chinese scholars).',
    ],
  },
  {
    num: '02',
    title: 'Flagship Failures & “Copy-Paste” Excuses',
    subtitle: 'Repeated raw-data anomalies slipping past elite peer review',
    points: [
      'Even in the flagship journal—not merely commercial sub-journals—serious data-integrity disputes continue to surface publicly after publication.',
      'The Toutiao piece cites a December 2026 structural biology paper accused of having 380 identical values out of 404 points across two records (with 24 altered entries, missing minus signs, and substituted digits), alongside a 2024 Nature paper flagged on PubPeer for duplicated values in Extended Data Fig. 9a.',
      'In both cases, the reported response boiled down to “copy-paste misalignment” and a promise of correction. When reviewers never audit raw records line by line, prestige rests on blind assumption rather than verification.',
    ],
  },
  {
    num: '03',
    title: 'The Academic Crown Corrupting the Ecosystem',
    subtitle: 'Replacing scientific inquiry with cover-page worship',
    points: [
      'If Academician titles represent the peak of personal “hats,” a flagship Nature paper acts as the crown jewel of journals—unlocking fast-track promotions, talent grants, and large cash bonuses.',
      'This incentive turns “Is this problem genuinely important?” into “Can we package this to sell to Nature?” Ten-year foundational projects stall for lack of impact factor, while glossy packaging wins funding and prestige.',
      'Worse, academia begins remembering the publisher instead of the discovery—the intellectual equivalent of praising a book’s printing press without knowing who wrote it or whether its claims are true.',
    ],
  },
];

const COMMENT_THEMES: CommentTheme[] = [
  {
    theme: 'Reproducibility Doubt',
    sampleHandle: '不凡宇宙l',
    tag: 'Verification',
    summary:
      'Readers cited claims that only a small minority (one commenter stated roughly three in ten) of Nature papers can be fully reproduced, characterizing much of the remaining journal ecosystem as low-value filler.',
  },
  {
    theme: 'Exorbitant Fees vs. Weak Vetting',
    sampleHandle: 'SZ.JG / 幸福奶酪QU',
    tag: 'Business Model',
    summary:
      'Sharp anger targeted high APC fees paired with porous screening, with multiple commenters urging strict oversight, warning-list status, or a temporary halt to rectify rampant low-grade fabrication.',
  },
  {
    theme: 'Value-System Distortion',
    sampleHandle: '毛林繁 / 博学多才的饼干OkJ',
    tag: 'Incentives',
    summary:
      'Commenters argued that blind domestic worship of the Nature masthead—and the lucrative rewards attached to it—turned the journal into the centerpiece of an academic vanity fair.',
  },
  {
    theme: 'Insider Circles & Desk Rejections',
    sampleHandle: '南人北地南来北往 / 风趣河流eN',
    tag: 'Gatekeeping',
    summary:
      'Independent scholars echoed frustrations over opaque editorial cliques: solo-author submissions facing brisk desk rejection while well-networked insiders glide through.',
  },
  {
    theme: 'Calls to Strip the Halo',
    sampleHandle: 'wang老土 / 月伴星舞',
    tag: 'Blacklisting',
    summary:
      'From calling for formal warning labels to branding the journal an “academic landfill,” the thread converged on disbelief that such repeated controversies still leave the brand untouched.',
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Public Perception Today',
    surfaceView: 'Only a few embarrassing scandals punctured the mystique of Nature.',
    deeperReality:
      'Lifting the veil is merely step one. The massive volume of low-value, flawed, and unverified papers published under the brand remains largely unexamined.',
  },
  {
    dimension: 'Handling of Crude Data Errors',
    surfaceView: 'Treated as isolated oversights resolved politely via “errata” or “paste mistakes.”',
    deeperReality:
      'Repeated elementary anomalies gain protective legitimacy through the journal stamp, shielding weak or fabricated work instead of exposing it.',
  },
  {
    dimension: 'Root Driver of the Crisis',
    surfaceView: 'Blamed solely on a handful of bad authors or one greedy publisher.',
    deeperReality:
      'A systemic pact: commercial publishing profits from prestige pricing while university and funding bureaucracies outsource evaluation to a journal cover.',
  },
  {
    dimension: 'Impact on Real Science',
    surfaceView: 'Supposedly promotes “cutting-edge breakthroughs” to the world.',
    deeperReality:
      'Acts as a bad-money-drives-out-good engine—rewarding glossy packaging and insider networks while starving quiet, foundational theoretical and experimental work.',
  },
];

const ESSAY_TITLE =
  'Only the Veil Has Been Lifted: Why Nature Still Sits on a Pedestal While Publishing Garbage, Shielding Fraud, and Corrupting Global Science';

const ESSAY_SUBTITLE =
  'Exposing the prestige mystique of Nature is only the beginning. The deeper crisis—industrialized low-grade papers, protective whitewashing of crude data errors, and a global evaluation regime that still worships the masthead—is not one journal’s scandal, but a systemic failure of modern science.';

const SOURCE_URL = 'https://www.toutiao.com/article/7719553580511887901/';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Source Reference: Viral Toutiao Commentary, *“Nature is nearly an ‘academic psoriasis’—why isn’t it on the blacklist yet?”* (by 月伴星舞, December 15, 2026) — ${SOURCE_URL}

---

Most observers still treat the growing backlash against *Nature* as a public-relations stumble: a prestigious crown temporarily tarnished by a few awkward retractions. That misses the heart of the crisis.

**Only the mystical veil surrounding *Nature* has been pulled back.** The far larger, far more destructive reality—that *Nature* routinely publishes vast quantities of low-grade, flawed, and scientifically hollow papers—has barely begun to draw serious scrutiny. Worse still, when crude data anomalies or outright fabrications come to light, the *Nature* apparatus too often acts as a shield rather than a court of truth—lending credibility to questionable claims and smoothing over glaring failures with polite “copy-paste” errata.

**This is no longer a problem of one journal.** It is a symptom of an academic culture so thoroughly captured by brand worship that *Nature* can be caught repeatedly in elementary failures and **still remain enthroned on its pedestal**.

---

## 1. The Commercialized Brand Empire—and the End of Honest Screening

As highlighted in the December 2026 Toutiao commentary that sparked fierce debate across Chinese academic circles, the modern *Nature* brand bears little resemblance to the lean, singular journal of past decades.

Today, a sprawling family of flagship, sister, and sub-journals—*Nature Communications*, *Nature Medicine*, *Nature Physics*, *Nature Human Behaviour*, and dozens more—creates deliberate prestige blur. Institutions and intermediaries routinely fold lower-barrier sub-journal articles into a glowing “Nature-series” label, turning a commercial imprint into a high-priced career commodity.

The commentary notes that when open-access profit becomes the core engine, article processing charges (APCs) climb while scrutiny erodes. It points to reports that beginning in March 2026, the Chinese Academy of Sciences stopped using public funds to pay APCs for more than 30 high-fee journals, including *Nature Communications*—citing fees of **$7,350 per article** and roughly **RMB 240 million a year** flowing from Chinese scholars to a single journal. Calling that “academic publishing” stretches the word beyond recognition; it reads like paying protection money to a prestige cartel with taxpayer funds.

---

## 2. Crude Errors, Endless Errata, and Institutional Whitewashing

If commercialized sub-journals could be shrugged off as revenue farms, repeated failures inside the flagship *Nature* shatter every remaining excuse.

The commentary cites two stark examples involving Chinese research groups that drew public scrutiny:
- **A December 2026 structural biology paper** flagged over two experimental records in which **380 of 404 data points were allegedly identical**, while the remaining **24 showed apparent manual alterations**—vanishing minus signs and substituted digits. The reported explanation: “paste misalignment” and differing formulas, awaiting correction.
- **A 2024 *Nature* paper** flagged on PubPeer because two data points in the first row of Extended Data Fig. 9a had been duplicated into the third row—again excused as a “copy-paste mistake” destined for an erratum.

And remember: those are merely the cases publicly caught in one country’s spotlight. Peer review does not audit raw instrument files line by line; it assumes honesty as a default. When that assumption breaks—whether through carelessness, pressure, or deliberate fraud—the journal’s “gold-standard” aura does not stop bad science. Instead, **it launders it**, stamping a prestigious logo onto defective work and softening exposure into administrative housekeeping.

That is why the issue extends far beyond bad authors. When a flagship venue publishes crude, easily spotted anomalies and protects reputations with cosmetic corrections rather than rigorous accountability, it effectively stands behind and whitewashes the failure.

---

## 3. Why *Nature* Remains on the Pedestal—Even After Losing Its Halo

Reader frustration under the Toutiao article captured a sentiment mainstream institutions refuse to acknowledge:
- Commenters pointed to widespread reproducibility doubts (one claiming only roughly three in ten *Nature* articles can be fully reproduced) and condemned exorbitant APCs paired with lax screening.
- Others described a closed circle of editorial gatekeepers—where independent, solo-author submissions are quickly desk-rejected while insider networks sail through.
- Above all, sharp observers recognized the deeper pathology: **the problem is not merely *Nature* selling a crown; it is an entire evaluation system desperate to buy one.**

In today’s academic ecosystem, a flagship *Nature* paper functions as a fast-track passport to full professorships, talent hats, massive research budgets, and instant institutional stardom. The guiding question shifts from *“Is this problem true and important?”* to *“Can we package this to clear *Nature*?”* Slow, deep, foundational inquiry is starved; glossy, metric-friendly storytelling wins.

The absurdity reaches a comic extreme: scholars now talk about papers by remembering **which journal published them**, not **who discovered what or whether the claim survives physics**. It is like praising a book solely for its printing house without reading a single page.

---

## 4. Beyond Blacklists: Pulling the Pedestal Down

Should a journal plagued by high-fee commercialization, repeated crude data scandals, and opaque gatekeeping face strict oversight, public-fund restrictions, and formal de-mythologizing? **Yes.**

Yet simply adding *Nature* to a blacklist will never cure the disease on its own. As long as evaluation committees worship impact factors and mastheads as hard currency, opportunistic players will simply build or chase the next golden stamp.

What truly needs to collapse is not just one magazine’s halo, but the system that rewards **journal prestige over verifiable truth**—the same system that mass-publishes defective and fabricated papers while shutting its doors to rigorous foundational corrections.

Academic dignity has never been created by a glossy cover. Until science judges work by raw evidence, first principles, and personal accountability—rather than who bought the loudest megaphone—the shadow of *Nature* will keep darkening the entire house of scholarship.
`;

export default function NatureBrokenHalo() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(FULL_ESSAY_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero Banner */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
              <Flame className="w-4 h-4" />
              <span>English App Essay · Deconstructing the Nature Pedestal</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {ESSAY_TITLE}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {ESSAY_SUBTITLE}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
              <span>Author: Yue Liu (刘跃)</span>
              <span>·</span>
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 underline decoration-indigo-500/40 underline-offset-2"
              >
                <span>Source Commentary (Toutiao, Dec 15, 2026)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied Full Essay</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy English Essay</span>
              </>
            )}
          </button>
        </div>

        {/* Core Thesis Highlight */}
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-300">
            Central Thesis
          </p>
          <p className="text-sm md:text-base text-white font-semibold leading-relaxed">
            Lifting the veil of mystique around <em>Nature</em> is only the surface event. The far more dangerous scandal—that <em>Nature</em> routinely publishes low-grade, flawed papers, provides institutional cover for crude anomalies, and still remains worshiped on an unshaken pedestal—exposes a systemic crisis across all of modern academia, not a single journal’s lapse.
          </p>
        </div>

        {/* Key Numbers Referenced in the Source Commentary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-amber-300 font-mono">$7,350</p>
            <p className="text-xs text-slate-300">
              Reported single-article APC for <em>Nature Communications</em> cited in the source commentary.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-rose-300 font-mono">¥240M/yr</p>
            <p className="text-xs text-slate-300">
              Estimated annual APC outflow from Chinese scholars to one journal alone (as cited in the article).
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-indigo-300 font-mono">380 / 404</p>
            <p className="text-xs text-slate-300">
              Allegedly identical data points across two records in a Dec 2026 structural biology paper flagged online.
            </p>
          </div>
        </div>
      </section>

      {/* Main English Essay Body */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Feather className="w-4 h-4" />
          <span>Full English Essay</span>
        </div>

        {/* Opening */}
        <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>
            Many observers still treat the rising backlash against <em>Nature</em> as a temporary public-relations bruise—a prestigious crown smudged by a few awkward retractions. That reading misses the heart of the crisis.
          </p>
          <p>
            <strong className="text-white">
              Only the mystical veil surrounding <em>Nature</em> has been lifted.
            </strong>{' '}
            The far larger and far more damaging reality—that <em>Nature</em> publishes huge volumes of low-grade, flawed, and scientifically empty papers—has barely received serious attention. Worse, when crude data anomalies or fabrications are exposed, the prestige machine too often acts as a shield rather than a court of truth: lending authority to weak claims and smoothing over glaring failures with polite “copy-paste” errata.
          </p>
          <p>
            <strong className="text-rose-300">
              This is no longer one journal’s malfunction.
            </strong>{' '}
            It is the defining pathology of an academic establishment so captured by brand worship that a journal can stumble repeatedly through elementary failures and still sit undisturbed on its pedestal.
          </p>
        </div>

        {/* Three Structural Pillars */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Three Structural Reasons the Brand Drew “Blacklist” Calls</span>
          </h2>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
            Synthesizing the three core arguments from the December 15, 2026 Toutiao commentary (<em>月伴星舞</em>), framed within the broader critique of modern academic publishing:
          </p>
          <div className="space-y-4">
            {THREE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 font-mono text-xs font-bold text-rose-300">
                    {pillar.num}
                  </span>
                  <h3 className="text-base md:text-lg font-bold text-white">{pillar.title}</h3>
                  <span className="text-xs text-slate-500">— {pillar.subtitle}</span>
                </div>
                <ul className="space-y-2 text-xs md:text-sm text-slate-300 list-disc pl-5 leading-relaxed">
                  {pillar.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Surface vs Deeper Reality Comparison */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-sky-400 shrink-0" />
            <span>Surface Scandal vs. Systemic Reality</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-3.5 border-b border-slate-800">Dimension</th>
                  <th className="p-3.5 border-b border-slate-800 text-amber-300">
                    What People Usually Notice
                  </th>
                  <th className="p-3.5 border-b border-slate-800 text-rose-300">
                    The Deeper Crisis Still Ignored
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.dimension}
                    </td>
                    <td className="p-3.5 text-slate-300 leading-relaxed">{row.surfaceView}</td>
                    <td className="p-3.5 text-slate-200 leading-relaxed">{row.deeperReality}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Public Pulse / Comment Synthesis */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Voices from the Comment Thread: Public Disillusionment</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            Summary of recurring themes from reader responses under the December 2026 Toutiao article (paraphrased in English for clarity; attributed to original comment handles):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMMENT_THEMES.map((item) => (
              <div
                key={item.theme}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">{item.theme}</h3>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.summary}</p>
                <p className="text-[11px] text-slate-500 font-mono">
                  Referenced handles: {item.sampleHandle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Argument */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>Beyond Blacklists: Dismantling the Pedestal</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            From an academic-integrity standpoint, a prestige brand beset by repeated crude anomalies deserves strict scrutiny. From a public-finance standpoint, high-fee commercial journals deserve hard spending limits. Yet simply placing <em>Nature</em> on a warning list cannot cure the disease by itself. As long as hiring, promotion, and funding committees keep treating a magazine masthead as hard currency, careerists will always find the next golden stamp.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Real reform begins when we reject cover-page superstition altogether and restore judgment to{' '}
            <strong className="text-white">
              raw evidence, first principles, independent reproduction, and personal accountability
            </strong>
            . True scientific dignity has never been created by a glossy cover—and the longer academia refuses to pull down that pedestal, the deeper the shadow of low-grade science grows.
          </p>

          <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  Source Attribution Note
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Specific figures, case reports (2024 &amp; Dec 2026 data disputes, March 2026 CAS APC policy), and commenter viewpoints are cited as reported in the December 15, 2026 Toutiao commentary by <em>月伴星舞</em>.
                </p>
              </div>
            </div>
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-mono transition"
            >
              <span>Toutiao Article</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
