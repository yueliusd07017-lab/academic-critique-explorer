import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Feather,
  FileText,
  Scale,
  SearchCheck,
  ShieldAlert,
  XCircle,
  ZoomIn,
} from 'lucide-react';

interface EquationAuditItem {
  id: string;
  location: string;
  title: string;
  severity: string;
  printed: string;
  correct: string;
  proof: string;
  impact: string;
}

const EQUATION_AUDITS: EquationAuditItem[] = [
  {
    id: 'eq1-2',
    location: 'Page 4 · Section 2.1 · Eqs. (1) & (2)',
    title: 'Missing Z₀ in Intrinsic Wave Impedance Z_r',
    severity: 'Dimensional Error (×376.73 Ω)',
    printed: 'Z = |Z_r / Z₀|,   Z_r = √(μ_r / ε_r),   Z₀ = √(μ₀ / ε₀)',
    correct: 'Z_M = Z₀ · √(μ_r / ε_r) = √(μ_r μ₀ / (ε_r ε₀))   ⇒   |Z_M / Z₀| = |√(μ_r / ε_r)|',
    proof:
      'Because Eq. (2) defines Z_r without Z₀, dividing Eq. (2) into Eq. (1) yields Z = |√(μ_r / ε_r) / Z₀|. With Z₀ ≈ 376.73 Ω, this quantity is dimensionless-broken (units of Ω⁻¹) and off by nearly three orders of magnitude.',
    impact:
      'Directly invalidates the prose immediately below Eq. (2): “when the value of Z approaches to 1, it indicates excellent impedance matching.”',
  },
  {
    id: 'eq3',
    location: 'Page 4 · Section 2.1 · Eq. (3) & Prose',
    title: 'Claiming Dimensional Z_in (in Ohms) Approaches 1',
    severity: 'Unit & Symbol Confusion',
    printed:
      'Z_in = Z₀ √(μ_r / ε_r) tanh(j (2π f d / c) √(μ_r ε_r))  —  prose: “A value of Z_in approaching 1 signifies superior impedance matching.”',
    correct:
      'Impedance matching of the whole metal-backed film occurs when Z_in → Z₀ (≈ 376.73 Ω), i.e., the normalized ratio |Z_in / Z₀| → 1.',
    proof:
      'Eq. (3) multiplies by Z₀, so Z_in carries units of ohms (Ω). Ironically, the authors’ own Eq. (14) on Page 7 prints RL (dB) = 20 log |(Z_in − Z₀)/(Z_in + Z₀)|, proving RL → −∞ at Z_in = Z₀, not Z_in = 1 Ω.',
    impact:
      'Repeats the classic copy-pasted boilerplate confusion between Z_in (dimensional film input impedance), Z_in/Z₀ (normalized film impedance), and Z_M (infinite-medium characteristic impedance).',
  },
  {
    id: 'eq9',
    location: 'Page 5 · Section 2.2.1 · Eq. (9)',
    title: 'Extraneous ε_∞ Factor in Debye Imaginary Permittivity',
    severity: 'Self-Contradicting Algebra',
    printed: 'ε″ = ε_∞ · [ (ε₀ − ε_∞) / (1 + ω²τ²) ] · ωτ',
    correct: 'ε″ = [ (ε₀ − ε_∞) / (1 + ω²τ²) ] · ωτ   (with sign − in ε′ − jε″ convention)',
    proof:
      'The standard Debye dispersion relation contains no leading ε_∞ multiplier. Just one page later, the authors’ own Eq. (12) on Page 6 prints ε″ = ε_p″ + ε_c″ = [(ε₀ − ε_∞)/(1 + ω²τ²)]ωτ + σ/(ωε₀), silently dropping the extraneous ε_∞.',
    impact:
      'Contradicts both textbook electrodynamics and the authors’ own consecutive equation on the next page—showing nobody checked the derivation during writing or review.',
  },
  {
    id: 'eq10',
    location: 'Page 5 · Section 2.2.1 · Eq. (10)',
    title: 'Broken Cole–Cole Semicircle Equation',
    severity: 'Fails High-School Algebra',
    printed: '(ε′ − ε_∞)² + (ε″)² = (ε₀ − ε_∞)²',
    correct: '[ ε′ − (ε₀ + ε_∞) / 2 ]² + (ε″)² = [ (ε₀ − ε_∞) / 2 ]²',
    proof:
      'Test the high-frequency limit ω → ∞, where ε′ → ε_∞ and ε″ → 0: the printed LHS becomes (ε_∞ − ε_∞)² + 0² = 0, while the RHS remains (ε₀ − ε_∞)² ≠ 0. It fails at every finite frequency ω > 0 and only accidentally agrees at ω = 0.',
    impact:
      'The printed formula does not even describe the Debye/Cole–Cole semicircle of center ((ε₀+ε_∞)/2, 0) and radius (ε₀−ε_∞)/2 derived rigorously in Liu et al. (2018), Eqs. (22)–(23) & (28)–(30).',
  },
  {
    id: 'bonus',
    location: 'Page 57 · Table 2 · Row MoS₂/FeS₂',
    title: 'Bonus QC Check: Missing Minus Sign on RL_min',
    severity: 'Table Proofreading Lapse',
    printed: 'MoS₂/FeS₂  |  RL_min (dB) = 60.2  |  d = 2.0 mm  |  Ref. [90]',
    correct: 'RL_min (dB) = −60.2 dB (passive reflection loss must be ≤ 0 dB)',
    proof:
      'In the review’s master summary table (Table 2, p. 57), the MoS₂/FeS₂ entry reports +60.2 dB instead of −60.2 dB, whereas p. 34 discusses −60.2 dB for the same Ref. [90].',
    impact:
      'A small but telling symptom of the broader quality-control vacuum spanning 70 pages, seven co-authors, and peer review.',
  },
];

