import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Feather,
  Gavel,
  Scale,
  ShieldAlert,
  Video,
} from 'lucide-react';

interface ChapterItem {
  time: number;
  label: string;
  title: string;
}

const VIDEO_CHAPTERS: ChapterItem[] = [
  { time: 0, label: '00:00', title: 'Opening: 22 Years Apart, Only the Tool Changed' },
  { time: 53, label: '00:53', title: 'Part 1: 2003 Chip vs. 2025 Battery Hype' },
  { time: 87, label: '01:27', title: 'Part 2: Sandpaper & Random Seed 42' },
  { time: 211, label: '03:31', title: 'Part 3: Paralyzed Gatekeepers & Blind Trust' },
  { time: 303, label: '05:03', title: 'Part 4: Narrative Outrunning Verification' },
  { time: 370, label: '06:10', title: 'Part 5: The Accountability Vacuum' },
  { time: 462, label: '07:42', title: 'Three Questions: Who Verified? Records? Who Pays?' },
];

const THREE_QUESTIONS = [
  {
    num: '01',
    q: 'Who verified it?',
    detail:
      'Not which prestigious committee stamped a press release, and not how many citations echoed the claim—which named individual actually checked the algebra, physics, or raw data?',
  },
  {
    num: '02',
    q: 'Where are the raw records?',
    detail:
      'Independent reproduction dies behind “available upon request.” Real gatekeeping demands raw curves, instrument files, and transparent derivations that outsiders can audit line by line.',
  },
  {
    num: '03',
    q: 'When it fails, which specific person bears responsibility?',
    detail:
      'If editors, reviewers, academicians, and Distinguished Young Scholars face zero consequences for rubber-stamping falsehoods—or suppressing valid corrections—then the entire review apparatus is an empty ceremony.',
  },
];

const MIRROR_ROWS = [
  {
    dimension: 'Complexity Needed to Catch the Error',
    videoCases:
      'Per video: inspecting chip pins in 2003, or re-running basic checks on public data tables in 2025.',
    microwaveTheory:
      'Elementary right vs. wrong, middle-school algebra, and undergraduate wave superposition.',
  },
  {
    dimension: 'What the Gatekeepers Did',
    videoCases:
      'Per video: appraisal experts and peer reviewers passed glaring anomalies with zero resistance.',
    microwaveTheory:
      'Editors, reviewers, authors, academicians, and Distinguished Young Scholars flood journals with IM papers while collectively rejecting wave mechanics.',
  },
  {
    dimension: 'Who Actually Uncovered the Truth',
    videoCases:
      'Per video: unfunded outsiders (2006 BBS post; 2026 GitHub programmers running verification scripts).',
    microwaveTheory:
      'Independent first-principles critique using already-published experimental datasets.',
  },
  {
    dimension: 'Establishment Response to Crisis',
    videoCases:
      'Per video: “accidental paste” excuse; approving experts walk away untouched with zero accountability.',
    microwaveTheory:
      'Chant “address the issue, not the person” (对事不对人), instantly absolving authorities so nobody bears responsibility.',
  },
];

const ESSAY_TITLE =
  'No One Is Ever Accountable: Why Modern Science Rubber-Stamps Error, Rejects Algebra, and Absolves Its Gatekeepers';

const ESSAY_SUBTITLE =
  'From sandpaper and fixed random seeds to impedance matching theory: when a discipline refuses to attach personal responsibility to monumental errors, darkness becomes the operating system.';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Reference: Yue Liu, *Scientific Accountability: The Case for Personal Responsibility in Academic Error Correction*, Qeios, Preprint, 2025.

---

The most absurd spectacle in modern science can be stated in two plain sentences:

**Impedance matching theory in microwave absorption is wrong. Wave mechanics theory is right.**

Resolving this dispute does not require a particle accelerator, a trillion-dollar consortium, or a Nobel-level breakthrough. It requires only **an elementary-school sense of right and wrong, middle-school algebra, and undergraduate wave superposition**.

And yet all of academia claims it cannot figure it out. Editors cannot figure it out. Reviewers cannot figure it out. Authors cannot figure it out. Academicians (*Yuanshi*) and Distinguished Young Scholars (*Jieqing*) cannot figure it out.

So papers built on the erroneous impedance matching theory continue to pour into journals in massive numbers, while papers presenting the wave mechanics theory of microwave absorption are **collectively rejected by editors and reviewers**.

And the moment a scandal or glaring failure erupts, the academic establishment immediately hides behind a comforting slogan: *“Address the issue, not the person.”* In a single breath, the academicians, Distinguished Young Scholars, editors, and reviewers are absolved of all responsibility. For an error of astonishing magnitude, **not a single individual is held accountable for the outcome**. That—more than any single bad paper—is the unmistakable mark of a dark age in modern science.

---

## 1. Twenty-Two Years Apart, Only the Tool Changed

