import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  Feather,
  FileText,
  Scale,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';

interface SamplePreset {
  id: string;
  label: string;
  mode: string;
  temp: string;
  freqGHz: number;
  epsPrime: number;
  epsDoublePrime: number;
  reportedRl: string;
  defaultD: number;
}

const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'ilp2-30',
    label: 'IL-P-2 · 30°C (Off)',
    mode: 'Off-to-On @ 14.76 GHz',
    temp: '30°C',
    freqGHz: 14.76,
    epsPrime: 4.79,
    epsDoublePrime: 1.06,
    reportedRl: '−6.04 dB (p. 1–2)',
    defaultD: 2.0,
  },
  {
    id: 'ilp2-130',
    label: 'IL-P-2 · 130°C (On)',
    mode: 'Off-to-On @ 14.76 GHz',
    temp: '130°C',
    freqGHz: 14.76,
    epsPrime: 6.43,
    epsDoublePrime: 2.78,
    reportedRl: '−46.21 dB (p. 1–2)',
    defaultD: 2.0,
  },
  {
    id: 'ilp6-30',
    label: 'IL-P-6 · 30°C (On)',
    mode: 'On-to-Off @ 13.63 GHz',
    temp: '30°C',
    freqGHz: 13.63,
    epsPrime: 7.73,
    epsDoublePrime: 3.14,
    reportedRl: '−50.48 dB (p. 1–2)',
    defaultD: 2.0,
  },
  {
    id: 'ilp6-130',
    label: 'IL-P-6 · 130°C (Off)',
    mode: 'On-to-Off @ 13.63 GHz',
    temp: '130°C',
    freqGHz: 13.63,
    epsPrime: 11.2,
    epsDoublePrime: 6.98,
    reportedRl: '−6.47 dB (p. 1–2)',
    defaultD: 2.0,
  },
];

const PUBPEER_LINKS = [
  {
    id: '72263E26',
    label: 'Dong et al., Nat. Commun. (2026) 17:230',
    note: 'Adaptive ionic liquid polymer microwave modulation surface',
    url: 'https://pubpeer.com/publications/72263E261577405169E0FFE78F5AC2',
  },
  {
    id: 'A241DF47',
    label: 'Related PubPeer Record · A241DF47',
    note: 'Wave mechanics / interference vs. impedance-matching discussion',
    url: 'https://pubpeer.com/publications/A241DF47B34221B4F1C84166C4CB4B',
  },
  {
    id: '209803DA',
    label: 'Related PubPeer Record · 209803DA',
    note: 'Quarter-wavelength deviation & phase-difference analysis',
    url: 'https://pubpeer.com/publications/209803DAF8E757411E5689EE2E44D1',
  },
  {
    id: 'AA0B7E4A',
    label: 'Related PubPeer Record · AA0B7E4A',
    note: 'Film vs. material conflation in mainstream EMW literature',
    url: 'https://pubpeer.com/publications/AA0B7E4ADE909FF5A91A654E9F2196',
  },
];

const CONTRAST_ROWS = [
  {
    topic: 'Dynamic Switching (IL-P-2 & IL-P-6)',
    hype: '“Passive sponge” evolving into an “active immune system” that dynamically suppresses internal reflection via hydrogen-bond tuning.',
    reality:
      'Heating raises ε′, shrinking λ_m/4 across a fixed 2.0 mm metal-backed film. IL-P-2 shifts INTO the cancellation window (λ_m/4 ≈ 1.96 mm); IL-P-6 shifts OUT of it (λ_m/4 ≈ 1.94 → 1.59 mm).',
  },
  {
    topic: 'Role of AI / ML (EGPR, GBDT, CNN-Transformer)',
    hype: 'Replaces “trial-and-error alchemy” with “prophetic” inverse design and intelligent reprogrammable surfaces.',
    reality:
      'AI is a logic amplifier, not a source of physical truth. Without human insight correcting the flawed premise, ML merely fits curves on top of a mistaken absorption mechanism.',
  },
  {
    topic: 'Bias Voltage, Magnetic Fields & External Waves',
    hype: 'Framed in Platinum Materials #18 as the grand future of 6G THz and adaptive smart materials.',
    reality:
      'Still assumes film absorption is intrinsic material resonance rather than two-beam interference (R₁ + R₂). Building elaborate gadgets on a wrong foundation will not fix the core physics.',
  },
  {
    topic: 'Deviation From Quarter-Wavelength (λ_m / 4)',
    hype: 'Patched with convoluted impedance-matching algebra containing hidden errors, then claimed “experimentally verified.”',
    reality:
      'Governed cleanly by the balance between the angle effect and the material attenuation effect—placing the true absorption peak strictly at round-trip phase difference > 180°.',
  },
  {
    topic: 'Academic Aesthetic & Publication Odds',
    hype: 'Dazzling “Chang’e flying to the moon / Calabash Brothers” cover-art narratives sail straight into Nature Communications.',
    reality:
      'When truly understood, microwave absorption in a film is simply two-beam interference—dismissed as “too simple” by journals that confuse jargon with depth.',
  },
];