const SOURCE_LINKS = {
  substackCurrent:
    'https://yueliusd.substack.com/p/70-pages-244-references-broken-undergraduate',
  substackPrev:
    'https://yueliusd.substack.com/p/when-even-an-academicians-flagship',
  pubpeer: 'https://pubpeer.com/publications/F51E607D7D639588DDD24B7A75583A',
  doi: 'https://doi.org/10.1007/s40820-026-02266-w',
  hitNews: 'https://mse.hit.edu.cn/2026/0825/c16894a400078/page.htm',
  pdfTarget:
    '/assets/aistudio/Advances_in_TMDs-Based_Electromagnetic_Wave_Absorbers__From_Structural_Engineering_to_Multicomponent_Synergy_ec86c102.pdf',
  pdfLiu2018: '/assets/aistudio/a1_b5c52768.pdf',
  imgEq22_23: '/assets/aistudio/image_5e383f32.png',
  imgEq28_30: '/assets/aistudio/image_c199c361.png',
};

const ESSAY_TITLE =
  '70 Pages, 244 References, and Broken Undergraduate Algebra: A Forensic Audit of an Academician-Coauthored Nano-Micro Letters Review';

const ESSAY_SUBTITLE =
  'How a celebrated 2026/2027 review from Harbin Institute of Technology (co-authored by Academician Yu Zhou) omits Z₀, breaks the Debye and Cole–Cole equations, repeats the 50-year impedance-matching fallacy—and ignores Wave Mechanics Theory across 244 citations.';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Target Paper: Yuefeng Yan, Anqi Lun, Boshi Gao, Yuhao Liu, Dechang Jia, Yu Zhou, Xiaoxiao Huang, *"Advances in TMDs-Based Electromagnetic Wave Absorbers: From Structural Engineering to Multicomponent Synergy,"* **Nano-Micro Letters** (2027) 19:21 (published online August 3, 2026), DOI: ${SOURCE_LINKS.doi}

