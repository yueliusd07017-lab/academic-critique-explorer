import React, { useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  MapPin,
  Sparkles,
  Video,
  X,
  ZoomIn,
} from 'lucide-react';

interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  caption: string;
  mood: string;
}

const HOLIDAY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: '/assets/aistudio/1df9d46a3a55fc520fe38435224187b8_f6e2d740.jpg',
    title: '蓝白光影与圣诞拱门',
    caption: '弯道尽头最醒目的一户：金色灯光框出的圣诞老人立在门廊拱门中，一旁的小绿怪戴着红帽探出头；右侧是层层叠叠的蓝白灯柱与光之弧线，仿佛把整座院子变成一座小型光影剧场。',
    mood: '缤纷科技感',
  },
  {
    id: 2,
    src: '/assets/aistudio/4621e862b784dc7361fcfe111baafa6b_5a0a36a1.jpg',
    title: '枝影、银鹿与“PEACE”',
    caption: '极简而优雅的纯白灯系：屋檐垂下细密的冰柱灯，地灯自下而上勾勒出庭院老树苍劲的枝干；草坪上三只银色光鹿低头栖息，落地窗内亮着挺拔的圣诞树，车库门边悬着红花环与“PEACE”字牌。',
    mood: '典雅极简',
  },
  {
    id: 3,
    src: '/assets/aistudio/91a1e6a6be2815cb2767c985786ed531_d6cf1aa3.jpg',
    title: '暖金灯海与静谧门廊',
    caption: '最经典的太平洋西北冬夜色调。整面低矮灌木被细密的暖白灯串温柔覆盖，屋脊与窗棂缀满微光，安静地照亮潮湿的沥青路面与车道，透着克制而笃定的居家暖意。',
    mood: '经典暖金',
  },
  {
    id: 4,
    src: '/assets/aistudio/a65445d2ddc2cdc88d930edcb1abcbb3_80c892f4.jpg',
    title: '胡桃夹子小巷（Nutcracker Lane）',
    caption: '转角处竖起红白相间的糖果柱与两名彩绘胡桃夹子士兵，写着“Merry Christmas · Nutcracker Lane”。远处高耸的冷杉剪影静立在微湿的夜空下，让小巷多了一份童话般的仪式感。',
    mood: '童话街角',
  },
  {
    id: 5,
    src: '/assets/aistudio/f9f4bb412d3e5d14c4f2eb40b9b3083e_08331d78.jpg',
    title: '“NOEL”与笑脸雪人',
    caption: '两棵挂满白光的细小装饰树之间，微笑的雪人撑起大大的红色“NOEL”字样；屋檐下点缀着暖红灯线与金色五角星，与隔壁素雅的双坡顶小屋遥相呼应。',
    mood: '欢快温馨',
  },
  {
    id: 6,
    src: '/assets/aistudio/f4ed0827107a5fbc2e518b830be57fd0_eb00f56b.jpg',
    title: '红砖屋前的圣诞马槽',
    caption: '厚实的红砖门廊旁悬着一面星条旗，草坪一隅点亮了传统的耶稣降生马槽布景。木架与温暖的灯光交错，在喧闹的彩灯之外保留了一份宁静而庄重的节日初心。',
    mood: '传统庄重',
  },
  {
    id: 7,
    src: '/assets/aistudio/3da5259adc51bf180dcfb934591c8113_830d8e5e.jpg',
    title: '翠干白冠与远处的金树',
    caption: '门前三棵修剪整齐的观景树被赋予鲜明的色彩——树干缠绕翠绿光带，树冠覆满清冷白光；街角另一侧，两棵被暖金灯包裹的落叶树在路灯下舒展枝桠，冷暖相映，极具画面感。',
    mood: '冷暖对比',
  },
  {
    id: 8,
    src: '/assets/aistudio/34067f167a03f2be360ff924f06e6b0e_8d6ecb50.jpg',
    title: '垂柳下的彩色星群',
    caption: '微润的道路倒映着淡淡紫红光晕，低矮花坛里的五彩灯串像一捧打翻的宝石，静静亮在垂柳与高大冷杉之间，沿街望去，邻居家温暖的黄光在夜色尽头轻轻招手。',
    mood: '梦幻绚烂',
  },
  {
    id: 9,
    src: '/assets/aistudio/41394c57b1af9338340a6e1b397aee46_00015047.jpg',
    title: '路口暖灯与独角兽',
    caption: '橘黄路灯铺满潮湿的十字路口，蓝绿发光的充气独角兽、笑脸雪人和一排彩灯小景跃然街角。高耸的针叶树群如沉默的卫士，围护着这一隅轻松惬意的社区夜色。',
    mood: '社区童趣',
  },
  {
    id: 10,
    src: '/assets/aistudio/23fa102ac258b97d65a558c3d7f13020_65feb7fc.jpg',
    title: '湿润车道上的红白微光',
    caption: '太平洋西北冬季特有的微潮地面，把红、暖白、冷白交织的灌木灯影细细揉碎，铺洒在门前碎石混凝土地坪上。没有张扬的造型，却是最真实的日常冬夜。',
    mood: '静谧日常',
  },
  {
    id: 11,
    src: '/assets/aistudio/4aea8d94d9b0e76b9c023d476dcd27f0_f9f6b2d3.jpg',
    title: '银白冰檐与草坪萌偶',
    caption: '茂密的冷杉和光秃的冬树掩映着一栋浅色两层木屋，清脆的银白冰柱灯勾出屋檐轮廓，廊前几只发光充气小偶聚成一团，为寂静的冬夜添上一抹可爱的温度。',
    mood: '柔和清冷',
  },
  {
    id: 12,
    src: '/assets/aistudio/image_93029efe.png',
    title: '驯鹿小径（Reindeer Crossing）',
    caption: '暖光打亮的木栅栏上挂着红白糖果柱镶边的“Reindeer Crossing”路牌。顺着湿润的弯道望去，高大冷杉下立着金黄发光的驯鹿剪影与带星车库小屋，远处三扇尖顶老虎窗缀满蓝紫彩灯，把柏油路面映出淡淡紫晕。',
    mood: '暖金童趣',
  },
  {
    id: 13,
    src: '/assets/aistudio/image_396b6c09.png',
    title: '拐角山坡上的童话窗灯',
    caption: '巨型常青树守护着一栋转角住宅，高挑的坡顶落地窗里透出温暖的室内圣诞树光辉。门前草坡排满红白糖果灯柱，蓝、绿地灯分列两侧，金色驯鹿、红胖雪人与戴红帽的发光大雪怪齐聚一堂，热闹而充满节日欢喜。',
    mood: '欢喜热闹',
  },
];

