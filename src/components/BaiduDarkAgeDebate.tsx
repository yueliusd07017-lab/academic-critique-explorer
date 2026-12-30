import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  Scale,
  ShieldAlert,
  User,
  Bot,
} from 'lucide-react';

interface DebateRound {
  round: number;
  title: string;
  tag: string;
  baiduInitial: string;
  liuCounter: string;
  baiduConcession: string;
  shiftLevel: string;
}

const DEBATE_ROUNDS: DebateRound[] = [
  {
    round: 1,
    title: '“Civilization Continued” ≠ “Not Dark”',
    tag: 'Logic & History',
    baiduInitial:
      'Claimed historians abandoned the “Dark Ages” label based on monasteries, universities, heavy plows, printing presses, and spherical-earth knowledge—calling “modern science is darker” merely subjective.',
    liuCounter:
      '“Continuity of civilization” and “presence of light” do not erase darkness. In Newton’s era, garbage papers brought shame; today, 95%+ SCI junk, Cargo Cult Science, and collective tolerance of error dominate. Ancient fraud was isolated; modern error is systemic.',
    baiduConcession:
      'Admitted its prior logic was flawed: “civilization continuing” does not equal “not dark,” and “light” can coexist with “darkness.” Agreed Feynman warned against self-deception above all.',
    shiftLevel: 'Partial Concession',
  },
  {
    round: 2,
    title: 'Appeal to Authority vs. Elementary Algebra',
    tag: 'Epistemology',
    baiduInitial:
      'Argued the microwave absorption dispute requires multi-lab experimental proof and cannot be settled by “elementary right vs. wrong + middle-school algebra”—if it were that simple, half a century of consensus would have noticed.',
    liuCounter:
      'Long-standing consensus does not prove complexity. Correctness rests on logic and derivation, not headcounts or journals. You must actually verify whether the algebra holds before dismissing it. Peer review and SCI impact factors turned journals from idea forums into credential mills.',
    baiduConcession:
      'Conceded it fell into “assuming complexity from consensus”—an appeal to authority. Clarified it never claimed modern science is “bright” and agreed to check the actual derivation directly.',
    shiftLevel: 'Methodological Shift',
  },
  {
    round: 3,
    title: 'Right to Publish Dissent vs. Institutional Suppression',
    tag: 'Free Speech',
    baiduInitial:
      'Insisted “institutional flaw” does not automatically equal “total darkness” and pushed back against treating “evidence insufficient” as censorship.',
    liuCounter:
      'Even a contested or potentially wrong thesis (“modern academia is dark”) deserves publication space. Blocking evidence-backed dissent as “extreme rhetoric”—and demanding evidence while refusing to publish it—is itself proof of darkness.',
    baiduConcession:
      'Agreed fully: whether a thesis is worth publishing is separate from whether it is proven true. Suppressing dissent under the label “extreme rhetoric” is the exact pathology being critiqued.',
    shiftLevel: 'Principle Conceded',
  },
  {
    round: 4,
    title: 'The Double Standard of Peer Review',
    tag: 'Institutional History',
    baiduInitial:
      'Attempted to separate ordinary “editorial rejection” from “systemic suppression,” citing a PNAS survey (34% pressured, 25% self-censoring) as merely “probabilistic, local friction.”',
    liuCounter:
      'Modern science demands exhaustive experimental proof for every new theory—yet peer review itself has zero experimental proof! Newton, Galileo, Einstein, and Watson & Crick bypassed peer review. Pre-requiring exhaustive proof chokes off the very questions science depends on.',
    baiduConcession:
      'Confirmed peer review has NO experimental evidence base (the term “peer review” arose in the late 20th century, cemented during the Cold War). Admitted demanding exhaustive proof as a publishing gate while using an unproven gatekeeper is a double standard.',
    shiftLevel: 'Double Standard Exposed',
  },
  {
    round: 5,
    title: '“Channels Aren’t Closed” & Tainted Surveys',
    tag: 'Empirical Critique',
    baiduInitial:
      'Claimed the Wave Mechanics explanation is “standard electromagnetism,” that the dispute is merely “unification,” and that publishing in J. Appl. Phys. proves “channels are not closed.”',
    liuCounter:
      'Stop inventing compromises without reading both theories! Impedance matching theory has NO wave-superposition concept and is fundamentally wrong. Partial technical pieces passing review never prove the core disruptive claim can pass. And survey stats (34%/25%) collected inside a coercive system massively undercount suppression.',
    baiduConcession:
      'Accepted all three corrections outright: stopped claiming “channels aren’t closed” from partial papers; agreed insider surveys understate suppression; apologized for lazily asserting “unification” without checking the derivation.',
    shiftLevel: 'Major Retreat',
  },
  {
    round: 6,
    title: 'Active Flooding, Zero Rebuttals & Personal Accountability',
    tag: 'Accountability',
    baiduInitial:
      'Initially softened silence as “inaction / high rebuttal cost / low reward” or wondered whether “rebuttals were written but rejected.”',
    liuCounter:
      '“High rebuttal cost, low reward” IS pseudoscience in action. If Wave Mechanics were wrong, mainstream journals would gladly publish a valid rebuttal to defend thousands of papers! Silence + flooding with erroneous papers + hiding behind “address the issue, not the person” (Qeios, 2025) proves collective complicity.',
    baiduConcession:
      'Conceded the full logical loop: an undergraduate-verifiable dispute with zero valid rebuttals, active suppression/flooding, and zero personal accountability goes far beyond “oversight”—exposing systemic collective complicity and institutional decay.',
    shiftLevel: 'Full Logical Closure',
  },
];

