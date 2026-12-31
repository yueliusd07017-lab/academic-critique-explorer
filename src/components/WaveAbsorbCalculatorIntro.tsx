import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FileDown,
  FileSpreadsheet,
  KeyRound,
  Layers,
  Mail,
  Monitor,
  PlayCircle,
  ShieldCheck,
  Terminal,
  Wrench,
  AlertTriangle,
} from 'lucide-react';

interface ReferenceItem {
  id: number;
  title: string;
  journal: string;
  url: string;
}

const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    title: 'A Re-evaluation of the Mechanism of Microwave Absorption in Film – Part 1: Energy Conservation',
    journal: 'Materials Chemistry and Physics, 2022, 126576',
    url: 'https://doi.org/10.1016/j.matchemphys.2022.126576',
  },
  {
    id: 2,
    title: 'A Re-evaluation of the Mechanism of Microwave Absorption in Film – Part 2: The Real Mechanism',
    journal: 'Materials Chemistry and Physics, 2022, 126601',
    url: 'https://doi.org/10.1016/j.matchemphys.2022.126601',
  },
  {
    id: 3,
    title: 'A Re-evaluation of the Mechanism of Microwave Absorption in Film – Part 3: Inverse Relationship',
    journal: 'Materials Chemistry and Physics, 2022, 126521',
    url: 'https://doi.org/10.1016/j.matchemphys.2022.126521',
  },
  {
    id: 4,
    title: 'A theoretical investigation on the quarter-wavelength model — Part 1: Analysis',
    journal: 'Physica Scripta, 2021, 96(12): 125003',
    url: 'https://iopscience.iop.org/article/10.1088/1402-4896/ac1eb0',
  },
  {
    id: 5,
    title: 'A theoretical investigation on the quarter-wavelength model — Part 2: Verification and extension',
    journal: 'Physica Scripta, 2022, 97(1): 015806',
    url: 'https://iopscience.iop.org/article/10.1088/1402-4896/ac1eb1',
  },
  {
    id: 6,
    title: 'A theoretical analysis of the relationships shown from the general experimental results of scattering parameters s11 and s21 – exemplified by the film of BaFe12−iCeiO19/polypyrene with i = 0.2, 0.4, 0.6',
    journal: 'Journal of Microwave Power and Electromagnetic Energy, 2021, 55(3): 197–218',
    url: 'https://www.tandfonline.com/doi/full/10.1080/08327823.2021.1952835',
  },
  {
    id: 7,
    title: 'An experimental and theoretical investigation into methods concerned with "reflection loss" for microwave absorbing materials',
    journal: 'Materials Chemistry and Physics, 2020, 243: 122624',
    url: 'https://linkinghub.elsevier.com/retrieve/pii/S0254058420300067',
  },
  {
    id: 8,
    title: 'A theoretical and practical clarification on the calculation of reflection loss for microwave absorbing materials',
    journal: 'AIP Advances, 2018, 8(1): 015223',
    url: 'https://aip.scitation.org/doi/full/10.1063/1.4991448',
  },
  {
    id: 9,
    title: 'A systemized parameter set applicable to microwave absorption for ferrite based materials',
    journal: 'Journal of Materials Science: Materials in Electronics, 2017, 29(2): 1562–1575',
    url: 'https://link.springer.com/article/10.1007/s10854-017-8066-0',
  },
  {
    id: 10,
    title: 'Microwave absorption properties of Ag/NiFe2−xCexO4 characterized by an alternative procedure rather than the main stream method using "reflection loss"',
    journal: 'Materials Chemistry and Physics, 2020, 243: 122615',
    url: 'https://doi.org/10.1016/j.matchemphys.2019.122615',
  },
  {
    id: 11,
    title: 'Several Theoretical Perspectives of Ferrite-Based Materials—Part 1: Transmission Line Theory and Microwave Absorption',
    journal: 'Journal of Superconductivity and Novel Magnetism, 2017, 30(9): 2489–2504',
    url: 'https://doi.org/10.1007/s10948-017-4043-3',
  },
  {
    id: 12,
    title: 'Several Theoretical Perspectives of Ferrite-Based Materials—Part 2: Close Packing Model for Crystal Structure',
    journal: 'Journal of Superconductivity and Novel Magnetism, 2017, 30(10): 2777–2789',
    url: 'https://doi.org/10.1007/s10948-017-4042-4',
  },
  {
    id: 13,
    title: 'Several Theoretical Perspectives of Ferrite-Based Materials—Part 3: Crystal Structure and Synthesis',
    journal: 'Journal of Superconductivity and Novel Magnetism, 2017, 30(11): 3019–3025',
    url: 'https://doi.org/10.1007/s10948-017-4040-6',
  },
  {
    id: 14,
    title: 'Characterization microwave absorption from active carbon/BaSmxFe12−xO19/polypyrrole composites analyzed with a more rigorous method',
    journal: 'Journal of Materials Science: Materials in Electronics, 2019, 30(2): 1936–1956',
    url: 'https://doi.org/10.1007/s10854-018-0467-1',
  },
  {
    id: 15,
    title: 'Preparation and characterization of BaSmxFe12−xO19/polypyrrole composites',
    journal: 'Journal of Materials Science: Materials in Electronics, 2018, 29(15): 13148–13160',
    url: 'https://doi.org/10.1007/s10854-018-9438-9',
  },
];