An accompanying analytical video (*“Hardcore Breakdown: Sandpaper, Random Seeds, and Scientific Gatekeepers”*) captures this exact pathology with ruthless clarity. Comparing the infamous 2003 chip-fraud scandal (Hanxin No. 1) with a widely publicized 2025 battery-paper controversy, the video argues that **two celebrations separated by twenty-two years used the exact same script—only the tool changed**.

- In 2003, as recounted in the video, sanding a commercial logo off a chip was enough to win “domestic first, internationally advanced” endorsement from appraisal authorities, even though a physical pin-count check (144 vs. 208 pins) would have stopped the fraud immediately.
- In 2025, the video highlights reported data anomalies—12,005 values allegedly matching a fixed NumPy random seed (42), alternating mean-constructed values, and 125 values shifted by a constant offset (-32.7)—and rightly notes that **tools and AI did not fabricate the data; humans did**.

What truly failed in both episodes was not the absence of safeguards. **The gate was always standing there. Nobody pulled the switch.**

---

## 2. The Blind-Trust Chain—and Why It Flips Against Truth

The video sketches a fatal chain of blind rubber-stamping:

> Proposal trusts expert appraisal → Funding trusts the proposal → Media trusts official press releases → The public trusts the media.

Every link stamps the previous link without looking once at the primary evidence. When outsiders finally spot the emperor has no clothes—an anonymous forum post in 2006, or unfunded programmers re-running public datasets on GitHub in 2026—the institutions act shocked.

Now observe how that exact same blind-trust chain works in **microwave absorption theory**, only in reverse:

- Editors trust mainstream citation volume and refuse to check the undergraduate wave physics themselves.
- Reviewers defend the half-century-old consensus that underpins their own publication records.
- Funding bodies and prestigious titles (*Yuanshi*, *Jieqing*) reward conformity to the ruling formula rather than mastery of first-principles textbooks.
- When wave mechanics theory proves—with middle-school algebra and wave superposition—that impedance matching confuses a *film* with a *material*, the rubber-stamp machine slams shut and calls the correction “out of scope.”

The failure to catch glaring fabrication and the collective rejection of an elementary theoretical correction are **two faces of the same paralyzed gatekeeper**.

---

## 3. “Address the Issue, Not the Person”: The Accountability Vacuum

Why does the same systemic collapse repeat decade after decade? Because modern academia has perfected an **accountability vacuum**.

As the video observes, even after the 2003 scandal collapsed and titles or grants were clawed back, the approving experts who signed off on “internationally advanced” evaluations faced no meaningful consequences. The message sent to the entire community was unmistakable: **signing your name blindly carries zero risk.**

The same shield protects scientific error today. When decades of erroneous microwave absorption papers are exposed, the establishment instantly chants *“focus on the science, not the people”*—a high-minded slogan repurposed as an immunity decree for powerful authorities, editors, and reviewers.

As argued in *Scientific Accountability: The Case for Personal Responsibility in Academic Error Correction* (Qeios, 2025), **science cannot self-correct when responsibility evaporates into an anonymous “system.”** Error correction requires personal accountability: if you put your prestige, editorial authority, or reviewer vote behind an erroneous consensus—or use your power to block a valid correction—your name belongs to that decision.

---

## 4. Three Questions Before You Ever Applaud Again

Before trusting the next headline, prestigious award, or high-impact consensus paper, set aside the applause and ask the three surgical questions echoed by the video:

1. **Who verified it?** (Which named person checked the algebra, physics, or raw data?)
2. **Where are the raw records?** (Can an independent outsider audit every calculation directly?)
3. **If it goes wrong, which specific person bears responsibility?**

