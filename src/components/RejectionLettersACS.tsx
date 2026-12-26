import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  FileText,
  Mail,
  Scale,
  ShieldAlert,
  X,
  ZoomIn,
} from 'lucide-react';

interface EmailRecord {
  id: string;
  step: string;
  date: string;
  subject: string;
  from: string;
  senderRole: string;
  screenshot: string;
  screenshotLabel: string;
  badgeColor: 'rose' | 'amber' | 'slate';
  body: string[];
  auditNote: string;
}

const ACS_EMAIL_RECORDS: EmailRecord[] = [
  {
    id: 'acs-june-25',
    step: 'Email 1 of 5 — Initial Desk Rejection',
    date: '2025年06月25日 16:50 (星期三) | 25-Jun-2025',
    subject: 'Decision on Manuscript ID el-2025-01272k',
    from: 'ACS Applied Electronic Materials <onbehalfof@manuscriptcentral.com>',
    senderRole: 'Prof. Hyun Jae Kim — Deputy Editor',
    screenshot: '/assets/aistudio/16_5f21e3aa.jpg',
    screenshotLabel: 'Original email screenshot (16_5f21e3aa.jpg)',
    badgeColor: 'rose',
    body: [
      'To improve and transform your experience of publishing with ACS journals, we are currently developing the ACS Publishing Center. As a result, you may experience interactions and communications from different systems for some elements of the process during this transition. We aim to continue providing you with the best service and appreciate your patience as we work through these changes.',
      'Journal: ACS Applied Electronic Materials\nManuscript ID: el-2025-01272k\nTitle: “Theoretical insights manifested by wave mechanics theory of microwave absorption—A theoretical perspective”\nAuthor(s): Liu, Yue; Drew, Michael; Liu, Ying',
      'Dear Dr. Liu:',
      'Thank you for your submission to ACS Applied Electronic Materials. Unfortunately, on the basis of my preliminary review of the manuscript, I have decided that we will be unable to consider it for publication in this journal. In particular, due to the large influx of papers that we have experienced recently, and the resulting increased pressure on reviewers, we are now conducting a preliminary screening of the papers that we receive for publication prior to their submission for peer review. Papers that do not provide clear evidence for a significant new insight into the area of applied electronic materials are being referred elsewhere for consideration.',
      'I am sorry that we are unable to consider this paper, but I trust you will be able to find a suitable alternative journal to consider the manuscript for publication.',
      'Sincerely,\n\nProf. Hyun Jae Kim\nDeputy Editor\nACS Applied Electronic Materials\nEmail: kim-office@aelm.acs.org\nPhone: +82-2-2123-5865',
    ],
    auditNote:
      'Screened out prior to peer review on the grounds of “large influx of papers” and “no clear evidence for a significant new insight into the area of applied electronic materials” — without engaging a single equation or physical argument.',
  },
  {
    id: 'acs-june-27',
    step: 'Email 2 of 5 — Scope & Popularity Clarification',
    date: '2025年06月27日 11:27 (星期五)',
    subject: 'Re: Re:Decision on Manuscript ID el-2025-01272k',
    from: 'Hyun Jae Kim <kim-office@aelm.acs.org> (Cc: m.g.b.drew@reading.ac.uk)',
    senderRole: 'Hyun Jae',
    screenshot: '/assets/aistudio/17_0733df9b.jpg',
    screenshotLabel: 'Original email screenshot (17_0733df9b.jpg)',
    badgeColor: 'amber',
    body: [
      'Dear Dr. Liu,',
      'Thank you for your message and for sharing the supplementary materials.',
      'I would like to clarify that the decision was made not based on the popularity of the theory, but rather on the scope and focus of ACS Applied Electronic Materials.',
      'As stated, the manuscript does not align with the journal’s emphasis on new, clearly validated insights in the field of applied electronic materials, particularly those supported by experimental or computational demonstration.',
      'Your work may be better suited for a journal with a focus on theoretical or foundational studies in electromagnetics or wave mechanics.',
      'We appreciate your interest in the journal and wish you success in submitting your work to a more appropriate venue.',
      'Best,\n\nHyun Jae',
    ],
    auditNote:
      'Note the rhetorical pivot: after receiving supplementary materials, the editor insists the rejection is “not based on the popularity of the theory” and demands “experimental or computational demonstration” — even though the Wave Mechanics theory corrects errors within established transmission line theory using already-published experimental data.',
  },
  {
    id: 'acs-june-25-reply-thread',
    step: 'Supplemental Capture 1 — Expanded Thread (June 27 + Author Reply of June 25)',
    date: '2025年06月27日 11:27（展开含 2025年06月25日 10:29 作者回信）',
    subject: 'Re: Re:Decision on Manuscript ID el-2025-01272k (Full Expanded Thread)',
    from: 'yueliusd <yueliusd@163.com> → Hyun Jae Kim <kim-office@aelm.acs.org> (Cc: m.g.b.drew@rdg.ac.uk)',
    senderRole: 'Yue Liu (Author) — Full Thread Capture',
    screenshot: '/assets/aistudio/20_dc3cf3eb.jpg',
    screenshotLabel: 'Supplemental full-thread screenshot (20_dc3cf3eb.jpg)',
    badgeColor: 'amber',
    body: [
      '[Summary of Yue Liu’s June 25, 2025 (10:29) Reply Shown in Full Thread]',
      '• Thanked the editor for reviewing the submission, while pushing back against equating non-mainstream views with lacking clear evidence.',
      '• Pointed directly to Supplementary Materials IVB on Preprints.org (attached alongside the email) as evidence that existing microwave absorption theories are fundamentally flawed.',
      '• Shared curated references on scientific self-correction and editorial openness, including Feynman’s “Cargo Cult Science” lecture, articles in Scientific American, Wired, and MIT Press Reader on admitting scientific error and “utter honesty,” and Nature’s editorial piece praising error detectors (DOI: 10.1038/d41586-019-03909-2).',
      '• Closed by noting the unspoken publishing norm discouraging direct criticism, with the original June 25 (16:50) ACS decision email quoted in full below.',
    ],
    auditNote:
      'Supplemental long screenshot (1666×2980) preserves the complete, uncollapsed email chain linking Prof. Hyun Jae Kim’s initial desk rejection (June 25, 16:50), Yue Liu’s evidentiary reply with Supplementary Materials IVB (June 25, 10:29), and the editor’s June 27 scope clarification.',
  },
  {
    id: 'acs-june-30',
    step: 'Email 3 of 5 — Final Closing Reply',
    date: '2025年06月30日 10:14 (星期一)',
    subject: 'Re: Re:Re: Re:Decision on Manuscript ID el-2025-01272k',
    from: 'Hyun Jae Kim <kim-office@aelm.acs.org> (Cc: m.g.b.drew@rdg.ac.uk)',
    senderRole: 'Rachel Zhou, Editorial Assistant — on behalf of Prof. Hyun Jae Kim (Associate Editor)',
    screenshot: '/assets/aistudio/18_59838bcb.jpg',
    screenshotLabel: 'Original email screenshot (18_59838bcb.jpg)',
    badgeColor: 'slate',
    body: [
      'Dear Prof. Liu,',
      'Thank you for your email. We are sorry that we can’t bring your better news to you.',
      'Thank you for your interest in ACS Applied Electronic Materials.',
      'Best wishes,\n\nRachel Zhou\nEditorial Assistant\nOn behalf of\n\nProf. Hyun Jae Kim\nAssociate Editor\nACS Applied Electronic Materials\nEmail: kim-office@aelm.acs.org',
    ],
    auditNote:
      'Thread closed with a boilerplate refusal. Notice the signature lists Prof. Hyun Jae Kim as “Associate Editor” here, whereas the June 25 decision letter listed “Deputy Editor.”',
  },
  {
    id: 'acs-june-27-reply-thread',
    step: 'Supplemental Capture 2 — Expanded Thread (June 30 + Highlighted Rebuttal of June 27)',
    date: '2025年06月30日 10:14（展开含 2025年06月27日 01:33 作者高亮反驳信）',
    subject: 'Re: Re:Re: Re:Decision on Manuscript ID el-2025-01272k (Full Expanded Thread)',
    from: 'yueliusd <yueliusd@163.com> → Hyun Jae Kim <kim-office@aelm.acs.org> (Cc: m.g.b.drew@rdg.ac.uk)',
    senderRole: 'Yue Liu (Author) — Full Highlighted Rebuttal Thread',
    screenshot: '/assets/aistudio/19_bda1e66a.jpg',
    screenshotLabel: 'Supplemental full-thread screenshot (19_bda1e66a.jpg)',
    badgeColor: 'rose',
    body: [
      '[Summary of Yue Liu’s June 27, 2025 (01:33) Rebuttal Highlighted in Yellow]',
      '• Directly quoted the editor’s requirement for “experimental or computational demonstration” and argued that the journal was rejecting the work based on publication volume rather than checking actual data or calculations.',
      '• Highlighted the central claim: the authors had already proven their conclusion holds for any published experimental dataset and any computation derived from published data — even datasets previously cited to support the older theory — and invited the editor to supply any single dataset contradicting it.',
      '• Highlighted that a brief editorial desk-screen cannot legitimately verify or dismiss such a claim; it requires substantive peer review and back-and-forth discussion between authors and reviewers.',
      '• Referenced and attached supporting literature on reforming peer review and pseudoskeptical rejection: M. J. T. F. Cabbolet (J. Acad. Ethics, 2025, DOI: 10.1007/s10805-025-09646-8) and M. Hanlon (“Cargo Cult Science,” European Review, 2013, 21(S1), S51–S55, DOI: 10.1017/S1062798713000124), alongside Richard Feynman’s cargo cult science critique and additional commentary on scientific error correction.',
    ],
    auditNote:
      'Supplemental long screenshot (1662×5394) documents the entire uncollapsed correspondence chain from June 25 through June 30, including the author’s highlighted June 27 methodological rebuttal and attached references (Cabbolet 2025, Hanlon 2013). Click Zoom to inspect the full email thread directly.',
  },
];

