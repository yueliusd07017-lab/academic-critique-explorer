import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  History,
  Layers,
  Scale,
  ShieldAlert,
  Video,
  Waves,
} from 'lucide-react';

interface ChapterItem {
  time: number;
  label: string;
  title: string;
}

const VIDEO_CHAPTERS: ChapterItem[] = [
  { time: 0, label: '00:00', title: '伯驾 (1835)：广州第一台现代外科手术' },
  { time: 38, label: '00:38', title: '雒魏林：上海“慈医院”（仁济医院前身）' },
  { time: 62, label: '01:02', title: '梅滕更：广济医院与回礼鞠躬' },
  { time: 103, label: '01:43', title: '爱德华·胡美：湘雅“宁可牺牲规模，绝不降低标准”' },
  { time: 129, label: '02:09', title: '宝隆：同济医院临终嘱托' },
  { time: 156, label: '02:36', title: '麦克林：协和“要办就办世界一流”' },
  { time: 204, label: '03:24', title: '核心金句：“你只读到了被筛选过的版本”' },
];

interface PioneerCard {
  nameZh: string;
  nameEn: string;
  institution: string;
  quote: string;
  detail: string;
  note?: string;
}

const PIONEERS: PioneerCard[] = [
  {
    nameZh: '伯驾',
    nameEn: 'Peter Parker',
    institution: '广州眼科医局（1835）',
    quote: '“每一个生命都值得最好的救治。”',
    detail: '据视频所述，1835 年在广州简陋民房中点油灯完成外科手术，9 年间接诊约 5 万名病人。',
  },
  {
    nameZh: '雒魏林',
    nameEn: 'William Lockhart',
    institution: '上海“慈医院”（仁济医院前身）',
    quote: '“不挂招牌，免费看病送药。”',
    detail: '据视频所述，长期免费救治上海民众，老百姓为其诊所取名“慈医院”。',
  },
  {
    nameZh: '梅滕更',
    nameEn: 'David Duncan Main',
    institution: '杭州广济医院（浙医二院前身）',
    quote: '向鞠躬的男孩弯腰郑重回礼。',
    detail: '据视频所述，在杭州行医 45 年（26 岁来华至 72 岁），创办麻风病院、广济医校与护士学校。',
  },
  {
    nameZh: '爱德华·胡美',
    nameEn: 'Edward H. Hume',
    institution: '长沙湘雅医学院',
    quote: '“宁可牺牲规模，绝不降低标准。”',
    detail: '据视频所述，抗战西迁期间师生背教具千里迁徙，在祠堂上课练缝合，未曾停课。',
    note: '注：原视频画面英文字幕误印作 David Duncan Main，中文旁白所指为爱德华·胡美。',
  },
  {
    nameZh: '宝隆',
    nameEn: 'Erich Paulun',
    institution: '上海同济医院创办人',
    quote: '“要把最好的医学留给中国。”',
    detail: '据视频所述，德国医生一生大半时间留在中国，临终病床支在医院里，留下最后嘱托。',
  },
  {
    nameZh: '麦克林',
    nameEn: 'Franklin C. McLean',
    institution: '北京协和医学院（1917）',
    quote: '“要办就办世界一流。”',
    detail: '据视频所述，首任院长确立高标准，后走出林巧稚、张孝骞等中国现代医学脊梁。',
  },
];

const PARALLEL_ROWS = [
  {
    dimension: '写入“正史”的对象',
    historyVideo: '被筛选、简化后的宏大叙事版本',
    scienceAcademia: '统治半个多世纪、被海量论文反复引用的阻抗匹配理论（IM）',
  },
  {
    dimension: '被抹去 / 淹没的对象',
    historyVideo: '具体建设现代医疗体系的奠基者（据视频：至 1937 年已有 250 多家现代医院）',
    scienceAcademia: '从经典传输线理论内纠正其错误的微波吸收波动力学理论（Wave Mechanics）',
  },
  {
    dimension: '操作机制',
    historyVideo: '“被简化得太狠，贴上标签，一笔勾销”',
    scienceAcademia: 'SCI 影响因子门槛、同行评审拒稿、主流综述不引用不提及的“淹没战术”',
  },
  {
    dimension: '认知后果',
    historyVideo: '“你以为你了解那个时代，其实你只读到了被筛选过的版本。”',
    scienceAcademia: '后人以为“顶刊写了半个世纪就是真理”，从而让真正纠错的理论被历史遗忘',
  },
];