const ESSAY_MARKDOWN = `# 冬夜里的微光与秩序：美国 Issaquah 圣诞至新年夜游记

每年十二月下旬至元旦前后，位于美国华盛顿州西雅图东郊的小城 **Issaquah（伊瑟阔）**，总会褪去白日里潮湿而安静的冬意，在傍晚四点多夜幕低垂之后，悄然化作一座被微光缝补起来的社区画廊。

这里没有大都市商业街刺眼的霓虹巨幕，也没有人声鼎沸的倒计时广场。Issaquah 的年终夜景，是属于一户户人家、一条条弯道、一棵棵常青冷杉和湿漉漉柏油路面的温柔风景。

## 一、太平洋西北的冬夜底色

圣诞至新年阶段的 Issaquah，最迷人的底色是**潮湿与深邃**。高大挺拔的针叶林在夜空下化作厚重的剪影，刚下过细雨或带着露水的路面泛着温润的反光，把每一串挂在屋檐、篱笆和树梢上的灯光都悄悄拉长了一倍。空气清冽而安静，街道上几乎听不到车流喧嚣，只有偶尔散步归来的邻人，以及风轻轻掠过枝头的沙沙声。

## 二、每户人家，都是一份不重样的审美答卷

沿街缓步走过，你会发现这里的灯饰绝非千篇一律，而是各自藏着主人的性格与审美：

- **光影剧场与童话街角**：弯道尽头那户蓝白主题的宅院堪称全街的焦点——动态闪烁的屋檐灯线、跃过车道的蓝色光拱门、高耸如塔的蓝白圣诞树与拱门内的圣诞老人交相辉映；对面草坪上，红绿霓虹拼出的“Merry Christmas”与拐杖糖围栏热闹得恰到好处；不远处的转角还立着“Nutcracker Lane（胡桃夹子小巷）”路牌，两位木偶士兵守在发光糖果柱旁，仿佛把人引入了冬日绘本。
- **克制而高级的纯白与暖金**：往街区深处走，画风骤然安静下来。有的住宅只用清一色的暖白冰柱灯勾勒屋脊和三扇老虎窗，把门前整面灌木铺成一面温润的灯毯；有的则打亮前院光秃的老树枝干，让三只银色光鹿在落地窗前静静低头，窗内挺拔的室内圣诞树与门边那块“PEACE”字牌，在微寒的夜色里显得格外动人。
- **童趣与传统的安静并存**：路口有在路灯下泛着柔光的独角兽、笑脸雪人和举起“NOEL”字牌的小院；也有门廊垂着星条旗、草坪一角点亮传统耶稣降生马槽（Nativity）的红砖老屋；门前那三棵树干缠满翠绿光带、树冠覆满银白小灯的修剪树，更是与远处包裹在暖金灯光里的落叶树遥遥相望。

## 三、从圣诞到新年：不被急着收起的暖意

美国社区的灯饰往往从感恩节后一直亮到新年元旦之后。在这段一年中白昼最短、黑夜最长的日子里，这些不必付费、无需打卡的院落灯火，像是邻居之间心照不宣的一场接力——你点亮一排屋檐，我绕亮一棵小树，他摆出一只微笑的雪人。

夜色深沉，灯影落在潮湿的巷道上。走在 Issaquah 圣诞至新年的街道里，你会突然明白节日灯光真正的意义：**它并非为了对抗黑夜的庞大，而是用每一户人家力所能及的一点微光，把漫长的冬夜照得可以慢慢散步，也可以安心回家。**`;

