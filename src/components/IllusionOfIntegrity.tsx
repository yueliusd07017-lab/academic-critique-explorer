import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Scale,
  ShieldAlert,
  Video,
  Wrench,
} from 'lucide-react';

interface ClosedLoopItem {
  num: string;
  titleZh: string;
  titleEn: string;
  mechanism: string;
  quote: string;
  remedy: string;
  color: 'rose' | 'amber' | 'sky' | 'violet';
}

const CLOSED_LOOPS: ClosedLoopItem[] = [
  {
    num: '01',
    titleZh: '闭环一：圈内人定规则',
    titleEn: 'Insiders Write the Rules',
    mechanism:
      '条款按“别落到我头上”的第一原则设计：名义上要求通讯作者负责，转头允许“多通讯作者”稀释责任；口头上要求数据可核查，条款里却合法内置“数据可向作者索取（available upon request）”这一免责旁通阀。',
    quote: '“这种内置的逃生通道，从一开始就确保了制定者永远能全身而退。”',
    remedy: '将规则制定者、执行者、受益者与被查者进行物理级彻底分离。',
    color: 'rose',
  },
  {
    num: '02',
    titleZh: '闭环二：圈内人解释规则',
    titleEn: 'Insiders Interpret the Rules',
    mechanism:
      '“图片误贴”“不影响核心结论”乃至“已启动核查”的解释权，牢牢攥在所在单位、团队与通讯作者自己手里。所谓“正在核查”不是程序事实，而是一个可无限复用的拖延模板。',
    quote: '“作恶的人，居然同时掌握着对作恶行为的定义权。”',
    remedy: '制定刚性受理时限与公开节点，剥夺利益相关方对“误差/造假”的单方定性权。',
    color: 'amber',
  },
  {
    num: '03',
    titleZh: '闭环三：圈内人执行核查',
    titleEn: 'Insiders Control Execution',
    mechanism:
      '真正发现异常并整理铁证的外部打假人或内部举报者没有调查启动权；而握有启动权的高层与机构则选择闭眼拖延、迟迟不公示立案，使“自查自纠”沦为只靠外部线索推动却拒绝接球的空转。',
    quote: '“查的人没有启动权，有启动权的人没查。”',
    remedy: '强制原始数据归档并引入无利益牵连的独立第三方审计。',
    color: 'sky',
  },
  {
    num: '04',
    titleZh: '闭环四：后果向下与向外转嫁',
    titleEn: 'Benefits Flow Up, Blame Flows Down',
    mechanism:
      '发表红利与资源源源不断流向上层通讯作者，一旦东窗事发，大老板以“不知情/无机会发现”脱身，一线学生沦为替罪羊，吹哨人则面临冷遇、失去课题组甚至职业受损。',
    quote: '“恶果被系统性地向下层和外部转移，而红利却源源不断向上层内部输送。”',
    remedy: '压实通讯作者实质性连带责任，并将学术评价与绑定资源的“帽子”彻底脱钩。',
    color: 'violet',
  },
];

const LOOP_STYLES: Record<ClosedLoopItem['color'], string> = {
  rose: 'border-rose-500/35 bg-rose-950/15',
  amber: 'border-amber-500/35 bg-amber-950/15',
  sky: 'border-sky-500/35 bg-sky-950/15',
  violet: 'border-violet-500/35 bg-violet-950/15',
};

const LOOP_BADGE: Record<ClosedLoopItem['color'], string> = {
  rose: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  amber: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  sky: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  violet: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
};

const THREE_HARD_QUESTIONS = [
  {
    step: '01',
    short: '谁受理？',
    title: 'Formal Acceptance in Writing',
    detail: '到底是谁白纸黑字正式受理了该案件，并承担程序责任？',
  },
  {
    step: '02',
    short: '几天公示？',
    title: 'Mandatory Disclosure Deadline',
    detail: '白纸黑字规定了多少天内必须给出公开的受理与调查通报？',
  },
  {
    step: '03',
    short: '调不调通道号和时间戳？',
    title: 'Raw Instrument Evidence Audit',
    detail: '调查组是否真正封存并调取原始测试仪器的通道号与时间戳，而非停留在口头声明？',
  },
];

