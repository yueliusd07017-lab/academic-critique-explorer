import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Feather,
  Flame,
  MessageSquare,
  Scale,
  ShieldAlert,
  Stamp,
  Video,
} from 'lucide-react';

interface ChapterItem {
  time: number;
  label: string;
  desc: string;
}

const VIDEO_CHAPTERS: ChapterItem[] = [
  { time: 0, label: '00:00', desc: 'Concerts vs. Meetings' },
  { time: 28, label: '00:28', desc: 'Weapon vs. Official Stamp' },
  { time: 49, label: '00:49', desc: 'Masked Robber vs. Legal Plunder' },
  { time: 68, label: '01:08', desc: 'Bastiat’s Warning' },
  { time: 85, label: '01:25', desc: 'Argentina’s >200% Inflation' },
  { time: 157, label: '02:37', desc: 'Milei’s Chainsaw Reforms' },
  { time: 210, label: '03:30', desc: 'Core Boundary of Power' },
];

const SUBSTACK_TITLE =
  'Intellectual Legal Plunder: Why Modern Peer Review and SCI Metrics Are Deadlier Than Medieval Persecution';

const SUBSTACK_SUBTITLE =
  'Javier Milei and Frédéric Bastiat warned that plunder behind an official stamp is far worse than a masked robber. Modern science applies that exact mechanism to ideas—silently eliminating the thinkers and disciplinary theories that Newton’s era still allowed to be born.';

