import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Feather,
  FileSearch,
  FileText,
  Scale,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

interface TypoCatch {
  printed: string;
  actual: string;
  location: string;
  note: string;
}

const DECIMAL_ERRORS: TypoCatch[] = [
  {
    printed: '706 GHz',
    actual: '7.06 GHz',
    location: 'Page 5 · Right col. · Ref. [34]',
    note: 'Range printed right next to it is 10.75–17.81 GHz (width = 7.06 GHz). Off by 100×!',
  },
  {
    printed: '748 GHz',
    actual: '7.48 GHz',
    location: 'Page 6 · Left col. · Ref. [47]',
    note: 'Table 1 (p. 24) lists 7.48 GHz (10.52–18 GHz) for RGO@imidazole. Off by 100×!',
  },
  {
    printed: '704 GHz',
    actual: '7.04 GHz',
    location: 'Page 6 · Left col. · Ref. [48]',
    note: 'Range printed right next to it is 10.96–18.0 GHz (width = 7.04 GHz). Off by 100×!',
  },
  {
    printed: '176 GHz',
    actual: '17.6 GHz',
    location: 'Page 21 · Right col. · Ref. [188]',
    note: 'Printed as “3.3 GHz (14.3–176 GHz)”—10× past the 18 GHz X/Ku test band!',
  },
];

interface AuditCard {
  id: string;
  location: string;
  title: string;
  badge: string;
  printed: string;
  reality: string;
  impact: string;
}

const AUDIT_CARDS: AuditCard[] = [
  {
    id: 'eps-mu-fallacy',
    location: 'Page 3 · Section 2 · Beneath Eqs. (1) & (2)',
    title: 'Conflating ε_r = μ_r (Infinite Medium) With Metal-Backed Film Z_in',
    badge: 'Core Physics Fallacy',
    printed:
      '“Thus, the closer the values of ε_r and μ_r, the less reflection would be achieved, which indicates that efficient complementarities between the dielectric and magnetic loss and matched impedance characteristics of absorbers need to be realized for high-performance MA.”',
    reality:
      'Eq. (1) models a finite metal-backed film via Z_in, NOT a semi-infinite medium via Z_M = Z₀√(μ_r/ε_r). Setting ε_r = μ_r eliminates only the front-face reflection of a bulk material—in a metal-backed film, it yields strictly monotonic attenuation with ZERO absorption peaks as a function of thickness or frequency.',
    impact:
      'Sets the wrong theoretical compass for all 30 pages and 199 references of the review.',
  },
  {
    id: 'decimals',
    location: 'Pages 5, 6 & 21 (plus “Semplice” on p. 5)',
    title: 'Four Dropped Decimal Points (706 / 748 / 704 / 176 GHz)',
    badge: 'Proofreading Collapse',
    printed:
      'Prints EABs of “706 GHz”, “748 GHz”, and “704 GHz” within two consecutive pages (pp. 5–6), “14.3–176 GHz” on p. 21, and “Semplice optimization” on p. 5.',
    reality:
      'The actual bandwidths are 7.06 GHz, 7.48 GHz, 7.04 GHz, and 14.3–17.6 GHz—the exact numbers appearing inside the review’s own Table 1 (pp. 24–25).',
    impact:
      'Demonstrates that nine co-authors, editors, and peer reviewers did not carefully read even the headline performance figures.',
  },
  {
    id: 'transmitted',
    location: 'Pages 7 (Fig. 3c) · 12 (Fig. 8e) · 17 (Fig. 13f)',
    title: '“Transmission Microwaves” Drawn on a Metal-Backed Model',
    badge: 'Model Contradiction',
    printed:
      'Multiple reproduced mechanism schematics label “Transmission microwaves” (Fig. 3c), “Transmitted waves” (Fig. 8e), and “Transmitted EM wave” (Fig. 13f) exiting the back of the absorber.',
    reality:
      'Eq. (1) on p. 3 explicitly assumes the absorber is “backed by a highly conductive metallic plate.” Behind a metal backing, transmitted wave energy is strictly zero.',
    impact:
      'Reinforces the bulk-material penetration myth instead of showing two-beam destructive interference (R₁ + R₂).',
  },
  {
    id: 'p3-vs-p23',
    location: 'Page 3 (ε_r = μ_r) vs. Page 23 (Quarter-Wavelength)',
    title: 'Quiet Self-Contradiction Between Bulk Matching and λ_m/4',
    badge: 'Logical Conflict',
    printed:
      'Page 3 attributes low reflection to ε_r approaching μ_r; yet Page 23 (right col.) casually invokes “a redshift f_m (the RL_min corresponded frequency) according to the principle of quarter wavelength.[162]”',
    reality:
      'A peak tied to quarter-wavelength thickness is a finite-film wave-interference phenomenon (destructive cancellation between front reflection R₁ and back-reflected emergent wave R₂), NOT a bulk ε_r = μ_r effect.',
    impact:
      'Both narratives sit inside the same 30-page review with zero effort to reconcile them.',
  },
  {
    id: 'refs-and-reviewer',
    location: 'Pages 26–30 (199 Refs) & Cross-Journal Bibliographic Fact',
    title: '199 References, Zero Liu et al. (2018) — & Reviewer Network Overlap',
    badge: 'Gatekeeping Pattern',
    printed:
      'Cites 199 references across 30 pages (with 0 citations to Liu, Yu, Drew, Liu, J. Mater. Sci.: Mater. Electron. 2018, 29:1562–1575, which already corrected the Z_in vs. Z_M confusion).',
    reality:
      'Factual cross-reference: Third author Luo Kong (孔罗) of this AFM 2020 review (co-authored with Academician Hejun Li) subsequently served as a named peer reviewer who approved Academician Jinhui Peng’s Nature Communications (2023) 14:5951 paper—which repeats the identical impedance-matching blind spot.',
    impact:
      'Illustrates how tightly networked academic circles perpetuate the same textbook error across top-tier journals for years.',
  },
];