Funding Cited: NSFC 525B2034, 52432002, 52372041; HIT.DZJJ.2025002

PubPeer Record: ${SOURCE_LINKS.pubpeer}

HIT News Report (Aug. 25, 2026): ${SOURCE_LINKS.hitNews}

Previous Academician Case (*Engineering*, 2023): ${SOURCE_LINKS.substackPrev}

Substack Essay: ${SOURCE_LINKS.substackCurrent}

---

In an earlier analysis (*When Even an Academician’s Flagship Paper Confuses Wave Cancellation With “Free-Space Penetration”*), we documented how a flagship *Engineering* paper fell straight into the impedance-matching trap.

Now comes an even larger specimen of the same institutional pathology: a **70-page, 244-reference review** published online on August 3, 2026 in *Nano-Micro Letters* (Vol. 19, 2027, Article 21) by Harbin Institute of Technology (co-authored by Academician Yu Zhou and corresponding author Xiaoxiao Huang) and Civil Aviation University of China—prominently celebrated on the HIT School of Materials Science and Engineering portal.

Open the PDF and inspect just **Pages 3 to 7**—the theoretical foundation upon which all 70 pages rest. Not only does this showcase review omit Wave Mechanics Theory across all 244 references; its opening equations contain glaring undergraduate-level dimensional, algebraic, and conceptual errors that sailed past seven co-authors, editors, and peer reviewers completely undetected.

---

## 1. Page 4: Missing Z₀ and Confusing Z_in (Ohms) With Dimensionless Ratio

In Section 2.1 (*Impedance Matching Characteristic*, Page 4), Equations (1) and (2) print:

- Eq. (1): \`Z = |Z_r / Z_0|\`
- Eq. (2): \`Z_r = sqrt(mu_r / eps_r)\`, \`Z_0 = sqrt(mu_0 / eps_0)\`

**The authors omitted Z₀ from Eq. (2).** Dividing Eq. (2) into Eq. (1) yields \`|sqrt(mu_r / eps_r) / Z_0|\`—carrying units of inverse ohms and off by a factor of roughly **376.73 Ω**, rendering the claim immediately below (*“when the value of Z approaches to 1, it indicates excellent impedance matching”*) mathematically meaningless.

Two inches lower, right beneath Eq. (3) for a metal-backed film—

\`Z_in = Z_0 * sqrt(mu_r / eps_r) * tanh(j * (2 * pi * f * d / c) * sqrt(mu_r * eps_r))\`

—the prose declares: *“A value of Z_in approaching 1 signifies that the material has achieved superior impedance matching performance.”* Because Eq. (3) multiplies by Z₀, **Z_in carries units of ohms**, matching free space when **Z_in = Z₀** (i.e., \`|Z_in / Z_0| = 1\`), **not** when Z_in = 1 Ω. Even their own Eq. (14) on Page 7 contradicts Page 4 by writing \`RL (dB) = 20 log |(Z_in - Z_0) / (Z_in + Z_0)|\`.

---

## 2. Page 5: Broken Debye and Cole–Cole Algebra

Turn one page to Section 2.2.1 (*Dielectric Loss Mechanism*, Page 5), and elementary algebra collapses twice in consecutive equations:

1. **Error in Debye Eq. (9):** Printing \`eps'' = eps_inf * [(eps_0 - eps_inf) / (1 + omega^2 * tau^2)] * omega * tau\`. An extraneous \`eps_inf\` sits directly in front of the fraction—violating the standard Debye dispersion relation and contradicting the authors’ own Eq. (12) on Page 6, where that \`eps_inf\` vanishes.
2. **Error in Cole–Cole Eq. (10):** Printing \`(eps' - eps_inf)^2 + (eps'')^2 = (eps_0 - eps_inf)^2\`. Test the high-frequency limit \`omega -> infinity\`, where \`eps' -> eps_inf\` and \`eps'' -> 0\`: the LHS equals **0**, while the RHS equals **(eps_0 - eps_inf)^2 != 0**. It does not even describe a Cole–Cole semicircle.

For the exact derivation, see Liu Y, Yu H, Drew MGB, Liu Y, *J. Mater. Sci.: Mater. Electron.* 2018, 29(2): 1562–1575, Eqs. (22), (23), (28)–(30):

\`[eps_r' - (eps_r(0) + eps_inf) / 2]^2 + (eps_r'')^2 = [(eps_r(0) - eps_inf) / 2]^2\`

*(Bonus QC check: in Table 2 on Page 57, the summary row for MoS₂/FeS₂ prints RL_min = +60.2 dB instead of −60.2 dB.)*

---

## 3. Pages 3–4: The Central Conceptual Fallacy—Conflating Film and Material

Far deeper than algebraic carelessness is the conceptual contradiction embedded across all 70 pages:

- Page 3 asserts impedance matching lets waves *“penetrate into the material rather than surface reflection.”*
- Page 4 explicitly admits beneath Eq. (3) that Z_in *“comprehensively accounts for both the primary reflection at the absorber’s front surface and the secondary reflection occurring at the absorber-metal interface.”*
- Yet two sentences later (below Eq. 6), the authors revert straight to the penetration myth: *“Delta values asymptotically approaching zero indicate maximal EMW penetration.”*

**Z_in and RL belong to the whole metal-backed film**, not an infinite medium. Therefore \`Z_in = Z_0\` means zero *net* reflection from the layered absorber—**not** maximal wave penetration across the front surface. Even when \`Z_M = Z_0\`, attenuation along the optical path (Eq. 7) decays monotonically with thickness and frequency and **never produces an absorption peak**. Every peak tabulated in Table 2 (Pages 57–58) arises from **destructive wave interference (wave cancellation)** between the front-interface reflection and the emergent wave returning from the metal backing.

---

## 4. 244 References, Zero Wave Mechanics: The Flooding Tactic in Real Time

Scan all 244 references across Pages 60–70—spanning *Nature*, *Science*, *Adv. Mater.*, *Chem. Rev.*, and *Nano-Micro Lett.*—and you will not find a single citation to the Wave Mechanics Theory of microwave absorption (Ying Liu, Yue Liu, Michael G. B. Drew, *J. Appl. Phys.* 2023; *Surfaces and Interfaces* 2023; *J. Electron. Mater.* 2024; nor Liu et al. 2018).

Stack 70 pages of colorful schematics and 244 mainstream citations atop broken undergraduate equations, celebrate the paper with Academician prestige and NSFC badges, and ignore the exact framework that exposes why the physical story is upside down. **Prestige, page count, and 244 citations cannot rescue an equation that fails—or a theory that confuses a finite film with an infinite material.**
`;

