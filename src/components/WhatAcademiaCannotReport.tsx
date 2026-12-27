import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  EyeOff,
  FileText,
  Scale,
  ShieldAlert,
  Video,
} from 'lucide-react';

interface Chapter {
  time: number;
  label: string;
  title: string;
}

const VIDEO_CHAPTERS: Chapter[] = [
  { time: 0, label: '00:00', title: '400万粉丝权威官号失声' },
  { time: 18, label: '00:18', title: '3月10日“猪肉香飘销全国”赞歌背书' },
  { time: 33, label: '00:33', title: '澎湃影子调查队：圈外暗访揭露' },
  { time: 50, label: '00:50', title: '进没进车间？还是只在会议室听PPT' },
  { time: 138, label: '02:18', title: '报忧里立信 vs 报喜里失声' },
  { time: 182, label: '03:02', title: '普利策“船头瞭望者”与把关责任' },
  { time: 226, label: '03:46', title: '片尾评论区截图：“未获发布批准”' },
];

const UNREPORTABLE_TOPICS = [
  {
    num: '01',
    titleZh: '主流“多数人”共同犯下的根本理论错误',
    titleEn: 'Fundamental Errors Committed by the Majority',
    desc: '当一项错误已被写进教科书、被成千上万篇论文反复引用并支撑起整个利益链时，公开指出“皇帝没穿衣服”往往触碰了同行评审者自己的论文、基金与学术声誉。宁可保持沉默，也不愿批评多数人的错误。',
    refLabel: 'DOI: 10.20944/preprints202507.2515.v1',
    refUrl: 'https://doi.org/10.20944/preprints202507.2515.v1',
    accent: 'rose' as const,
  },
  {
    num: '02',
    titleZh: '科学体制自身的系统性阻力与创新壁垒',
    titleEn: 'Institutional Resistance & Systemic Barriers to Innovation',
    desc: '真正难以触及的不是个别“坏样本”或孤立造假，而是由期刊影响因子、基金评审、晋升考核与权威把关共同编织的系统性门槛——它奖励顺从主流叙事的“安全产出”，系统性地排斥颠覆性纠正。',
    refLabel: 'DOI: 10.20944/preprints202507.2152.v1',
    refUrl: 'https://doi.org/10.20944/preprints202507.2152.v1',
    accent: 'amber' as const,
  },
  {
    num: '03',
    titleZh: '“未获批准报道”的权威从众与学术沉默',
    titleEn: 'The Untouchable Crisis: Academic Silence & Suppression',
    desc: '正如视频片尾评论区那句“仍未获得于本账号发布该视频的批准”，许多批判性纠错在进入公众视野前就被“不符合刊物范围”“审稿资源紧张”“不宜公开质疑”挡在门外——最终留给公众的只是一片经过筛选的宁静。',
    refLabel: 'ai.viXra.org: 2509.0016 (Ref: 17404449)',
    refUrl: 'https://yueliusd.substack.com',
    accent: 'violet' as const,
  },
  {
    num: '04',
    titleZh: '荣誉光环背后的失职与“只盖章不把关”',
    titleEn: 'Rubber-Stamping Behind Prestige Halos',
    desc: '权威媒体给企业贴上“龙头企业、ISO 9001、纳税 A 级”光环，却未进车间核查台账；学术顶刊用影响因子、高被引与“权威团队”光环做背书，却在桌面初筛阶段挡掉质疑、拒绝深层核查。名义上的“把关人”，实际上变成了“颁奖司仪”。',
    refLabel: '对照：报忧里立信 vs 报喜里失声',
    refUrl: 'https://yueliusd.substack.com',
    accent: 'sky' as const,
  },
];