const QUARTET_ROWS = [
  {
    journal: 'Adv. Funct. Mater. (2020) 30, 2000475',
    team: 'Academician Hejun Li, Qiang Song, Fang Ye & Luo Kong (NPU)',
    scale: '30 pp. · 199 refs · 4 NSFC grants',
    findings:
      'Conflates ε_r = μ_r with metal-backed Z_in; 706/748/704/176 GHz errors; “transmitted waves” diagrams; p. 3 vs. p. 23 conflict',
    link: 'https://pubpeer.com/publications/00751B82D94A47BD2EC442CAAD53E2',
  },
  {
    journal: 'Engineering (2023)',
    team: 'Academician-led flagship paper',
    scale: 'Flagship engineering showcase',
    findings: 'Confuses wave cancellation with “free-space penetration”',
    link: 'https://yueliusd.substack.com/p/when-even-an-academicians-flagship',
  },
  {
    journal: 'Nature Communications (2023) 14:5951',
    team: 'Academician Jinhui Peng & Lei Xu (KUST)',
    scale: '11 pp. · 60 refs (Reviewer: Luo Kong)',
    findings:
      'Circular |Z_in/Z₀| ∈ [0.8, 1.2] claim; PEC schematic shows “transmitted waves”; −72.28 dB pole hype',
    link: 'https://pubpeer.com/publications/D7D00F097BC00C9468BA4C4B2B5DE1',
  },
  {
    journal: 'Nano-Micro Letters (2027) 19:21',
    team: 'Academician Yu Zhou & Xiaoxiao Huang (HIT)',
    scale: '70 pp. · 244 refs · online Aug 2026',
    findings:
      'Missing Z₀ in Eq. (2); broken Debye Eq. (9) & Cole–Cole Eq. (10); Table 2 sign error (+60.2 dB); film/material conflation',
    link: 'https://yueliusd.substack.com/p/70-pages-244-references-broken-undergraduate',
  },
];

const LINKS = {
  pdf: '/assets/aistudio/song2020_258ffbc9.pdf',
  wiley: 'https://onlinelibrary.wiley.com/doi/full/10.1002/adfm.202000475',
  pubpeer: 'https://pubpeer.com/publications/00751B82D94A47BD2EC442CAAD53E2',
  zhihu: 'https://zhuanlan.zhihu.com/p/158914963',
  nmlSubstack:
    'https://yueliusd.substack.com/p/70-pages-244-references-broken-undergraduate',
  engSubstack:
    'https://yueliusd.substack.com/p/when-even-an-academicians-flagship',
};

const ESSAY_TITLE =
  '706 GHz Bandwidths, “Semplice” Proofreading, and the ε_r = μ_r Fallacy: Auditing Academician Hejun Li’s AFM (2020) Review';

const ESSAY_SUBTITLE =
  'Completing the Academician-backed audit quartet: inside Northwestern Polytechnical University’s celebrated 30-page, 199-reference Advanced Functional Materials review—where four 100×/10× decimal errors sailed past peer review right alongside the 50-year impedance-matching blind spot.';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Target Paper: Qiang Song, Fang Ye, Luo Kong, Qingliang Shen, Liyuan Han, Lei Feng, Gaojie Yu, Yuanan Pan & Hejun Li, *"Graphene and MXene Nanomaterials: Toward High-Performance Electromagnetic Wave Absorption in Gigahertz Band Range,"* **Advanced Functional Materials** (2020) 30, 2000475 (30 pp., 199 refs), DOI: 10.1002/adfm.202000475

