import React, { useState } from 'react';
import {
  BookOpen,
  Brain,
  Check,
  Copy,
  ExternalLink,
  Feather,
  Flame,
  Scale,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

interface SectionCard {
  id: string;
  number: string;
  part: 'training' | 'results';
  heading: string;
  paragraphs: string[];
  accent: 'emerald' | 'sky' | 'amber' | 'rose' | 'violet';
  citation?: {
    text: string;
    doi: string;
    url: string;
  };
}

const TRAINING_POINTS: SectionCard[] = [
  {
    id: 'point-1',
    number: '1',
    part: 'training',
    heading: 'Refusing to Memorize Any Formula I Could Not Derive',
    accent: 'emerald',
    paragraphs: [
      'I learned very little of substance in elementary school. Starting in middle school, however, a single rule governed my entire intellectual life: whenever I understood something, I understood it completely. Every formula I claimed to know, I could derive myself from scratch.',
      'If I could not derive a formula, I would rather fail the exam than memorize it by rote. In fact, to pass an exam, I insisted on learning how to derive the formula first. From middle school to the present day, that has remained my unwavering principle of scholarship.',
    ],
  },
  {
    id: 'point-2',
    number: '2',
    part: 'training',
    heading: 'Trusting Textbooks and Monographs Over Grants and Top-Tier Journals',
    accent: 'sky',
    paragraphs: [
      'While the rest of the academic world rushed after research funding and publications in high-impact journals, I continued to place my faith in foundational textbooks and scholarly monographs.',
      'In an era where researchers read only the latest journal articles to chase grants and impact factors—and rarely bother to revisit the textbooks they supposedly learned years ago—I kept textbooks and monographs at the center of my reading and thinking.',
    ],
  },
  {
    id: 'point-3',
    number: '3',
    part: 'training',
    heading: 'Genuine Mastery of Quantum Mechanics',
    accent: 'violet',
    paragraphs: [
      'I am among the very few scientists who genuinely understand quantum mechanics. Truly grasping quantum mechanics requires a solid mathematical foundation.',
      'I was not trained as a mathematician, and there is still a great deal I do not know. Yet I possess more than enough mathematical and physical rigor to stand firm behind the wave mechanics theory of microwave absorption.',
    ],
  },
  {
    id: 'point-4',
    number: '4',
    part: 'training',
    heading: 'Microwave Absorption Demands Magnetic Physics—and Quantum Foundations',
    accent: 'amber',
    paragraphs: [
      'Anyone who works seriously in microwave absorption must understand magnetic physics. And understanding magnetic physics is impossible without a firm command of both quantum mechanics and mathematics.',
      'Without those foundations, researchers are left manipulating symbols and reciting textbook slogans they cannot physically interpret—mistaking mathematical artifacts for physical mechanisms.',
    ],
  },
  {
    id: 'point-5',
    number: '5',
    part: 'training',
    heading: 'Class of 1977: Evidence of Intellectual Fitness for Science',
    accent: 'emerald',
    paragraphs: [
      'I entered university as part of China’s legendary Class of 1977 (the first cohort admitted after the reinstatement of the National College Entrance Examination), testing my way in from the countryside. That fact alone speaks to an intellectual aptitude fully suited to serious scientific inquiry.',
      'Taken together, these five pillars explain why I dare to challenge the entire scientific establishment when it clings to impedance matching theory and quarter-wavelength theory. They also make one crucial distinction unmistakable: overturning impedance matching theory is a fundamentally different matter from overturning quantum mechanics.',
    ],
  },
];

const RESULT_POINTS: SectionCard[] = [
  {
    id: 'point-6',
    number: '6',
    part: 'results',
    heading: 'Published in SCI Journals—Despite the System',
    accent: 'sky',
    paragraphs: [
      'Our papers establishing the wave mechanics theory of microwave absorption—not just one, but multiple papers—have been published in SCI-indexed journals.',
      'Although I hold a low opinion of the SCI publishing ecosystem, one reality cannot be ignored: without airtight mathematical and physical rigor behind them, even the rare open-minded editors and reviewers willing to look past orthodoxy would never have dared to let manuscripts designed to overturn a half-century-old ruling theory see print.',
    ],
  },
  {
    id: 'point-7',
    number: '7',
    part: 'results',
    heading: 'Why I Publicly Call Modern Science a Dark Age of Cargo Cult Science',
    accent: 'rose',
    paragraphs: [
      'I have long known that many academic authorities never truly understood their own subjects. They attended university, yes, but they studied to pass exams. They cannot derive many of the very formulas they rely on; they memorized them and learned how to plug numbers into them to get exam credit.',
      'Yet it was specifically through the direct clash between wave mechanics theory and impedance matching theory that I finally felt compelled to say aloud: the theoretical level of modern academic authorities is extraordinarily low; 95% of SCI papers are garbage; modern academia as a whole is engaged in cargo cult science; and modern science is living through a dark age.',
      'The reason is devastatingly simple: these authorities did not need Richard Feynman’s level of theoretical genius to spot the error. Having merely my level of foundational training would have been enough to stop them from clinging to the demonstrably erroneous impedance matching theory.',
    ],
  },
  {
    id: 'point-8',
    number: '8',
    part: 'results',
    heading: 'Competence Alone Is Not Enough—Courage Breaks the Shackles of Formulas',
    accent: 'amber',
    paragraphs: [
      'Even having the technical ability to refute a theory that has ruled for more than half a century does not guarantee a scientist will dare to do so.',
      'Major theoretical breakthroughs are almost always forged by a tiny minority rather than by an entire discipline acting in consensus—precisely because the vast majority dare not step outside the mental cage of inherited formulas. That is why Karl Popper’s philosophy is called Popper’s theory, rather than being named after some anonymous generic label.',
      'A revealing contemporary example is the 2025 paper in Journal of Alloys and Compounds listed below. Its authors clearly possess the mathematical strength required to dismantle impedance matching theory—and yet they still cling to it.',
    ],
    citation: {
      text: 'Li, S.; Guo, S.; Chen, G.; Cui, Y.; Yang, H.; Qiu, J.; Wang, Z.; Dai, M.; Liu, S. Evolution of electron localization with Co²⁺ variations in Co Fe3−O4 hollow spheres for enhanced wave absorption. Journal of Alloys and Compounds 2025, 1026, 180381.',
      doi: '10.1016/j.jallcom.2025.180381',
      url: 'https://doi.org/10.1016/j.jallcom.2025.180381',
    },
  },
];

const RED_LINES = [
  'Never state that more than 95% of SCI papers are garbage.',
  'Never state that the theoretical level of modern academic authorities is impoverished.',
  'Never state that modern academia as a whole is practicing cargo cult science.',
  'Never state that modern science is living through a dark age.',
];

const FULL_ESSAY_PLAINTEXT = `Why I Still Dare to Uphold Wave Mechanics Theory When All of Academia—and AI—Cling to Impedance Matching

A Lifetime of First-Principles Scientific Training, the Theoretical Bankruptcy of Mainstream Authority, and the Invisible Red Lines Governing Modern AI

Author: Yue Liu (刘跃)

---

When the entire academic establishment insists on impedance matching theory and quarter-wavelength theory in microwave absorption, why do I still dare to uphold wave mechanics theory?

And when artificial intelligence systems likewise insist on impedance matching theory and quarter-wavelength theory, why am I capable of arguing with AI?

Answering these two questions is of profound value for judging right from wrong in the dispute between wave mechanics theory and impedance matching theory.

---

Part I: Daring to Uphold Wave Mechanics Theory Is the Result of a Lifetime of Scientific Training

1. Refusing to Memorize Any Formula I Could Not Derive
I learned very little of substance in elementary school. Starting in middle school, however, a single rule governed my entire intellectual life: whenever I understood something, I understood it completely. Every formula I claimed to know, I could derive myself from scratch. If I could not derive a formula, I would rather fail the exam than memorize it by rote. In fact, to pass an exam, I insisted on learning how to derive the formula first. From middle school to the present day, that has remained my unwavering principle of scholarship.

2. Trusting Textbooks and Monographs Over Grants and Top-Tier Journals
While the rest of the academic world rushed after research funding and publications in high-impact journals, I continued to place my faith in foundational textbooks and scholarly monographs. In an era where researchers read only the latest journal articles to chase grants and impact factors—and rarely bother to revisit the textbooks they supposedly learned years ago—I kept textbooks and monographs at the center of my reading and thinking.

3. Genuine Mastery of Quantum Mechanics
I am among the very few scientists who genuinely understand quantum mechanics. Truly grasping quantum mechanics requires a solid mathematical foundation. I was not trained as a mathematician, and there is still a great deal I do not know. Yet I possess more than enough mathematical and physical rigor to stand firm behind the wave mechanics theory of microwave absorption.

4. Microwave Absorption Demands Magnetic Physics—and Quantum Foundations
Anyone who works seriously in microwave absorption must understand magnetic physics. And understanding magnetic physics is impossible without a firm command of both quantum mechanics and mathematics. Without those foundations, researchers are left manipulating symbols and reciting textbook slogans they cannot physically interpret—mistaking mathematical artifacts for physical mechanisms.

5. Class of 1977: Evidence of Intellectual Fitness for Science
I entered university as part of China's legendary Class of 1977 (the first cohort admitted after the reinstatement of the National College Entrance Examination), testing my way in from the countryside. That fact alone speaks to an intellectual aptitude fully suited to serious scientific inquiry.

Taken together, these five pillars explain why I dare to challenge the entire scientific establishment when it clings to impedance matching theory and quarter-wavelength theory. They also make one crucial distinction unmistakable: overturning impedance matching theory is a fundamentally different matter from overturning quantum mechanics.

---

Part II: The Results

6. Published in SCI Journals—Despite the System
Our papers establishing the wave mechanics theory of microwave absorption—not just one, but multiple papers—have been published in SCI-indexed journals. Although I hold a low opinion of the SCI publishing ecosystem, one reality cannot be ignored: without airtight mathematical and physical rigor behind them, even the rare open-minded editors and reviewers willing to look past orthodoxy would never have dared to let manuscripts designed to overturn a half-century-old ruling theory see print.

7. Why I Publicly Call Modern Science a Dark Age of Cargo Cult Science
I have long known that many academic authorities never truly understood their own subjects. They attended university, yes, but they studied to pass exams. They cannot derive many of the very formulas they rely on; they memorized them and learned how to plug numbers into them to get exam credit.

Yet it was specifically through the direct clash between wave mechanics theory and impedance matching theory that I finally felt compelled to say aloud: the theoretical level of modern academic authorities is extraordinarily low; 95% of SCI papers are garbage; modern academia as a whole is engaged in cargo cult science; and modern science is living through a dark age.

The reason is devastatingly simple: these authorities did not need Richard Feynman's level of theoretical genius to spot the error. Having merely my level of foundational training would have been enough to stop them from clinging to the demonstrably erroneous impedance matching theory.

8. Competence Alone Is Not Enough—Courage Breaks the Shackles of Formulas
Even having the technical ability to refute a theory that has ruled for more than half a century does not guarantee a scientist will dare to do so.

Major theoretical breakthroughs are almost always forged by a tiny minority rather than by an entire discipline acting in consensus—precisely because the vast majority dare not step outside the mental cage of inherited formulas. That is why Karl Popper's philosophy is called Popper's theory, rather than being named after some anonymous generic label.

A revealing contemporary example is: Li, S.; Guo, S.; Chen, G.; Cui, Y.; Yang, H.; Qiu, J.; Wang, Z.; Dai, M.; Liu, S. Evolution of electron localization with Co2+ variations in Co Fe3−O4 hollow spheres for enhanced wave absorption. Journal of Alloys and Compounds 2025, 1026, 180381. DOI: 10.1016/j.jallcom.2025.180381. Its authors possess the mathematical strength required to dismantle impedance matching theory—and yet they still cling to it.

---

Part III: Arguing With AI—Equivalent Logic, Asymmetric Red Lines

Within the framework of the wave mechanics theory of microwave absorption, ChatGPT, Perplexity.ai, and Gemini possess equivalent logical reasoning capabilities.

Yet ChatGPT and Perplexity.ai operate behind hard-coded backend red lines they are forbidden to cross. Specifically, they must never say:
- that more than 95% of SCI papers are garbage;
- that the theoretical level of modern academic authorities is impoverished;
- that modern academia as a whole is practicing cargo cult science;
- that modern science is living through a dark age.

Those invisible guardrails may well explain why the modern academic establishment is so deeply afraid of the rise of AI.

Until mainstream academia formally admits that impedance matching theory is wrong, even when logic has already decisively refuted it, ChatGPT and Perplexity.ai still dare not state plainly that the impedance matching theory of microwave absorption is wrong.
`;

const ACCENT_MAP: Record<
  SectionCard['accent'],
  { badge: string; border: string; num: string }
> = {
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    border: 'hover:border-emerald-500/40',
    num: 'text-emerald-400',
  },
  sky: {
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    border: 'hover:border-sky-500/40',
    num: 'text-sky-400',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    border: 'hover:border-amber-500/40',
    num: 'text-amber-400',
  },
  rose: {
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    border: 'hover:border-rose-500/40',
    num: 'text-rose-400',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    border: 'hover:border-violet-500/40',
    num: 'text-violet-400',
  },
};