const SUBSTACK_MARKDOWN = `# ${SUBSTACK_TITLE}

*${SUBSTACK_SUBTITLE}*

---

Argentine President Javier Milei recently delivered a piercing aphorism:

> “In developed countries, people enjoy concerts every day; in backward countries, people sit in meetings every day.”

Translate that line into the life of science. In a healthy intellectual culture, scholars build ideas, derive principles, and test truth. In a decadent, bureaucratic academic regime, researchers sit in endless review committees, metric audits, and editorial meetings—policing conformity while suffocating originality.

Yet the sharpest insight in the commentary surrounding Milei’s reforms is his assault on **legal plunder**. Place Milei and the nineteenth-century French economist Frédéric Bastiat beside contemporary academic publishing, and an unsettling truth snaps into focus:

**Modern science’s use of SCI impact factors and peer review to eliminate and drown out the disruptive ideas of a minority is far more terrifying than the physical persecution of the Middle Ages.**

---

## 1. Why “Legal Plunder” Is Deadlier Than Masked Robbery

In Milei’s framework—echoing Bastiat’s 1850 classic *The Law*—illegal robbery and legal plunder look worlds apart on the surface yet share the exact same core: one relies on a weapon, the other on an official stamped document, and both take what belongs to others without their consent.

Why is legal plunder vastly more dangerous?

- **Illegal robbery has clear boundaries:** A robber cannot steal everyone’s wealth. Worse for him, he wears a mask—everyone recognizes him as a criminal, and society stands on guard against him.
- **Legal plunder has almost no boundaries:** It wears no mask. It drapes itself in morality, flies the banner of the “public good,” and stamps its seizures with official statutes.

As Bastiat famously observed:

> “When plunder becomes a way of life for a group of men in a society, over the course of time they create for themselves a legal system that authorizes it and a moral code that glorifies it.”

In Argentina, decades of Peronist populism turned the state into a legal plunder machine: promising “free” subsidies to buy votes, financed by debt, crushing taxes, and nonstop printing presses that silently wiped out ordinary citizens’ savings under >200% inflation and >50% poverty—while empowering a privileged caste that transferred wealth without creating value.

Now look at modern academic publishing through that exact lens.

---

## 2. Peer Review and SCI Metrics: Legalized Suppression of Ideas

When a disruptive minority challenges a fifty-year-old flawed consensus today, nobody drags the thinker to the stake. Instead, the establishment deploys SCI impact factors and anonymous peer review—the academic equivalents of the official stamp and the printing press:

- **No Mask Required:** A medieval inquisitor who burned a book or imprisoned a dissenter wore an unmistakable mask of coercion; everyone knew who held the sword, and persecuted truths gained moral clarity. Today’s editorial desk-rejection wears the spotless white coat of “scientific rigor,” “journal scope,” and “quality assurance.”
- **Bastiat’s Law in Academia:** Once career-advancement monopolies became a way of life for academic cartels, they built a procedural “legal code” authorizing suppression (desk rejections, confidential negative reviews, conflict-of-interest blocks against rebuttals) and a “moral code” glorifying it (impact factors, Q1 prestige, and the fallacy that consensus equals truth).
- **Infinite Drowning Instead of Visible Martyrdom:** An establishment does not even need to publicly debate a dangerous correction. By flooding the literature with millions of metric-compliant papers while filtering minority critiques out of top-indexed journals, it achieves total erasure without ever looking like a censor.

That is **intellectual legal plunder**: stripping independent scholars of visibility, funding, and academic survival from the moral podium of “peer review.”

---

## 3. Newton’s Era Produced Theories; Modern Science Eliminates Thinkers

Defenders of the status quo always protest: *“Without peer review and journal tiers, science would collapse into chaos!”*

Look at the historical scorecard.

The era before modern bureaucratic peer review was perilous in many ways—plagued by political tyranny, religious orthodoxy, and even physical persecution. Yet in that era, **Newton-class figures emerged**, and foundational disciplinary theories were born across mechanics, calculus, optics, thermodynamics, and electromagnetism. Physical coercion could threaten bodies, but it could not stop original thinkers from formulating and publishing revolutionary theoretical systems.

Now look at modern science under the twin shackles of SCI impact factors and closed peer review. What is being systematically eliminated today?

**Not individual bodies—thinkers themselves, and whole disciplinary theories.**

Consider what happens to a young scholar today who refuses to chase hot-topic experiments, refuses to recite flawed consensus formulas, and tries to construct or restore rigorous first-principles theory:

1. They cannot publish in high-impact journals because anonymous defenders of the flawed majority refuse to pass manuscripts that invalidate their own citations.
2. Without high-impact papers, they cannot win grants, tenure, or even a seat in the lab.
3. Even when they publish mathematically airtight corrections in smaller venues or preprints, mainstream literature ignores them—and cites that very silence as “proof” the theory has no merit.

In the Middle Ages, a heresy trial at least put the heresy on the historical record. Modern academic gatekeeping ensures that disruptive thinkers never reach the stage—and that new disciplinary theories are strangled silently in the cradle.

---

## 4. Conclusion: Strip Away the Official Stamp of Intellectual Plunder

Milei’s core principle about governance applies with equal force to science: basic institutions exist to protect foundational rules and open inquiry—not to stand on a moral podium wielding an official stamp to carry out legalized plunder.

Science does not need another impact-factor ranking, another endless evaluation meeting, or another closed-door committee protecting vested cliques. It needs open, unpoliced arenas where ideas face logic and evidence directly—so that future Newtons can think, publish, and overturn error without begging permission from the cartel.
`;

const BSKY_SINGLE_POST =
  'Physical persecution in the Middle Ages still let Newton-class thinkers emerge and new theories be born. Modern science uses SCI impact factors and anonymous peer review—intellectual "legal plunder"—to drown out minority ideas silently in the cradle. New Substack essay:';