const PARALLEL_ROWS = [
  {
    dimension: '权威把关角色',
    media: '据视频所述：400万粉丝食品领域权威官号，主责食安宣传与“科普辟谣”',
    academia: '高影响因子顶刊、编委会与权威学术共同体，自称代表“严谨与公信”',
  },
  {
    dimension: '“报喜”时的动作',
    media: '2026年3月10日发表赞歌报道，罗列龙头企业、ISO 9001、A级纳税等多重光环',
    academia: '大张旗鼓宣传热点论文、高被引、顶刊封面与“重大突破”正能量叙事',
  },
  {
    dimension: '“报忧”时的沉默',
    media: '事件曝光后迟迟不发声、不回应此前背书报道',
    academia: '面对对主流理论或权威论文的系统性纠错，采取冷处理、不引用、不回应',
  },
  {
    dimension: '真正的揭露者',
    media: '非食品垂直的《澎湃新闻》影子调查队，三个多月暗访取证',
    academia: '被排斥在主流顶刊外的独立批评者，转战预印本、viXra、Substack 等平台发声',
  },
  {
    dimension: '关键一句“实话”',
    media: '片尾评论区截图：“遗憾仍未获得于本账号发布该视频的批准”',
    academia: '桌面拒稿模板：“Out of scope / 审稿压力大 / 不予送审”，以及拒显评论',
  },
  {
    dimension: '本质异化',
    media: '丢掉监督属性后，“和贴牌合格证、只盖章不把关的检验员有什么区别”',
    academia: '丢掉自我纠错精神后，把“同行评审”异化为维护多数权威的免检公章',
  },
];

const PAPERS = [
  {
    index: '1',
    citation:
      'Yue Liu, The Reluctance to Criticize the Errors of the Majority: Authority, Conformity, and Academic Silence in Scholarly Discourse, Preprints.org, preprint, 2025.',
    idLabel: 'DOI: 10.20944/preprints202507.2515.v1',
    url: 'https://doi.org/10.20944/preprints202507.2515.v1',
  },
  {
    index: '2',
    citation:
      'Yue Liu, The Entrenched Problems of Scientific Progress: An Analysis of Institutional Resistance and Systemic Barriers to Innovation, Preprints.org, preprint, 2025.',
    idLabel: 'DOI: 10.20944/preprints202507.2152.v1',
    url: 'https://doi.org/10.20944/preprints202507.2152.v1',
  },
  {
    index: '3',
    citation:
      'Liu, Yue, The Untouchable Crisis: Academic Silence, Authority Conformity, and the Suppression of Critical Discourse in Modern Science, ai.viXra.org citation number: 2509.0016, request reference: 17404449, 2025.',
    idLabel: 'yueliusd.substack.com',
    url: 'https://yueliusd.substack.com',
  },
];

const BILINGUAL_SUMMARY = `什么是学术界不能报道的？（What Academia Is Forbidden to Report）

由视频《听海杂货铺》所揭示的“食品权威官号沉默”与片尾评论区那句“遗憾仍未获得于本账号发布该视频的批准”，可以清晰照见现代学术界同样存在的一套沉默机制：

1. 权威不是在“不能发声”中沉默，而是在“只报喜、不报忧”的激励结构中失声。据视频所述，某 400 万量级食品官方账号曾在 2026 年 3 月 10 日发文盛赞哈尔滨福润食品并罗列多重荣誉光环，但在“濒死病猪肉”事件后保持沉默；真正揭露问题的是非食品垂直的《澎湃新闻》影子调查队。同理，现代科学界的许多根本纠错，往往也无法出现在顶刊里，只能被迫转移到预印本平台与独立专栏。

2. 当一个行业把宣传与背书当作主业，却丢掉了独立核查与监督属性时，它就从“船头瞭望者”退化成了“企业的颁奖司仪”和“只盖章不把关的检验员”。

3. 学术界真正“不能报道”的，恰恰是以下三篇文献所揭示的核心议题：
- Yue Liu, The Reluctance to Criticize the Errors of the Majority: Authority, Conformity, and Academic Silence in Scholarly Discourse, Preprints.org, 2025, DOI: 10.20944/preprints202507.2515.v1
- Yue Liu, The Entrenched Problems of Scientific Progress: An Analysis of Institutional Resistance and Systemic Barriers to Innovation, Preprints.org, 2025, DOI: 10.20944/preprints202507.2152.v1
- Liu, Yue, The Untouchable Crisis: Academic Silence, Authority Conformity, and the Suppression of Critical Discourse in Modern Science, ai.viXra.org: 2509.0016 (request reference: 17404449), 2025, yueliusd.substack.com

“科普辟谣不会让食品安全更安全”；同样，“歌颂共识与影响因子不会让科学更接近真理”。真正守护科学的，永远是敢于走进“车间”、查验原始“台账”、并在关键时刻批准批评见光的制度勇气。`;

const ACCENT_MAP: Record<'rose' | 'amber' | 'violet' | 'sky', string> = {
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
};