const BADGE_STYLE: Record<EmailRecord['badgeColor'], string> = {
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  slate: 'bg-slate-700/40 text-slate-200 border-slate-600/50',
};

const PATTERSON_TIMELINE = [
  {
    era: 'Late 1940s – 1956',
    title: 'Ultra-Clean Lab & Earth’s True Age (4.55 Billion Years)',
    detail:
      'Tasked with dating Earth from meteorites, young Clair Patterson found violent, inexplicable lead contamination in every reagent and vessel. Rather than averaging noisy data to graduate, he built the first ultra-clean laboratory, washed in nitric acid, and accurately measured Earth’s age at 4.55 billion years in 1956.',
  },
  {
    era: '1923 → Antarctic Ice Cores',
    title: 'Tracing the Industrial Spike',
    detail:
      'Even inside a sealed ultra-clean lab, ambient lead persisted. Drilling ancient Antarctic ice cores revealed near-zero atmospheric lead before 1923 — followed by an explosive spike exactly when industrial giants founded Ethyl Corporation to add tetraethyl lead to gasoline.',
  },
  {
    era: '1965 Hearings',
    title: 'Industry Experts, Bribery Attempts & Retaliation',
    detail:
      'After publishing evidence comparing ancient mummies with modern bone lead levels (orders of magnitude higher), Patterson faced industry-hired experts insisting lead was harmless unless acutely symptomatic. Refusing buyout pressure triggered funding cuts to zero, institutional blacklisting, and pressure to fire him.',
  },
  {
    era: '1986 → Legacy',
    title: 'Twenty Years Alone Until Policy Changed',
    detail:
      'Carrying ice-core and bone evidence into hearings for twenty years, Patterson helped drive the legal phase-out of leaded gasoline from 1986 onward — protecting generations of children’s cognitive development despite receiving little wealth or media fanfare during his lifetime.',
  },
];

