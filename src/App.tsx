/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import {
  ShieldAlert,
  MessageSquare,
  Layers,
  Copy,
  Check,
  Activity,
  Mail,
  Feather,
  Stamp,
  EyeOff,
  History,
  Gavel,
  Flame,
  SearchCheck,
  Sparkles,
  FileSearch,
  Calculator,
  Video,
} from 'lucide-react';
import WaveMechanicsEvidence from './components/WaveMechanicsEvidence';
import RejectionLettersACS from './components/RejectionLettersACS';
import IllusionOfIntegrity from './components/IllusionOfIntegrity';
import WhyIDareToChallenge from './components/WhyIDareToChallenge';
import IntellectualLegalPlunder from './components/IntellectualLegalPlunder';
import WhatAcademiaCannotReport from './components/WhatAcademiaCannotReport';
import FilteredHistory from './components/FilteredHistory';
import ScientificAccountability from './components/ScientificAccountability';
import NatureBrokenHalo from './components/NatureBrokenHalo';
import TmdsReviewAudit from './components/TmdsReviewAudit';
import NatCommunAudit from './components/NatCommunAudit';
import AdaptiveIlpAudit from './components/AdaptiveIlpAudit';
import BaiduDarkAgeDebate from './components/BaiduDarkAgeDebate';
import AfmSong2020Audit from './components/AfmSong2020Audit';
import WaveAbsorbCalculatorIntro from './components/WaveAbsorbCalculatorIntro';
import FormalismRetractionCritique from './components/FormalismRetractionCritique';
import IssaquahHolidayLights from './components/IssaquahHolidayLights';