export default function WhatAcademiaCannotReport() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [copied, setCopied] = useState(false);

  const seekTo = (sec: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = sec;
    videoRef.current.play().catch(() => {});
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(BILINGUAL_SUMMARY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header + Embedded Video */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
              <EyeOff className="w-4 h-4" />
              <span>Institutional Silence · Video Mirror &amp; Scholarly Papers</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              什么是学术界不能报道的？
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              What Academia Is Forbidden to Report: From the “Unapproved Food-Safety Video” to
              Academic Silence, Authority Conformity, and the Suppression of Critical Discourse
            </p>
            <p className="text-xs text-slate-500">
              以用户提供视频（《听海杂货铺》关于食品权威账号失声的评论）为现实镜鉴，结合刘跃 2025 年三篇关于“学术沉默、多数人错误与系统性壁垒”的论文（注：视频所涉具体企业与报道细节均标注为“据视频所述”）。
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>已复制评述摘要</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>复制评述与文献</span>
              </>
            )}
          </button>
        </div>

        {/* Video Player */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
          <div className="lg:col-span-2 rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src="/assets/aistudio/13442875839922898_fe403616.mp4"
              controls
              preload="metadata"
              className="w-full max-h-[480px] object-contain"
            />
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Video className="w-4 h-4" />
              <span>视频核心时间轴（点击跳转播放）</span>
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

            <div className="bg-rose-950/30 border border-rose-500/35 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>片尾 03:46 评论区截图的点睛之笔</span>
              </div>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                据视频片尾展示的评论区截图，某官方账号工作人员在回复网友追问时称：相关视频虽经创作团队努力争取，但<strong>“遗憾仍未获得于本账号发布该视频的批准”</strong>。网友随即直击要害：<strong>“不批准报道？”</strong>
              </p>
              <p className="text-xs text-rose-200/90 leading-relaxed">
                这恰恰道破了“沉默”的本质：它不是没人看见，不是没有证据，而是<strong>批准发布的那道闸门，只对歌功颂德敞开，却对监督与纠错落锁</strong>。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Categories of What Academia Cannot Report */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          <h2 className="text-xl md:text-2xl font-bold text-white">
            一、究竟什么是学术界“不能报道”的？
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UNREPORTABLE_TOPICS.map((item) => (
            <div
              key={item.num}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 rounded-lg border font-mono text-xs font-bold ${ACCENT_MAP[item.accent]}`}
                  >
                    {item.num}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    {item.titleEn}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{item.titleZh}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
              <a
                href={item.refUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-400 hover:text-indigo-300 pt-2 border-t border-slate-800/80 transition"
              >
                <span className="truncate">{item.refLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Structural Mirror Table */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="space-y-1 border-b border-slate-800 pb-4">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber-400" />
            <span>二、同构镜像：权威媒体失声 vs 现代学术沉默</span>
          </h2>
          <p className="text-xs text-slate-400">
            从食品行业“颁奖司仪”到学术期刊“免检公章”，两套体系在“什么能报、什么不能报”上呈现高度一致的结构。
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="p-3.5 border-b border-slate-800">对照维度</th>
                <th className="p-3.5 border-b border-slate-800 text-amber-300">
                  食品权威官号（据视频所述）
                </th>
                <th className="p-3.5 border-b border-slate-800 text-rose-300">
                  现代学术界与顶刊体制
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/60">
              {PARALLEL_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                    {row.dimension}
                  </td>
                  <td className="p-3.5 text-slate-300 leading-relaxed">{row.media}</td>
                  <td className="p-3.5 text-slate-200 leading-relaxed">{row.academia}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <blockquote className="border-l-4 border-amber-500 pl-4 py-2 bg-amber-500/5 rounded-r-lg text-slate-100 text-sm md:text-base leading-relaxed">
          视频说：“科普辟谣宣传虽然很重要，但是它不会让食品安全更安全。”<br />
          放在学术界，同样如此：<strong>歌颂“重大突破”、刷高影响因子和做“主流科普”，不会让科学更接近真理。</strong>真正守住底线的，是敢于走进“车间”、查验原始“台账”、并直面多数人错误的独立批评。
        </blockquote>
      </section>

      {/* Three Key Citations */}
      <section className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <div>
            <h2 className="text-xl font-bold text-white">三、核心关联文献（Yue Liu, 2025）</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              以下三篇论文系统论证了权威从众、学术沉默、拒绝批评多数人错误与系统性创新壁垒。
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {PAPERS.map((paper) => (
            <div
              key={paper.index}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 shrink-0 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold flex items-center justify-center">
                  {paper.index}
                </span>
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                  {paper.citation}
                </p>
              </div>
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-mono transition"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{paper.idLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
