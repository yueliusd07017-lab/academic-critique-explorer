/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  ShieldAlert, 
  BookOpen, 
  Video, 
  FileText, 
  AlertTriangle, 
  ExternalLink, 
  CheckCircle2, 
  XCircle, 
  MessageSquare, 
  Layers, 
  Info,
  Scale,
  Play,
  Pause,
  RotateCcw,
  Image as ImageIcon,
  ZoomIn,
  Copy,
  Check
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'paradigm' | 'article' | 'article2' | 'archive' | 'cases' | 'analogy'>('paradigm');
  const [isPlaying1, setIsPlaying1] = useState(false);
  const [isPlaying2, setIsPlaying2] = useState(false);
  const [isPlaying3, setIsPlaying3] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const videoRef3 = useRef<HTMLVideoElement>(null);

  const appUrl = typeof window !== 'undefined' ? window.location.origin : "https://ais-dev-rovjy3pgtw2ktw6jbc4in6-799145491163.us-east1.run.app";

  const copyAppUrl = () => {
    navigator.clipboard.writeText(appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const archivedScreenshots = [
    {
      id: 1,
      title: "PubPeer Comment Refusal: PANI/Graphene Aerogel (Composites Part B, 2019)",
      filename: "1_b9a5e8fb.jpg",
      path: "/public/assets/aistudio/1_b9a5e8fb.jpg",
      description: "Addressing standing wave vs. interference of reflected beams and omission of interface phase effects in quarter-wavelength models, marked as 'Refused / Hidden from public'."
    },
    {
      id: 2,
      title: "PubPeer Comment Refusal: EMW Absorbers Review (Physica Status Solidi (a), 2024)",
      filename: "2_dae4e4e6.jpg",
      path: "/public/assets/aistudio/2_dae4e4e6.jpg",
      description: "Correcting wave superposition misconceptions in impedance matching (IM) theory, citing Yue Liu et al. (IECR, 2025), marked as 'Refused'."
    },
    {
      id: 3,
      title: "PubPeer Comment Refusal: ZnO & Carbonyl Iron Composite (Physica B, 2011)",
      filename: "3_ef77f0dd.jpg",
      path: "/public/assets/aistudio/3_ef77f0dd.jpg",
      description: "Clarifying quarter-wavelength cancellation description and standing wave mechanics, marked as 'Refused'."
    },
    {
      id: 4,
      title: "PubPeer Comment Refusal: Conductivity Dimensional Errors (J. Mater. Sci., 2022)",
      filename: "4_de5d60c9.jpg",
      path: "/public/assets/aistudio/4_de5d60c9.jpg",
      description: "Demonstrating through dimensional analysis that widely cited electrical and optical conductivity relations are invalid across 91+ papers, marked as 'Refused'."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Academic Critique & Institutional Transparency
              </h1>
              <p className="text-xs text-slate-400">
                Author: Yue Liu (刘跃) | Preprints & PubPeer Censorship Archive
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Copy App URL Button */}
            <button
              onClick={copyAppUrl}
              className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-semibold transition shadow"
              title="Click to copy current active app link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已复制当前链接！' : '拷贝当前应用网址'}</span>
            </button>

            {/* Navigation Tabs */}
            <nav className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-sm overflow-x-auto max-w-full">
              <button
                onClick={() => setActiveTab('paradigm')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'paradigm' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Paradigm Shift or Cargo Cult? (新文章)</span>
              </button>
              <button
                onClick={() => setActiveTab('article')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'article' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>The Untouchable Crisis</span>
              </button>
              <button
                onClick={() => setActiveTab('article2')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'article2' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Nature Paper Case & Essay</span>
              </button>
              <button
                onClick={() => setActiveTab('archive')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'archive' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>PubPeer Archive</span>
              </button>
              <button
                onClick={() => setActiveTab('cases')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'cases' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Case Studies</span>
              </button>
              <button
                onClick={() => setActiveTab('analogy')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'analogy' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Video Analogy</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        {activeTab === 'paradigm' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Paradigm Shift or Cargo Cult Science Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Scholarly Monograph & Formal Verification
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  Is It a Paradigm Shift, or Is the Entire Academic Community Practicing Pseudoscience?
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <p className="text-xs text-slate-400">
                  Examining AI Formal Verification, Microwave Absorption Misconceptions, and Cargo Cult Science
                </p>
              </div>

              {/* Video Player for DeepMind Formal Verification */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> AI Formal Verification: DeepMind Lean 4 Checking 2.4 Million Papers
                  </span>
                  <span>Local Media Attachment</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef3}
                    src="/public/assets/aistudio/13441748073456892_5f4360c4.mp4"
                    className="w-full h-full object-contain"
                    controls
                    onPlay={() => setIsPlaying3(true)}
                    onPause={() => setIsPlaying3(false)}
                  />
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Abstract</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  The statistical assertion that "95% of SCI papers are garbage" is progressively being validated and proved by AI. However, we cannot expect too much yet: template standards of garbage papers and error types detectable by AI still depend on human cognitive baselines. When recent breakthroughs like DeepMind's Lean 4 formal verification check 2.4 million mathematics and computer science papers and expose over 1,109 papers whose key conclusions do not hold up, we must ask: Is the widespread propagation of elementary errors a matter of "paradigm shift," or is the academic establishment operating as a faction-ridden martial arts world practicing cargo cult science?
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. AI, Cognitive Baselines, and Garbage Papers</h3>
                <p>
                  While AI serves as an immensely powerful logical tool, it cannot subjectively and independently identify logical errors without the underlying design and cognitive baseline provided by human programmers. As recently demonstrated when DeepMind open-sourced formal verification projects on GitHub—feeding 2.4 million papers into the Lean 4 theorem prover where proofs must run like computer code—over 1,109 papers had their key conclusions exposed as flawed. 
                </p>
                <p>
                  Yet, AI has notable boundaries. The template standards of garbage papers and the types of errors AI can detect still rely heavily on foundational human cognition. When AI is applied to specific complex physical domains like microwave absorption, it often stumbles because its programmers inherit decades of mainstream dogmatic misconceptions.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Blind Spots of AI and Half a Century of Human Oversight</h3>
                <p>
                  Consider the domain of microwave absorption. Numerous fundamental errors persist across thousands of SCI publications—errors that are not deeply obscure, yet neither AI nor mainstream researchers have independently flagged them for over half a century:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li><strong>Film vs. Material Confusion:</strong> Impedance matching theory confuses films and bulk materials.</li>
                  <li><strong>Non-absorbing Films:</strong> For films that do not absorb microwaves, reflection loss RL = 1; even if Zin = Z0, there is no absorption peak.</li>
                  <li><strong>Monotonic Decrease:</strong> When incident microwaves entirely enter the material, RL decreases monotonically; even if Zin = Z0, no absorption peak exists.</li>
                  <li><strong>Phase & Amplitude:</strong> At absorption peaks, |R2| is not minimal, but maximal. Absorption peaks occur at phase shifts greater than 180 degrees.</li>
                  <li><strong>Interference vs. Resonance:</strong> Film absorption peaks are the result of multi-beam interference between front and rear interfaces, not material intrinsic resonant attenuation.</li>
                  <li><strong>Single Peak Limit:</strong> Polar plots reveal the inner spiral of |R2|, proving a film generally has at most one absorption peak where Zin = Z0.</li>
                  <li><strong>Quarter-Wavelength Omission:</strong> The quarter-wavelength theory completely ignores the phase effects of the front and rear interfaces.</li>
                </ul>

                <h3 className="text-xl font-bold text-white pt-4">3. Widespread Undergraduate-Level Errors in SCI Literature</h3>
                <p>
                  SCI literature has long propagated undergraduate-level errors without AI or editorial oversight catching them:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li>Confusing Zin and ZM across vast swathes of literature.</li>
                  <li>Describing RL as the superposition of reflected and incident waves instead of interference between co-propagating reflected beams, confusing traveling waves with standing waves.</li>
                  <li>Treating wave amplitude superposition as energy superposition.</li>
                  <li>Treating material permittivity and permeability as functions of film thickness.</li>
                </ul>

                <h3 className="text-xl font-bold text-white pt-4">4. When AI Defends Mainstream Consensus</h3>
                <p>
                  When these errors are pointed out, many AIs still reflexively defend mainstream consensus:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "Impedance matching errors are individual mistakes, and mainstream scientists are not responsible." — Yet when every SCI paper repeats the identical error, shielding the collective under the guise of isolated individual mistakes is intellectually dishonest.
                </blockquote>
                <p>
                  AI often argues that because Zin = Z0 incorporates interference, impedance matching accounts for interference. But impedance matching equations lack the mathematical expression for R2! How can a theory account for interference when its foundational equations omit the second interface reflection?
                </p>

                <h3 className="text-xl font-bold text-white pt-4">5. Paradigm Shift or Cargo Cult Science?</h3>
                <p>
                  Some argue that moving from impedance matching theory to wave mechanics theory represents a <em>paradigm shift</em>. However, transmission-line theory accounted for interface phase effects long before impedance matching theory became dogma. Correcting the quarter-wavelength theory or impedance matching theory is not a paradigm shift; it is simple, necessary **error correction**.
                </p>
                <p>
                  The fundamental problem is not a lack of paradigm shifts, but the entrenchment of **Cargo Cult Science**. As noted by the <em>Science and Technology Daily</em> (2018-10-18):
                </p>
                <blockquote className="border-l-4 border-indigo-500 pl-4 py-2 italic text-slate-300 my-4 bg-slate-950/50 rounded-r-lg">
                  "In a certain sense, the academic community resembles a faction-ridden 'martial arts world,' where academic authorities wield power akin to 'sect leaders,' and ordinary scholars lack the strength to challenge their viewpoints. As the number of erroneous papers being published increases and more researchers follow the trend, everyone becomes a beneficiary, tacitly allowing these incorrect viewpoints to continue propagating."
                </blockquote>
                <p>
                  When upstream foundational theorems collapse—as formally proven by Lean 4 formal verification across thousands of mathematical papers—past reliance on citation-inflated academic authority meets its reckoning. True scientific integrity demands that we stop dressing up basic error correction as grand paradigm shifts and face the reality of institutional pseudoscience.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Investigation Notes</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] DeepMind, Formal Papers Project (Lean 4 Formal Verification of 2.4M Mathematics & Computer Science Papers), GitHub, 2026.</li>
                  <li>[2] Science and Technology Daily, <em>“Deception Spanning Over a Decade: Academic 'Masters' in the Field of Stem Cells Fall from Grace”</em> (Oct 18, 2018).</li>
                  <li>[3] Yue Liu, Ying Liu, M. G. B. Drew, <em>Review: Recognizing problems in publications concerned with microwave absorption film and providing corrections</em>, IECR (2025).</li>
                  <li>[4] Yue Liu, Preprints.org & viXra Preprints on Academic Silence and Institutional Resistance (2025).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'article' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Scholarly Essay Paper */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Scholarly Monograph & Essay
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Untouchable Crisis: Authority, Conformity, and Academic Silence in Modern Science
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <p className="text-xs text-slate-400">
                  Independent Researcher & Error Detector | Preprints.org, viXra & Substack
                </p>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Abstract</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  Modern science presents itself as an objective sanctuary of rigorous peer review, rational debate, and truth-seeking. However, a closer examination of institutional publishing reveals a deeply entrenched crisis of academic silence, conformity, and active suppression of error correction. When fundamental misconceptions—such as quarter-wavelength cancellation errors in microwave absorption or dimensional inconsistencies in optical and electrical conductivity—persist across hundreds of SCI papers, whistleblowers attempting corrections on platforms like PubPeer frequently encounter moderator refusals and institutional censorship. This article explores the systemic parallels between institutionalized cartels and modern academic publishing, analyzing why pointing out errors has become a dangerous transgression in a system practicing cargo cult science.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. Introduction: The Façade of Rigor</h3>
                <p>
                  In contemporary academia, high-impact journals and peer-review committees project an aura of immaculate authority. Much like a high-profile legal television channel operated behind the scenes by criminal syndicates, modern academic publishing often maintains an immaculate facade of "peer-reviewed excellence" while harboring systemic negligence beneath the surface. Nobel laureate Tasuku Honjo famously noted that 90% of views published in top magazines like CNS (Cell, Nature, Science) are incorrect. Yet, pointing out these errors or proposing fundamental corrections is met with institutional hostility, career threats, or administrative censorship.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Anatomy of Academic Silence & Cargo Cult Science</h3>
                <p>
                  As Richard Feynman famously described, "cargo cult science" refers to scientific investigations that follow all the apparent precepts and forms of scientific investigation, but are missing something essential. When researchers blindly copy foundational formulas without verifying physical dimensions or transmission-line wave superposition principles, errors propagate unchecked across thousands of citations. 
                </p>
                <p>
                  Why do senior experts remain silent? As observed by Simine Vazire in <em>Nature</em> (2020), error detectors are frequently told by advisers that publishing criticisms has "crossed a line" and that they should never do it again. Timidity triumphs over truth. The fear of disrupting the majority consensus creates an atmosphere of enforced silence.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. Empirical Evidence: PubPeer Refusals and Censored Corrections</h3>
                <p>
                  The reluctance of the scientific establishment to confront its own errors is nowhere more evident than in post-publication peer review platforms. When researchers submit rigorous mathematical derivations and dimensional analyses demonstrating fatal flaws in published literature—such as invalid conductivity relations across 91+ papers in over 20 SCI journals, or standing wave vs. reflection-loss confusion in microwave absorption—moderators on platforms like PubPeer frequently refuse and hide these comments from public view.
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "While you are demanding that journal papers are wrong, a thorough case study is required... every research is relatively correct or wrong according to the era." (Response from peer-reviewed editorial feedback).
                </blockquote>
                <p>
                  Such bureaucratic evasions attempt to normalize falsehood under the guise of historical relativism, shielding low-quality citation rings from accountability.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. The Power Asymmetry: Crushing the Vulnerable Like Ants</h3>
                <p>
                  In the modern scientific hierarchy, when academic authorities wish to slander or spread rumors about an ordinary individual or whistleblower, it is effortlessly accomplished. Such tragedies are commonplace: crushing an ordinary person is as effortless as stepping on an ant, and nobody cares. Historical and contemporary figures such as Shuxiang (束星北), Zhu Yuejun (朱跃军), and Yitang Zhang (张益唐) stand as testaments to marginalization and institutional exile.
                </p>
                <p>
                  Conversely, when academic authorities are caught fabricating data, exposing them encounters insurmountable resistance. Slander, character assassination, and administrative retaliation are immediately deployed against critics. When authorities are cornered, they simply swap or patch data, repackaging the fraud under the excuse that minor data adjustments do not affect the main conclusions—while conveniently ignoring the fact that the conclusions themselves are fundamentally wrong and constitute academic garbage. Meanwhile, prestigious journals like Nature repeatedly stand by and shield fabricators.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">5. Fundamental Conceptual Confusion and the Autocracy of Tone-Policing</h3>
                <p>
                  When mainstream authorities confuse films and materials, Zin and ZM, films and interfaces, standing waves and unidirectional propagating waves, or wave superposition and energy superposition; when scientists working in microwave absorption do not even know the definition of reflection loss (RL) and mistake it for the energy sum of incident and reflected beams—you are forbidden from speaking forcefully. You are forbidden from mocking the abysmal theoretical competence of mainstream authorities, and forbidden from pointing out that these are errors undergraduate students should never commit.
                </p>
                <p>
                  This brings us to <em>The Autocracy of Tone-Policing: When "All" is an Objective Empirical Fact Rather Than an "Extreme Generalization"</em>. If your science is sound, you have the unshakeable confidence of truth. Defamation and rumors are weapons that the weak must possess in an asymmetric battlefield. Novels use fiction and allegory to expose reality, and biographical fiction based on facts can win Nobel Prizes. Why shouldn't we establish a "Social Progress Award" for factual-based rumors and whistleblowing?
                </p>

                <h3 className="text-xl font-bold text-white pt-4">6. In Defense of Rumor in an Imperfect World</h3>
                <p>
                  In an open society, it is trivial and harmless for the weak to spread rumors about the strong or question authority without prior evidence (as explored in <em>In Defense of Rumor in an Opaque and Imperfect World: Why an Open Society Must Defend the Sovereign Right to Question Authority Without Prior Evidence</em>). But the powerful must NEVER slander the weak, and the academic elite must NEVER fabricate rumors against vulnerable dissidents.
                </p>
                <p>
                  An open society cannot tolerate the autocratic double standard: <em>"The magistrates are free to burn down houses, while the common people are forbidden even to light lamps"</em> (只许官府放火，不许百姓点灯).
                </p>
                <p className="text-rose-300 font-bold text-center my-6">
                  Hereby, we issue a public challenge once again: <br />
                  <span className="text-white text-lg">"Is there anyone in the mainstream academic community who dares claim their papers have zero fabrication?"</span>
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Related Monograph Concepts</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Reluctance to Criticize the Errors of the Majority: Authority, Conformity, and Academic Silence</em>, Preprints.org 2025.</li>
                  <li>[2] Yue Liu, <em>In Defense of Rumor in an Opaque and Imperfect World: Why an Open Society Must Defend the Sovereign Right to Question Authority Without Prior Evidence</em>.</li>
                  <li>[3] Yue Liu, <em>The Autocracy of Tone-Policing: When "All" is an Objective Empirical Fact Rather Than an "Extreme Generalization"</em>.</li>
                  <li>[4] S. Vazire, A toast to the error detectors, <em>Nature</em> 577 (2020) 9.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'article2' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Scholarly Essay Paper on Nature Paper Exposure */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Critical Commentary & Video Analysis
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Paradox of Fabrication and Grand Publicity: When Hard Work Serves Deception in Modern Science
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <p className="text-xs text-slate-400">
                  Analyzing the Shenzhen University Nature Paper Exposure & The Illusion of Laboratory Toil
                </p>
              </div>

              {/* Video Player for Investigation */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 调查视频：深大杰青 Nature 论文数据存疑事件
                  </span>
                  <span>Local Media Attachment</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef2}
                    src="/public/assets/aistudio/13441693095823422_6eeee9d3.mp4"
                    className="w-full h-full object-contain"
                    controls
                    onPlay={() => setIsPlaying2(true)}
                    onPause={() => setIsPlaying2(false)}
                  />
                </div>
              </div>

              {/* Abstract / Core Thesis */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Thesis</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In contemporary scientific research, scientists not only dare to commit data fabrication, but after fabricating, they often dare to grandly publicize and celebrate their fraudulent works. How much grand publicity conceals unspeakable filth? Researchers are willing to exhaust themselves working overtime on data fabrication, yet lack the theoretical depth and capacity to engage in genuine scholarship. Lacking profound theoretical grounding, modern researchers only possess the proficiency to toil in manipulation and fabrication.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Illusion of 70% Experiments Redone</h3>
                <p>
                  Recently, independent data investigator "Geng" scrutinized a landmark Nature paper published by the research team of Prof. Zhu Weiguo, former Dean of the Medical School at Shenzhen University (titled <em>Histone H1 deamidation facilitates chromatin relaxation for DNA repair</em>). Previously, official media outlets such as <em>China Science Daily</em> ran inspiring stories about how the team overcame a harsh reviewer critique requiring 70% of experiments to be redone. The narrative detailed graduate students working through Chinese New Year eve in a solitary glowing laboratory, logging 60 consecutive hours without sleep.
                </p>
                <p>
                  However, when the raw Excel worksheets and data tables accompanying the paper were subjected to systematic scrutiny, staggering anomalies emerged: out of 50 paired numerical values across two experimental groups, 45 matched identically, while the remaining 5 differed by exact integers (20 or 30) with their decimal parts completely unchanged. Furthermore, rows of numerical data showed offset shifts (e.g., subtracting exact integers across columns), and multiple figure panels exhibited suspected duplication.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Hard Work of Fabrication vs. The Hard Work of True Scholarship</h3>
                <p>
                  This case brings to light a profound and uncomfortable truth about modern academia: 
                  <strong className="text-rose-300 block my-2">
                    Modern researchers are willing to endure immense physical hardship in data fabrication, yet they refuse to invest the intellectual rigor required for genuine scholarship.
                  </strong>
                </p>
                <p>
                  When a research team lacks robust theoretical mastery and deep methodological grounding, they cannot solve complex scientific problems through authentic deduction and rigorous experimentation. Instead, when faced with demanding reviewer deadlines and institutional pressure to publish in top-tier journals (CNS), their only resort is to engineer data, manipulate spreadsheets, and simulate perfection. The 60-hour marathon in the lab was spent not on discovering truth, but on manufacturing an illusion that could pass editorial inspection.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. Grand Publicity and Institutional Accountability</h3>
                <p>
                  What makes such cases particularly egregious is the contrast between grand promotional campaigns and subsequent scrutiny. Shenzhen University hosted high-profile press interviews and celebrated the achievement across official channels as a testament to institutional excellence. Yet, when external investigators uncover systematic numerical regularities that defy random experimental fluctuation, the burden shifts entirely to post-platform whistleblowers.
                </p>
                <p>
                  As noted by data sleuths Nicholas Brown and Elisabeth Bik, data reuse and regularized numerical offsets cannot be hand-waved away as standard experimental variance. While corresponding author Zhu Weiguo stated that the team is meticulously recompiling raw data and experimental logs, the scientific community must ask: Where were the internal data auditing protocols? Why did the dedicated data verification team within the lab fail to catch identical decimal tails and regular numerical shifts?
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: Re-evaluating the Metrics of Toil</h3>
                <p>
                  Hard work alone cannot validate a single number. Other researchers cite published papers not because the authors endured sleepless nights, but because they trusted the integrity of the data. When foundational data proves unreliable, hundreds of downstream researchers waste months and years trying to build upon flawed conclusions. True institutional prestige is measured not merely by how proudly a university celebrates a Nature publication, but by how rigorously and transparently it investigates anomalies when the edifice of grand publicity begins to crack.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Investigation Notes</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yuan Tian, Tingting Feng, Jun Zhang, et al., <em>Histone H1 deamidation facilitates chromatin relaxation for DNA repair</em>, Nature 641, 779–787 (2025). DOI: 10.1038/s41586-025-08703-x</li>
                  <li>[2] China Science Daily, <em>“70% experiments redone! Shenzhen University PhD student: Never thought of giving up”</em> (June 12, 2025).</li>
                  <li>[3] PubPeer Database & Independent Investigator "Geng" (耿同学) Data Analysis Threads, Dec 2025.</li>
                  <li>[4] Yue Liu (刘跃), Critical Commentary on Institutional Science and Fabrication Culture, 2025.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'archive' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8">
              <div className="max-w-3xl space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <ImageIcon className="w-3.5 h-3.5" /> 4张 PubPeer 截图存档 (Archived Screenshots)
                </span>
                <h2 className="text-2xl font-bold text-white">
                  PubPeer Comment Refusal Screenshot Archive
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  以下为您上传并存档的 4 张 PubPeer 评论被拒（Refused / Hidden from public）高清截图。点击图片可进行查看与核实。
                </p>
              </div>
            </div>

            {/* Screenshots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {archivedScreenshots.map((item) => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col justify-between">
                  <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-rose-400">Archive #{item.id}</span>
                    <span className="text-xs px-2 py-0.5 bg-rose-500/10 text-rose-300 rounded border border-rose-500/20">Refused</span>
                  </div>
                  <div 
                    className="relative bg-slate-950 p-2 cursor-pointer group overflow-hidden flex items-center justify-center aspect-[4/3]"
                    onClick={() => setSelectedImage(item.path)}
                  >
                    <img 
                      src={item.path} 
                      alt={item.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300 rounded"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white gap-2 font-medium text-xs">
                      <ZoomIn className="w-5 h-5" /> 点击放大查看
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    <p className="text-xs font-mono text-indigo-400 pt-2">Path: {item.path}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8">
              <div className="max-w-3xl space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <XCircle className="w-3.5 h-3.5" /> Case Studies & Mathematical Corrections
                </span>
                <h2 className="text-2xl font-bold text-white">
                  Detailed Case Breakdowns from the Archived Screenshots
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Analyzing the specific physical and mathematical errors documented across the archived PubPeer threads by Yue Liu and collaborators.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 font-semibold">
                    Composites Part B (2019)
                  </span>
                  <span className="text-xs text-slate-400">Screenshot #1</span>
                </div>
                <h3 className="text-base font-bold text-white">PANI/Graphene Aerogel λ/4 Model Correction</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The article claimed incident and reflected waves are out of phase by 180° leading to "extinction of each other at the air-absorber interface." The correction proves that superposition forms a standing wave in opposite directions, and reflection loss minima arise from co-propagating reflected beams emerging into free space.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 font-semibold">
                    Physica Status Solidi (a) (2024)
                  </span>
                  <span className="text-xs text-slate-400">Screenshot #2</span>
                </div>
                <h3 className="text-base font-bold text-white">Impedance Matching Superposition Errors</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Addressed review statements claiming ideal EMW penetration requires zero occurrences of reflection coefficients (r, r1, r2). Highlighted that strong absorption peaks occur precisely when non-zero reflected waves cancel via destructive interference. Cites Yue Liu et al. (IECR, 2025).
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 font-semibold">
                    Physica B (2011)
                  </span>
                  <span className="text-xs text-slate-400">Screenshot #3</span>
                </div>
                <h3 className="text-base font-bold text-white">ZnO & Carbonyl Iron Composite Quarter-Wavelength</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Clarified quarter-wavelength cancellation descriptions, noting that optical path length approximations overlook interface phase shifts and complex material parameters, leading to deviations from m*lambda/4.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 font-semibold">
                    J. Mater. Sci. (2022)
                  </span>
                  <span className="text-xs text-slate-400">Screenshot #4</span>
                </div>
                <h3 className="text-base font-bold text-white">Conductivity Dimensional Analysis Failures</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Proved through dimensional analysis that widely cited relations like sigma_el = 2knc/alpha are invalid in SI and Gaussian unit systems because left-hand and right-hand sides do not share physical dimensions. Documented 91+ papers across 20+ SCI journals repeating the error.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analogy' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/30 border border-slate-800 rounded-2xl p-6 md:p-8">
              <div className="max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Video className="w-3.5 h-3.5" /> Video Commentary & Parallels
                </span>
                <h2 className="text-2xl font-bold text-white">
                  The Mafia Front vs. The Academic Establishment
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Playing the original video commentary alongside Yue Liu's critique on academic conformity and institutional resistance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                  <span className="font-semibold text-sm text-slate-200">Video Player</span>
                  <span className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded">Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video">
                  <video
                    ref={videoRef1}
                    src="/public/assets/aistudio/9d83313b457e02662f39dedbb2195d4c_ffeef8ab.mp4"
                    className="w-full h-full object-contain"
                    controls
                    onPlay={() => setIsPlaying1(true)}
                    onPause={() => setIsPlaying1(false)}
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
                  <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5" /> Key Parallels
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    1. <strong>Facade of Legitimacy:</strong> Lawful broadcasting vs. peer-reviewed SCI exclusivity.<br />
                    2. <strong>Suppression of Dissent:</strong> Rejecting PubPeer comments to protect citation rings and career cartels.<br />
                    3. <strong>Enforced Silence:</strong> Timid experts and administrative retaliation against error detectors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Image Modal Preview */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-5xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-3 border-b border-slate-800">
              <span className="text-xs font-mono text-slate-300">{selectedImage}</span>
              <button 
                onClick={() => setSelectedImage(null)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded text-xs font-bold"
              >
                Close ✕
              </button>
            </div>
            <div className="p-4 flex items-center justify-center overflow-auto max-h-[80vh]">
              <img src={selectedImage} alt="Enlarged Archive" className="max-w-full max-h-[75vh] object-contain rounded" />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-6 text-center text-xs text-slate-500">
        <p>Academic Critique & Institutional Transparency Explorer • Authored by Yue Liu (刘跃) • Archived Screenshots</p>
      </footer>
    </div>
  );
}