const LINKS = {
  pdfLocal:
    '/assets/aistudio/Adaptive_ionic_liquid_polymer_microwave_modulation_surface_with_reprogrammable_dielectric_properties_6c21f1eb.pdf',
  natHtml: 'https://www.nature.com/articles/s41467-025-68170-w',
  natPdf: 'https://www.nature.com/articles/s41467-025-68170-w.pdf',
  doaj: 'https://doaj.org/article/b89854771cee465c870ad9b629dc4c51',
  mindat: 'https://zh.mindat.org/reference.php?id=19450282',
};

const ESSAY_TITLE =
  'Two-Beam Interference Dressed in AI and Smart-Material Clothes: Auditing Dong et al. (Nature Communications, 2026) and the Myth of “Adaptive” Resonance';

const ESSAY_SUBTITLE =
  'When a fixed 2 mm metal-backed film merely tunes ε′ across the quarter-wavelength cancellation condition, dressing it up with machine learning, hydrogen-bond cartoons, and “immune-system” rhetoric hides the simplest truth in wave physics—and shows why AI without human insight cannot escape old errors.';

const FULL_ESSAY_MARKDOWN = `# ${ESSAY_TITLE}

*${ESSAY_SUBTITLE}*

Author: Yue Liu (刘跃)

Target Paper: Qichao Dong, Zhehui Wang, Hanyu Qiu, Xiaofeng Gong, Huying Yan, Zengyong Chu, Tao Luo, Haipeng Lu & Longjiang Deng, *"Adaptive ionic liquid polymer microwave modulation surface with reprogrammable dielectric properties,"* **Nature Communications** (2026) 17:230, DOI: 10.1038/s41467-025-68170-w

PubPeer Discussions:
- https://pubpeer.com/publications/72263E261577405169E0FFE78F5AC2
- https://pubpeer.com/publications/A241DF47B34221B4F1C84166C4CB4B
- https://pubpeer.com/publications/209803DAF8E757411E5689EE2E44D1
- https://pubpeer.com/publications/AA0B7E4ADE909FF5A91A654E9F2196

---

If the true mechanism of microwave absorption in a metal-backed film has never been understood—if absorption caused by **two-beam wave interference** is mistakenly attributed to intrinsic material structure—then even the flashiest combination of smart polymers, machine learning, and 6G storytelling cannot solve the scientific problem.

*Nature Communications* (2026) 17:230 (*Dong et al.*) and its enthusiastic celebration in *Platinum Materials*’ Ferromagnetism Series #18 (*“From passive sponge to active immune system”*) provide a textbook demonstration.

---

## 1. What Actually Switched “Off-to-On” and “On-to-Off” in the 2 mm Film

Using the paper’s own permittivity numbers printed on Page 2 for a **2.0 mm metal-backed film**:

- **IL-P-2 (“off-to-on” at 14.76 GHz):**
  - 30°C: ε′ = 4.79, ε″ = 1.06 → λ_m/4 ≈ 2.27 mm (film too thin for cancellation → −6.04 dB)
  - 130°C: ε′ = 6.43, ε″ = 2.78 → λ_m/4 ≈ **1.96 mm** (2.0 mm = 1.02 × λ_m/4; round-trip phase 2βd ≈ **183.7° > 180°** → −46.21 dB)
- **IL-P-6 (“on-to-off” at 13.63 GHz):**
  - 30°C: ε′ = 7.73, ε″ = 3.14 → λ_m/4 ≈ **1.94 mm** (2.0 mm = 1.03 × λ_m/4; round-trip phase 2βd ≈ **185.5° > 180°** → −50.48 dB)
  - 130°C: ε′ = 11.20, ε″ = 6.98 → λ_m/4 ≈ 1.59 mm (detuned past cancellation → −6.47 dB)

There is no mysterious “immune system” switching an intrinsic resonance on and off. **Heating simply increases ε′, shrinking λ_m/4 across the fixed 2.0 mm thickness.** One sample slides *into* the two-beam wave-cancellation window; the other slides *out* of it.

---

## 2. AI Is a Logic Tool—It Cannot Supply Missing Scientific Insight

People often point out that AI has won Nobel Prizes in physics and chemistry and solved open mathematical problems. **Why did AI succeed there?** Because the underlying logical foundations were already sound—AI amplified truly insightful scientists and mathematicians.

You must possess genuine insight *before* AI can help you. Hand AI a flawed premise—that a film’s absorption peak is intrinsic material resonance governed by bulk “impedance matching”—and AI (like the EGPR and GBDT pipelines in *Dong et al.* 2026) will obediently fit correlations inside that prison. The result may look dazzling and modern, yet it remains just another contemporary review that cannot rise a single inch above the field’s misconception.

---

## 3. Why Bias Fields, Extra Waves, and Complex “Corrections” Keep Failing

The strategies celebrated across *Platinum Materials* #18—bias magnetic fields, gate voltages on graphene, optical pumping, phase-change switches—all share the same hidden assumption: treating a **metal-backed film** as if it absorbs through intrinsic resonance alone rather than **interference cancellation** between the front-interface reflection (R₁) and the emergent wave returning from the metal backing (R₂).

Nowhere is this clearer than the decades-long attempt to explain why measured absorption peaks always deviate slightly from quarter-wavelength thickness (λ_m/4, 180°). Refusing to separate film from material and refusing to analyze R₂ forces researchers into bloated, error-ridden impedance-matching derivations that claim “experimental verification” while remaining physically wrong. Under Wave Mechanics Theory, the deviation has a clean, exact cause: **the balance between the angle effect and the material attenuation effect**, which places the true absorption peak strictly at **round-trip phase difference > 180°**.

---

## 4. Simple Deep Truth vs. “Chang’e Flying to the Moon” Cover Art

When a problem is *not* understood—when research stays superficial—it is dressed in breathtaking jargon, machine-learning flowcharts, and heroic analogies. That sells effortlessly to top-tier journals and popular-science columns: modern publishing loves *Chang’e flying to the moon* and *Calabash Brothers* cover-story spectacles.

When the problem *is* deeply understood, the core answer is remarkably simple: **the interference of two waves.** No unnecessary twists, no mystical metaphors—just classical wave physics. And that is precisely why modern flagship journals—citing 43 papers in *Dong et al.* (2026) with zero mention of Wave Mechanics Theory—dismiss clarity as “shallow” while crowning repackaged confusion as a breakthrough.
`;

