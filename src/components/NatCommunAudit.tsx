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
  Layers,
  Scale,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

interface AuditFinding {
  id: string;
  location: string;
  title: string;
  badge: string;
  paperClaim: string;
  physicsReality: string;
  note: string;
}

const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'circular-z',
    location: 'Page 6 · Section Results & Page 9 · Methods Eqs. (1)–(2)',
    title: 'Circular Tautology: Calling |Z_in / Z₀| ∈ [0.8, 1.2] the “Cause” of Strong RL',
    badge: 'Logic & Math Error',
    paperClaim:
      '“Generally, |Z_in / Z₀| in the regions of 0.8 and 1.2 should be considered as ideal impedance matching performances (Fig. 5a₂–d₂).”',
    physicsReality:
      'Eq. (1) defines RL = 20 log₁₀ |(Z_in − Z₀) / (Z_in + Z₀)|. For real Z_in, |Z_in / Z₀| = 0.8 implies RL = −19.08 dB and 1.2 implies −20.83 dB by pure algebra. Worse, for complex Z_in, |Z_in / Z₀| = 1 alone does NOT guarantee zero reflection unless the phase angle is also 0°.',
    note: 'Restating a mathematical definition of RL as its physical “cause” explains nothing about the wave-interference mechanism.',
  },
  {
    id: 'film-vs-material',
    location: 'Page 7 · Fig. 5a₃–d₃ & Page 7 Prose',
    title: 'Conflating Film Input Impedance (Z_in) With “EMW Penetration”',
    badge: 'Core Fallacy',
    paperClaim:
      '“The flower-like structure and high α value of CEG-6 benefited the penetration and loss of EMW, and thus enable a better EMW absorption performance.”',
    physicsReality:
      'Eq. (2) computes Z_in for a metal-backed film of thickness d, NOT a semi-infinite material. The diagonal curved bands sweeping across the (f, d) maps in Fig. 5b₃–d₃ are the classic signature of destructive wave interference (cancellation) between the front-interface reflection (R₁) and the emergent wave returning from the PEC backing (R₂). High attenuation α does NOT promote wave penetration.',
    note: 'Even with zero mismatch at the front face, attenuation alone decreases monotonically with thickness and cannot generate sharp resonant RL peaks.',
  },
  {
    id: 'pec-vs-transmitted',
    location: 'Page 7 (CST PEC Model) vs. Page 8 · Fig. 6d',
    title: 'Schematic Shows “Transmitted Waves” on a Metal-Backed Absorber',
    badge: 'Model Contradiction',
    paperClaim:
      'Fig. 6d depicts “Incident waves,” “Reflected waves,” and “Transmitted waves” exiting the rear of the CuCo₂S₄@EG absorber.',
    physicsReality:
      'Both the transmission-line formula (p. 9, Eq. 2) and the 3D CST simulation (p. 7) place a perfect electric conductor (PEC) metal backing directly behind the absorber. Behind a PEC plate, transmitted wave energy is strictly zero.',
    note: 'Reusing generic schematic templates with “transmitted waves” reinforces the bulk-penetration myth rather than depicting the true two-beam cancellation geometry.',
  },
  {
    id: 'rl-pole',
    location: 'Page 1 (Abstract) · Page 6 · Page 7 (Fig. 5d₂)',
    title: 'What RL_min = −72.28 dB at 1.4 mm Actually Measures',
    badge: 'Pole-Proximity Effect',
    paperClaim:
      'Celebrated in both Nature Communications and the Nov. 29, 2023 Sohu PR feature as an extraordinary breakthrough absorber at 7.0 wt.% loading and 1.4 mm thickness.',
    physicsReality:
      'RL = −72.28 dB corresponds to |R| = 10^(−72.28/20) = 2.43 × 10⁻⁴ (0.0000059% power reflected). Because reflection loss is a logarithmic function with a mathematical pole at Z_in = Z₀, a gigantic negative spike only measures how closely one specific (f, d) coordinate (15.75 GHz, 1.4 mm) brushes past the exact wave-cancellation null.',
    note: 'A tiny 0.05% change in complex permittivity or thickness shifts the curve off the pole and slashes RL_min by tens of decibels.',
  },
  {
    id: 'refs-and-mu',
    location: 'Page 4 · Fig. 4a–b (p. 6) · References pp. 9–11',
    title: '60 References, Zero Wave Mechanics — Plus Casual μ″ Overstatement',
    badge: 'Literature Blindness',
    paperClaim:
      'States “μ′ and μ″ were close to 1 and 0 (Fig. 4a, b)” while citing 60 mainstream journals (Nature, Science, Adv. Mater., Chem. Rev.) with zero citation to Wave Mechanics Theory.',
    physicsReality:
      'Fig. 4b actually plots μ″ up to ~0.55 at 2 GHz and ~0.1–0.2 across 4–18 GHz, while μ′ dips below 1.0 (~0.85–0.95). Meanwhile, the entire 60-reference list omits the peer-reviewed Wave Mechanics framework (Ying Liu, Yue Liu, Michael G. B. Drew: J. Appl. Phys. 2023; Surfaces and Interfaces 2023; J. Mater. Sci.: Mater. Electron. 2018).',
    note: 'Even the accompanying Nature Communications peer-review acknowledgement (p. 11) names two reviewers plus one anonymous referee—none caught the circular Z_in/Z₀ tautology or the missing interference theory.',
  },
];