export default function IllusionOfIntegrity() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeLoop, setActiveLoop] = useState<string>('01');

  const jumpToTime = (seconds: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    el.play().catch(() => {
      // Ignore autoplay blocks on user-initiated seek if restricted
    });
  };

  const chapterMarkers = [
    { label: '00:00 开篇：公关翻译术', time: 0 },
    { label: '01:02 道德滑坡的神话', time: 62 },
    { label: '01:35 制度获利的骨架', time: 95 },
    { label: '02:11 四重闭环拆解', time: 131 },
    { label: '04:30 复旦电池悬案', time: 270 },
    { label: '06:08 系统的共谋', time: 368 },
    { label: '07:04 打破闭环与三问', time: 424 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      {/* Main Article Header */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-6 space-y-4 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            Institutional Critique &amp; Video Commentary • 专题评述
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
            学术诚信的幻象：不是“道德滑坡”，而是运转精密的“免责旁通阀”
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto">
            The Illusion of Academic Integrity: Deconstructing “Moral Slippage,” the Four Closed
            Loops of Institutional Self-Protection, and Why the System Isn&apos;t Broken
          </p>
          <p className="text-xs text-rose-300 font-medium">
            评论视角：结合用户上传视频《学术诚信的幻象：解构道德滑坡》与本应用档案（ACS 拒稿信 /
            波动力学纠错困境）
          </p>
        </div>

        {/* Embedded Video Player with Chapter Jump */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-semibold text-rose-400 flex items-center gap-1.5">
              <Video className="w-4 h-4" />
              原视频：《学术诚信的幻象：解构道德滑坡》（09:06）
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Click chapter chips below to jump
            </span>
          </div>
          <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-contain"
              controls
              playsInline
              preload="metadata"
            >
              <source
                src="/assets/aistudio/13442610896892472_633b4962.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {chapterMarkers.map((ch) => (
              <button
                key={ch.time}
                type="button"
                onClick={() => jumpToTime(ch.time)}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 hover:bg-rose-500/20 text-slate-300 hover:text-rose-200 border border-slate-800 hover:border-rose-500/40 transition"
              >
                {ch.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Commentary Lead */}
        <div className="bg-slate-950 border-l-4 border-rose-500 rounded-r-xl p-5 md:p-6 space-y-3 text-sm md:text-base text-slate-200 leading-relaxed">
          <p>
            这部视频最锋利的一刀，是把学术界屡试不爽的公关“翻译链”彻底摊开在阳光下：
            <strong>
              系统性的结构腐败 → 翻译成“个人品德问题” → 再翻译成“加强教育、弘扬学风” →
              最后定格为无限期的“正在核查”。
            </strong>{' '}
            一旦这套话术生效，实质问责便瞬间蒸发，而背后的利益闭环却纹丝不动。
          </p>
          <p className="text-slate-300">
            更关键的是视频提出的反证：如果造假真是偶然出现的“坏人随机作恶”，分布理应相对随机、均匀；现实却高度集中于掌握海量资源的头部团队、顶刊论文与资深通讯作者署名的架构中。这说明它不是偶发的个人道德失足，而是特定激励与免责结构下的必然产物。
          </p>
        </div>
      </article>

      {/* Four Closed Loops Section */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-400" />
              <span>1. 解构“四重闭环”：建制派如何实现自我免疫</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              规则在纸面上往往无懈可击（如“终身追责”），但缺少自动触发机制与公开透明度后，四道闭环把“裁判员”和“运动员”焊成一体。
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">Click a card to highlight</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CLOSED_LOOPS.map((loop) => {
            const isSelected = activeLoop === loop.num;
            return (
              <button
                key={loop.num}
                type="button"
                onClick={() => setActiveLoop(loop.num)}
                className={`text-left rounded-xl p-5 border transition space-y-3 ${
                  isSelected
                    ? `${LOOP_STYLES[loop.color]} shadow-lg`
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${LOOP_BADGE[loop.color]}`}
                  >
                    LOOP {loop.num}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{loop.titleEn}</span>
                </div>
                <div className="text-base font-bold text-white">{loop.titleZh}</div>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  {loop.mechanism}
                </p>
                <blockquote className="text-xs italic text-slate-200 border-l-2 border-slate-600 pl-3">
                  {loop.quote}
                </blockquote>
                <div className="text-[11px] text-emerald-300 flex items-start gap-1.5 pt-1 border-t border-slate-800/70">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    <strong>拆解方向：</strong>
                    {loop.remedy}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Analysis + Deeper Cross-Link Commentary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Video's Fudan Battery Case Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <span>2. 视频案例：“复旦电池悬案”揭示的证据核心</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            据视频所述，举报者（论文第六作者韩润一）整理了 51 页疑点与 9
            项副反应问题，直指一个比“数据能否复现”更根本的问题：如果连参与署名者都未见过实物，那批所谓“长循环电池”在物理上是否真正存在？
          </p>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 text-xs text-slate-300">
            <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="font-mono text-amber-300">视频时间线 · Dec 17</span>
              <span>据称作者陈舒承认异常并申请勘误</span>
            </div>
            <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="font-mono text-rose-300">视频时间线 · Dec 22</span>
              <span>校方未公示立案，Nature 亦无公开动作</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="font-mono text-sky-300">吹哨人处境</span>
              <span>已离开课题组，处于孤立与被动状态</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            视频给出的证据底线极度清晰：别用空洞的文字声明或“可向作者索取”打发质疑——唯一能证明实验真实存在的，是
            <strong>冷冰冰的原始测试仪器通道号与时间戳</strong>。
          </p>
          <p className="text-[11px] text-slate-500 italic">
            注：以上案例细节与时间线系依据用户提供视频内容归纳陈述。
          </p>
        </div>

        {/* Cross-Link to Our App's Broader Thesis */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-400" />
            <span>3. 延伸评论：从“不查造假”到“不纠错误”的同一道护城河</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            如果把视频里揭露的“四重闭环”放到本网站收录的其他档案旁对照，会发现{' '}
            <strong>它不仅用来屏蔽造假调查，也同样用来屏蔽基础理论纠错</strong>：
          </p>
          <ul className="space-y-2.5 text-xs md:text-sm text-slate-300">
            <li className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <strong className="text-rose-300">桌面拒稿即“闭环三”的理论版本：</strong>如{' '}
              <span className="font-mono">ACS Applied Electronic Materials</span>（el-2025-01272k）
              所示，编辑在送审前直接以“不符合期刊范围 / 缺乏实验验证”退稿，把提出证据的人挡在门外，再以“主流不引用”反过来宣告理论无效。
            </li>
            <li className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <strong className="text-emerald-300">“未必是造假的队友，一定是‘不查’的队友”：</strong>
              面对经典传输线理论范式内即可逐点核验的微波吸收波动力学证据（CA3.5-4、大阪大学 60% 应变、Mo
              <sub>2</sub>C@Co/C），主流圈子同样选择系统性沉默与拖延——无需亲自参与错误推导，只要集体“不看、不审、不引”，既得利益护城河就能继续运转。
            </li>
            <li className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <strong className="text-sky-300">同样是“旁通阀”，而非“水压太大”：</strong>
              把学术不端归咎于“内卷太严重”，就像把长期不纠错归咎于“论文太多审不过来”——水压是人调的，而“免责旁通阀”正是被明目张胆写进操作规范里的设计。
            </li>
          </ul>
        </div>
      </section>

      {/* Three Hard Questions & Closing */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-emerald-400" />
            <span>4. 检验机构底线的“灵魂三问”（可验收硬动作）</span>
          </h2>
          <span className="text-xs text-slate-400">
            做不到这三项，所谓反思仍只是躲在“正在核查”后面
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {THREE_HARD_QUESTIONS.map((q) => (
            <div
              key={q.step}
              className="bg-slate-950 border border-emerald-500/25 rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  CHECK {q.step}
                </span>
                <span className="text-xs font-semibold text-white bg-emerald-500/15 px-2 py-0.5 rounded">
                  {q.short}
                </span>
              </div>
              <div className="text-xs font-mono text-slate-400">{q.title}</div>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed">{q.detail}</p>
            </div>
          ))}
        </div>

        <div className="bg-amber-950/25 border border-amber-500/30 rounded-xl p-5 flex items-start gap-3">
          <Wrench className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            <strong>结语：这个系统其实没有坏掉。</strong>{' '}
            恰恰相反，它正在极为精准地履行保护既得利益者的设计初衷——把“道德高尚”预设给圈内执行者，把外部监督挡在门外，在管道上明目张胆焊上免责旁通阀。因此，真正该拆掉的从来不是某一个“失守的阀门”，而是那张精心绘制的阀门图纸本身；真正值得追问的，永远是：
            <strong>究竟是谁，才是那个握着扳手的人？</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