type ActiveTab =
  | 'issaquah_lights'
  | 'formalism_retraction'
  | 'wave_absorb_calc'
  | 'afm_2020_audit'
  | 'baidu_debate'
  | 'adaptive_ilp_audit'
  | 'nat_commun_audit'
  | 'tmds_audit'
  | 'nature_halo'
  | 'accountability'
  | 'filtered_history'
  | 'cannot_report'
  | 'legal_plunder'
  | 'why_i_dare'
  | 'illusion_integrity'
  | 'rejection_acs'
  | 'wm_evidence'
  | 'makeshift_troupe'
  | 'integrity_fabrication';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('issaquah_lights');
  const [copied, setCopied] = useState(false);

  const videoRef11 = useRef<HTMLVideoElement>(null);
  const videoRef12 = useRef<HTMLVideoElement>(null);

  const appUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-dev-rovjy3pgtw2ktw6jbc4in6-799145491163.us-east1.run.app';

  const copyAppUrl = () => {
    navigator.clipboard.writeText(appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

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
                Academic Critique &amp; Institutional Transparency
              </h1>
              <p className="text-xs text-slate-400">
                Author: Yue Liu (刘跃) | Preprints &amp; PubPeer Censorship Archive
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
                onClick={() => setActiveTab('issaquah_lights')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'issaquah_lights'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Issaquah 圣诞夜景 (新)</span>
              </button>
              <button
                onClick={() => setActiveTab('formalism_retraction')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'formalism_retraction'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Gavel className="w-4 h-4" />
                <span>Formalism Retraction (英文专论)</span>
              </button>
              <button
                onClick={() => setActiveTab('wave_absorb_calc')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'wave_absorb_calc'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span>WaveAbsorbCalculator (英文介绍)</span>
              </button>
              <button
                onClick={() => setActiveTab('afm_2020_audit')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'afm_2020_audit'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FileSearch className="w-4 h-4" />
                <span>AFM 2020 Review Audit (最新)</span>
              </button>
              <button
                onClick={() => setActiveTab('baidu_debate')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'baidu_debate'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>与百度争论 (1&amp;2)</span>
              </button>
              <button
                onClick={() => setActiveTab('adaptive_ilp_audit')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'adaptive_ilp_audit'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>IL-P &amp; AI Hype Audit (最新)</span>
              </button>
              <button
                onClick={() => setActiveTab('nat_commun_audit')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'nat_commun_audit'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Nat. Commun. 2023 Audit (最新)</span>
              </button>
              <button
                onClick={() => setActiveTab('tmds_audit')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'tmds_audit'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <SearchCheck className="w-4 h-4" />
                <span>70-Page NML Review Audit (最新)</span>
              </button>
              <button
                onClick={() => setActiveTab('nature_halo')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'nature_halo'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Flame className="w-4 h-4" />
                <span>Nature&apos;s Broken Halo (英文专论)</span>
              </button>
              <button
                onClick={() => setActiveTab('accountability')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'accountability'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Gavel className="w-4 h-4" />
                <span>Scientific Accountability (英文专论)</span>
              </button>
              <button
                onClick={() => setActiveTab('filtered_history')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'filtered_history'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <History className="w-4 h-4" />
                <span>被筛选过的历史 (淹没战术)</span>
              </button>
              <button
                onClick={() => setActiveTab('cannot_report')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'cannot_report'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <EyeOff className="w-4 h-4" />
                <span>什么是学术界不能报道的</span>
              </button>
              <button
                onClick={() => setActiveTab('legal_plunder')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'legal_plunder'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Stamp className="w-4 h-4" />
                <span>Intellectual Legal Plunder (Substack &amp; Bluesky)</span>
              </button>
              <button
                onClick={() => setActiveTab('why_i_dare')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'why_i_dare'
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Feather className="w-4 h-4" />
                <span>Why I Dare to Uphold Wave Mechanics (英文专论)</span>
              </button>
              <button
                onClick={() => setActiveTab('illusion_integrity')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'illusion_integrity'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>学术诚信的幻象 (视频评述)</span>
              </button>
              <button
                onClick={() => setActiveTab('rejection_acs')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'rejection_acs'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>ACS Rejection Letters (最新存档)</span>
              </button>
              <button
                onClick={() => setActiveTab('wm_evidence')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'wm_evidence'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Activity className="w-4 h-4" />
                <span>Wave Mechanics vs. IM Evidence (波动力学实验证据)</span>
              </button>
              <button
                onClick={() => setActiveTab('makeshift_troupe')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'makeshift_troupe'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>The Academic Makeshift Troupe (学术江湖与草台班子)</span>
              </button>
              <button
                onClick={() => setActiveTab('integrity_fabrication')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'integrity_fabrication'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Integrity &amp; Fabrication Paradox (造假与人格操守)</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        {activeTab === 'issaquah_lights' && <IssaquahHolidayLights />}
        {activeTab === 'formalism_retraction' && <FormalismRetractionCritique />}
        {activeTab === 'wave_absorb_calc' && <WaveAbsorbCalculatorIntro />}
        {activeTab === 'afm_2020_audit' && <AfmSong2020Audit />}
        {activeTab === 'baidu_debate' && <BaiduDarkAgeDebate />}
        {activeTab === 'adaptive_ilp_audit' && <AdaptiveIlpAudit />}
        {activeTab === 'nat_commun_audit' && <NatCommunAudit />}
        {activeTab === 'tmds_audit' && <TmdsReviewAudit />}
        {activeTab === 'nature_halo' && <NatureBrokenHalo />}
        {activeTab === 'accountability' && <ScientificAccountability />}
        {activeTab === 'filtered_history' && <FilteredHistory />}
        {activeTab === 'cannot_report' && <WhatAcademiaCannotReport />}
        {activeTab === 'legal_plunder' && <IntellectualLegalPlunder />}
        {activeTab === 'why_i_dare' && <WhyIDareToChallenge />}
        {activeTab === 'illusion_integrity' && <IllusionOfIntegrity />}
        {activeTab === 'rejection_acs' && <RejectionLettersACS />}
        {activeTab === 'wm_evidence' && <WaveMechanicsEvidence />}
        {activeTab === 'integrity_fabrication' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph &amp; Integrity Commentary
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Paradox of Fabrication and Grand Publicity: When Hard Work Serves Deception, Top-Tier Retractions, and the Ultimate Test of True Integrity
                </h1>
                <p className="text-base font-medium text-rose-300">Yue Liu (刘跃)</p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: The Fabrication-Publicity Paradox • AER Retractions &amp; Archival Detection • Warren Buffett on Integrity • Graduation Pressures &amp; Moral Choice
                  </p>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：学术造假大瓜与人格操守（从AER撤稿事件到 Warren Buffett 的 Integrity 真谛）
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef12}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onError={(e) => console.error('Video 12 playback error:', e)}
                  >
                    <source src="/assets/aistudio/13442177285966354_756c7d8c.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">
                  Core Monograph Premise
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  How much fabrication exists in modern academia? To graduate or publish in top journals, researchers first design a seemingly reasonable conclusion, then fabricate data to support it. In a modern scientific world where 95% of top journal articles are garbage, authors craft the narrative that &quot;fabrication is merely an isolated case,&quot; then cleverly manufacture data to support that comforting conclusion because it fits mainstream institutional narratives and gets published effortlessly. This article examines the paradox of fabrication and grand publicity, recent top-tier retractions (such as Michela Giorcelli&apos;s AER paper exposed by modern curly quotes and fonts in historical archives), and the true meaning of Integrity (人格操守) when facing graduation pressure.
                </p>
              </div>

              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Fabrication-Publicity Paradox</h3>
                <p>
                  In contemporary academia, researchers often reverse the scientific method: they design a predetermined conclusion required for graduation or top-tier publication, and then fabricate or massage data to &quot;confirm&quot; it.
                </p>
                <p>
                  When the entire system operates as cargo cult science, institutional PR departments package diligent, hard-working deception into uplifting stories of research perseverance. Modern academia is fundamentally a dark enterprise, yet it manufactures data to support the conclusion that &quot;modern science is bright and progressive&quot;—precisely what mainstream editorial boards love to publish.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">
                  2. Top-Tier Economic Retractions: The Giorcelli AER Case
                </h3>
                <p>
                  The illusion of infallible peer review was shattered when top economic journal <em>American Economic Review</em> (AER) officially retracted UCLA Professor Michela Giorcelli&apos;s 2019 paper on Marshall Plan management transfers.
                </p>
                <p>
                  When Davide Cantoni of Munich University inspected the historical Italian archives, he discovered glaring anomalies: 1,275 alleged managers were actually fewer than 400 workers; geographical distributions were violated; and 1950s archival typed files contained modern curly quotes and 2001 computer fonts. Even Nobel laureates like Daron Acemoglu have faced prolonged scrutiny over historical settler mortality data. Fabrication spans from junior PhDs to Nobel prize winners.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The True Test of Integrity (人格操守)</h3>
                <p>
                  Doing rigorous research is arduous. When a PhD student spends three years collecting data only to find results contradicting their hypothesis—threatening on-time graduation—the temptation to tweak numbers or omit inconvenient samples becomes overwhelming.
                </p>
                <p>
                  As Warren Buffett famously observed: <em>&quot;We&apos;ve never succeeded in making a good deal with a bad person.&quot;</em> True integrity (Integrity) is revealed precisely when you must pay a heavy price—facing career setbacks or graduation delays—yet refuse to compromise. Integrity is binary: it is 0 or 1.
                </p>
              </div>

              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  References &amp; Archival Notes
                </h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Michela Giorcelli, AER Retraction Case &amp; Davide Cantoni Archival Audit (2026).</li>
                  <li>
                    [2] Daron Acemoglu et al., <em>The Colonial Origins of Comparative Development</em>, AER (2001) &amp; Subsequent Debates.
                  </li>
                  <li>
                    [3] Yue Liu, <em>The Paradox of Fabrication and Grand Publicity in Modern Science</em>, 2026.
                  </li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'makeshift_troupe' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph &amp; Sociological Critique of Academia
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Academic Makeshift Troupe, Sect Leaders, and the Power Asymmetry of Truth: Why Modern Science Protected Sectarian Authority and Silenced Disruptive Innovation
                </h1>
                <p className="text-base font-medium text-rose-300">Yue Liu (刘跃)</p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: The Jianghu &amp; Sect Leaders • Academia as a Makeshift Troupe (草台班子) • SSRN Preprints on Error &amp; Necessity • Power Asymmetry &amp; Whistleblower Defense
                  </p>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：当今学术圈既得利益者的自我美化与“草台班子”现象的反思
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef11}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onError={(e) => console.error('Video 11 playback error:', e)}
                  >
                    <source src="/assets/aistudio/13442119770484975_d0c2d771.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">
                  Core Monograph Premise
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In an open society, the power of the strong must be limited while protecting the weak. A dark society is ruled by the law of the jungle where the strong prey on the weak. Yet modern science protects mainstream authorities and suppresses minority viewpoints. Major scientific progress is driven by minorities subverting mainstream views. Peer review and SCI impact factors act as chains protecting mainstream authority and drowning out true innovation. Citing Prof. Yang Feng&apos;s critique of academia as a &quot;makeshift troupe&quot; (草台班子), Shanghai and national stem cell scandals, and Yue Liu&apos;s SSRN preprints on the necessity of error, this essay exposes the martial arts world (&quot;Jianghu&quot;) of modern science.
                </p>
              </div>

              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">
                  1. The Power Asymmetry of Truth: Strong vs. Weak in an Open Society
                </h3>
                <p>
                  An open society must limit the power of the strong and protect the weak. A dark society is characterized by the law of the jungle, where powerful elites crush dissent with impunity. Yet, contemporary science operates as a bastion of sectarian privilege.
                </p>
                <p>
                  While major scientific advancements are invariably forged by minority thinkers subverting prevailing dogma, modern peer review and SCI impact factors function as administrative chains designed to protect mainstream authorities. When gatekeepers dismiss minority views by arguing that &quot;most minority opinions are wrong,&quot; they conflate statistical frequency with epistemological truth. Greater risks yield greater rewards; science can endure errors, but it cannot survive the systemic suppression of disruptive innovation.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">
                  2. The Martial Arts World (&quot;Jianghu&quot;) and Academic Sect Leaders
                </h3>
                <p>
                  As reported by <em>Science and Technology Daily</em> (October 18, 2018) during the stem cell scandal:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  &quot;In a certain sense, the academic community resembles a faction-ridden &apos;martial arts world,&apos; where academic authorities wield power akin to &apos;sect leaders,&apos; and ordinary scholars lack the strength to challenge their viewpoints. As the number of erroneous papers increases and more researchers follow the trend, everyone becomes a beneficiary, tacitly allowing incorrect viewpoints to propagate.&quot;
                </blockquote>
                <p>
                  When elite authorities fabricate data, journals permit cosmetic corrections claiming conclusions remain unaffected. Yet when whistleblowers expose them, platforms like PubPeer censor criticisms, labeling undergraduate-level errors as &quot;defamation of authority.&quot;
                </p>

                <h3 className="text-xl font-bold text-white pt-4">
                  3. Academia as a &quot;Makeshift Troupe&quot; (草台班子): Prof. Yang Feng&apos;s Critique
                </h3>
                <p>
                  Reflecting on the sociological reality of modern scholarship, Shanghai Jiao Tong University Professor Yang Feng noted:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  &quot;If academia is a Jianghu, there are swindlers; if academia is a makeshift troupe, there are charlatans... Walking inside, I discovered academia is merely a vanity fair, a theatrical performance directed by a minority and performed by the majority, where participants are intoxicated by self-glorification.&quot;
                </blockquote>
                <p>
                  This self-glorification and circle maintenance explains why mainstream academia fears criticism. If mainstream papers were not 95% statistical garbage, if cargo cult science were not rampant, why would authorities fear unvarnished critique? Only those sitting on fabricated foundations fear exposure.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">
                  4. Key Theoretical Contributions by Yue Liu
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li>
                    <em>The Inevitability and Necessity of Error in Scientific Publishing</em> (SSRN 5491906): Demonstrates why publishing incorrect articles is not catastrophic in a self-correcting scientific framework.
                  </li>
                  <li>
                    <em>The Necessity of Error: Why Mistakes Are Essential Nutrients</em> (SSRN 5744422): Establishes that error is the natural precursor to true paradigm shifts.
                  </li>
                  <li>
                    <em>Balancing Transparency and Data Protection in Academic Publishing</em> (Preprints.org 202508.1193) &amp; <em>Conflict of Interest in Academic Publishing</em> (SSRN 5470606): Exposes how privacy laws and conflict-of-interest rules are weaponized to suppress editorial review disclosures.
                  </li>
                </ul>
              </div>

              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  References &amp; SSRN Preprints
                </h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>
                    [1] Yue Liu, <em>The Inevitability and Necessity of Error in Scientific Publishing</em>, SSRN: 5491906.
                  </li>
                  <li>
                    [2] Yue Liu, <em>The Necessity of Error: Why Mistakes Are Essential Nutrients</em>, SSRN: 5744422.
                  </li>
                  <li>
                    [3] Science and Technology Daily, <em>Deception Spanning Over a Decade: Academic &apos;Masters&apos; Fall from Grace</em> (Oct 18, 2018).
                  </li>
                  <li>
                    [4] Prof. Yang Feng, Shanghai Jiao Tong University, <em>The Academic Makeshift Troupe Critique</em> (2025–2026).
                  </li>
                </ul>
              </div>
            </article>
          </div>
        )}
      </main>
    </div>
  );
}