const TRILOGY_ROWS = [
  {
    journal: 'Engineering (2023)',
    team: 'Academician-led flagship paper',
    scale: 'Flagship engineering showcase',
    coreError: 'Confuses wave cancellation with “free-space penetration”',
    wmCited: '0 citations',
    link: 'https://yueliusd.substack.com/p/when-even-an-academicians-flagship',
  },
  {
    journal: 'Nature Communications (2023) 14:5951',
    team: 'Academician Jinhui Peng & Lei Xu (KUST)',
    scale: '11 pp. · 60 refs · 7.0 wt.% CEG-6',
    coreError: 'Circular |Z_in/Z₀| ∈ [0.8, 1.2] claim, PEC schematic shows “transmitted waves,” −72.28 dB pole hype',
    wmCited: '0 citations',
    link: 'https://pubpeer.com/publications/D7D00F097BC00C9468BA4C4B2B5DE1',
  },
  {
    journal: 'Nano-Micro Letters (2027) 19:21',
    team: 'Academician Yu Zhou & Xiaoxiao Huang (HIT)',
    scale: '70 pp. · 244 refs · online Aug 2026',
    coreError: 'Missing Z₀ in Eq. (2), broken Debye Eq. (9) & Cole–Cole Eq. (10), Table 2 sign error, film/material conflation',
    wmCited: '0 citations',
    link: 'https://yueliusd.substack.com/p/70-pages-244-references-broken-undergraduate',
  },
];

const LINKS = {
  pdf: '/assets/aistudio/s41467-023-41697-6_ea1e7309.pdf',
  doi: 'https://doi.org/10.1038/s41467-023-41697-6',
  pubpeer: 'https://pubpeer.com/publications/D7D00F097BC00C9468BA4C4B2B5DE1',
  sohu: 'https://www.sohu.com/a/739986002_121814811',
  engineeringSubstack:
    'https://yueliusd.substack.com/p/when-even-an-academicians-flagship',
  nmlSubstack:
    'https://yueliusd.substack.com/p/70-pages-244-references-broken-undergraduate',
};

const ESSAY_TITLE =
  'Another Academician’s Nature Communications Paper Caught in the Impedance-Matching Trap: Auditing CuCo₂S₄@Expanded Graphite (2023)';

const ESSAY_SUBTITLE =
  'From Engineering (2023) to Nano-Micro Letters (2027) to Nature Communications (2023) 14:5951: how the same 50-year wave-cancellation blind spot, circular |Z_in/Z₀| reasoning, and pole-proximity RL hype keep sailing past flagship peer review.';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Target Paper: Zhimeng Tang, Lei Xu, Cheng Xie, Lirong Guo, Libo Zhang, Shenghui Guo & Jinhui Peng, *"Synthesis of CuCo₂S₄@Expanded Graphite with crystal/amorphous heterointerface and defects for electromagnetic wave absorption,"* **Nature Communications** (2023) 14:5951 (Received Jan. 11, 2023; Accepted Sep. 1, 2023; Published online Sep. 23, 2023), DOI: ${LINKS.doi}

Funding Cited: NSFC 52374305, 51864030; National Key R&D 2018YFC1901904; Yunnan Projects 202301AV070009, 202101AS070023, 2019HB003

PubPeer Record: ${LINKS.pubpeer}