// Helper: exact complex arithmetic for metal-backed film RL and round-trip phase
function complexSqrt(re: number, im: number): [number, number] {
  const r = Math.hypot(re, im);
  const outRe = Math.sqrt((r + re) / 2);
  const outIm = (im >= 0 ? 1 : -1) * Math.sqrt(Math.max(0, (r - re) / 2));
  return [outRe, outIm];
}

function complexTanh(re: number, im: number): [number, number] {
  // tanh(x + jy) = (sinh(2x) + j sin(2y)) / (cosh(2x) + cos(2y))
  const twoX = Math.max(-40, Math.min(40, 2 * re));
  const twoY = 2 * im;
  const denom = Math.cosh(twoX) + Math.cos(twoY);
  return [Math.sinh(twoX) / denom, Math.sin(twoY) / denom];
}

function complexDiv(a: number, b: number, c: number, d: number): [number, number] {
  const den = c * c + d * d;
  return [(a * c + b * d) / den, (b * c - a * d) / den];
}

function complexMul(a: number, b: number, c: number, d: number): [number, number] {
  return [a * c - b * d, a * d + b * c];
}

export default function AdaptiveIlpAudit() {
  const [copied, setCopied] = useState(false);
  const [presetId, setPresetId] = useState<string>('ilp2-130');
  const [thicknessMm, setThicknessMm] = useState<number>(2.0);

  const preset = useMemo(
    () => SAMPLE_PRESETS.find((p) => p.id === presetId) ?? SAMPLE_PRESETS[1],
    [presetId]
  );

  const physics = useMemo(() => {
    const c = 299.792458; // mm * GHz
    const lambda0 = c / preset.freqGHz;
    // ε_r = ε' - j ε"
    const [nRe, nImNeg] = complexSqrt(preset.epsPrime, -preset.epsDoublePrime);
    const quarterWaveMm = lambda0 / (4 * nRe);
    const ratioToQuarter = thicknessMm / quarterWaveMm;

    // Propagation constant γ = j (2π f / c) √ε_r = j (2π / λ0) (nRe + j nImNeg)
    // = -(2π / λ0) * nImNeg + j (2π / λ0) * nRe   (positive attenuation α since nImNeg < 0)
    const k0 = (2 * Math.PI) / lambda0;
    const alpha = -k0 * nImNeg;
    const beta = k0 * nRe;
    const roundTripPhaseDeg = ((2 * beta * thicknessMm) * 180) / Math.PI;

    // Normalized Z_in / Z_0 = (1 / √ε_r) * tanh(γ d)
    const [invRe, invIm] = complexDiv(1, 0, nRe, nImNeg);
    const [thRe, thIm] = complexTanh(alpha * thicknessMm, beta * thicknessMm);
    const [zinRe, zinIm] = complexMul(invRe, invIm, thRe, thIm);

    const gammaMag = Math.hypot(zinRe - 1, zinIm) / Math.hypot(zinRe + 1, zinIm);
    const rlDb = gammaMag < 1e-8 ? -160 : 20 * Math.log10(gammaMag);

    return {
      lambda0,
      nRe,
      quarterWaveMm,
      ratioToQuarter,
      roundTripPhaseDeg,
      zinMag: Math.hypot(zinRe, zinIm),
      rlDb,
    };
  }, [preset, thicknessMm]);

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
              <Sparkles className="w-4 h-4" />
              <span>Wave Interference vs. AI Hype · Nature Communications (2026) 17:230</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {ESSAY_TITLE}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {ESSAY_SUBTITLE}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 pt-1">
              <span>Author: Yue Liu (刘跃)</span>
              <span>·</span>
              <span>Target: Dong et al., Published Jan 8, 2026</span>
              <span>·</span>
              <span>43 Refs · 0 Wave Mechanics Citations</span>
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

        {/* Direct Links Bar */}
        <div className="flex flex-wrap gap-2">
          <a
            href={LINKS.pdfLocal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-medium transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Attached PDF (11 pp.)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.natHtml}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Nature Article</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.natPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Nature PDF</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.doaj}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>DOAJ</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={LINKS.mindat}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
          >
            <span>Mindat</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* Interactive IL-P-2 / IL-P-6 Quarter-Wavelength & Phase > 180° Calculator */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-400" />
              <span>Interactive Proof: What Actually Switched the 2.0 mm Film On &amp; Off</span>
            </h2>
            <p className="text-xs text-slate-400">
              Using exact (ε′, ε″) values printed on p. 2 of <em>Dong et al.</em> (2026) with μ_r = 1: heating merely shifts λ_m/4 across the fixed 2.0 mm thickness, sliding in and out of two-beam cancellation at round-trip phase &gt; 180°.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setThicknessMm(p.defaultD);
                }}
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] border transition cursor-pointer ${
                  presetId === p.id
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-300">
            <span>
              {preset.mode} · f = {preset.freqGHz} GHz · ε′ = {preset.epsPrime}, ε″ = {preset.epsDoublePrime}
            </span>
            <span className="text-sky-300">Film thickness d = {thicknessMm.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={3.5}
            step={0.02}
            value={thicknessMm}
            onChange={(e) => setThicknessMm(parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
          <p className="text-[11px] text-slate-500">
            Paper reported at d = 2.0 mm: <span className="text-slate-300 font-mono">{preset.reportedRl}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              λ_m / 4
            </p>
            <p className="font-mono text-xl font-extrabold text-white">
              {physics.quarterWaveMm.toFixed(2)} mm
            </p>
            <p className="text-[11px] text-slate-500">
              Re(√ε_r) = {physics.nRe.toFixed(3)}
            </p>
          </div>
          <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] uppercase tracking-wider text-indigo-300 font-bold">
              d / (λ_m / 4)
            </p>
            <p className="font-mono text-xl font-extrabold text-indigo-200">
              {physics.ratioToQuarter.toFixed(3)}×
            </p>
            <p className="text-[11px] text-slate-400">
              {Math.abs(physics.ratioToQuarter - 1) < 0.08
                ? 'Right inside cancellation zone!'
                : 'Detuned away from λ_m/4'}
            </p>
          </div>
          <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
              Round-Trip Phase
            </p>
            <p className="font-mono text-xl font-extrabold text-amber-200">
              {physics.roundTripPhaseDeg.toFixed(1)}°
            </p>
            <p className="text-[11px] text-slate-400">
              {physics.roundTripPhaseDeg > 180
                ? '> 180° (angle + attenuation balance)'
                : '< 180°'}
            </p>
          </div>
          <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-1">
            <p className="text-[11px] uppercase tracking-wider text-rose-300 font-bold">
              Computed RL
            </p>
            <p className="font-mono text-xl font-extrabold text-rose-200">
              {physics.rlDb.toFixed(1)} dB
            </p>
            <p className="text-[11px] text-slate-400">
              |Z_in/Z₀| = {physics.zinMag.toFixed(3)}
            </p>
          </div>
        </div>
      </section>

      {/* Core Philosophical & Physics Essay */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border-b border-slate-800 pb-4">
          <Feather className="w-4 h-4" />
          <span>Core Critique: AI, Wave Interference &amp; Cover-Art Science</span>
        </div>

        {/* AI Insight Card */}
        <div className="bg-slate-950 border border-sky-500/30 rounded-xl p-5 md:p-6 space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-sky-400 shrink-0" />
            <span>1. AI Is a Logic Amplifier—Not a Substitute for Scientific Insight</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            AI won Nobel Prizes in physics and chemistry—and helped resolve open mathematical problems—precisely because the <strong>underlying logical foundations of those fields were already solid</strong>. AI helped insightful mathematicians and scientists push further.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            When you feed AI a broken premise—attributing film interference peaks to intrinsic material structure—machine learning algorithms (like the EGPR and GBDT pipelines in <em>Dong et al.</em> 2026) can still produce a polished article, yet it remains <strong>merely a modern review unable to escape the current ceiling of misconception</strong>. True breakthroughs require human insight first; only then can AI accelerate the proof.
          </p>
        </div>

        {/* Bias Field / External Wave / Phase > 180° */}
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>2. Why Bias Voltages, Magnetic Fields &amp; Convoluted Matching Math Miss the Point</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            The roadmaps hyped in <em>Platinum Materials</em>’ Ferromagnetism Series #18—bias magnetic fields, voltage-gated graphene, optical pumping, and “immune-system” adaptive polymers—still cling to the assumption that a film absorbs through intrinsic material resonance rather than <strong>two-beam interference (R₁ + R₂)</strong>.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            When researchers conflate a finite film with an infinite material and refuse to analyze R₂, they try to explain why experimental absorption peaks always deviate from quarter-wavelength thickness using bloated impedance-matching algebra loaded with subtle derivation errors—and still claim experimental “verification.” In Wave Mechanics Theory, the reason is clean and exact:{' '}
            <strong className="text-white">
              the optical-path deviation from 180° is governed by the balance between the angle effect and the material attenuation effect, so the absorption peak strictly appears where the phase difference exceeds 180°.
            </strong>
          </p>
        </div>

        {/* Contrast Table */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>3. Dazzling Hype vs. Simple Wave Physics</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-3.5 border-b border-slate-800">Issue</th>
                  <th className="p-3.5 border-b border-slate-800 text-rose-300">
                    Top-Journal &amp; PR Narrative
                  </th>
                  <th className="p-3.5 border-b border-slate-800 text-emerald-300">
                    Wave Mechanics Reality
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                {CONTRAST_ROWS.map((row) => (
                  <tr key={row.topic}>
                    <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.topic}
                    </td>
                    <td className="p-3.5 text-rose-100/90 leading-relaxed">
                      <span className="inline-flex items-start gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>{row.hype}</span>
                      </span>
                    </td>
                    <td className="p-3.5 text-emerald-100/90 leading-relaxed">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{row.reality}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cover-Art Science Callout */}
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            <span>The Cover-Art Paradox</span>
          </p>
          <p className="text-sm md:text-base text-white font-semibold leading-relaxed">
            When a problem is superficial and poorly understood, it gets packaged in dazzling spectacles—like <em>Chang’e flying to the moon</em> or <em>Calabash Brothers</em> cover stories—and sails right into flagship journals. When a problem is genuinely understood, it simplifies down to <strong>the interference of two waves</strong>.
          </p>
        </div>

        {/* 4 PubPeer Records Hub */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400 shrink-0" />
            <span>Associated PubPeer Discussion Archive (4 Records)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PUBPEER_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 flex items-start justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.note}</p>
                  <p className="font-mono text-[11px] text-indigo-400">ID: {item.id}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            Per <em>Nature Communications</em> (2026) 17:230 p. 11: funded by NSFC 51972046, 52021001, 52573145 &amp; 52073302. Named reviewers: Yi Huang, Heijun Jeong, plus one anonymous referee. Popular-science framing summarized from <em>Platinum Materials</em> (铂韬新材) Ferromagnetism Series #18.
          </p>
        </div>
      </article>
    </div>
  );
}