If an academic establishment stammers, deflects, or hides behind *“address the issue, not the person”* when asked those three questions, then regardless of whether the label reads *Nature*, *top-tier SCI*, *Academician*, or *AI breakthrough*, what sits inside the box is still the same old sandpaper.
`;

export default function ScientificAccountability() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [copied, setCopied] = useState(false);

  const seekTo = (sec: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = sec;
    videoRef.current.play().catch(() => {});
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(FULL_ESSAY_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero + Copy + Video */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
              <Gavel className="w-4 h-4" />
              <span>English Essay · Scientific Accountability &amp; Gatekeeper Failure</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {ESSAY_TITLE}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {ESSAY_SUBTITLE}
            </p>
            <p className="text-xs text-slate-500">
              Author: Yue Liu (刘跃) · Paired with uploaded video analysis (<em>砂纸、随机种子与科学守门人</em>, 08:16)
            </p>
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

        {/* Embedded Video + Chapter Jumps */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
              <Video className="w-4 h-4 text-rose-400" />
              Accompanying Video: Sandpaper, Random Seeds, and Scientific Gatekeepers (08:16)
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              2003 vs. 2025 Mirror
            </span>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-black">
            <video
              ref={videoRef}
              src="/assets/aistudio/13442882676812698_5a03f9ad.mp4"
              controls
              preload="metadata"
              className="w-full max-h-[420px] object-contain"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {VIDEO_CHAPTERS.map((ch) => (
              <button
                key={ch.label}
                type="button"
                onClick={() => seekTo(ch.time)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-500/40 text-xs text-slate-300 hover:text-rose-200 transition cursor-pointer"
              >
                <span className="font-mono text-rose-400 mr-1.5">{ch.label}</span>
                <span>{ch.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Core Thesis Callout */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Feather className="w-4 h-4" />
          <span>Full English Essay</span>
        </div>

        {/* Opening */}
        <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>The most absurd spectacle in modern science can be stated in two plain sentences:</p>
          <p className="text-white font-semibold text-base md:text-lg bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
            Impedance matching theory in microwave absorption is wrong. Wave mechanics theory is right.
          </p>
          <p>
            Resolving this dispute requires only{' '}
            <strong className="text-white">
              an elementary-school sense of right and wrong, middle-school algebra, and undergraduate wave superposition
            </strong>
            . Yet editors, reviewers, authors, academicians (<em>Yuanshi</em>), and Distinguished Young Scholars (<em>Jieqing</em>) all claim they cannot figure it out.
          </p>
          <p>
            Papers built on impedance matching are published in massive volume, while wave mechanics papers are{' '}
            <strong className="text-white">collectively rejected by editors and reviewers</strong>. And whenever a crisis erupts, the establishment immediately chants{' '}
            <em>“address the issue, not the person”</em> (对事不对人)—instantly absolving academicians, Distinguished Young Scholars, editors, and reviewers of responsibility. For an error of this magnitude,{' '}
            <strong className="text-rose-300">not a single person bears responsibility for the outcome</strong>. That is the defining hallmark of a dark age in modern science.
          </p>
        </div>

        {/* Section 1 */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>1. Twenty-Two Years Apart, Only the Tool Changed</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            As recounted in the accompanying video, comparing the 2003 chip-fraud scandal (Hanxin No. 1) with a widely debated 2025 battery-paper controversy reveals the exact same script repeating after twenty-two years—only the tool changed: sandpaper in 2003, and alleged script-generated anomalies (12,005 values matching NumPy fixed seed <span className="font-mono">42</span>, alternating mean construction, and 125 values shifted by <span className="font-mono">-32.7</span>) in 2025.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Crucially, the video insists we must not blame AI or tools: AI only screened candidate molecules; humans supplied the motive, scripts, and pasted numbers. The real institutional failure is that{' '}
            <strong className="text-white">the gate was always standing there—nobody pulled the switch</strong>.
          </p>
        </div>

        {/* Section 2 — Structural Mirror Table */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-sky-400 shrink-0" />
            <span>2. The Blind-Trust Chain &amp; Structural Mirror</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            The video traces a fatal chain of blind stamping: <strong>Proposal → Funding → Media → Public</strong>, where each link rubber-stamps the link before it without once examining raw evidence. In microwave absorption, that same paralyzed gatekeeper operates in reverse—mass-publishing an erroneous consensus while locking out an elementary correction.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-3.5 border-b border-slate-800">Dimension</th>
                  <th className="p-3.5 border-b border-slate-800 text-amber-300">
                    2003 &amp; 2025 Scandals (Per Video)
                  </th>
                  <th className="p-3.5 border-b border-slate-800 text-rose-300">
                    IM vs. Wave Mechanics Theory
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                {MIRROR_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.dimension}
                    </td>
                    <td className="p-3.5 text-slate-300 leading-relaxed">{row.videoCases}</td>
                    <td className="p-3.5 text-slate-200 leading-relaxed">{row.microwaveTheory}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3 — Accountability Vacuum */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>3. “Address the Issue, Not the Person”: The Accountability Vacuum</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            When no approving expert faces risk for blindly signing off on an “internationally advanced” verdict—or for rejecting a mathematically sound correction—systemic blindness becomes completely rational. Invoking <em>“address the issue, not the person”</em> after a colossal failure does not protect objectivity; it grants permanent immunity to gatekeepers, editors, reviewers, academicians, and Distinguished Young Scholars.
          </p>
          <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Primary Reference
                </p>
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                  Yue Liu, <em>Scientific Accountability: The Case for Personal Responsibility in Academic Error Correction</em>, Qeios, Preprint, 2025.
                </p>
              </div>
            </div>
            <a
              href="https://www.qeios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-mono transition"
            >
              <span>Qeios.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Section 4 — Three Closing Questions */}
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white">
            4. Three Questions Before You Ever Applaud Again
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {THREE_QUESTIONS.map((item) => (
              <div
                key={item.num}
                className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 font-mono text-xs font-bold text-rose-300">
                    {item.num}
                  </span>
                  <h3 className="text-base font-bold text-white">{item.q}</h3>
                </div>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 pt-1">
            Note: Case details from the 2003 Hanxin No. 1 incident and the 2025/2026 battery controversy are cited strictly as recounted in the user-supplied video commentary.
          </p>
        </div>
      </article>
    </div>
  );
}