const BSKY_THREAD = [
  '1/ Javier Milei’s punchiest line: “Developed countries enjoy concerts every day; backward ones sit in meetings.” In modern science, scholars spend less time seeking truth than policing conformity in endless committees—using SCI metrics & peer review as an official stamp.',
  '2/ Milei & 19th-c. economist Frédéric Bastiat showed why “legal plunder” beats a masked robber: a robber has limits, and everyone sees the crime. Legal plunder wears no mask—it stands on a moral podium, invokes the “public good,” and stamps confiscation with official rules.',
  '3/ Swap currency for visibility, and you see modern publishing: desk rejections wear the white coat of “rigor” and “scope.” Millions of metric-compliant papers flood the feed while minority corrections are locked out—erasing dissent without ever looking like a censor.',
  '4/ Even in Newton’s perilous era, coercive rulers still couldn’t stop foundational theories in calculus, optics, mechanics & EM from being born. Today’s twin shackles—impact factors & closed peer review—don’t just target bodies; they eliminate thinkers & theories silently.',
  '5/ A medieval trial at least left heresy on the historical record. Modern gatekeeping kills disruptive theories in the cradle—then cites the silence as “proof” they lack merit. Time to strip away the official stamp of intellectual plunder. Full essay on Substack:',
];

const COMPARISON_ROWS = [
  {
    dimension: 'Weapon / Tool',
    medieval: 'Sword, stake, prison cell, explicit censorship decree',
    modern: 'SCI impact factor, Q1 rankings, desk rejections, anonymous peer review',
  },
  {
    dimension: 'Visibility / Mask',
    medieval: 'Wears an unmistakable mask of coercion — everyone recognizes the tyrant',
    modern: 'No mask — draped in “quality assurance,” “journal scope,” and moral consensus',
  },
  {
    dimension: 'Bastiat’s Legal & Moral Code',
    medieval: 'Relied on overt authority; persecuted truth still retained moral clarity',
    modern: 'Institutionalizes rejection rules & glorifies consensus metrics as virtue',
  },
  {
    dimension: 'Mechanism of Erasure',
    medieval: 'Visible trial or martyrdom — puts the heresy on the historical record',
    modern: 'Infinite drowning — floods journals with compliant papers while locking critics out',
  },
  {
    dimension: 'Historical Outcome',
    medieval: 'Newton-class thinkers still emerged; foundational disciplinary theories were born',
    modern: 'Eliminates thinkers and strangles new disciplinary theories silently in the cradle',
  },
];