const TACTIC_PILLARS = [
  {
    num: '01',
    title: '数量淹没（Flooding）',
    desc: '无需公开辩论谁对谁错。只要让成千上万篇沿用阻抗匹配理论和四分之一波长公式的 SCI 论文持续占领检索结果、综述文章与教材引用，颠覆性纠正便会被海量“合规文献”彻底淹没。',
  },
  {
    num: '02',
    title: '门槛筛除（Gatekeeping）',
    desc: '通过桌面拒稿（Desk Rejection）、“不符合期刊范围”与闭门同行评审，阻止波动力学理论进入主流权威刊物——让“主流文献库”只保留被筛选过的版本。',
  },
  {
    num: '03',
    title: '沉默定性（Weaponized Silence）',
    desc: '先制造“主流不引用、不提及”的沉默环境，再把这种被制造出来的沉默反过来当成“该理论要么是错的、要么没用”的证据，试图让历史彻底忘掉真理。',
  },
];

const SUMMARY_COPY = `被筛选过的历史：为什么主流科学界试图用淹没战术让历史忘掉真理

正如视频《亚辉说》回顾近代医学奠基者时所点破的那句核心判断：
“你以为你了解那个时代，其实你只读到了被筛选过的版本。”

同样的一幕，正在现代科学界重演：
在微波吸收领域，被现代学术界的 SCI 体系与同行评审写入“正史”的，是统治半个多世纪、概念混淆（膜 ≠ 材料）的阻抗匹配理论；而非真正从经典传输线理论出发纠正其错误的微波吸收波动力学理论。

主流科学界并不一定需要焚书或公开审判——它只需要三步“淹没战术”：
1. 数量淹没：以海量沿用旧理论的 SCI 论文占领检索与综述；
2. 门槛筛除：以桌面拒稿和封闭同行评审把颠覆性纠正挡在主流期刊之外；
3. 沉默定性：先不引用、不提及，再以“无人引用”宣判其无效，企图让历史忘掉真理。

但正如被课本省略的名字并未从真实历史中消失，实验数据与严格数学推导同样不会因为“被筛选”而失效。保存原始数据、预印本、拒稿档案与独立评述，就是防止科学史沦为“被筛选版本”的最后防线。`;