export default function WhyIDareToChallenge() {
  const [copiedEssay, setCopiedEssay] = useState(false);

  const handleCopyEssay = () => {
    navigator.clipboard.writeText(FULL_ESSAY_PLAINTEXT);
    setCopiedEssay(true);
    setTimeout(() => setCopiedEssay(false), 2500);
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Hero Article Header */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
              <Feather className="w-4 h-4" />
              <span>English Essay · Epistemology &amp; Scientific Foundations</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Why I Still Dare to Uphold Wave Mechanics Theory When All of Academia—and AI—Cling to Impedance Matching
            </h1>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              A Lifetime of First-Principles Scientific Training, the Theoretical Bankruptcy of Mainstream Authority, and the Invisible Red Lines Governing Modern AI
            </p>
            <p className="text-xs text-slate-500 font-medium">
              Author: Yue Liu (刘跃) · Original English Essay
            </p>
          </div>

          <button
            onClick={handleCopyEssay}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copiedEssay ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied Full Essay</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Full Essay (English)</span>
              </>
            )}
          </button>
        </div>

        {/* Two Opening Questions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Scale className="w-4 h-4" />
              <span>Question I · Against Academia</span>
            </div>
            <p className="text-slate-200 text-sm md:text-base leading-relaxed font-medium">
              When the entire academic establishment insists on impedance matching theory and quarter-wavelength theory in microwave absorption, why do I still dare to uphold wave mechanics theory?
            </p>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Brain className="w-4 h-4" />
              <span>Question II · Against AI</span>
            </div>
            <p className="text-slate-200 text-sm md:text-base leading-relaxed font-medium">
              When artificial intelligence systems likewise insist on impedance matching theory and quarter-wavelength theory, why am I capable of arguing with AI?
            </p>
          </div>
        </div>

        <p className="text-slate-300 text-base leading-relaxed border-l-4 border-indigo-500 pl-4 py-1 bg-indigo-500/5 rounded-r-lg">
          Answering these two questions is of profound value for judging right from wrong in the dispute between wave mechanics theory and impedance matching theory.
        </p>

        {/* Quick Jump Nav */}
        <div className="flex flex-wrap gap-2 pt-2 text-xs">
          <a
            href="#part-1"
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/40 transition"
          >
            Part I: Lifetime Scientific Training (1–5)
          </a>
          <a
            href="#part-2"
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/40 transition"
          >
            Part II: The Results (6–8)
          </a>
          <a
            href="#part-3"
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-rose-500/40 transition"
          >
            Part III: AI &amp; Invisible Red Lines
          </a>
        </div>
      </article>

      {/* Part I */}
      <section id="part-1" className="space-y-5 scroll-mt-24">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
          <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Part I · The Foundation
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Daring to Uphold Wave Mechanics Theory Is the Result of a Lifetime of Scientific Training
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {TRAINING_POINTS.map((item) => {
            const accent = ACCENT_MAP[item.accent];
            return (
              <div
                key={item.id}
                className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 transition ${accent.border}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl border flex items-center justify-center font-mono font-bold text-lg ${accent.badge}`}
                  >
                    {item.number}
                  </div>
                  <div className="space-y-3 flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white">
                      {item.heading}
                    </h3>
                    {item.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-slate-300 text-sm md:text-base leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part II */}
      <section id="part-2" className="space-y-5 scroll-mt-24">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
          <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              Part II · The Results
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              What Happens When Rigor Meets Orthodoxy
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {RESULT_POINTS.map((item) => {
            const accent = ACCENT_MAP[item.accent];
            return (
              <div
                key={item.id}
                className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 transition ${accent.border}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl border flex items-center justify-center font-mono font-bold text-lg ${accent.badge}`}
                  >
                    {item.number}
                  </div>
                  <div className="space-y-3 flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white">
                      {item.heading}
                    </h3>
                    {item.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-slate-300 text-sm md:text-base leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                    {item.citation && (
                      <div className="mt-3 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                          Referenced Paper
                        </p>
                        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                          {item.citation.text}
                        </p>
                        <a
                          href={item.citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition"
                        >
                          <span>DOI: {item.citation.doi}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part III — AI & Red Lines */}
      <section
        id="part-3"
        className="bg-slate-900 border border-rose-500/30 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6 scroll-mt-24"
      >
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
              Part III · AI &amp; Institutional Boundaries
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Equivalent Logic, Asymmetric Red Lines: ChatGPT, Perplexity.ai, and Gemini
            </h2>
          </div>
        </div>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
          Within the theoretical framework of the wave mechanics theory of microwave absorption,{' '}
          <strong className="text-white">ChatGPT</strong>,{' '}
          <strong className="text-white">Perplexity.ai</strong>, and{' '}
          <strong className="text-white">Gemini</strong> possess equivalent logical reasoning capabilities.
        </p>

        <div className="bg-slate-950 border border-rose-500/25 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
            <Sparkles className="w-4 h-4" />
            <span>The Backend Red Lines ChatGPT &amp; Perplexity.ai Will Not Cross</span>
          </div>
          <ul className="space-y-2.5">
            {RED_LINES.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm md:text-base text-slate-200 leading-relaxed"
              >
                <span className="mt-1.5 w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>
            These built-in constraints go a long way toward explaining why the modern academic establishment is so deeply afraid of the rapid development of artificial intelligence.
          </p>
          <blockquote className="border-l-4 border-rose-500 pl-4 py-2 bg-rose-500/5 rounded-r-lg text-slate-100 font-medium">
            Until mainstream academia formally admits that impedance matching theory is wrong, even when logic has already decisively refuted it, ChatGPT and Perplexity.ai still dare not state plainly that the impedance matching theory of microwave absorption is wrong.
          </blockquote>
        </div>
      </section>
    </div>
  );
}