Media PR Report (Sohu, Nov. 29, 2023): ${LINKS.sohu}

Related Audits:
- *Engineering* (2023): ${LINKS.engineeringSubstack}
- *Nano-Micro Letters* (2027) 19:21 (70 pp., 244 refs): ${LINKS.nmlSubstack}

---

On November 29, 2023, a widely circulated Chinese media headline celebrated another major milestone: *“He—an Academician of the Chinese Academy of Engineering and former President of Kunming University of Science and Technology—publishes in a Nature sub-journal again!”*

Behind the prestige headline sits **Nature Communications (2023) 14:5951**, reporting 3D flower-honeycomb CuCo₂S₄@Expanded Graphite composites (CEG-6, 7.0 wt.% loading, 1.4 mm thickness, RL_min = −72.28 dB, EAB = 4.14 GHz). Open the 11-page open-access PDF, however, and you immediately encounter the **exact same theoretical pathology** documented in our earlier audits of *Engineering* (2023) and the 70-page *Nano-Micro Letters* (2027) 19:21 review.

---

## 1. Circular Reasoning: Treating |Z_in / Z₀| ∈ [0.8, 1.2] as the “Cause” of Absorption

On Page 9 (Methods, Eqs. 1–2), the paper writes the standard metal-backed transmission-line formulas:

- \`RL = 20 log10 |(Z_in - Z_0) / (Z_in + Z_0)|\`
- \`Z_in = Z_0 * sqrt(mu_r / eps_r) * tanh(j * (2 * pi * f * d / c) * sqrt(mu_r * eps_r))\`

Then on Page 6, it declares: *“Generally, |Z_in / Z₀| in the regions of 0.8 and 1.2 should be considered as ideal impedance matching performances (Fig. 5a₂–d₂).”*

That is **pure circular tautology**. For real \`Z_in\`, \`|Z_in / Z₀| = 0.8\` simply *equals* \`RL = −19.08 dB\`, and \`1.2\` *equals* \`−20.83 dB\`. Calling \`|Z_in / Z₀| ≈ 1\` the physical reason why \`RL\` is strong explains nothing—it merely rewrites the definition of \`RL\` in different symbols. Worse, for complex \`Z_in\`, modulus \`|Z_in / Z₀| = 1\` alone does **not** produce zero reflection unless the phase angle is also zero (\`Z_in = Z₀\` as a complex number).

---

## 2. Conflating Film Cancellation With “EMW Penetration”

Look at **Page 7 (Fig. 5b₃–d₃)**. Those diagonal curved bands sweeping across the frequency–thickness contour maps are the unmistakable mathematical signature of **destructive wave interference (wave cancellation)** between the front-interface reflection (\`R₁\`) and the emergent wave returning from the metal backing (\`R₂\`).

Yet Page 7 asserts that *“the flower-like structure and high α value of CEG-6 benefited the penetration and loss of EMW, and thus enable a better EMW absorption performance.”* High attenuation \`α\` does **not** promote wave penetration—and attenuation alone decays monotonically with thickness and frequency without ever forming a resonant dip.

Adding to the contradiction: both the transmission-line formula (p. 9, Eq. 2) and the 3D CST simulation (p. 7) model a **PEC metal-backed absorber** (where transmission is strictly zero), yet **Fig. 6d (p. 8)** casually illustrates “Transmitted waves” streaming straight out the back of the composite.

---

## 3. Demystifying RL_min = −72.28 dB: Pole Proximity, Not Magic Material

The headline figure celebrated by the journal and press—**−72.28 dB at 1.4 mm and 15.75 GHz**—corresponds to:

- Amplitude reflection \`|R| = 10^(-72.28 / 20) = 2.43 × 10^(-4)\`
- Power reflection \`|R|² = 5.92 × 10^(-8)\` (**0.0000059%**)

Because \`RL\` takes the logarithm of a quantity approaching zero at the exact cancellation pole \`Z_in(f, d) = Z₀\`, a −72.28 dB spike does **not** mean the composite magically turned into an unprecedented super-absorber at 15.75 GHz. It simply means the sample’s parameter trajectory happens to pass within **~0.05%** of the exact mathematical wave-cancellation null at one isolated frequency–thickness pair.

---

## 4. Three Academician-Backed Flagship Papers, One Identical Blind Spot

Scan all **60 references** on Pages 9–11 of *Nature Communications* (2023) 14:5951: **zero citations** to the Wave Mechanics Theory of microwave absorption (Ying Liu, Yue Liu, Michael G. B. Drew, *J. Appl. Phys.* 2023; *Surfaces and Interfaces* 2023; *J. Mater. Sci.: Mater. Electron.* 2018). Even the paper’s own open peer-review acknowledgement (p. 11) shows reviewers Luo Kong, Guang-Sheng Wang, and an anonymous referee approved the manuscript without questioning the circular \`|Z_in/Z₀|\` argument or the “transmitted waves” PEC diagram.

*Engineering* (2023). *Nature Communications* (2023) 14:5951. *Nano-Micro Letters* (2027) 19:21 (70 pages, 244 references). Three prestigious venues, three Academician-backed teams, massive public funding—and **the exact same 50-year textbook blind spot repeated verbatim**.

When prestige journals and famous names consistently fail to distinguish a finite metal-backed film from an infinite bulk material, the crisis is no longer an isolated error. It is systemic gatekeeper blindness.
`;