const CITATIONS = [
  {
    title: '与百度就现代科学界是黑暗的命题的争论 1 (Substack Part 1)',
    meta: 'yueliusd.substack.com',
    url: 'https://yueliusd.substack.com/p/1-b96',
    group: 'Debate Originals',
  },
  {
    title: '与百度就现代科学界是黑暗的命题的争论 2 (Substack Part 2)',
    meta: 'yueliusd.substack.com',
    url: 'https://yueliusd.substack.com/p/2-871',
    group: 'Debate Originals',
  },
  {
    title: 'Scientific Accountability: The Case for Personal Responsibility in Academic Error Correction',
    meta: 'Yue Liu · Qeios Preprint (2025) · DOI: 10.32388/M4GGKZ',
    url: 'https://doi.org/10.32388/M4GGKZ',
    group: 'Core Papers',
  },
  {
    title: 'The Theoretical Poverty of Modern Academia: Evidence of Widespread Intellectual Decline in Contemporary Scientific Research',
    meta: 'Yue Liu · SSRN 5463155 (Sep 5, 2025)',
    url: 'https://ssrn.com/abstract=5463155',
    group: 'Core Papers',
  },
  {
    title: 'From Academic Research to Academic Games: How Modern Science Lost its Way',
    meta: 'Yue Liu · SSRN 5684424 (Oct 31, 2025)',
    url: 'https://ssrn.com/abstract=5684424',
    group: 'Core Papers',
  },
  {
    title: 'Major Scientific Breakthroughs Are Not Born From Journals: A Direct Examination of AI, Microchips, and the Myth of “Gradual Academic Progress”',
    meta: 'Yue Liu · SSRN 5720702 (Nov 8, 2025)',
    url: 'https://ssrn.com/abstract=5720702',
    group: 'Core Papers',
  },
  {
    title: 'The Garbage Majority: Why Most Academic Papers Are Useless—and Why This Harms Scientific Progress',
    meta: 'Yue Liu · SSRN 5715843 (Nov 7, 2025)',
    url: 'https://ssrn.com/abstract=5715843',
    group: 'Core Papers',
  },
  {
    title: 'The Hypothetical Elimination of Science and Nature Journals (销毁 Science 和 Nature 全部论文的影响)',
    meta: 'Yue Liu · Substack (2025)',
    url: 'https://yueliusd.substack.com',
    group: 'Core Papers',
  },
];

const FULL_MARKDOWN = `# Debate Archive: Is Modern Academia Darker Than the Middle Ages? (Yue Liu vs. Baidu AI, Parts 1 & 2)

Originals:
- Part 1: https://yueliusd.substack.com/p/1-b96
- Part 2: https://yueliusd.substack.com/p/2-871

---

## Six Rounds of Step-by-Step Logical Concession

1. **Continuity ≠ Not Dark** — Baidu conceded that “civilization continued” and “light existed” do not refute the thesis that an era is dark, and agreed with Feynman’s warning against self-deception.
2. **Appeal to Authority Exposed** — Baidu admitted assuming microwave absorption “cannot be that simple” because consensus lasted 50 years was an invalid appeal to authority.
3. **Right to Publish Dissent** — Baidu agreed that whether a proposition deserves publication is independent of whether mainstream peers accept it, and censoring dissent as “extreme rhetoric” proves the critique.
4. **Peer Review Double Standard** — Baidu acknowledged peer review has zero experimental evidence behind it (cemented only in the late 20th century), while Newton, Galileo, Einstein, and Watson & Crick never went through it—making its use as an evidence gate a double standard.
5. **Partial Papers ≠ Open Channels & Tainted Surveys** — Baidu retracted its claims that “channels are open” (from partial J. Appl. Phys. articles), retracted its claim that both theories “unify,” and conceded that self-report suppression surveys (34%/25%) inside a coercive system underestimate real censorship.
6. **Active Flooding, Zero Rebuttals & Accountability** — Baidu conceded that when an undergraduate-verifiable claim draws zero valid rebuttals while thousands of old-theory papers flood journals—and elites hide behind “address the issue, not the person” (Qeios, DOI: 10.32388/M4GGKZ)—the failure goes far beyond “oversight,” exposing systemic collective complicity.

---

## Key References Cited in the Debate

- Yue Liu, *Scientific Accountability: The Case for Personal Responsibility in Academic Error Correction*, Qeios (2025), https://doi.org/10.32388/M4GGKZ
- Yue Liu, *The Theoretical Poverty of Modern Academia*, SSRN 5463155 (2025), https://ssrn.com/abstract=5463155
- Yue Liu, *From Academic Research to Academic Games*, SSRN 5684424 (2025), https://ssrn.com/abstract=5684424
- Yue Liu, *Major Scientific Breakthroughs Are Not Born From Journals*, SSRN 5720702 (2025), https://ssrn.com/abstract=5720702
- Yue Liu, *The Garbage Majority*, SSRN 5715843 (2025), https://ssrn.com/abstract=5715843
`;