interface CommandItem {
  id: string;
  label: string;
  badge: string;
  badgeClass: string;
  command: string;
  description: string;
  example?: string;
}

const HARDWARE_COMMANDS: CommandItem[] = [
  {
    id: 'cpu',
    label: 'CPU Serial Number / Processor ID',
    badge: 'Required',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    command: 'wmic cpu get processorid',
    description: 'Extracts the unique processor identifier bound to your single-machine license.',
    example: '178BFBFF00630F01',
  },
  {
    id: 'board',
    label: 'Motherboard Serial Number',
    badge: 'Required',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    command: 'wmic baseboard get serialnumber',
    description: 'Extracts the motherboard (main board) serial number required for authorization code generation.',
    example: '150137627401401',
  },
];

const FULL_ARTICLE_MARKDOWN = `# Introducing WaveAbsorbCalculator: A Rigorous Windows Calculator for Microwave Absorption Data Analysis

**By Professor Yue Liu**  
Contact & Licensing: yueliusd@163.com  
Platform: Windows (Windows 10)  
Software Name: WaveAbsorbCalculator (Help File Title: MicrowaveAbsorbCalculator Version 1.0)

---

## Why We Built WaveAbsorbCalculator

Conventional microwave absorption research overwhelmingly relies on black-box "reflection loss" (*RL*) plots and flawed "impedance matching" narratives that confuse finite-film wave interference with bulk-material attenuation. As a result, critical physical quantities—such as interface reflection and transmission coefficients (*R_M* and *Γ_M*), energy conservation across the front interface, the back-interface emergent reflection coefficient (*R_2*), and the fundamental distinction between metal-backed (MB) and non-metal-backed (WMB) films—are routinely omitted from published analyses.

**WaveAbsorbCalculator** is our self-developed, commercial scientific calculator built specifically to interpret real vector network analyzer (VNA) electromagnetic parameter data (*ε_r'*, *ε_r''*, *μ_r'*, *μ_r''*) through the lens of rigorous transmission line and wave mechanics theory. It is designed to be straightforward to use while exporting comprehensive, verifiable Excel datasets suitable for plotting in **Origin** and direct verification in peer-reviewed research.

> *Note on plotting:* The built-in Plot menu is currently inactive ("Not working at the moment"). All numerical results are exported directly to Excel files so users can generate publication-quality 2D and 3D figures in **Origin**.

---

## Operating System & Single-Machine Licensing

- **Supported Operating System:** **Windows** (developed and tested on Windows 10).
- **Executable Location:** Double-click \`WaveAbsorbCalculator.exe\` inside \`..\\dist\\WaveAbsorbCalculator\` (the program may take a moment to initialize on launch).
- **License Policy:** **One computer, one authorization (validation) code.** Each validation code is strictly bound to a single machine and cannot be transferred to another PC.

### How to Obtain Your Authorization Code

To receive your unique validation code, please email **yueliusd@163.com** with your computer's:
1. **CPU Serial Number (ProcessorId)**
2. **Motherboard Serial Number**

#### Method A — Using Windows Command Prompt (Manual)
1. Press **Win + R** simultaneously to open the Run dialog.
2. Type \`cmd\` and press **Enter** to open the command window.
3. Run the two commands documented in the program manual and copy the printed serial numbers:
   - CPU Serial Number / ProcessorId: \`wmic cpu get processorid\` *(example from manual: \`178BFBFF00630F01\`)*
   - Motherboard Serial Number: \`wmic baseboard get serialnumber\` *(example from manual: \`150137627401401\`)*
4. Send the retrieved identifiers to **yueliusd@163.com** to obtain your validation code.
5. When launching \`WaveAbsorbCalculator.exe\`, paste your validation code into the **Input Validation Code** dialog using **Ctrl + V** and click **Input**.

#### Method B — Dedicated Helper Utility (No Command Line Needed)
If you are unfamiliar with command-line commands or prefer not to run \`cmd\` manually, **we provide a dedicated lightweight helper utility** that automatically extracts your computer's CPU serial number and motherboard serial number for you. Request the helper utility along with the installer via **yueliusd@163.com**.

---

## Physical Conventions & Key Equations

WaveAbsorbCalculator adheres to strict, transparent electromagnetic conventions throughout every export:

- **Complex Permittivity & Permeability Sign Convention:**  
  \`ε_r = ε_r' - j ε_r''\`  
  \`μ_r = μ_r' - j μ_r''\`
- **Normalized Impedances:** Both the characteristic impedance of the material (*Z_M*) and the input impedance of the film (*Z_in*) are already normalized by the free-space characteristic impedance (*Z_0*).
- **Front-Interface Energy Conservation:** Verified directly via the real parts of *R_M²* and *Γ_M² / Z_M*:  
  \`Re(R_M²) + Re(Γ_M² / Z_M) = 1\`
- **Film Absorption Definitions:**  
  - Metal-backed film (MB): \`A(MB) = 1 - |RL|²\`  
  - Film without metal-back (WMB): \`A(WMB) = 1 - |s_11|² - |s_21|²\`
- **Core Physical Insights Directly Verifiable in Output:**
  1. In a metal-backed film, the minimum of \`|RL|\` occurs approximately at the maximum of \`|R_2|\` (the emergent reflection coefficient from the back interface), directly refuting classical impedance matching theory.
  2. At identical film thickness (e.g., *d* = 5 mm), a metal-backed film (*A*(MB)) and a free-standing film without metal backing (*A*(WMB)) produce fundamentally different absorption spectra—proving that microwave absorption is a device-level wave-interference property, not an intrinsic bulk-material constant.

---

## 4-Step Calculation Workflow

> **Important Pre-Check:** Always convert frequency units in your input file from Hz to **GHz** before opening. The default thickness sweep runs from **0.01 mm to 4.81 mm** (interval **0.2 mm**). If you encounter a \`Divided by Zero\` notice, it is harmless and typically triggered by \`s_11 / dB = 20 × log₁₀ |s_11| = 20 × log₁₀ 0\`—you can avoid it completely by starting *d* at **0.5 mm** or **1 mm**.

1. **Step 1 — Thickness Setting (\`File → Thickness setting\`):**  
   Specify the starting film thickness (mm), ending film thickness (mm), and step interval (mm), then click **Setting**.
2. **Step 2 — Open VNA Data (\`File → Open\`):**  
   Select your Excel or CSV measurement file (e.g., Agilent VNA export). When prompted, enter the number of header rows to skip before numeric data begins (the included sample files demonstrate **0**, **1**, and **14** skipped rows).
3. **Step 3 — Material & Interface (\`Calculation → Material & Interface\`):**  
   *Must be executed before Step 4.* Saves an Excel workbook containing \`tan δ\`, \`|Z_M|\`, \`Z_M\` (real/imag), \`R_M\` (real/imag/dB), \`Gamma\` (real/imag/dB), \`R_M²\` (real/imag/dB), \`Gamma²/Z_M\` (real/imag/dB), \`Wavelength\`, \`Alpha\`, and related parameters.
4. **Step 4 — Film Calculations (\`Calculation → Film with metal-back\` / \`Film without metal-back\`):**  
   Run either or both modes:
   - **Metal-backed (MB):** Exports \`RL\` (real/imag/dB), \`R_2\` (real/imag/dB), \`Z_in\` (real/imag), \`|Z_in|\`, \`A\`, and \`|RL|\` across the thickness sweep—ready for 3D \`RL/dB – ν – d\` plotting in Origin.
   - **Without metal-back (WMB):** Exports \`s_11\`, \`s_21\`, and \`A(WMB)\` for direct comparison with metal-backed results.

---

## Terms of Use & Foundational References

This program implements the theoretical framework established in the following peer-reviewed articles. Using **WaveAbsorbCalculator** implies responsibility to cite the most relevant papers among them:

${REFERENCES.map((r) => `[${r.id}] ${r.title}. *${r.journal}*. ${r.url}`).join('\n')}
`;