export default function IssaquahHolidayLights() {
  const [copied, setCopied] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const handleCopyEssay = () => {
    navigator.clipboard.writeText(ESSAY_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        {/* Header */}
        <div className="border-b border-slate-800 pb-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              冬夜纪实散文 · 实拍图集
            </span>
            <button
              onClick={handleCopyEssay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? '已复制全文！' : '一键复制散文（Markdown）'}
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            冬夜里的微光与秩序：美国 Issaquah 圣诞至新年夜游记
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              美国华盛顿州 · Issaquah（伊瑟阔）
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Camera className="w-3.5 h-3.5 text-sky-400" />
              实拍影像：1 段夜景视频 + 13 幅冬夜街拍
            </span>
          </div>
        </div>

        {/* Hero Video */}
        <section className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-semibold text-amber-300 flex items-center gap-1.5">
              <Video className="w-4 h-4" />
              实拍视频：弯道街区圣诞至新年动态灯景环拍
            </span>
            <span>点击播放欣赏灯带动态变换</span>
          </div>
          <div className="relative bg-black rounded-xl overflow-hidden aspect-video">
            <video
              className="w-full h-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster="/assets/aistudio/1df9d46a3a55fc520fe38435224187b8_f6e2d740.jpg"
            >
              <source
                src="/assets/aistudio/c39812072a88a5c9f66c5960758ed9ff_05d43077.mp4"
                type="video/mp4"
              />
              您的浏览器不支持视频播放。
            </video>
          </div>
        </section>

        {/* Essay Body */}
        <div className="space-y-6 text-slate-300 text-sm md:text-base leading-loose max-w-4xl">
          <p>
            每年十二月下旬至元旦前后，位于美国华盛顿州西雅图东郊的小城{' '}
            <strong className="text-white">Issaquah（伊瑟阔）</strong>
            ，总会褪去白日里潮湿而安静的冬意，在傍晚四点多夜幕低垂之后，悄然化作一座被微光缝补起来的社区画廊。这里没有大都市商业街刺眼的霓虹巨幕，也没有人声鼎沸的倒计时广场。Issaquah 的年终夜景，是属于一户户人家、一条条弯道、一棵棵常青冷杉和湿漉漉柏油路面的温柔风景。
          </p>

          <section className="space-y-3 pt-2">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              一、太平洋西北的冬夜底色
            </h2>
            <p>
              圣诞至新年阶段的 Issaquah，最迷人的底色是
              <strong className="text-amber-200">潮湿与深邃</strong>
              。高大挺拔的针叶林在夜空下化作厚重的剪影，刚落过细雨或泛着露水的路面形成温润的反光，把挂在屋檐、篱笆和树梢上的每一串灯珠都悄悄拉长了一倍。空气清冽而安静，街道上少见喧闹车流，只有偶尔散步经过的行人，与微风掠过常青枝叶的轻响。
            </p>
          </section>

          <section className="space-y-3 pt-2">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              二、每户人家，都是一份不重样的审美答卷
            </h2>
            <p>
              沿街缓步走过，你会发现这里的灯饰绝非千篇一律，而是各自藏着主人的性格与审美：
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-bold text-sky-300">光影剧场与童话街角</h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  弯道尽头那户蓝白主题宅院堪称全街焦点——动态闪烁的屋檐灯线、跨过车道的蓝色光拱、高耸的蓝白锥形圣诞树与拱门里的圣诞老人彼此呼应；对面草坪上，红绿“Merry Christmas”字样与拐杖糖围栏热闹得恰到好处；不远处转角还有“Nutcracker Lane（胡桃夹子小巷）”，两位彩绘士兵静立糖果柱旁，宛如冬日绘本。
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-bold text-amber-300">克制而典雅的纯白与暖金</h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  转进更幽深的街巷，画风骤然沉静下来。有的住宅只用暖白冰柱灯勾勒屋脊和三扇老虎窗，将整排灌木铺成温柔的灯毯；有的用射灯自下而上照亮苍劲的冬树枝影，三只银色光鹿在落地窗前安静栖息，室内挺拔的圣诞树与车库旁的“PEACE”字牌，透着素净而笃定的美感。
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-bold text-emerald-300">童趣与传统的安静并存</h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  街角既有蓝绿微光的独角兽、笑脸雪人和举着“NOEL”字牌的小院；也有门廊悬着星条旗、草坪一隅点亮传统圣诞马槽（Nativity）的红砖屋。三棵树干缠满翠绿光带、树冠覆满清冷白光的修剪树，更与远处裹满暖金灯光的落叶树遥相辉映。
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3 pt-2">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              三、从圣诞到新年：不被急着收起的暖意
            </h2>
            <p>
              美国社区的灯饰往往从感恩节后一直亮到元旦之后。在这段一年中白昼最短、黑夜最长的日子里，这些不必付费、无需打卡的院落灯火，像是邻里之间心照不宣的一场温柔接力——你点亮一排屋檐，我绕亮一棵小树，他摆出一只微笑的雪人。
            </p>
            <blockquote className="border-l-4 border-amber-400/80 pl-5 py-2 my-3 bg-slate-950/70 rounded-r-xl text-amber-100/95 italic">
              节日灯光真正的意义，并非为了对抗黑夜的庞大，而是用每一户人家力所能及的一点微光，把漫长的冬夜照得可以慢慢散步，也可以安心回家。
            </blockquote>
          </section>
        </div>

        {/* Photo Gallery */}
        <section className="border-t border-slate-800 pt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-amber-400" />
              实拍图集（点击图片可放大浏览）
            </h2>
            <span className="text-xs text-slate-400">共 13 幅现场摄影</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOLIDAY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden cursor-pointer hover:border-amber-500/40 transition shadow-lg flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                    <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition" />
                  </div>
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
                    {photo.mood}
                  </span>
                </div>
                <figcaption className="p-4 space-y-1.5 flex-1">
                  <h3 className="text-sm font-bold text-white">{photo.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-5xl w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {selectedPhoto.mood}
                </span>
                <h3 className="text-sm md:text-base font-bold text-white">
                  {selectedPhoto.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <p className="p-5 text-xs md:text-sm text-slate-300 leading-relaxed border-t border-slate-800">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