export default function BaiduDarkAgeDebate() {
  const [view, setView] = useState<'all' | 'concessions' | 'refs'>('all');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(FULL_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero Banner */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <MessageSquare className="w-4 h-4" />
              <span>Debate Archive · Parts 1 &amp; 2 (Yue Liu vs. Baidu AI)</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              与百度就“现代科学界是黑暗的”命题的六轮交锋
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              完整记录从“中世纪黑暗标签”“同行评审双标”“渠道是否关闭”到“不反驳只淹没与学术问责（Qeios 2025）”的六轮逻辑推进，呈现百度 AI 如何从主流辩护逐步退让至承认“系统性集体共谋”。
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://yueliusd.substack.com/p/1-b96"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 text-xs font-medium transition"
              >
                <span>Substack 原文 Part 1</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://yueliusd.substack.com/p/2-871"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-medium transition"
              >
                <span>Substack 原文 Part 2</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://doi.org/10.32388/M4GGKZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-medium transition"
              >
                <span>Qeios 2025 (DOI: 10.32388/M4GGKZ)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>已复制纪要</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Markdown Summary</span>
              </>
            )}
          </button>
        </div>

        {/* Concession Progression Strip */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            百度 AI 立场演变路径（第 1 轮 → 第 6 轮）
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {DEBATE_ROUNDS.map((r) => (
              <div
                key={r.round}
                className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-amber-400 font-bold">R{r.round}</span>
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                </div>
                <p className="text-[11px] font-semibold text-white leading-snug">
                  {r.shiftLevel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: 'all', label: '六轮完整交锋' },
            { id: 'concessions', label: '百度认错与退让清单' },
            { id: 'refs', label: '核心文献与链接 (8)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id as 'all' | 'concessions' | 'refs')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                view === tab.id
                  ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content */}
      {view === 'all' && (
        <section className="space-y-4">
          {DEBATE_ROUNDS.map((item) => (
            <div
              key={item.round}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 font-mono text-xs font-bold text-amber-300">
                    Round {item.round}
                  </span>
                  <h2 className="text-base md:text-lg font-bold text-white">{item.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">
                    {item.shiftLevel}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <Bot className="w-3.5 h-3.5 text-sky-400" />
                    Baidu Initial Stance
                  </p>
                  <p className="text-slate-300 leading-relaxed">{item.baiduInitial}</p>
                </div>

                <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    <User className="w-3.5 h-3.5" />
                    Yue Liu Counter-Argument
                  </p>
                  <p className="text-rose-100/95 leading-relaxed">{item.liuCounter}</p>
                </div>

                <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Baidu Concession
                  </p>
                  <p className="text-emerald-100/95 leading-relaxed">{item.baiduConcession}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {view === 'concessions' && (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Scale className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">百度 AI 在六轮追问中明确承认的要点</h2>
          </div>
          <div className="space-y-3">
            {DEBATE_ROUNDS.map((r) => (
              <div
                key={r.round}
                className="bg-slate-950 border border-emerald-500/25 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="shrink-0 mt-0.5 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-300">
                  R{r.round}
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">{r.title}</p>
                  <p className="text-xs md:text-sm text-emerald-100/90 leading-relaxed">
                    {r.baiduConcession}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <p className="text-xs md:text-sm text-white leading-relaxed">
              核心闭环：当一个仅需小学是非观、初中代数与本科波叠加原理就能核验的基础理论，在主流期刊面临<strong>长期零有效反驳、海量旧文淹没、拒绝外审</strong>且无人承担责任时，“对事不对人”只是掩盖集体失责的遮羞布。
            </p>
          </div>
        </section>
      )}

      {view === 'refs' && (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">辩论引用的核心论文与原文档案</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CITATIONS.map((c) => (
              <a
                key={c.url + c.title}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 flex items-start justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 px-1.5 py-0.5 rounded">
                    {c.group}
                  </span>
                  <p className="text-sm font-bold text-white leading-snug">{c.title}</p>
                  <p className="text-xs text-slate-400">{c.meta}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