Funding Cited: NSFC 51821091, 51872234, 51602258, 51727804; FRFCU 3102019JC005; B08040

PubPeer Record: ${LINKS.pubpeer}

Zhihu Feature: ${LINKS.zhihu}

Wiley Link: ${LINKS.wiley}

---

After auditing **Engineering (2023)**, **Nature Communications (2023) 14:5951**, and the 70-page **Nano-Micro Letters (2027) 19:21** review, we add the fourth specimen to the Academician-backed quartet: Northwestern Polytechnical University Academician Hejun Li’s celebrated 30-page *Advanced Functional Materials* (2020) review on graphene and MXene microwave absorbers.

## 1. Conflating ε_r = μ_r (Infinite Medium) With Metal-Backed Film Z_in (p. 3)

On Page 3 (Section 2), right beneath Eqs. (1) and (2) for a **metal-backed film**, the authors conclude: *“Thus, the closer the values of ε_r and μ_r, the less reflection would be achieved.”*

That confuses a finite metal-backed film (governed by \`Z_in\`) with a semi-infinite bulk material (governed by \`Z_M = Z₀√(μ_r/ε_r)\`). When \`ε_r = μ_r\`, an infinite medium shows zero front-surface reflection—yet a **metal-backed film produces zero absorption peaks** as thickness or frequency varies. Meanwhile, on Page 23, the same review casually invokes *“the principle of quarter wavelength”* to explain peak redshift—contradicting its own Page 3 bulk-matching narrative without ever acknowledging destructive wave interference (\`R₁ + R₂\`).

## 2. Four Dropped Decimal Points: 706 GHz, 748 GHz, 704 GHz, and 176 GHz

What makes this *Adv. Funct. Mater.* showcase impossible to excuse as “deep nuance” is the blatant proofreading collapse across Pages 5, 6, and 21:

- **Page 5 (right col., Ref. [34]):** Prints EAB = **706 GHz** (10.75–17.81 GHz) — should be **7.06 GHz**.
- **Page 6 (left col., Ref. [47]):** Prints EAB = **748 GHz** (2.7 mm) — Table 1 (p. 24) shows **7.48 GHz**.
- **Page 6 (left col., Ref. [48]):** Prints EAB = **704 GHz** (10.96–18.0 GHz) — should be **7.04 GHz**.
- **Page 21 (right col., Ref. [188]):** Prints **14.3–176 GHz** — should be **14.3–17.6 GHz**.
- **Page 5 (right col.):** Prints *“Semplice optimization”* instead of *“simple optimization.”*

If nine co-authors, journal editors, and peer reviewers did not catch **706 GHz** printed directly beside **10.75–17.81 GHz**, what chance did they have of catching a subtle 50-year error in wave-interference physics?

## 3. “Transmission Microwaves” on a Metal-Backed Model

In Figs. 3c (p. 7), 8e (p. 12), and 13f (p. 17), reproduced mechanism diagrams draw *“Transmission microwaves” / “Transmitted waves”* exiting the back of the absorber—contradicting Eq. (1) on Page 3, which strictly assumes a highly conductive metallic backing where transmission is zero.

## 4. 199 References, Zero Liu et al. (2018) — and the Reviewer Network

Across 199 references (pp. 26–30), this review completely omits Liu, Yu, Drew & Liu (*J. Mater. Sci.: Mater. Electron.* 2018, 29:1562–1575), which had already published the exact \`Z_in\` vs. \`Z_M\` correction two years earlier. Factually worth noting: third author **Luo Kong (孔罗)** of this *AFM* 2020 review subsequently served as a named peer reviewer who approved Academician Jinhui Peng’s *Nature Communications* (2023) 14:5951 paper—which repeats the identical impedance-matching blind spot.
`;

export default function AfmSong2020Audit() {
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
              <FileSearch className="w-4 h-4" />
              <span>Audit Quartet · Adv. Funct. Mater. (2020) 30, 2000475</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {ESSAY_TITLE}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {ESSAY_SUBTITLE}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 pt-1">
              <span>Audit Author: Yue Liu (刘跃)</span>
              <span>·</span>
              <span>Target: Song, Ye, Kong, …, Li* (CAE Academician, NPU)</span>
              <span>·</span>
              <span>NSFC 51821091 / 51872234 / 51602258 / 51727804</span>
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
                <span>Copied Full Audit</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy English Essay</span>
              </>
            )}
          </button>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-white font-mono">30 pp.</p>
            <p className="text-xs text-slate-400">Adv. Funct. Mater. 2000475</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-amber-300 font-mono">199</p>
            <p className="text-xs text-slate-400">Numbered references (pp. 26–30)</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-rose-400 font-mono">4</p>
            <p className="text-xs text-slate-400">100×/10× GHz decimal errors</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-indigo-300 font-mono">0</p>
            <p className="text-xs text-slate-400">Citations to Liu et al. (2018)</p>
          </div>
        </div>

        {/* Direct Links Bar */}
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={LINKS.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-medium transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Target PDF (30 pp.)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.pubpeer}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>PubPeer Record</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.wiley}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Wiley Full Text</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.zhihu}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Zhihu PR Feature</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* Dropped Decimal Points Visual Grid */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-4">
        <div className="border-b border-slate-800 pb-3 space-y-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <span>Peer-Review QC Snapshot: Four Dropped Decimal Points in GHz</span>
          </h2>
          <p className="text-xs text-slate-400">
            Printed directly in the body text of <em>Adv. Funct. Mater.</em> 2020, 30, 2000475—plus bonus typo <em>“Semplice optimization”</em> on p. 5 (right col.).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DECIMAL_ERRORS.map((err) => (
            <div
              key={err.printed + err.location}
              className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-2"
            >
              <p className="font-mono text-[10px] text-slate-400">{err.location}</p>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-xl font-extrabold text-rose-400 line-through decoration-rose-500/70">
                  {err.printed}
                </span>
                <span className="text-sm font-bold text-emerald-300">→ {err.actual}</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">{err.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Forensic Audit Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Forensic Findings (Pages 3, 5, 6, 7, 12, 17, 21, 23 &amp; 26–30)</span>
        </div>

        <div className="space-y-4">
          {AUDIT_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <p className="font-mono text-xs text-rose-400">{card.location}</p>
                  <h2 className="text-lg font-bold text-white">{card.title}</h2>
                </div>
                <span className="self-start sm:self-center px-2.5 py-1 rounded bg-rose-500/15 border border-rose-500/30 text-[11px] font-mono font-semibold text-rose-300">
                  {card.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    <XCircle className="w-3.5 h-3.5" />
                    Printed in Review
                  </p>
                  <p className="text-xs md:text-sm text-rose-100 leading-relaxed">
                    {card.printed}
                  </p>
                </div>
                <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Physics &amp; Bibliographic Fact
                  </p>
                  <p className="text-xs md:text-sm text-emerald-100 leading-relaxed">
                    {card.reality}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-400">
                <strong className="text-amber-300">Why it matters:</strong> {card.impact}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The Academician-Backed Audit Quartet Table */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Scale className="w-4 h-4" />
          <span>The Academician-Backed Audit Quartet (2020–2027)</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="p-3.5 border-b border-slate-800">Journal &amp; Year</th>
                <th className="p-3.5 border-b border-slate-800">Team / Scale</th>
                <th className="p-3.5 border-b border-slate-800">Documented Failures</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/60">
              {QUARTET_ROWS.map((row) => (
                <tr key={row.journal}>
                  <td className="p-3.5 font-semibold text-white">
                    <a
                      href={row.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-indigo-300 underline decoration-indigo-500/40 underline-offset-2 inline-flex items-center gap-1"
                    >
                      <span>{row.journal}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </td>
                  <td className="p-3.5 text-slate-300">
                    <div>{row.team}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{row.scale}</div>
                  </td>
                  <td className="p-3.5 text-slate-200 leading-relaxed">{row.findings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
            <Feather className="w-4 h-4" />
            <span>Concluding Thesis</span>
          </div>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            When four celebrated flagship papers across <em>Adv. Funct. Mater.</em> (2020), <em>Engineering</em> (2023), <em>Nature Communications</em> (2023), and <em>Nano-Micro Letters</em> (2027)—backed by Academicians, massive NSFC funding, and hundreds of citations—let <strong>706 GHz</strong> typos, broken Debye/Cole–Cole algebra, “transmitted waves” on metal plates, and the 50-year impedance-matching fallacy sail straight through peer review, the problem is unmistakably systemic: <strong>prestige stamps have replaced scientific verification.</strong>
          </p>
          <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-4 flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed">
              Source PDF verified page by page: <em>song2020_258ffbc9.pdf</em> (pp. 1–30, <em>Adv. Funct. Mater.</em> 2020, 30, 2000475). Bibliographic cross-reference: Luo Kong appears as 3rd author here and as a named peer reviewer on p. 11 of <em>Nature Communications</em> (2023) 14:5951.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