export default function NatCommunAudit() {
  const [copied, setCopied] = useState(false);
  const [zMod, setZMod] = useState(1.00049);
  const [phaseDeg, setPhaseDeg] = useState(0);

  const calc = useMemo(() => {
    const phi = (phaseDeg * Math.PI) / 180;
    const re = zMod * Math.cos(phi);
    const im = zMod * Math.sin(phi);
    const numMag = Math.hypot(re - 1, im);
    const denMag = Math.hypot(re + 1, im);
    const gamma = denMag > 0 ? numMag / denMag : 1;
    const rlDb = gamma < 1e-8 ? -160 : 20 * Math.log10(gamma);
    const powerPct = gamma * gamma * 100;
    return { re, im, gamma, rlDb, powerPct };
  }, [zMod, phaseDeg]);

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
              <Layers className="w-4 h-4" />
              <span>Audit Trilogy · Nature Communications (2023) 14:5951</span>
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
              <span>Target: Tang, Xu, …, Peng* (CAE Academician, KUST)</span>
              <span>·</span>
              <span>Published: Sep 23, 2023</span>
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
            <p className="text-2xl font-extrabold text-white font-mono">11 pp.</p>
            <p className="text-xs text-slate-400">Nature Commun. 14:5951</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-amber-300 font-mono">60</p>
            <p className="text-xs text-slate-400">References cited (pp. 9–11)</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-rose-400 font-mono">0</p>
            <p className="text-xs text-slate-400">Wave Mechanics citations</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-2xl font-extrabold text-indigo-300 font-mono">−72.28 dB</p>
            <p className="text-xs text-slate-400">Pole spike at 1.4 mm / 15.75 GHz</p>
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
            <span>Target PDF (Nat. Commun. 2023)</span>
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
            href={LINKS.doi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>DOI: 10.1038/s41467-023-41697-6</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.sohu}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Sohu PR Article (Nov 29, 2023)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.engineeringSubstack}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-medium transition"
          >
            <span>Engineering (2023) Critique</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.nmlSubstack}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 text-xs font-medium transition"
          >
            <span>NML 70-Page Audit</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* Interactive |Z_in / Z₀| Tautology & Phase/Pole Calculator */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-400" />
              <span>Interactive Check: |Z_in / Z₀| Tautology &amp; the −72.28 dB Pole</span>
            </h2>
            <p className="text-xs text-slate-400">
              Test the exact formula from Methods Eq. (1): RL = 20 log₁₀ |(Z_in/Z₀ − 1)/(Z_in/Z₀ + 1)|. Notice how modulus alone fails when phase ≠ 0°, and how a 0.05% brush near the cancellation pole creates −72.28 dB!
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '0.80', z: 0.8, p: 0 },
              { label: '1.20', z: 1.2, p: 0 },
              { label: 'CEG-6 Pole', z: 1.00049, p: 0 },
              { label: '|Z|=1, φ=30°', z: 1.0, p: 30 },
              { label: '|Z|=1, φ=90°', z: 1.0, p: 90 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setZMod(preset.z);
                  setPhaseDeg(preset.p);
                }}
                className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-slate-950 border border-slate-800 hover:border-sky-400/50 text-slate-300 hover:text-sky-200 transition cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Modulus |Z_in / Z₀|</span>
              <span className="text-sky-300">{zMod.toFixed(5)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.0005}
              value={zMod}
              onChange={(e) => setZMod(parseFloat(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Phase angle φ (deg)</span>
              <span className="text-amber-300">{phaseDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={120}
              step={1}
              value={phaseDeg}
              onChange={(e) => setPhaseDeg(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Computed RL (dB)
            </p>
            <p className="font-mono text-2xl font-extrabold text-white">
              {calc.rlDb.toFixed(2)} dB
            </p>
            <p className="text-[11px] text-slate-400">
              Z_in / Z₀ = {calc.re.toFixed(4)} + j{calc.im.toFixed(4)}
            </p>
          </div>
          <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Amplitude Reflection |R|
            </p>
            <p className="font-mono text-2xl font-extrabold text-amber-200">
              {calc.gamma.toExponential(3)}
            </p>
            <p className="text-[11px] text-slate-400">
              Zero only when both |Z_in/Z₀| = 1 AND φ = 0°
            </p>
          </div>
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Power Reflected |R|²
            </p>
            <p className="font-mono text-2xl font-extrabold text-emerald-200">
              {calc.powerPct < 0.001
                ? `${calc.powerPct.toExponential(2)}%`
                : `${calc.powerPct.toFixed(3)}%`}
            </p>
            <p className="text-[11px] text-slate-400">
              {phaseDeg === 0 && zMod >= 0.8 && zMod <= 1.2
                ? 'Inside paper’s [0.8, 1.2] band → automatically ≤ −19.08 dB!'
                : phaseDeg > 0 && Math.abs(zMod - 1) < 0.01
                ? 'Modulus is 1.00, yet reflection stays strong because φ ≠ 0°!'
                : 'Logarithm amplifies proximity to the cancellation pole.'}
            </p>
          </div>
        </div>
      </section>

      {/* Forensic Finding Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
          <AlertTriangle className="w-4 h-4" />
          <span>Forensic Breakdown (Pages 1–11 of Nature Communications 2023)</span>
        </div>

        <div className="space-y-4">
          {AUDIT_FINDINGS.map((item) => (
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
                  {item.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    <XCircle className="w-3.5 h-3.5" />
                    Paper Claim / Narrative
                  </p>
                  <p className="text-xs md:text-sm text-rose-100 leading-relaxed">
                    {item.paperClaim}
                  </p>
                </div>
                <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Wave Mechanics / Mathematical Fact
                  </p>
                  <p className="text-xs md:text-sm text-emerald-100 leading-relaxed">
                    {item.physicsReality}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-300">Takeaway:</strong> {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Academician Audit Trilogy Table */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Scale className="w-4 h-4" />
          <span>The Academician-Backed Audit Trilogy</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="p-3.5 border-b border-slate-800">Journal &amp; Year</th>
                <th className="p-3.5 border-b border-slate-800">Team / Scale</th>
                <th className="p-3.5 border-b border-slate-800">Core Theoretical Failure</th>
                <th className="p-3.5 border-b border-slate-800 text-rose-300">Wave Mechanics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/60">
              {TRILOGY_ROWS.map((row) => (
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
                  <td className="p-3.5 text-slate-200 leading-relaxed">{row.coreError}</td>
                  <td className="p-3.5 font-mono text-rose-400 whitespace-nowrap">
                    {row.wmCited}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
            <Feather className="w-4 h-4" />
            <span>Concluding Thesis</span>
          </div>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Three flagship venues—<em>Engineering</em> (2023), <em>Nature Communications</em> (2023) 14:5951, and <em>Nano-Micro Letters</em> (2027) 19:21—backed by Academicians, major NSFC grants, university portals, and mainstream PR articles all repeat the same half-century-old blind spot: confusing a finite metal-backed film with an infinite material, misreading wave-cancellation poles as “free-space penetration,” and ignoring the exact Wave Mechanics framework that resolves every contradiction inside classical transmission-line physics.
          </p>
          <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  Note on Funding &amp; Open Peer Review
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Per <em>Nature Communications</em> (2023) 14:5951 p. 11: funded by NSFC 52374305 &amp; 51864030, National Key R&amp;D 2018YFC1901904, and Yunnan provincial grants. Named reviewers: Luo Kong, Guang-Sheng Wang, plus one anonymous referee.
                </p>
              </div>
            </div>
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 hidden sm:block" />
          </div>
        </div>
      </article>
    </div>
  );
}