const VIDEO_SCRIPT_PARAGRAPHS = [
  '你绝对不敢相信，如果不是半个世纪前这个男人拼死挡下一场祸劫，我们今天不仅浑身是病，我们的儿孙甚至一出生，大脑和智力就会受到不可逆的毁灭性损伤。',
  '他叫克莱尔·帕特森，一个连教科书都刻意忽略的名字，但今天这全天下每一个活着的人都欠他一条命。如果当年他贪图享乐，拿走了那笔天价封口费，我们今天每一次呼吸都无异于慢性自杀。',
  '上个世纪40年代末，年轻的帕特森接了个大课题，利用陨石里的微量元素去测算地球到底诞生的年龄，可当他走进实验室时，却撞上了邪门事：无论他把玻璃试管冲洗多少遍，提纯几十次蒸馏水，检测数据依然疯狂乱跳。空气里、衣服上、自来水里，全飘着剧毒元素——铅。他背脊发凉，他明白自己测的根本不是地球寿命，而是人类把生存环境污染到了什么地步。',
  '换作旁人大不了凑个平均数拿学位交差，可这个骨子里带蛮劲的硬汉干了一件惊世骇俗的事：他耗尽心血建造了人类历史上第一个无尘超净实验室，为了切断污染，所有人必须套上厚重的隔离服，每天用刺痛难忍的浓硝酸把双手洗到脱皮。1956年，他终于精准测出了地球年龄是45.5亿年。可站在滴水不漏的实验室里，他的心彻底凉透了——连绝密实验室都防不住铅尘，外面大街小巷里毫无防备的孩子们究竟在吸入些什么？',
  '他义无反顾地斩断了前程，扎进南极荒无人烟的冰原，在零下几十度的漫天狂风中，一米一米地向下钻取古老冰芯。当封存了几千年的冰层数据展现在眼前时，他的手在剧烈发抖：1923年之前，大气中的铅几乎为零，而从那一年开始，空气中的铅含量呈现出爆炸式暴涨。1923年发生了什么？通用、杜邦、美孚三大工业巨头联手成立了乙基公司，开始在汽油里狂加四乙基铅——这是每年能带来几十亿美元利润的摇钱树。帕特森紧接着又去检测了古代木乃伊的骨头，拿出的证据震撼全网：现代人骨头里的重金属含量竟是古人的上千倍，全人类正被一场悄无声息的重金属阴霾所吞噬。',
  '1965年帕特森发表论文，正式向万亿级利益集团宣战。巨头们彻底慌了，雇佣御用专家在听证会上大放厥词：“铅是文明的必然产物，只要没有当场发病，铅就是完全无害的。”帕特森当场冷笑反击：“古罗马人就是因为铅中毒导致全民族智力衰退和社会崩溃，你们想让这里变成下一个慢性自杀的罗马帝国吗？”财团代表拎着几辈子花不完的巨款闯进他办公室，条件只有一个：改口说污染是自然现象。帕特森指着大门，将支票狠狠拍回对方脸上：“拿走你们的赃钱，请便。”',
  '这一拒绝，迎来的便是科研经费清零、机构封杀、学校施压开除的毁灭性打击。面对亲友劝他明哲保身，这个在超净室待久了、出门闻到铅尘味都会生理性呕吐的男人，咬着牙说出了那句掷地有声的话：“如果连我们这些知晓真相的人都为了饭碗低头，那我们的下一代该怎么办？”',
  '这场一个人的生死决战，他孤身打了整整二十年。他一次次怀抱冰芯数据和骨头样本走上听证会，对着权贵们字字泣血地陈述真相。最终，铁证撕开了一切谎言。1986年起，含铅汽油被大范围依法取缔，我国也随后彻底告别了含铅油料。医学专家后续证实，仅这一项禁令不仅挽救了新一代儿童的智力发展，更让全社会的暴力犯罪率迎来了断崖式下跌。',
  '帕特森赢了，赢得干干净净，但也清清贫贫。他一生没有获得耀眼的财富，直到离世时，媒体也没有铺天盖地的报道。但他留下的遗产，融在了我们每天呼吸的每一口空气里，融在了每一个孩子健康成长的血液里。人这一辈子，年轻时总觉得出人头地才算赢，可到了我们这个年纪才真正活通透了：这世上最了不起的勇敢不是改变世界，而是在所有人都在低头向利益妥协时，你偏要为了子孙后代、为了心头那点干净的良心，死扛到底。如果你现在能顺畅地呼吸，请在评论区打出他的名字——克莱尔·帕特森，这是我们欠这位默默守护下一代的社会脊梁，迟到了一辈子的感谢。',
];