export default function FilteredHistory() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [copied, setCopied] = useState(false);

  const seekTo = (sec: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = sec;
    videoRef.current.play().catch(() => {});
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(SUMMARY_COPY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero + Video */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <History className="w-4 h-4" />
              <span>Curated History · The Flooding Tactic &amp; Scientific Truth</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              你以为你读到了科学史，其实你只读到了被筛选过的版本
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              在科学界，被现代学术界的 <strong className="text-white">SCI 和同行评审</strong>{' '}
              写入历史的是<strong className="text-rose-300">阻抗匹配理论</strong>，而不是
              <strong className="text-emerald-300">微波吸收的波动力学理论</strong>。主流科学界希望用
              <strong className="text-amber-300">淹没战术</strong>让历史忘掉真理。
            </p>
            <p className="text-xs text-slate-500">
              镜像引自用户提供视频《亚辉说》（原载新浪微博，作者：慵懒御三家）所讲述的近代医学史“被筛选版本”反思。
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>已复制评述</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>复制核心评述</span>
              </>
            )}
          </button>
        </div>

        {/* Video Player + Chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
          <div className="lg:col-span-2 rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src="/assets/aistudio/13442875888882870_bb46c50d.mp4"
              controls
              preload="metadata"
              className="w-full max-h-[480px] object-contain"
            />
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Video className="w-4 h-4" />
              <span>视频章节跳转（点击直达片段）</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VIDEO_CHAPTERS.map((ch) => (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => seekTo(ch.time)}
                  className="text-left px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 transition cursor-pointer"
                >
                  <div className="font-mono text-xs text-amber-400 font-semibold">{ch.label}</div>
                  <div className="text-xs text-slate-200 mt-0.5 leading-snug">{ch.title}</div>
                </button>
              ))}
            </div>

            <blockquote className="border-l-4 border-amber-500 pl-4 py-3 bg-amber-500/5 rounded-r-xl text-slate-100 text-sm md:text-base font-medium leading-relaxed">
              “复杂的历史被简化得太狠，复杂的人被贴上标签，做过好事的人被一笔勾销。
              <strong className="text-amber-300">
                你以为你了解那个时代，其实你只读到了被筛选过的版本。
              </strong>
              ”
            </blockquote>
          </div>
        </div>
      </section>

      {/* The Flooding Tactic in Microwave Absorption */}
      <section className="bg-slate-900 border border-rose-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
          <Waves className="w-5 h-5 text-rose-400" />
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              一、主流科学界的“淹没战术”：三步改写科学史
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              阻抗匹配理论（IM）如何通过 SCI 与同行评审占据“正史”，而波动力学理论如何被系统性稀释与掩盖。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TACTIC_PILLARS.map((item) => (
            <div
              key={item.num}
              className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 font-mono text-xs font-bold text-rose-300">
                  {item.num}
                </span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Structural Mirror Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="p-3.5 border-b border-slate-800">对照维度</th>
                <th className="p-3.5 border-b border-slate-800 text-amber-300">
                  历史课本的筛选（据视频所述）
                </th>
                <th className="p-3.5 border-b border-slate-800 text-emerald-300">
                  科学史的筛选（IM vs 波动力学）
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/60">
              {PARALLEL_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                    {row.dimension}
                  </td>
                  <td className="p-3.5 text-slate-300 leading-relaxed">{row.historyVideo}</td>
                  <td className="p-3.5 text-slate-200 leading-relaxed">{row.scienceAcademia}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Six Pioneers Recounted in the Video */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
          <BookOpen className="w-5 h-5 text-sky-400" />
          <div>
            <h2 className="text-xl font-bold text-white">
              二、视频中被“筛选掉”的六位近代医学奠基者
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              据视频所述，至 1937 年中国已有 250 多家现代医院、50 多所医学院校；然而这些名字在课本中极少出现。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PIONEERS.map((p) => (
            <div
              key={p.nameEn}
              className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{p.nameZh}</h3>
                  <span className="text-[11px] font-mono text-sky-400 truncate">{p.nameEn}</span>
                </div>
                <p className="text-xs font-medium text-amber-300">{p.institution}</p>
                <p className="text-xs italic text-slate-200 border-l-2 border-slate-700 pl-2.5 py-0.5">
                  {p.quote}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">{p.detail}</p>
              </div>
              {p.note && (
                <p className="text-[11px] text-rose-300/80 pt-2 border-t border-slate-800/80 leading-snug">
                  {p.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Closing Reflection */}
      <section className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <Scale className="w-4 h-4" />
          <span>结语 · 不让真理被“筛选版本”抹去</span>
        </div>
        <p className="text-sm md:text-base text-slate-200 leading-relaxed">
          淹没战术能够一时占领刊物版面、影响因子榜单与综述引用，却无法改变物理定律与实验数据本身。被课本略去的名字依然活在真实的医院与医校历史中；同样，被顶刊回避与冷处理的波动力学理论，依然刻在每一组公开的实验测量与经典传输线方程里。
        </p>
        <div className="flex items-start gap-2.5 bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs md:text-sm text-slate-300">
          <Layers className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            保存<strong className="text-white">原始实验数据</strong>、
            <strong className="text-white">数学推导</strong>、
            <strong className="text-white">拒稿信存档</strong>与
            <strong className="text-white">开放预印本</strong>，就是确保未来的科学史不再只是一个“被筛选过的版本”。
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>
            历史人物与统计数字均按用户提供视频陈述归档整理，旨在呈现“筛选与遗忘机制”的跨领域类比。
          </span>
        </div>
      </section>
    </div>
  );
}