export default function IntellectualLegalPlunder() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const seekTo = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = seconds;
    videoRef.current.play().catch(() => {});
  };

  const fullThreadText = BSKY_THREAD.join('\n\n');

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero Banner */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Stamp className="w-4 h-4" />
              <span>Substack Essay &amp; Bluesky Kit · Mileian Critique of Peer Review</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {SUBSTACK_TITLE}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {SUBSTACK_SUBTITLE}
            </p>
            <p className="text-xs text-slate-500">
              中文核心论题：现代科学利用 SCI 影响因子和同行评审消灭和淹没少数人的颠覆性思想，比中世纪的肉体消灭更可怕——那个时代还有牛顿式的人物与学科理论诞生，现代科学界消灭的是思想家和学科理论。
            </p>
          </div>

          <button
            type="button"
            onClick={() => copyText(SUBSTACK_MARKDOWN, 'substack')}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copiedKey === 'substack' ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied Substack Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Substack Article</span>
              </>
            )}
          </button>
        </div>

        {/* Embedded Video + Chapter Jumps */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
              <Video className="w-4 h-4 text-amber-400" />
              Source Video Commentary: Javier Milei &amp; “Legal Plunder” (合法抢劫)
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Core argument: 00:00–03:40
            </span>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-black">
            <video
              ref={videoRef}
              src="/assets/aistudio/13442817331188549_c8397b5a.mp4"
              controls
              className="w-full max-h-[420px] object-contain"
              preload="metadata"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {VIDEO_CHAPTERS.map((ch) => (
              <button
                key={ch.label}
                type="button"
                onClick={() => seekTo(ch.time)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-500/40 text-xs text-slate-300 hover:text-amber-200 transition cursor-pointer"
              >
                <span className="font-mono text-amber-400 mr-1.5">{ch.label}</span>
                <span>{ch.desc}</span>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">
            Note: The trailing book-promotion segment in the video (after ~03:45) is excluded from the essay to keep focus on Milei, Bastiat, and scientific publishing.
          </p>
        </div>
      </section>

      {/* Full English Substack Essay */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Feather className="w-4 h-4" />
          <span>Full Substack Draft · Ready to Publish</span>
        </div>

        {/* Opening */}
        <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>Argentine President Javier Milei recently delivered a piercing aphorism:</p>
          <blockquote className="border-l-4 border-amber-500 pl-4 py-2 bg-amber-500/5 rounded-r-lg text-slate-100 font-medium italic">
            “In developed countries, people enjoy concerts every day; in backward countries, people sit in meetings every day.”
          </blockquote>
          <p>
            Translate that into the life of science: in a healthy intellectual culture, scholars build ideas, derive principles, and test truth; in a decadent, bureaucratic academic regime, researchers sit in endless review committees, metric audits, and editorial meetings—policing conformity while suffocating originality.
          </p>
          <p>
            Yet the deepest insight in the accompanying commentary on Milei’s reforms comes from his war against <strong className="text-white">legal plunder</strong> (合法抢劫). Put Milei and the nineteenth-century French economist Frédéric Bastiat beside contemporary academic publishing, and a chilling truth snaps into focus:
          </p>
          <p className="text-white font-semibold text-base md:text-lg bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
            Modern science’s use of SCI impact factors and peer review to eliminate and drown out the disruptive ideas of a minority is far more terrifying than the physical persecution of the Middle Ages.
          </p>
        </div>

        {/* Section 1 */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber-400 shrink-0" />
            <span>1. Why “Legal Plunder” Is Deadlier Than Masked Robbery</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            In Milei’s framework—echoing Bastiat’s classic 1850 treatise <em>The Law</em>—illegal robbery and legal plunder look worlds apart on the surface, yet are identical at the core: one relies on a weapon, the other on an official stamped document, and both seize what belongs to others without their consent.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Illegal Robbery
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Has clear boundaries: a robber cannot steal everyone’s wealth. Worse for him, he wears a mask—everyone recognizes him as a criminal, and all of society stands on guard against him.
              </p>
            </div>
            <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-400">
                Legal Plunder
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Has almost no boundaries: it wears no mask. It drapes itself in morality, flies the banner of the “public good,” and stamps its seizures with official statutes.
              </p>
            </div>
          </div>
          <blockquote className="border-l-4 border-indigo-500 pl-4 py-2 bg-indigo-500/5 rounded-r-lg text-slate-100 text-sm md:text-base italic">
            “When plunder becomes a way of life for a group of men in a society, over the course of time they create for themselves a legal system that authorizes it and a moral code that glorifies it.” — Frédéric Bastiat, <em>The Law</em> (1850)
          </blockquote>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            In Argentina, decades of Peronist populism turned the state into a legal plunder machine—politicians buying votes with “free” subsidies, financed by debt, crushing taxes, and nonstop printing presses that silently wiped out ordinary citizens’ savings under &gt;200% inflation and &gt;50% poverty while empowering a privileged caste that transferred wealth without creating value.
          </p>
        </div>

        {/* Section 2 */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>2. Peer Review and SCI Metrics: Legalized Suppression of Ideas</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            When a disruptive minority challenges a fifty-year-old flawed consensus today, nobody drags the thinker to the stake. Instead, the establishment deploys SCI impact factors and anonymous peer review—the academic equivalents of the official stamp and the printing press.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-3.5 border-b border-slate-800">Dimension</th>
                  <th className="p-3.5 border-b border-slate-800 text-amber-300">
                    Medieval Physical Persecution
                  </th>
                  <th className="p-3.5 border-b border-slate-800 text-rose-300">
                    Modern SCI &amp; Peer Review
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.dimension}
                    </td>
                    <td className="p-3.5 text-slate-300">{row.medieval}</td>
                    <td className="p-3.5 text-slate-200">{row.modern}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            That is <strong className="text-white">intellectual legal plunder</strong>: stripping independent scholars of visibility, funding, and academic survival using the moral podium of “peer review.”
          </p>
        </div>

        {/* Section 3 */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-orange-400 shrink-0" />
            <span>3. Newton’s Era Produced Theories; Modern Science Eliminates Thinkers</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Defenders of the status quo always protest: <em>“Without peer review and journal tiers, science would be chaos!”</em> Look at the historical scorecard.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            The era before modern bureaucratic peer review was perilous in many ways—plagued by political tyranny, religious orthodoxy, and even physical persecution. Yet in that era, Newton-class figures emerged, and foundational disciplinary theories were born across mechanics, calculus, optics, thermodynamics, and electromagnetism. Physical coercion could threaten bodies, but it could not prevent original thinkers from formulating and publishing revolutionary theoretical systems.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Under the twin shackles of SCI impact factors and closed peer review, what is being systematically eliminated today? <strong className="text-white">Not individual bodies—thinkers themselves, and whole disciplinary theories.</strong>
          </p>
          <ul className="space-y-2.5 bg-slate-950 border border-slate-800 rounded-xl p-5 text-sm text-slate-300 leading-relaxed list-decimal list-inside">
            <li>
              Independent scholars cannot publish in high-impact journals because anonymous defenders of the flawed majority refuse to pass manuscripts that invalidate their own citations.
            </li>
            <li>
              Without high-impact papers, they cannot win grants, tenure, or academic positions.
            </li>
            <li>
              Even when they publish mathematically airtight corrections in smaller venues or preprints, mainstream literature ignores them—and cites that very silence as “proof” the theory has no merit.
            </li>
          </ul>
          <p className="text-slate-200 font-medium text-sm md:text-base leading-relaxed">
            In the Middle Ages, a heresy trial at least put the heresy on the historical record. Modern academic gatekeeping ensures that disruptive thinkers never reach the stage—and that new disciplinary theories are strangled silently in the cradle.
          </p>
        </div>

        {/* Section 4 */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Stamp className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>4. Conclusion: Strip Away the Official Stamp of Intellectual Plunder</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Milei’s core argument about governance applies with equal force to science: institutions exist to protect foundational rules and open inquiry—not to stand on a moral podium wielding an official stamp to carry out legalized plunder.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Science does not need another impact-factor ranking, another endless evaluation meeting, or another closed-door committee protecting vested cliques. It needs open, unpoliced arenas where ideas face logic and evidence directly—so that future Newtons can think, publish, and overturn error without begging permission from the cartel.
          </p>
        </div>
      </article>

      {/* Bluesky (bsky) Post & Thread Kit */}
      <section className="bg-slate-900 border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-400" />
              <span>Bluesky (bsky.app) Intro &amp; Thread Kit</span>
            </h2>
            <p className="text-xs text-slate-400">
              Every post is tuned strictly under Bluesky’s 300-character limit. Append your published Substack URL to the single intro or post 5/5.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText(fullThreadText, 'bsky-all')}
            className="shrink-0 flex items-center gap-2 px-3.5 py-2 bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copiedKey === 'bsky-all' ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied Full Thread</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy 5-Post Thread</span>
              </>
            )}
          </button>
        </div>

        {/* Single Intro Post */}
        <div className="bg-slate-950 border border-sky-500/25 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Option A · Single Intro Post
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-emerald-400">
                {BSKY_SINGLE_POST.length} / 300 chars
              </span>
              <button
                type="button"
                onClick={() => copyText(BSKY_SINGLE_POST, 'bsky-single')}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-400 text-[11px] text-slate-200 font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'bsky-single' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'bsky-single' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">{BSKY_SINGLE_POST}</p>
        </div>

        {/* 5-Post Thread */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Option B · 5-Post Bluesky Thread
          </div>
          <div className="grid grid-cols-1 gap-3">
            {BSKY_THREAD.map((post, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-sky-300">
                    Post {idx + 1} of {BSKY_THREAD.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-emerald-400">
                      {post.length} / 300 chars
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(post, `bsky-${idx}`)}
                      className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-400 text-[11px] text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === `bsky-${idx}` ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedKey === `bsky-${idx}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{post}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