export default function TmdsReviewAudit() {
  const [copied, setCopied] = useState(false);
  const [wt, setWt] = useState(1.0);
  const [zoomedImg, setZoomedImg] = useState<{ src: string; alt: string } | null>(null);

  const eps0 = 12;
  const epsInf = 2;

  const calc = useMemo(() => {
    const denom = 1 + wt * wt;
    const epsPrime = epsInf + (eps0 - epsInf) / denom;
    const epsDoublePrime = ((eps0 - epsInf) * wt) / denom;
    const center = (eps0 + epsInf) / 2;
    const radius = (eps0 - epsInf) / 2;

    const exactLhs =
      (epsPrime - center) * (epsPrime - center) + epsDoublePrime * epsDoublePrime;
    const exactRhs = radius * radius;

    const brokenLhs =
      (epsPrime - epsInf) * (epsPrime - epsInf) + epsDoublePrime * epsDoublePrime;
    const brokenRhs = (eps0 - epsInf) * (eps0 - epsInf);

    const brokenEq9 = epsInf * epsDoublePrime;

    return {
      epsPrime,
      epsDoublePrime,
      exactLhs,
      exactRhs,
      brokenLhs,
      brokenRhs,
      brokenEq9,
      brokenErrorPct: ((brokenLhs - brokenRhs) / brokenRhs) * 100,
    };
  }, [wt]);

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
              <SearchCheck className="w-4 h-4" />
              <span>Forensic Equation Audit · Nano-Micro Letters (2027) 19:21</span>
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
              <span>Published Online: Aug 3, 2026</span>
              <span>·</span>
              <span>NSFC 525B2034 / 52432002 / 52372041</span>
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

        {/* Key Audit Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-white font-mono">70</p>
            <p className="text-xs text-slate-400">Pages in showcase review</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-amber-300 font-mono">244</p>
            <p className="text-xs text-slate-400">References cited (pp. 60–70)</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-rose-400 font-mono">0</p>
            <p className="text-xs text-slate-400">Wave Mechanics citations</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-indigo-300 font-mono">4+1</p>
            <p className="text-xs text-slate-400">Broken eqs + Table 2 sign error</p>
          </div>
        </div>

        {/* Direct Links Bar */}
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={SOURCE_LINKS.pdfTarget}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-medium transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Target PDF (70 pp.)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOURCE_LINKS.pdfLiu2018}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-200 text-xs font-medium transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Reference PDF: Liu et al. (2018)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOURCE_LINKS.pubpeer}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>PubPeer Record</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOURCE_LINKS.doi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>DOI: 10.1007/s40820-026-02266-w</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOURCE_LINKS.hitNews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>HIT News (Aug 25, 2026)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOURCE_LINKS.substackPrev}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-medium transition"
          >
            <span>Earlier Academician Case (Engineering)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* Forensic Equation-by-Equation Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
          <AlertTriangle className="w-4 h-4" />
          <span>Page-by-Page Equation Forensics (Pages 4, 5 &amp; 57)</span>
        </div>

        <div className="space-y-4">
          {EQUATION_AUDITS.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <p className="font-mono text-xs text-rose-400">{item.location}</p>
                  <h2 className="text-lg font-bold text-white">{item.title}</h2>
                </div>
                <span className="self-start sm:self-center px-2.5 py-1 rounded bg-rose-500/15 border border-rose-500/30 text-[11px] font-mono font-semibold text-rose-300">
                  {item.severity}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    <XCircle className="w-3.5 h-3.5" />
                    Printed in Review
                  </p>
                  <p className="font-mono text-xs md:text-sm text-rose-100 leading-relaxed break-words">
                    {item.printed}
                  </p>
                </div>
                <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Exact Physics / Algebra
                  </p>
                  <p className="font-mono text-xs md:text-sm text-emerald-100 leading-relaxed break-words">
                    {item.correct}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs md:text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-white">Verification:</strong> {item.proof}
                </p>
                <p className="text-slate-400">
                  <strong className="text-amber-300">Why it matters:</strong> {item.impact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive High-School Algebra Test for Cole–Cole Eq. (10) */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-400" />
              <span>Interactive Algebra Test: Review Eq. (10) vs. Exact Cole–Cole Circle</span>
            </h2>
            <p className="text-xs text-slate-400">
              Sample parameters: ε₀ = {eps0}, ε_∞ = {epsInf} (so exact semicircle center = 7, radius = 5). Slide ωτ to verify both equations immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[0, 0.5, 1, 3, 10, 50].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setWt(v)}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs border transition cursor-pointer ${
                  wt === v
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                ωτ={v}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300">
            <span>ωτ = {wt.toFixed(1)}</span>
            <span>
              ε′ = {calc.epsPrime.toFixed(3)} · ε″ = {calc.epsDoublePrime.toFixed(3)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={50}
            step={0.5}
            value={wt}
            onChange={(e) => setWt(parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Exact Liu et al. (2018) Eq. (28)
            </p>
            <p className="font-mono text-xs text-slate-400">
              [ε′ − (ε₀+ε_∞)/2]² + (ε″)² = [(ε₀−ε_∞)/2]²
            </p>
            <p className="font-mono text-lg font-bold text-emerald-200">
              {calc.exactLhs.toFixed(2)} = {calc.exactRhs.toFixed(2)}
            </p>
            <p className="text-[11px] text-emerald-400">Identical for every ωτ ✓</p>
          </div>

          <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Review Eq. (10) (Broken)
            </p>
            <p className="font-mono text-xs text-slate-400">
              (ε′ − ε_∞)² + (ε″)² = (ε₀ − ε_∞)²
            </p>
            <p className="font-mono text-lg font-bold text-rose-200">
              {calc.brokenLhs.toFixed(2)} ≠ {calc.brokenRhs.toFixed(2)}
            </p>
            <p className="text-[11px] text-rose-400">
              Deviation: {calc.brokenErrorPct.toFixed(1)}% {wt === 0 ? '(hides only at ω=0!)' : '✗'}
            </p>
          </div>

          <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Review Eq. (9) (Extra ε_∞)
            </p>
            <p className="font-mono text-xs text-slate-400">
              True ε″ vs. Printed ε_∞ · ε″
            </p>
            <p className="font-mono text-lg font-bold text-amber-200">
              {calc.epsDoublePrime.toFixed(2)} vs. {calc.brokenEq9.toFixed(2)}
            </p>
            <p className="text-[11px] text-amber-400">
              Inflated by factor ε_∞ = {epsInf}×
            </p>
          </div>
        </div>
      </section>

      {/* Reference Proof Screenshots (Attached PNGs) */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-4">
        <div className="border-b border-slate-800 pb-3 space-y-1">
          <h2 className="text-xl font-bold text-white">
            Correct Derivation Reference: Liu et al. (2018), Eqs. (22)–(23) &amp; (28)–(30)
          </h2>
          <p className="text-xs text-slate-400">
            Ying Liu, Hong Yu, Michael G. B. Drew, Yue Liu, <em>J. Mater. Sci.: Mater. Electron.</em> 2018, 29(2): 1562–1575 (p. 1565). Note the sign convention ε_r = ε′ − jε″ gives a minus sign in Eq. (23), which squares out in the Cole–Cole semicircle Eq. (28). Click either image to zoom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() =>
              setZoomedImg({
                src: SOURCE_LINKS.imgEq22_23,
                alt: 'Liu et al. (2018) Eqs. 22 and 23 — exact Debye dispersion relations',
              })
            }
            className="group bg-white rounded-xl p-4 border border-slate-700 text-left space-y-2 cursor-pointer overflow-hidden"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
              <span>Eqs. (22) &amp; (23): Exact Debye Relations</span>
              <ZoomIn className="w-4 h-4 text-slate-500 group-hover:text-slate-900" />
            </div>
            <img
              src={SOURCE_LINKS.imgEq22_23}
              alt="Liu et al. (2018) Eqs. 22 and 23"
              className="w-full h-auto object-contain rounded"
            />
          </button>

          <button
            type="button"
            onClick={() =>
              setZoomedImg({
                src: SOURCE_LINKS.imgEq28_30,
                alt: 'Liu et al. (2018) Eqs. 28, 29, 30 — exact Cole–Cole semicircle derivation',
              })
            }
            className="group bg-white rounded-xl p-4 border border-slate-700 text-left space-y-2 cursor-pointer overflow-hidden"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
              <span>Eqs. (28)–(30): Exact Cole–Cole Derivation</span>
              <ZoomIn className="w-4 h-4 text-slate-500 group-hover:text-slate-900" />
            </div>
            <img
              src={SOURCE_LINKS.imgEq28_30}
              alt="Liu et al. (2018) Eqs. 28–30"
              className="w-full h-auto object-contain rounded"
            />
          </button>
        </div>
      </section>

      {/* Conceptual Fallacy & 244 References Critique */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Feather className="w-4 h-4" />
          <span>Full Analytical Essay</span>
        </div>

        <div className="space-y-4 pt-1">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-sky-400 shrink-0" />
            <span>The Central Conceptual Fallacy: Conflating Film and Material</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Far deeper than typographical or algebraic carelessness on Pages 4–5 is the physical contradiction woven across all 70 pages of the review:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <p className="font-mono text-[11px] text-amber-300 uppercase">Page 3 · Section 2</p>
              <p className="text-slate-300 leading-relaxed">
                Declares impedance matching lets wave impedance closely match free space, <em>“allowing maximal wave penetration into the material rather than surface reflection.”</em>
              </p>
            </div>
            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-2">
              <p className="font-mono text-[11px] text-emerald-300 uppercase">Page 4 · Below Eq. (3)</p>
              <p className="text-slate-200 leading-relaxed">
                Explicitly concedes Z_in <em>“comprehensively accounts for both the primary reflection at the absorber’s front surface and the secondary reflection occurring at the absorber-metal interface.”</em>
              </p>
            </div>
            <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-2">
              <p className="font-mono text-[11px] text-rose-300 uppercase">Page 4 · Below Eq. (6) &amp; p. 5</p>
              <p className="text-slate-300 leading-relaxed">
                Reverts immediately two sentences later: <em>“Δ values asymptotically approaching zero indicate maximal EMW penetration”</em> and <em>“Following successful EMW penetration…”</em>
              </p>
            </div>
          </div>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            <strong className="text-white">Z_in (and RL) belongs to the entire metal-backed film</strong>, incorporating both the front air–film reflection and the rear film–metal reflection. Thus Z_in = Z₀ signifies zero <em>net</em> reflection from the whole layered absorber—<strong>not</strong> unimpeded wave penetration through the front surface. Even when Z_M = Z₀, attenuation along the optical path (Eq. 7) decays monotonically with thickness and frequency and <strong>never produces an absorption peak</strong>. Every single peak tabulated in Table 2 (Pages 57–58) arises from <strong>destructive wave interference (wave cancellation)</strong> between the front-interface reflection and the emergent wave returning from the metal backing.
          </p>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-800">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>244 References, Zero Wave Mechanics: The Flooding Tactic in Real Time</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Scan all 244 references across Pages 60–70—spanning <em>Nature</em>, <em>Science</em>, <em>Adv. Mater.</em>, <em>Chem. Rev.</em>, and <em>Nano-Micro Lett.</em>—and you will not find a single citation to the Wave Mechanics Theory of microwave absorption (Ying Liu, Yue Liu, Michael G. B. Drew, <em>J. Appl. Phys.</em> 2023; <em>Surfaces and Interfaces</em> 2023; <em>J. Electron. Mater.</em> 2024; nor Liu et al. 2018).
          </p>
          <p className="text-white font-semibold text-sm md:text-base bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 leading-relaxed">
            Prestige, 70 pages of colorful schematics, NSFC funding badges, and 244 mainstream citations cannot rescue an equation that fails high-school algebra—or a theory that confuses a finite metal-backed film with an infinite material.
          </p>
        </div>
      </article>

      {/* Lightbox for Zooming Equation Screenshots */}
      {zoomedImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomedImg(null)}
        >
          <div
            className="bg-white rounded-2xl p-4 max-w-4xl w-full space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-xs text-slate-700 font-semibold">
              <span>{zoomedImg.alt}</span>
              <button
                type="button"
                onClick={() => setZoomedImg(null)}
                className="px-2.5 py-1 rounded bg-slate-900 text-white text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
            <img
              src={zoomedImg.src}
              alt={zoomedImg.alt}
              className="w-full h-auto max-h-[80vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