export default function RejectionLettersACS() {
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    if (activeShotIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveShotIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev + 1) % ACS_EMAIL_RECORDS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveShotIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ACS_EMAIL_RECORDS.length) % ACS_EMAIL_RECORDS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeShotIndex]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      {/* Main Article Header */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-6 space-y-4 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/30">
            <Mail className="w-3.5 h-3.5" />
            Rejection Letters as Data • Institutional Archive
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
            Rejection Letters from <em>ACS Applied Electronic Materials</em>: Desk-Screening Data,
            the Silence Fallacy, and Clair Patterson&apos;s Historical Mirror
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto">
            拒稿信作为数据：<em>ACS Applied Electronic Materials</em>（el-2025-01272k）桌面拒稿邮件存档、
            经典传输线理论范式内的纠错与克莱尔·帕特森的孤军抗争
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <span className="text-rose-300 font-medium">
              Authors: Yue Liu (刘跃), Michael G. B. Drew, Ying Liu
            </span>
            <span>•</span>
            <a
              href="https://yueliusd.substack.com/p/rejection-letters-from-acs-applied"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline inline-flex items-center gap-1"
            >
              Original Substack Essay
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 4 Core Epistemological Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950/80 border border-rose-500/25 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>1. The &ldquo;Multiple Independent Labs&rdquo; Demand</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Some critics argue that overturning an accepted theory requires independent
              replication across multiple laboratories. Yet that requirement presupposes existing
              experiments actually supported the old model. For microwave absorption,{' '}
              <strong>already-published experimental datasets from independent labs</strong>{' '}
              consistently refute Impedance Matching (IM) theory and confirm Wave Mechanics.
            </p>
          </div>

          <div className="bg-slate-950/80 border border-amber-500/25 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>2. The Circular Silence Fallacy</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              The mainstream establishment often argues:{' '}
              <em>
                &ldquo;If mainstream academia keeps refusing to cite or mention the wave mechanics
                theory, then it must be either wrong or useless.&rdquo;
              </em>{' '}
              Desk rejections like <span className="font-mono">el-2025-01272k</span> turn silence
              into a circular verdict: block publication before review, refuse citation, then point to
              the absence of citations as &ldquo;proof&rdquo; of invalidity.
            </p>
          </div>

          <div className="bg-slate-950/80 border border-emerald-500/25 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <Scale className="w-4 h-4 shrink-0" />
              <span>3. Error Correction — Not a Paradigm Leap</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Mainstream resistance to correcting error does not require a Kuhnian paradigm leap.
              The wave mechanics theory of microwave absorption does <strong>not</strong> invent a
              new physical paradigm — it operates entirely{' '}
              <strong>within classical transmission line theory</strong> to correct half a century
              of conceptual errors embedded in impedance matching theory (film ≠ material).
            </p>
          </div>

          <div className="bg-slate-950/80 border border-sky-500/25 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>4. How Does the Mainstream Explain Patterson?</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              When confronting the story of Clair Patterson — funding zeroed, blacklisting, hired
              experts defending leaded gasoline for decades — mainstream narratives praise him
              retrospectively as a rare hero. Yet the same institutional machinery of authority,
              scope gatekeeping, and consensus enforcement repeats whenever established interests
              are challenged in real time.
            </p>
          </div>
        </div>

        {/* Rejection Letters as Data: Primary Papers */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
            <FileText className="w-4 h-4" />
            <span>Rejection Letters as Data — Associated Preprints &amp; Published Papers</span>
          </div>
          <ol className="space-y-3 text-xs md:text-sm text-slate-300 leading-relaxed list-decimal list-inside">
            <li>
              Yue Liu, Michael G. B. Drew, Ying Liu,{' '}
              <em>
                Theoretical Insights Manifested by Wave Mechanics Theory of Microwave
                Absorption—Part 1: A Theoretical Perspective
              </em>
              , Preprints.org, Preprint, 2025.{' '}
              <a
                href="https://doi.org/10.20944/preprints202503.0314.v5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline inline-flex items-center gap-1 font-mono text-xs"
              >
                DOI: 10.20944/preprints202503.0314.v5
                <ExternalLink className="w-3 h-3" />
              </a>{' '}
              <span className="text-slate-400">(supplementary.docx, 919.54 KB)</span>
            </li>
            <li>
              Yue Liu, Michael G. B. Drew, Ying Liu,{' '}
              <em>
                Theoretical Insights Manifested by Wave Mechanics Theory of Microwave
                Absorption—Part 2: A Perspective Based on the Responses from DeepSeek
              </em>
              , Preprints.org, Preprint, 2025.{' '}
              <a
                href="https://doi.org/10.20944/preprints202504.0447.v3"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline inline-flex items-center gap-1 font-mono text-xs"
              >
                DOI: 10.20944/preprints202504.0447.v3
                <ExternalLink className="w-3 h-3" />
              </a>{' '}
              <span className="text-slate-400">
                (Supplementary Materials IVB). Published as: Liu Y, Drew MGB, Liu Y.{' '}
                <em>Int J Phys Res Appl.</em> 2025; 8(6): 149–155.{' '}
              </span>
              <a
                href="https://dx.doi.org/10.29328/journal.ijpra.1001123"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline inline-flex items-center gap-1 font-mono text-xs"
              >
                DOI: 10.29328/journal.ijpra.1001123
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ol>
        </div>
      </article>

      {/* Chronological Email Transcript & Screenshots */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-rose-400" />
              <span>
                1. Full Editorial Correspondence Archive — Manuscript ID{' '}
                <span className="font-mono text-rose-300">el-2025-01272k</span>
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Correspondence records paired with 3 concise captures and 2 newly supplemented
              full-thread expanded captures (<span className="font-mono">20_dc3cf3eb.jpg</span>{' '}
              &amp; <span className="font-mono">19_bda1e66a.jpg</span>) from{' '}
              <em>ACS Applied Electronic Materials</em> (June 25–30, 2025). Click any screenshot to
              inspect full resolution.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1 rounded-lg">
            5 Screenshots • Full Thread Archived
          </span>
        </div>

        <div className="space-y-6">
          {ACS_EMAIL_RECORDS.map((email, idx) => (
            <div
              key={email.id}
              className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-5"
            >
              {/* Verbatim Text Column */}
              <div className="lg:col-span-3 p-5 md:p-6 space-y-4 border-b lg:border-b-0 lg:border-r border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${BADGE_STYLE[email.badgeColor]}`}
                  >
                    {email.step}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{email.date}</span>
                </div>

                <div className="text-xs space-y-1 bg-slate-900/70 border border-slate-800 rounded-lg p-3 font-mono text-slate-300">
                  <div>
                    <span className="text-slate-500">Subject:</span> {email.subject}
                  </div>
                  <div className="break-words">
                    <span className="text-slate-500">From:</span> {email.from}
                  </div>
                  <div>
                    <span className="text-slate-500">Signatory:</span> {email.senderRole}
                  </div>
                </div>

                <div className="space-y-3 text-xs md:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-serif bg-slate-900/30 border border-slate-800/70 rounded-lg p-4">
                  {email.body.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                <div className="text-xs text-amber-200/90 bg-amber-950/25 border border-amber-500/25 rounded-lg p-3 leading-relaxed">
                  <strong className="text-amber-300">Analytical Note:</strong> {email.auditNote}
                </div>
              </div>

              {/* Screenshot Column */}
              <div className="lg:col-span-2 p-5 flex flex-col justify-between gap-3 bg-slate-900/40">
                <button
                  type="button"
                  onClick={() => setActiveShotIndex(idx)}
                  className="relative group w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-950 focus:outline-none focus:ring-2 focus:ring-rose-400"
                >
                  <img
                    src={email.screenshot}
                    alt={`${email.subject} — ${email.date}`}
                    className="w-full h-64 lg:h-80 object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-700 text-xs font-medium text-white shadow-lg">
                      <ZoomIn className="w-4 h-4 text-rose-400" />
                      Inspect Full Email Screenshot
                    </span>
                  </div>
                </button>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span className="truncate">{email.screenshotLabel}</span>
                  <button
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    className="text-rose-300 hover:text-rose-200 font-sans font-semibold shrink-0 ml-2"
                  >
                    Zoom ↗
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clair Patterson Historical Parallel & Video Script */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4 space-y-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            <span>
              2. Historical Mirror: Clair Patterson (克莱尔·帕特森) &amp; Twenty Years Against
              Entrenched Interests
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Summary and full Chinese transcript of the accompanying video script on Clair Patterson
            and the leaded-gasoline controversy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PATTERSON_TIMELINE.map((item) => (
            <div
              key={item.era}
              className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2"
            >
              <div className="text-xs font-mono font-semibold text-sky-400">{item.era}</div>
              <div className="text-sm font-bold text-white">{item.title}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Collapsible Verbatim Chinese Video Script */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-900/70 transition"
          >
            <div>
              <div className="text-sm font-bold text-white">
                附：用户提供视频脚本全文（克莱尔·帕特森与含铅汽油之战）
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {showTranscript
                  ? 'Click to collapse full transcript'
                  : 'Click to expand full verbatim Chinese transcript'}
              </div>
            </div>
            {showTranscript ? (
              <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
            )}
          </button>
          {showTranscript && (
            <div className="px-5 pb-6 pt-2 border-t border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
              {VIDEO_SCRIPT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal for Email Screenshots */}
      {activeShotIndex !== null && ACS_EMAIL_RECORDS[activeShotIndex] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveShotIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={ACS_EMAIL_RECORDS[activeShotIndex].subject}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-slate-800">
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  {ACS_EMAIL_RECORDS[activeShotIndex].step}
                </div>
                <div className="text-xs text-slate-400 font-mono truncate">
                  {ACS_EMAIL_RECORDS[activeShotIndex].date} ({activeShotIndex + 1} /{' '}
                  {ACS_EMAIL_RECORDS.length})
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex(
                      (activeShotIndex - 1 + ACS_EMAIL_RECORDS.length) %
                        ACS_EMAIL_RECORDS.length
                    )
                  }
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                  aria-label="Previous email screenshot"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex((activeShotIndex + 1) % ACS_EMAIL_RECORDS.length)
                  }
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                  aria-label="Next email screenshot"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveShotIndex(null)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-rose-600/80 text-slate-200 hover:text-white transition"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950 p-3 flex items-center justify-center">
              <img
                src={ACS_EMAIL_RECORDS[activeShotIndex].screenshot}
                alt={ACS_EMAIL_RECORDS[activeShotIndex].subject}
                className="max-w-full max-h-[72vh] w-auto h-auto rounded-lg border border-slate-800"
              />
            </div>
            <div className="px-5 py-3 border-t border-slate-800 bg-slate-900 text-xs text-slate-300">
              {ACS_EMAIL_RECORDS[activeShotIndex].auditNote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