export default function WaveAbsorbCalculatorIntro() {
  const [copiedArticle, setCopiedArticle] = useState(false);
  const [copiedCmdId, setCopiedCmdId] = useState<string | null>(null);

  const handleCopyArticle = () => {
    navigator.clipboard.writeText(FULL_ARTICLE_MARKDOWN);
    setCopiedArticle(true);
    setTimeout(() => setCopiedArticle(false), 2500);
  };

  const handleCopyCmd = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmdId(id);
    setTimeout(() => setCopiedCmdId(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero Article Header */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        <div className="border-b border-slate-800 pb-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              <Calculator className="w-3.5 h-3.5" />
              Software Introduction · English Article
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/assets/aistudio/Manual_for_MicrowaveAbsorbCalculator_94bc0109.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              >
                <FileDown className="w-3.5 h-3.5" />
                Manual PDF (v1.0)
              </a>
              <button
                onClick={handleCopyArticle}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition"
              >
                {copiedArticle ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedArticle ? 'Copied Full Article!' : 'Copy Full English Article (Markdown)'}
              </button>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Introducing WaveAbsorbCalculator: A Rigorous Windows Calculator for Microwave Absorption Data Analysis
          </h1>

          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl">
            A dedicated commercial desktop program built to evaluate real vector network analyzer (VNA) permittivity and permeability data under wave mechanics and transmission line theory—exporting complete, verifiable Excel datasets for both metal-backed (MB) and free-standing (WMB) films.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
              <Monitor className="w-3.5 h-3.5 text-sky-400" />
              Platform: Windows (Windows 10)
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
              <KeyRound className="w-3.5 h-3.5 text-amber-400" />
              License: One Computer, One Authorization Code
            </span>
            <a
              href="mailto:yueliusd@163.com"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 underline underline-offset-4 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              Professor Yue Liu (yueliusd@163.com)
            </a>
          </div>
        </div>

        {/* At-a-Glance Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
              <Monitor className="w-4 h-4" />
              Windows Desktop Execution
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Runs locally on Windows 10 via <code className="text-slate-200 font-mono">WaveAbsorbCalculator.exe</code> inside <code className="text-slate-200 font-mono">..\dist\WaveAbsorbCalculator</code>. No cloud upload of your experimental data required.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4" />
              Single-Machine Authorization
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Each validation code unlocks exactly one computer. Bound directly to your machine’s CPU serial number and motherboard serial number.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <FileSpreadsheet className="w-4 h-4" />
              Origin-Ready Excel Exports
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Outputs extensive real, imaginary, magnitude, and dB columns to Excel. The built-in Plot menu is not yet implemented, so figures are plotted directly in <strong>Origin</strong>.
            </p>
          </div>
        </div>

        {/* Section 1: Why We Built WaveAbsorbCalculator */}
        <section className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-emerald-400" />
            1. Why We Built WaveAbsorbCalculator
          </h2>
          <div className="space-y-4 text-sm md:text-base text-slate-300 leading-relaxed">
            <p>
              Mainstream microwave absorption research often relies on black-box reflection loss (<em>RL</em>) plots and simplified “impedance matching” narratives that blur the distinction between finite-film wave interference and bulk-material attenuation. Critical quantities—including front-interface reflection and transmission coefficients (<em>R<sub>M</sub></em> and <em>Γ<sub>M</sub></em>), interface energy conservation, the emergent back-interface reflection coefficient (<em>R</em><sub>2</sub>), and the physical gap between metal-backed (MB) and non-metal-backed (WMB) films—are frequently left uncalculated.
            </p>
            <p>
              <strong>WaveAbsorbCalculator</strong> (titled <em>MicrowaveAbsorbCalculator Version 1.0</em> in its accompanying Help File) is our self-developed commercial software engineered to eliminate that blind spot. Given standard measured permittivity and permeability data from a vector network analyzer (VNA), the program computes and exports every intermediate wave-mechanics parameter needed to test theoretical claims directly against experiment.
            </p>
          </div>
        </section>

        {/* Section 2: Licensing & Hardware Serial Number Retrieval */}
        <section className="bg-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl md:text-2xl font-bold text-white">
                2. Licensing &amp; How to Obtain Your Authorization Code
              </h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              WaveAbsorbCalculator runs on <strong>Windows</strong> and uses a strict <strong>one-computer, one-authorization-code</strong> policy. To request your validation code, please email{' '}
              <a
                href="mailto:yueliusd@163.com"
                className="text-emerald-300 hover:text-emerald-200 underline underline-offset-2 font-medium"
              >
                yueliusd@163.com
              </a>{' '}
              with your computer’s <strong>CPU serial number (ProcessorId)</strong> and <strong>motherboard serial number</strong>.
            </p>
          </div>

          {/* Manual Command Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400" />
              Option A: Retrieve Identifiers via Windows Command Prompt (<code className="font-mono text-sky-300">Win + R</code> → <code className="font-mono text-sky-300">cmd</code>)
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {HARDWARE_COMMANDS.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                        {item.id === 'cpu' && <Cpu className="w-4 h-4 text-emerald-400" />}
                        {item.id === 'board' && <Layers className="w-4 h-4 text-emerald-400" />}
                        {item.label}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    {item.example && (
                      <p className="text-[11px] text-slate-500 font-mono">
                        Example from v1.0 manual: <span className="text-slate-300">{item.example}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 shrink-0">
                    <code className="text-xs md:text-sm font-mono text-emerald-300 select-all">
                      {item.command}
                    </code>
                    <button
                      onClick={() => handleCopyCmd(item.id, item.command)}
                      className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition"
                      title="Copy command"
                    >
                      {copiedCmdId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Once you receive your validation code, launch <code className="font-mono text-slate-200">WaveAbsorbCalculator.exe</code>, press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono text-[11px]">Ctrl + V</kbd> to paste your code into the <strong>Input Validation Code</strong> dialog, and click <strong>Input</strong>.
            </p>
          </div>

          {/* Dedicated Helper Utility Callout */}
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-300 shrink-0 self-start">
              <Wrench className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h3 className="text-sm md:text-base font-bold text-emerald-200">
                Option B: Dedicated Hardware-ID Helper Utility (No Command Line Required)
              </h3>
              <p className="text-xs md:text-sm text-emerald-100/85 leading-relaxed">
                Not comfortable opening Windows Command Prompt or typing commands? <strong>We provide a dedicated lightweight helper utility</strong> that automatically reads and extracts your computer’s CPU serial number and motherboard serial number so you can simply copy and send them to request your authorization code.
              </p>
            </div>
            <a
              href="mailto:yueliusd@163.com?subject=Request%20for%20WaveAbsorbCalculator%20License%20and%20Helper%20Utility"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-xs font-semibold whitespace-nowrap transition shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              Request Helper Utility
            </a>
          </div>
        </section>

        {/* Section 3: Physical Conventions & Key Equations */}
        <section className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-sky-400" />
            3. Physical Conventions &amp; Core Formulas
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every exported spreadsheet follows consistent electromagnetic sign and normalization rules, enabling immediate physical verification rather than black-box plotting:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Sign Convention &amp; Normalization
              </p>
              <div className="font-mono text-sm text-white space-y-1">
                <p>ε_r = ε_r&apos; − j ε_r&apos;&apos; , &nbsp; μ_r = μ_r&apos; − j μ_r&apos;&apos;</p>
                <p className="text-xs text-slate-400 font-sans pt-1">
                  Both material characteristic impedance (<em>Z<sub>M</sub></em>) and film input impedance (<em>Z<sub>in</sub></em>) are pre-normalized by free-space characteristic impedance (<em>Z</em><sub>0</sub>).
                </p>
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Front-Interface Energy Conservation
              </p>
              <div className="font-mono text-sm text-white space-y-1">
                <p>Re(R_M²) + Re(Γ_M² / Z_M) = 1</p>
                <p className="text-xs text-slate-400 font-sans pt-1">
                  Directly verifiable across the entire frequency band using the exported columns from Step 3 (<em>Material &amp; Interface</em>).
                </p>
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                Metal-Backed Film Absorption (MB)
              </p>
              <div className="font-mono text-sm text-white space-y-1">
                <p>A(MB) = 1 − |RL|²</p>
                <p className="text-xs text-slate-400 font-sans pt-1">
                  Exported columns demonstrate that minimum |<em>RL</em>| occurs approximately at maximum |<em>R</em><sub>2</sub>|, contradicting classical impedance matching theory.
                </p>
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Without Metal-Back Absorption (WMB)
              </p>
              <div className="font-mono text-sm text-white space-y-1">
                <p>A(WMB) = 1 − |s_11|² − |s_21|²</p>
                <p className="text-xs text-slate-400 font-sans pt-1">
                  Comparing <em>A</em>(MB) and <em>A</em>(WMB) at the same thickness (e.g., <em>d</em> = 5 mm) reveals distinct absorption curves, confirming device-level interference.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: 4-Step Quick-Start Workflow */}
        <section className="space-y-5">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <PlayCircle className="w-5 h-5 text-emerald-400" />
            4. Four-Step Calculation Workflow
          </h2>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs md:text-sm text-slate-300 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Quick Pre-Checks Before Running:</strong> Always convert input frequency units from Hz to <strong>GHz</strong> before opening your file. The default film thickness range is <strong>0.01 to 4.81 mm</strong> (interval <strong>0.2 mm</strong>). A <code className="font-mono text-amber-300">Divided by Zero</code> message caused by <code className="font-mono text-slate-200">s_11 / dB = 20 × log₁₀ |s_11| = 20 × log₁₀ 0</code> does not affect calculations; start <em>d</em> at <strong>0.5 mm</strong> or <strong>1 mm</strong> to suppress it.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/25 px-2.5 py-0.5 rounded-full">
                Step 1 · File → Thickness setting
              </span>
              <h3 className="text-base font-bold text-white">Configure Film Thickness Sweep</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                Enter your desired starting thickness (mm), ending thickness (mm), and step interval (mm), then click <strong>Setting</strong>.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/25 px-2.5 py-0.5 rounded-full">
                Step 2 · File → Open
              </span>
              <h3 className="text-base font-bold text-white">Import Measured VNA Data</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                Open your Excel/CSV file (frequency in <strong>GHz</strong>) and enter the number of header rows to skip. Included sample files demonstrate <strong>0</strong>, <strong>1</strong>, and <strong>14</strong> skipped rows.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                Step 3 · Calculation → Material &amp; Interface
              </span>
              <h3 className="text-base font-bold text-white">Compute Intrinsic &amp; Interface Quantities</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                <strong>Run this step before Step 4.</strong> Prompts you to save an Excel file containing normalized impedance, reflection/transmission coefficients, attenuation constant, and wavelength.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/25 px-2.5 py-0.5 rounded-full">
                Step 4 · Calculation → Film (MB / WMB)
              </span>
              <h3 className="text-base font-bold text-white">Export Metal-Backed or Free-Standing Film Results</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                Run <strong>Film with metal-back</strong> (MB), <strong>Film without metal-back</strong> (WMB), or both. Import the exported Excel sheets into <strong>Origin</strong> to draw 2D comparisons and 3D <em>RL</em>/dB–<em>ν</em>–<em>d</em> surfaces.
              </p>
            </div>
          </div>

          {/* Exported Columns Summary Table */}
          <div className="overflow-x-auto border border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-slate-950 text-slate-300 border-b border-slate-800">
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Calculation Mode</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Menu Path</th>
                  <th className="py-3 px-4 font-semibold">Key Exported Excel Columns</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr className="bg-slate-900/50">
                  <td className="py-3 px-4 font-semibold text-emerald-300 whitespace-nowrap">
                    Material &amp; Interface
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    Calculation → Material &amp; Interface
                  </td>
                  <td className="py-3 px-4 text-xs md:text-sm">
                    <code className="font-mono text-slate-200">tan δ</code>, <code className="font-mono text-slate-200">|Z_M|</code>, <code className="font-mono text-slate-200">Z_M</code> (real/imag), <code className="font-mono text-slate-200">R_M</code> (real/imag/dB), <code className="font-mono text-slate-200">Gamma</code> (real/imag/dB), <code className="font-mono text-slate-200">R_M²</code> (real/imag/dB), <code className="font-mono text-slate-200">Gamma²/Z_M</code> (real/imag/dB), <code className="font-mono text-slate-200">Wavelength</code>, <code className="font-mono text-slate-200">Alpha</code>
                  </td>
                </tr>
                <tr className="bg-slate-900/30">
                  <td className="py-3 px-4 font-semibold text-rose-300 whitespace-nowrap">
                    Metal-Backed Film (MB)
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    Calculation → Film with metal-back
                  </td>
                  <td className="py-3 px-4 text-xs md:text-sm">
                    <code className="font-mono text-slate-200">RL</code> (real/imag/dB), <code className="font-mono text-slate-200">R_2</code> (real/imag/dB), <code className="font-mono text-slate-200">Z_in</code> (real/imag), <code className="font-mono text-slate-200">|Z_in|</code>, <code className="font-mono text-slate-200">A</code>, <code className="font-mono text-slate-200">|RL|</code> across thickness sweep
                  </td>
                </tr>
                <tr className="bg-slate-900/50">
                  <td className="py-3 px-4 font-semibold text-indigo-300 whitespace-nowrap">
                    Without Metal-Back (WMB)
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    Calculation → Film without metal-back
                  </td>
                  <td className="py-3 px-4 text-xs md:text-sm">
                    <code className="font-mono text-slate-200">s11</code>, <code className="font-mono text-slate-200">s21</code>, <code className="font-mono text-slate-200">A</code> (= 1 − |<em>s</em><sub>11</sub>|² − |<em>s</em><sub>21</sub>|²) across thickness sweep
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Terms of Use & 15 Foundational References */}
        <section className="border-t border-slate-800 pt-8 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-amber-400" />
              5. Terms of Use &amp; Foundational References
            </h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              WaveAbsorbCalculator is built upon the peer-reviewed journal articles listed below. Using this program implies that you accept responsibility to cite the most relevant papers among them in any resulting publication or report.
            </p>
          </div>

          <ol className="space-y-2.5 text-xs md:text-sm">
            {REFERENCES.map((ref) => (
              <li
                key={ref.id}
                className="bg-slate-950/70 border border-slate-800/80 rounded-lg px-4 py-3 flex items-start justify-between gap-3"
              >
                <div className="text-slate-300 leading-relaxed">
                  <span className="font-mono font-semibold text-emerald-400 mr-2">[{ref.id}]</span>
                  <span>{ref.title}. </span>
                  <em className="text-slate-400">{ref.journal}.</em>
                </div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:text-sky-300 shrink-0 mt-0.5 transition"
                  title="Open paper link"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </div>
  );
}
