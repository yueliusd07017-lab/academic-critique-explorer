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
  Calculator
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

export default function App() {
  const [activeTab, setActiveTab] = useState<'wave_absorb_calc' | 'afm_2020_audit' | 'baidu_debate' | 'adaptive_ilp_audit' | 'nat_commun_audit' | 'tmds_audit' | 'nature_halo' | 'accountability' | 'filtered_history' | 'cannot_report' | 'legal_plunder' | 'why_i_dare' | 'illusion_integrity' | 'rejection_acs' | 'wm_evidence' | 'alchemy' | 'paradigm' | 'article' | 'article2' | 'archive' | 'cases' | 'analogy' | 'poverty' | 'fabrication' | 'archive_jmse' | 'ai_audit' | 'leftover_science' | 'positive_energy' | 'ironclad_proof' | 'absurd_theater' | 'tragedy_whistleblowers' | 'makeshift_troupe' | 'integrity_fabrication'>('wave_absorb_calc');
  const [isPlaying1, setIsPlaying1] = useState(false);
  const [isPlaying2, setIsPlaying2] = useState(false);
  const [isPlaying3, setIsPlaying3] = useState(false);
  const [isPlaying4, setIsPlaying4] = useState(false);
  const [isPlaying5, setIsPlaying5] = useState(false);
  const [isPlaying6, setIsPlaying6] = useState(false);
  const [isPlaying7, setIsPlaying7] = useState(false);
  const [isPlaying8, setIsPlaying8] = useState(false);
  const [isPlaying9, setIsPlaying9] = useState(false);
  const [isPlaying10, setIsPlaying10] = useState(false);
  const [isPlaying11, setIsPlaying11] = useState(false);
  const [isPlaying12, setIsPlaying12] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const videoRef3 = useRef<HTMLVideoElement>(null);
  const videoRef4 = useRef<HTMLVideoElement>(null);
  const videoRef5 = useRef<HTMLVideoElement>(null);
  const videoRef6 = useRef<HTMLVideoElement>(null);
  const videoRef7 = useRef<HTMLVideoElement>(null);
  const videoRef8 = useRef<HTMLVideoElement>(null);
  const videoRef9 = useRef<HTMLVideoElement>(null);
  const videoRef10 = useRef<HTMLVideoElement>(null);
  const videoRef11 = useRef<HTMLVideoElement>(null);
  const videoRef12 = useRef<HTMLVideoElement>(null);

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
      path: "/assets/aistudio/1_b9a5e8fb.jpg",
      description: "Addressing standing wave vs. interference of reflected beams and omission of interface phase effects in quarter-wavelength models, marked as 'Refused / Hidden from public'."
    },
    {
      id: 2,
      title: "PubPeer Comment Refusal: EMW Absorbers Review (Physica Status Solidi (a), 2024)",
      filename: "2_dae4e4e6.jpg",
      path: "/assets/aistudio/2_dae4e4e6.jpg",
      description: "Correcting wave superposition misconceptions in impedance matching (IM) theory, citing Yue Liu et al. (IECR, 2025), marked as 'Refused'."
    },
    {
      id: 3,
      title: "PubPeer Comment Refusal: ZnO & Carbonyl Iron Composite (Physica B, 2011)",
      filename: "3_ef77f0dd.jpg",
      path: "/assets/aistudio/3_ef77f0dd.jpg",
      description: "Clarifying quarter-wavelength cancellation description and standing wave mechanics, marked as 'Refused'."
    },
    {
      id: 4,
      title: "PubPeer Comment Refusal: Conductivity Dimensional Errors (J. Mater. Sci., 2022)",
      filename: "4_de5d60c9.jpg",
      path: "/assets/aistudio/4_de5d60c9.jpg",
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
                <span>Nature's Broken Halo (英文专论)</span>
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
                onClick={() => setActiveTab('absurd_theater')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'absurd_theater' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>The Absurd Theater of Peer Review (最新专论)</span>
              </button>
              <button
                onClick={() => setActiveTab('tragedy_whistleblowers')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'tragedy_whistleblowers' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Tragedies & Whistleblowers (束星北、张益唐与朱跃军事件)</span>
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
                <span>Integrity & Fabrication Paradox (造假与人格操守)</span>
              </button>
              <button
                onClick={() => setActiveTab('positive_energy')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'positive_energy' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Positive Energy Narratives & Sugarcoating (新评论)</span>
              </button>
              <button
                onClick={() => setActiveTab('leftover_science')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'leftover_science' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>How Much Real Science Is Left? (最新评论)</span>
              </button>
              <button
                onClick={() => setActiveTab('ai_audit')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'ai_audit' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>AI Integrity Audits & Nature's Denial (新文章)</span>
              </button>
              <button
                onClick={() => setActiveTab('archive_jmse')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'archive_jmse' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>JMSE Review Archive & Commentary (新存档)</span>
              </button>
              <button
                onClick={() => setActiveTab('poverty')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'poverty' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Theoretical Poverty & Pedigree (新 SSRN)</span>
              </button>
              <button
                onClick={() => setActiveTab('fabrication')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'fabrication' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>The Myth of Harmless Data Fabrication (新 Substack)</span>
              </button>
              <button
                onClick={() => setActiveTab('alchemy')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'alchemy' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Science vs. Alchemy</span>
              </button>
              <button
                onClick={() => setActiveTab('paradigm')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'paradigm' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Paradigm or Cargo Cult?</span>
              </button>
              <button
                onClick={() => setActiveTab('article')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-medium whitespace-nowrap ${
                  activeTab === 'article' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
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
                <span>Nature Paper Case</span>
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
            {/* Integrity & Fabrication Paradox Monograph */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Integrity Commentary
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Paradox of Fabrication and Grand Publicity: When Hard Work Serves Deception, Top-Tier Retractions, and the Ultimate Test of True Integrity
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: The Fabrication-Publicity Paradox • AER Retractions & Archival Detection • Warren Buffett on Integrity • Graduation Pressures & Moral Choice
                  </p>
                </div>
              </div>

              {/* Video Player */}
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
                    onPlay={() => setIsPlaying12(true)}
                    onPause={() => setIsPlaying12(false)}
                    onError={(e) => console.error("Video 12 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13442177285966354_756c7d8c.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  How much fabrication exists in modern academia? To graduate or publish in top journals, researchers first design a seemingly reasonable conclusion, then fabricate data to support it. In a modern scientific world where 95% of top journal articles are garbage, authors craft the narrative that "fabrication is merely an isolated case," then cleverly manufacture data to support that comforting conclusion because it fits mainstream institutional narratives and gets published effortlessly. This article examines the paradox of fabrication and grand publicity, recent top-tier retractions (such as Michela Giorcelli's AER paper exposed by modern curly quotes and fonts in historical archives), and the true meaning of Integrity (人格操守) when facing graduation pressure.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Fabrication-Publicity Paradox</h3>
                <p>
                  In contemporary academia, researchers often reverse the scientific method: they design a predetermined conclusion required for graduation or top-tier publication, and then fabricate or massage data to "confirm" it. 
                </p>
                <p>
                  When the entire system operates as cargo cult science, institutional PR departments package diligent, hard-working deception into uplifting stories of research perseverance. Modern academia is fundamentally a dark enterprise, yet it manufactures data to support the conclusion that "modern science is bright and progressive"—precisely what mainstream editorial boards love to publish.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. Top-Tier Economic Retractions: The Giorcelli AER Case</h3>
                <p>
                  The illusion of infallible peer review was shattered when top economic journal <em>American Economic Review</em> (AER) officially retracted UCLA Professor Michela Giorcelli's 2019 paper on Marshall Plan management transfers. 
                </p>
                <p>
                  When Davide Cantoni of Munich University inspected the historical Italian archives, he discovered glaring anomalies: 1,275 alleged managers were actually fewer than 400 workers; geographical distributions were violated; and 1950s archival typed files contained modern curly quotes and 2001 computer fonts. Even Nobel laureates like Daron Acemoglu have faced prolonged scrutiny over historical settler mortality data. Fabrication spans from junior PhDs to Nobel prize winners.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The True Test of Integrity (人格操守)</h3>
                <p>
                  Doing rigorous research is arduous. When a PhD student spends three years collecting data only to find results contradicting their hypothesis—threatening on-time graduation—the temptation to tweak numbers or omit inconvenient samples becomes overwhelming.
                </p>
                <p>
                  As Warren Buffett famously observed: <em>"We've never succeeded in making a good deal with a bad person."</em> True integrity (Integrity) is revealed precisely when you must pay a heavy price—facing career setbacks or graduation delays—yet refuse to compromise. Integrity is binary: it is 0 or 1.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Archival Notes</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Michela Giorcelli, AER Retraction Case & Davide Cantoni Archival Audit (2026).</li>
                  <li>[2] Daron Acemoglu et al., <em>The Colonial Origins of Comparative Development</em>, AER (2001) & Subsequent Debates.</li>
                  <li>[3] Yue Liu, <em>The Paradox of Fabrication and Grand Publicity in Modern Science</em>, 2026.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'makeshift_troupe' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* The Academic Makeshift Troupe Monograph */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Sociological Critique of Academia
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Academic Makeshift Troupe, Sect Leaders, and the Power Asymmetry of Truth: Why Modern Science Protected Sectarian Authority and Silenced Disruptive Innovation
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: The Jianghu & Sect Leaders • Academia as a Makeshift Troupe (草台班子) • SSRN Preprints on Error & Necessity • Power Asymmetry & Whistleblower Defense
                  </p>
                </div>
              </div>

              {/* Video Player */}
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
                    onPlay={() => setIsPlaying11(true)}
                    onPause={() => setIsPlaying11(false)}
                    onError={(e) => console.error("Video 11 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13442119770484975_d0c2d771.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In an open society, the power of the strong must be limited while protecting the weak. A dark society is ruled by the law of the jungle where the strong prey on the weak. Yet modern science protects mainstream authorities and suppresses minority viewpoints. Major scientific progress is driven by minorities subverting mainstream views. Peer review and SCI impact factors act as chains protecting mainstream authority and drowning out true innovation. Citing Prof. Yang Feng's critique of academia as a "makeshift troupe" (草台班子), Shanghai and national stem cell scandals, and Yue Liu's SSRN preprints on the necessity of error, this essay exposes the martial arts world ("Jianghu") of modern science.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Power Asymmetry of Truth: Strong vs. Weak in an Open Society</h3>
                <p>
                  An open society must limit the power of the strong and protect the weak. A dark society is characterized by the law of the jungle, where powerful elites crush dissent with impunity. Yet, contemporary science operates as a bastion of sectarian privilege. 
                </p>
                <p>
                  While major scientific advancements are invariably forged by minority thinkers subverting prevailing dogma, modern peer review and SCI impact factors function as administrative chains designed to protect mainstream authorities. When gatekeepers dismiss minority views by arguing that "most minority opinions are wrong," they conflate statistical frequency with epistemological truth. Greater risks yield greater rewards; science can endure errors, but it cannot survive the systemic suppression of disruptive innovation.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Martial Arts World ("Jianghu") and Academic Sect Leaders</h3>
                <p>
                  As reported by <em>Science and Technology Daily</em> (October 18, 2018) during the stem cell scandal:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "In a certain sense, the academic community resembles a faction-ridden 'martial arts world,' where academic authorities wield power akin to 'sect leaders,' and ordinary scholars lack the strength to challenge their viewpoints. As the number of erroneous papers increases and more researchers follow the trend, everyone becomes a beneficiary, tacitly allowing incorrect viewpoints to propagate."
                </blockquote>
                <p>
                  When elite authorities fabricate data, journals permit cosmetic corrections claiming conclusions remain unaffected. Yet when whistleblowers expose them, platforms like PubPeer censor criticisms, labeling undergraduate-level errors as "defamation of authority."
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. Academia as a "Makeshift Troupe" (草台班子): Prof. Yang Feng's Critique</h3>
                <p>
                  Reflecting on the sociological reality of modern scholarship, Shanghai Jiao Tong University Professor Yang Feng noted:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "If academia is a Jianghu, there are swindlers; if academia is a makeshift troupe, there are charlatans... Walking inside, I discovered academia is merely a vanity fair, a theatrical performance directed by a minority and performed by the majority, where participants are intoxicated by self-glorification."
                </blockquote>
                <p>
                  This self-glorification and circle maintenance explains why mainstream academia fears criticism. If mainstream papers were not 95% statistical garbage, if cargo cult science were not rampant, why would authorities fear unvarnished critique? Only those sitting on fabricated foundations fear exposure.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Key Theoretical Contributions by Yue Liu</h3>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li>
                    <em>The Inevitability and Necessity of Error in Scientific Publishing</em> (SSRN 5491906): Demonstrates why publishing incorrect articles is not catastrophic in a self-correcting scientific framework.
                  </li>
                  <li>
                    <em>The Necessity of Error: Why Mistakes Are Essential Nutrients</em> (SSRN 5744422): Establishes that error is the natural precursor to true paradigm shifts.
                  </li>
                  <li>
                    <em>Balancing Transparency and Data Protection in Academic Publishing</em> (Preprints.org 202508.1193) & <em>Conflict of Interest in Academic Publishing</em> (SSRN 5470606): Exposes how privacy laws and conflict-of-interest rules are weaponized to suppress editorial review disclosures.
                  </li>
                </ul>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & SSRN Preprints</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Inevitability and Necessity of Error in Scientific Publishing</em>, SSRN: 5491906.</li>
                  <li>[2] Yue Liu, <em>The Necessity of Error: Why Mistakes Are Essential Nutrients</em>, SSRN: 5744422.</li>
                  <li>[3] Science and Technology Daily, <em>Deception Spanning Over a Decade: Academic 'Masters' Fall from Grace</em> (Oct 18, 2018).</li>
                  <li>[4] Prof. Yang Feng, Shanghai Jiao Tong University, <em>The Academic Makeshift Troupe Critique</em> (2025–2026).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'tragedy_whistleblowers' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Historical Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  Tragedies of Independent Minds & The Censorship of Truth: Shu Xingbei, Subway Dishwasher Yitang Zhang, and the Total Suppression of the Zhu Yuejun Whistleblowing Incident
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: Shu Xingbei's Ostracization • Yitang Zhang's Subway Dishwashing • Zhu Yuejun Whistleblowing Suppression • Institutional Omertà
                  </p>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  How does the mainstream scientific establishment treat genuine independent geniuses like theoretical physics pioneer Shu Xingbei, or self-taught mathematical trailblazer Yitang Zhang who washed dishes at a Subway fast-food restaurant while solving prime number gaps? While institutional elites consume massive grant budgets to manufacture metric-compliant garbage papers, solitary thinkers are marginalized, ostracized, or ignored. Furthermore, when genuine whistleblowers attempt to expose corruption and misconduct—such as the Zhu Yuejun incident—their revelations are met with complete internet-wide censorship and suppression. This article documents how academic establishments systematically silence truth-tellers while protecting institutional power.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. Shu Xingbei: The Tragic Marginalization of an Unyielding Pioneer</h3>
                <p>
                  In the history of twentieth-century science, few tragedies mirror the fate of <strong>Shu Xingbei (束星北)</strong>, often hailed as China's "Einstein" and a titan of theoretical physics and relativity. A brilliant mind endowed with fierce independent critical faculties, Shu refused to bend to administrative dogmatism, political opportunism, or mediocre consensus.
                </p>
                <p>
                  For his refusal to conform, he was subjected to decades of marginalization, humiliation, and manual labor—cleaning toilets and sweeping floors on campuses where his intellectual inferiors held administrative power. The mainstream establishment did not merely fail to protect him; it actively participated in his ostracization, proving that institutional bureaucracies view independent genius not as an asset, but as an intolerable threat to hierarchical control.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. Yitang Zhang: Washing Dishes at Subway While Solving Prime Conjectures</h3>
                <p>
                  The modern academic establishment demands endless grant funding, high-impact publication metrics, and sycophantic adherence to citation cartels as prerequisites for respect. Yet, history's most profound mathematical breakthroughs frequently emerge entirely outside this corrupt apparatus.
                </p>
                <p>
                  Consider <strong>Yitang Zhang (张益唐)</strong>. While institutional elites rewarded themselves with prestigious titles and administrative funding for churning out incremental garbage, Zhang worked in utter obscurity, washing dishes at a Subway sandwich shop and serving as an adjunct lecturer while quietly making monumental strides toward resolving the bounded gaps between prime numbers (the twin prime conjecture). Mainstream academia ignored him until his breakthrough was too mathematically undeniable to suppress. Zhang’s ordeal stands as an indictment of a system that starves true thinkers while lavishing resources on careerist conformists.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Total Internet Censorship of the Zhu Yuejun Incident</h3>
                <p>
                  If solitary geniuses face professional marginalization, whistleblowers who dare expose systemic academic fraud face total digital annihilation. 
                </p>
                <p>
                  The whistleblowing revelations surrounding the <strong>Zhu Yuejun (朱跃军)</strong> incident—which exposed uncomfortable truths regarding institutional misconduct, data manipulation, and administrative shielding—were met with immediate, heavy-handed censorship. Across major web portals and social platforms, discussions, articles, and documentation concerning the Zhu Yuejun revelations were scrubbed clean. 
                </p>
                <p>
                  This stark contrast reveals the dark mechanics of modern institutional self-preservation: fraudulent papers with fabricated data continue to enjoy protected publication and citation rings, while genuine whistleblowers exposing corruption are systematically erased from public view.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: Defending the Memory of Truth-Tellers</h3>
                <p>
                  From Shu Xingbei’s tragic persecution and Yitang Zhang’s dishwashing obscurity to the swift internet-wide scrubbing of the Zhu Yuejun whistleblowing disclosures, the message sent by the academic establishment is unmistakable: conformity is rewarded, whistleblowing is erased, and independent truth is treated as a dangerous contagion. 
                </p>
                <p>
                  By archiving these accounts and unredacted critiques, we ensure that the sacrifices of independent thinkers and silenced whistleblowers are not erased by the sanitized PR narratives of institutional cartels.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Historical Documentation</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Historical Archives on Shu Xingbei and Institutional Non-Conformity.</li>
                  <li>[2] Biographical Accounts of Yitang Zhang and Prime Gap Breakthroughs.</li>
                  <li>[3] Documentation on Institutional Censorship and the Suppression of the Zhu Yuejun Whistleblowing Disclosures.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'absurd_theater' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* The Absurd Theater of Peer Review Monograph */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Peer Review Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Absurd Theater of Peer Review: Data Tweaking Corrigenda, Nature's Patronage of Fabrication, and the Fallacy of Editorial Infallibility
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: Peer Review Impotence • Data Corrigenda Fallacy • Nature's Editorial Patronage • Cargo Cult Science vs. Newton's Era
                  </p>
                </div>
              </div>

              {/* Video Player */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：同行评审的荒诞剧场——数据造假轻松改错、Nature连环站台与现代科学界的虚伪防线
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef10}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying10(true)}
                    onPause={() => setIsPlaying10(false)}
                    onError={(e) => console.error("Video 10 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441957806696532_128f7740.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In contemporary science, a fabricator need only tweak data and issue a cosmetic corrigendum under the pretense that "conclusions remain unaffected." Elite flagships like Nature continuously shield and patronize fraudsters. When reviewers fail to notice that Excel formulas or random number generators produced the data, the mainstream establishment claims that "reviewers only check logic and conclusions, not underlying data fabrication." Yet, when critics point out that over 95% of SCI top-journal papers are garbage, the establishment retreats to the defense that "peer review prevents an inundation of errors." This article exposes the sheer absurdity of modern peer review.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Triviality of Data Tweaking and Corrigenda</h3>
                <p>
                  One of the most farcical aspects of modern academic publishing is the "corrigendum routine." When a paper is exposed for blatant data fabrication or impossible numerical duplication, the authors simply submit a brief corrigendum: <em>"Due to an oversight in figure assembly, incorrect data files were plotted. The corrected data curves are provided here. The main conclusions of the paper remain unaffected."</em>
                </p>
                <p>
                  Journals accept these revisions with open arms, restoring the paper's validity instantly. The underlying premise—that fabricated data can be swapped out overnight without invalidating the foundational theory—reveals that the data was never empirical to begin with; it was merely illustrative window dressing for a pre-conceived narrative.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. Nature's Unwavering Patronage of Fabricators</h3>
                <p>
                  Why do elite publishing houses like <em>Nature</em> repeatedly act as shields for discredited authors? Because admitting widespread systemic fabrication would destroy the myth of elite curation upon which their impact factors and subscription revenues depend.
                </p>
                <p>
                  When fraudulent lines of research persist for decades, institutional defenders blame "timid experts," while editorial boards quietly protect their star contributors. The institutional reflex is always damage limitation: frame the fraudster as an isolated bad actor while protecting the overarching editorial monopoly.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Catch-22 of Reviewer Accountability</h3>
                <p>
                  The defense mechanisms of modern peer review are self-contradictory:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li>
                    <strong>When Excel formulas and random numbers are exposed in published data:</strong> Mainstream defenders argue, <em>"Reviewers only check logical consistency and conclusions; they cannot be expected to audit raw spreadsheets or detect data generation scripts."</em>
                  </li>
                  <li>
                    <strong>When critics point out that 95% of SCI papers are garbage containing errors unbefitting an undergraduate:</strong> The establishment shifts ground: <em>"Reviewers cannot distinguish true innovation from advanced work; they must rely on whether experiments were purportedly performed."</em>
                  </li>
                  <li>
                    <strong>When you ask how reviewers can judge experimental validity if they cannot even detect random number generation:</strong> The final fallback is invoked: <em>"There is no better system than peer review. Without it, garbage and error would flood academic literature."</em>
                  </li>
                </ul>

                <h3 className="text-xl font-bold text-white pt-4">4. Newton's Era vs. The Modern SCI Garbage Flood</h3>
                <p>
                  The establishment's warning that abandoning peer review would cause an inundation of garbage is historically illiterate. In the era of Isaac Newton, scientific communication was unmediated by anonymous peer review gatekeepers; yet, that era witnessed the foundational establishment of physics, calculus, and celestial mechanics.
                </p>
                <p>
                  Conversely, the modern era of rigid peer review floods global databases with millions of metric-compliant, error-ridden SCI papers that even undergraduate students should instantly recognize as invalid. Peer review has not prevented garbage; it has institutionalized it. If academic publishing returned to being an open platform for rigorous intellectual debate rather than an automated grading machine for career advancement, low-quality fabricated literature would plummet overnight.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Archival Notes</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Absurd Theater of Peer Review and Editorial Patronage</em>, 2026.</li>
                  <li>[2] Critical Reflections on Peer Review Gatekeeping and Scientific Epistemology.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'positive_energy' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Positive Energy Narratives Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Narrative Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Manufactured Myth of Academic Success: Positive Energy Narratives, Institutional Sugarcoating, and the Sanitization of Truth
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: Positive Energy Censorship • Sugarcoating Cargo Cult Science • Institutional PR & Narrative Weathering
                  </p>
                </div>
              </div>

              {/* Video Player */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：正能量主角不赢就过不了审？为啥很难复刻书本的成功与学术圈的“正能量包装”
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef9}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying9(true)}
                    onPause={() => setIsPlaying9(false)}
                    onError={(e) => console.error("Video 9 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441957881786223_754020f6.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In modern academia, just as in censored media where "positive protagonists must always win," systemic failures are systematically sugarcoated into triumphant inspirational stories. When cargo cult science, data fabrication, academic PUA, and stolen research are reframed by official university PR into uplifting narratives of overtime dedication (such as "70% of experiments redone"), the dark reality of institutional corruption is whitewashed into "positive energy." This article explores how mainstream narratives weather and sanitize historical truth into polished institutional myths.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Censorship of Reality: Why Protagonists Must Always Win</h3>
                <p>
                  A pervasive rule governs institutional storytelling: "Positive energy protagonists cannot lose, or the project will not pass censorship." In creative works, memoirs, and academic success stories alike, raw reality is subjected to rigorous narrative grooming. 
                </p>
                <p>
                  When prominent scholars return from abroad claiming self-sacrificial dedication to build domestic science, or when university laboratories churn out high-impact papers amidst grueling overtime, official media broadcasts these narratives as radiant examples of "positive energy." Yet, behind the triumphant press releases often lie toxic advisor-student PUA, data fabrication, and systemic corner-cutting.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. Sugarcoating Cargo Cult Science into National Pride</h3>
                <p>
                  The most grotesque distortion in modern science is how cargo cult science—the mechanical manufacturing of metric-compliant garbage papers—is repeatedly reframed as national technological advancement. 
                </p>
                <p>
                  When independent investigators expose massive data duplication or Excel-generated numbers in top-tier journals, institutional PR departments immediately deploy damage control, transforming potential scandals into stories of passionate graduate students working through Chinese New Year eve. The grueling labor of fixing manipulated figures is romanticized as "heroic resilience," turning negative systemic corruption into positive institutional propaganda.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Fossilization and Weathering of Historical Truth</h3>
                <p>
                  History, as recorded by mainstream media and institutional narratives, resembles a fossilized monument. Before truth is preserved in historical texts, it undergoes weathering, erosion, and deliberate institutional polishing. 
                </p>
                <p>
                  Natural wind and rain erode stone monuments down to minor, unnoticeable scratches; similarly, editorial gatekeepers and PR machines erode uncomfortable facts—such as peer review rejections, data fabrication scandals, and silenced whistleblowers—until only a sanitized, polite, and palatable myth remains. Future generations reading mainstream narratives will believe the fabricated consensus precisely because the polished myth is infinitely easier to market than the messy, dark reality.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: Preserving Unfiltered Truth Against Sugarcoated Myths</h3>
                <p>
                  This is why independent critique archives and unredacted peer review repositories matter. By bypassing institutional PR sugarcoating and preserving raw rejection letters, unedited manuscripts, and AI audit data, we ensure that historical truth is not entirely weathered away by the relentless tide of manufactured "positive energy."
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Archival Notes</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Manufactured Myth of Academic Success: Positive Energy Narratives and Institutional Sugarcoating</em>, 2026.</li>
                  <li>[2] Critical Reflections on Institutional PR and Academic Storytelling (2025–2026).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'leftover_science' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* How Much Real Science Is Left Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & Institutional Omertà Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  How Much Real Science Is Left in Modern Academia? Random Numbers, Excel Formula Fabrication, Institutional Omertà, and Nature's "Isolated Case" Delusion
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topics: Random Data Generation • Institutional Silence • Simine Vazire & Tasuku Honjo Critiques • Cargo Cult Science
                  </p>
                </div>
              </div>

              {/* Video Player */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：现代科学界还剩下多少科学？随机数与Excel公式造假背后的学术沉默与黑暗
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef8}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying8(true)}
                    onPause={() => setIsPlaying8(false)}
                    onError={(e) => console.error("Video 8 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441957787231105_2723e421.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Monograph Premise</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  When random numbers and Excel formulas generate experimental data, blatant scientific fabrication becomes a public joke. Yet, platforms like PubPeer censor these corrections while Nature continues to dismiss systemic fraud as "isolated cases." Most strikingly, insiders remain silent; fraud is almost exclusively exposed by outsiders. When advisers warn young researchers that publishing criticisms has "crossed a line," and when editors reject mathematical corrections claiming that "every research is relatively correct or wrong according to the era," we are forced to ask: Does over 95% of SCI literature consist of garbage, and is the entire modern academic establishment practicing cargo cult science?
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Spectacle of Random-Number and Excel Fabrication</h3>
                <p>
                  We have reached an absurd historical juncture in contemporary science where generating experimental data via Excel spreadsheet formulas or pseudo-random number scripts is no longer hidden—it is practiced with brazen impunity. When these fabrications are exposed, the perpetrators become a laughingstock to anyone with basic quantitative literacy.
                </p>
                <p>
                  Yet, the institutional reaction is not reform, but censorship. Post-publication peer review platforms like PubPeer routinely refuse and hide comments exposing these absurdities, while elite flagships like <em>Nature</em> issue perfunctory corrections claiming that data anomalies are merely "isolated cases" that do not affect overarching conclusions.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Anatomy of Academic Omertà: Why Insiders Stay Silent</h3>
                <p>
                  The most telling pathology of modern academia is the wall of silence maintained by insiders. Massive fraudulent literature rings persist for decades without a single internal colleague speaking out. As noted during major scandals:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "Some scientists wondered how a questionable line of research persisted for so long… experts were just too timid to take a stand." (<em>New York Times</em> on Harvard cardiologist scandal, 2018).
                </blockquote>
                <p>
                  Timidity masquerades as collegiality. When error detectors attempt to publish valid scientific criticisms, they are suppressed. As Simine Vazire documented in <em>Nature</em> (2020), young researchers are explicitly warned by their senior advisers that publishing peer-to-peer criticisms has <em>"crossed a line, and you should never do it again."</em>
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Absurd Pretexts of Editorial Gatekeepers</h3>
                <p>
                  When mathematically rigorous corrections are submitted to journals to overturn flawed theories (such as transmission-line and microwave absorption misconceptions), editorial boards resort to Kafkaesque evasions:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-xs md:text-sm text-slate-300">
                  <li>
                    <em>"While you are demanding that journal papers are wrong, a thorough case study is required... every research is relatively correct or wrong according to the era."</em> (Relativizing blatant falsehood into historical eras).
                  </li>
                  <li>
                    When Nobel laureate Tasuku Honjo stated that 90% of views published in top magazines like CNS are wrong, editorial reviewers dismiss it: <em>"This is more of an exaggeration than a scientific statement... an exaggerated formulation to alert young researchers that they should not blindly follow superstition."</em>
                  </li>
                </ul>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: Living in the Dark Ages of Cargo Cult Science</h3>
                <p>
                  When fraud is uncovered by outsiders while insiders enforce omertà; when random number generators produce high-impact publications; when reviewers protect garbage under the guise of historical relativism—does this not confirm the sobering reality? 
                </p>
                <p>
                  Over 95% of SCI papers are statistical and methodological garbage. The modern academic establishment is not an engine of truth; it is a massive, self-serving enterprise of **cargo cult science**. We are living through the darkest, most bureaucratic era in the history of human scientific inquiry.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Archival Sources</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] New York Times, <em>Harvard calls for retraction of dozens of studies by noted cardiologist</em> (Oct 16, 2018).</li>
                  <li>[2] Simine Vazire, <em>A toast to the error detectors</em>, Nature 577 (2020) 9.</li>
                  <li>[3] Peer review editorial feedback and correspondence archives (2020–2026).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'ai_audit' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* AI Integrity Audits Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Scholarly Monograph & AI Audit Commentary
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Illusion of Isolated Exceptions: When AI Exposes Random Number Generators as Experimental Data in Top Journals and Nature's Defensive Denial
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: December 2026</p>
                  <p className="font-mono text-indigo-400">
                    Topic: Blacklight AI Integrity Screening • Nobel Laureate David Baker Apology • The Dark Reality of Academic Fraud
                  </p>
                </div>
              </div>

              {/* Video Player for AI Audits & Nature's Denial */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：论文实验数据竟是随机生成的？AI揪出500篇论文，诺奖得主公开致歉，Nature却仍称个案
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef7}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying7(true)}
                    onPause={() => setIsPlaying7(false)}
                    onError={(e) => console.error("Video 7 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441957827120585_2784ce97.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Argument & Phenomenon</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  When automated AI screening by scientific integrity company Blacklight scanned over 1 million papers and exposed more than 500 published scientific studies where reported experimental data matched random number generator outputs (such as Python NumPy random seeds), even 2024 Nobel laureate David Baker’s Nature paper faced scrutiny and a public apology. Yet, elite journals like Nature continue their defensive denial, framing systemic pseudo-science and fabricated numbers as mere "isolated individual cases" or inadvertent assembly errors. This article exposes how dark modern academic publishing has become under the reign of metric worship.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. Blacklight’s AI Screen: When Random Numbers Masquerade as Science</h3>
                <p>
                  On December 10, 2026, scientific integrity firm <strong>Blacklight</strong> released the results of an unprecedented AI audit screening over 1 million biomedical and physical science papers. The findings sent shockwaves through the global research community: over 500 published papers contained quantitative experimental data that matched the exact mathematical properties of pseudorandom number generators.
                </p>
                <p>
                  In several instances, electron microscope particle sizing distributions and athlete oxygen consumption data could be precisely reproduced down to 14 decimal places using simple Python script seeds (e.g., `np.random.seed(42)`). When experimental measurements—the bedrock of empirical science—are mathematically proven to be computer-generated noise, we are no longer looking at honest experimental error; we are witnessing industrial-scale fabrication.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Fall of Elites: Nobel Laureate David Baker’s Public Apology</h3>
                <p>
                  The crisis reached the highest echelons of the scientific establishment when 2024 Nobel laureate in Chemistry **David Baker** found his 2026 <em>Nature</em> paper (concerning de novo design of quasimetric two-component protein cages) flagged by AI auditors. Out of roughly 450 data points in the study, electron microscopy measurements were shown to align suspiciously with random number generator models.
                </p>
                <p>
                  Two days later, David Baker issued a public apology acknowledging abnormal data distributions and announcing a comprehensive institutional investigation. While Baker’s willingness to face scrutiny stands in contrast to many unrepentant fraudsters, the fact that a Nobel laureate’s top-tier publication harbors random-number data artifacts underscores how thoroughly systemic the crisis of rigor has become.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. Nature’s Defensive Denial: The Myth of the "Isolated Case"</h3>
                <p>
                  Even more alarming than the prevalence of fabricated data is the institutional reaction of elite publishing cartels. When hundreds of papers are exposed by AI screening, journals like <em>Nature</em> and institutional PR departments immediately retreat behind standard defensive talking points:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "This is an isolated anomaly. Our rigorous peer-review standards remain robust, and data abnormalities do not invalidate the overarching conclusions."
                </blockquote>
                <p>
                  To dismiss hundreds of AI-verified random-number fabrication cases as "isolated exceptions" is intellectually dishonest. When random number generation produces publishable results in top-tier journals, it proves that the peer-review filter is not screening for empirical truth, but for conformity to expected statistical narratives.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: The Darkness of Modern Metric-Driven Academia</h3>
                <p>
                  How dark has the scientific world become? When researchers are incentivized entirely by citation counts, grant totals, and CNS publication tallies, the temptation to bypass tedious, expensive laboratory experiments in favor of algorithmic fabrication becomes overwhelming. 
                </p>
                <p>
                  AI screening has torn away the cosmetic facade of modern scientific publishing. Until elite journals stop shielding systemic corruption under the comforting illusion of "isolated cases," academic publishing will remain a high-tech alchemy factory producing institutional fiction rather than truth.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Investigation Sources</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Blacklight Scientific Integrity Audit, <em>Hundreds of papers report randomly generated numbers as data</em>, Dec 2026.</li>
                  <li>[2] David Baker et al., <em>De novo design of quasimetric two-component protein cages</em>, Nature 655, 251–258 (2026); Author Apology and Investigation Announcement.</li>
                  <li>[3] Yue Liu, <em>The Illusion of Isolated Exceptions: AI Audits and Journalistic Complacency</em>, 2026.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'archive_jmse' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* JMSE Archive & Commentary Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                  Complete Unredacted Transparency Archive (Sister Journals: JMSC & JMSE)
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  Verbatim Peer Review Dispute Archive: Hiding Nothing from Readers
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Ying Liu, Yue Liu, Michael G. B. Drew, Hexing Li
                </p>
                <div className="text-xs text-slate-300 space-y-1.5 max-w-2xl mx-auto leading-relaxed">
                  <p>
                    To ensure absolute fairness and demonstrate complete intellectual honesty, <strong>all submitted correction manuscripts, reviewer reports, editorial decisions, and rejection letters</strong> across both sister journals—<em>Journal of Materials Science (JMSC)</em> and <em>Journal of Materials Science: Materials in Electronics (JMSE)</em>—are provided here in full, unredacted, and verbatim. Nothing is hidden.
                  </p>
                </div>
              </div>

              {/* Archival Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Target Critiqued Paper</span>
                  <h3 className="text-sm font-bold text-white">Sun et al. (JMSE, 2020)</h3>
                  <p className="text-xs text-slate-300">
                    <em>Metal–organic framework-derived C/Co/Co3O4 nanocomposites with excellent microwave absorption properties in low frequencies</em>. Relies on reflection loss ($RL$) misuse and quarter-wavelength assumptions.
                  </p>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Submitted Comment Manuscripts</span>
                  <ul className="text-xs text-slate-300 space-y-1 font-mono">
                    <li>• JMSE-D-20-04562 (2020)</li>
                    <li>• JMSE-D-20-04600 (2020) — Rejected by Deputy Editor Prof. Patrick J. McNally</li>
                    <li>• JMSE-D-21-04067 (2021) — Resubmitted by Ying Liu & Yue Liu</li>
                  </ul>
                </div>
              </div>

              {/* Editorial Correspondence Highlights */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Key Review & Editorial Correspondence Highlights</h2>
                <div className="space-y-3 text-xs md:text-sm text-slate-300">
                  <p>
                    <strong>1. Editor-in-Chief Directive (Prof. S. Kasap, Oct 2020):</strong> Requested the removal of the supplementary material featuring Nobel laureate Tasuku Honjo's critique (stating that 90% of CNS views are incorrect and that first-class work often gets rejected), arguing that Nobel laureate statements on good conduct are "motherhood statements" that do not belong in scientific technical rebuttals.
                  </p>
                  <p>
                    <strong>2. Deputy Editor Decision (Prof. Patrick J. McNally, Dec 17, 2020):</strong> Rejected JMSE-D-20-04600, claiming that reviewers found confusions between material and device, upheld the quarter-wavelength model ($t = n\lambda/4$), and asserted that "the Comments and Reply cannot be published in this JMSE journal because they are not correct."
                  </p>
                  <p>
                    <strong>3. Authors' Response & Cover Letter (2021):</strong> Highlighted that rejecting correct mathematical corrections while continuously publishing problematic papers in the same journal illustrates a systemic reluctance to correct foundational errors. To avoid conflicts of interest, Professor Li and Professor Drew withdrew from subsequent filings, leaving Ying Liu and Yue Liu to champion the corrections.
                  </p>
                </div>
              </div>

              {/* Comprehensive English Commentary */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">English Commentary: Why Peer Review Protects Flawed Dogma</h3>
                <p>
                  The peer-review trajectory of manuscripts JMSE-D-20-04562, JMSE-D-20-04600, and JMSE-D-21-04067 serves as a textbook case study in institutional resistance to error correction. When independent researchers provide rigorous mathematical derivations proving that reflection loss ($RL$) characterizes transmission devices rather than bulk materials, and that quarter-wavelength peaks follow $\lambda/2$ rather than $\lambda/4$ at high impedances, editorial boards frequently retreat behind anonymous reviewers who defend established formulas regardless of physical dimensions.
                </p>
                <p>
                  It is deeply ironic that editorial boards object to citing Nobel laureate Tasuku Honjo’s warnings about the conservatism of peer review and the fallibility of top journals, while simultaneously refusing to engage with the actual equations presented. By shielding citation-inflated papers from critique, journals transform peer review from an instrument of truth into an apparatus for preserving collective error.
                </p>
              </div>

              {/* Rejection Letters & Correspondence Screenshot Evidence Gallery */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">
                  🔐 Airtight Evidence Chain: Complete Rejection Letters & Review Screenshots (JMSE & JMSC)
                </h2>
                <p className="text-xs text-slate-300">
                  Click any screenshot below to zoom in and inspect the original editorial decision letters, reviewer rejections, and correspondence directives:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
                  <div 
                    onClick={() => setSelectedImage("/assets/aistudio/9_ea971663.jpg")}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 cursor-pointer hover:border-rose-500/50 transition space-y-2 group"
                  >
                    <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                      <img src="/assets/aistudio/9_ea971663.jpg" alt="JMSE Decision Letter" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 truncate">JMSE Decision (Dec 2020)</p>
                  </div>

                  <div 
                    onClick={() => setSelectedImage("/assets/aistudio/10_3b26e6e2.jpg")}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 cursor-pointer hover:border-rose-500/50 transition space-y-2 group"
                  >
                    <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                      <img src="/assets/aistudio/10_3b26e6e2.jpg" alt="Editor Directive" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 truncate">Editor Directive (Oct 2020)</p>
                  </div>

                  <div 
                    onClick={() => setSelectedImage("/assets/aistudio/11_c3148c7f.jpg")}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 cursor-pointer hover:border-rose-500/50 transition space-y-2 group"
                  >
                    <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                      <img src="/assets/aistudio/11_c3148c7f.jpg" alt="Scope Rejection & Review" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 truncate">Scope Rejection & Review</p>
                  </div>

                  <div 
                    onClick={() => setSelectedImage("/assets/aistudio/13_490171c0.jpg")}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 cursor-pointer hover:border-rose-500/50 transition space-y-2 group"
                  >
                    <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                      <img src="/assets/aistudio/13_490171c0.jpg" alt="JMSC Rejection Letter" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 truncate">JMSC Rejection (C. Barry Carter)</p>
                  </div>

                  <div 
                    onClick={() => setSelectedImage("/assets/aistudio/14_bab108cd.jpg")}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 cursor-pointer hover:border-rose-500/50 transition space-y-2 group"
                  >
                    <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                      <img src="/assets/aistudio/14_bab108cd.jpg" alt="JMSC Submissions List" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 truncate">JMSC Submissions History</p>
                  </div>
                </div>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Direct Public Online Links to Your Personal Correction Manuscripts & Review Reports</h4>
                <p className="text-xs text-slate-400">
                  Click any document below to open and view your original submitted correction manuscripts and editorial review reports directly in your browser:
                </p>
                <ul className="text-xs space-y-2 font-mono">
                  <li>
                    📄 <a href="/assets/aistudio/JMSC-D-20-08245_43a27dce.pdf" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 underline font-semibold">
                      1. JMSC Correction Manuscript: JMSC-D-20-08245 (Comments to Sun et al., J. Mater. Sci. 2020)
                    </a>
                  </li>
                  <li>
                    📄 <a href="/assets/aistudio/JMSE-D-20-04562_dbafcdf4.pdf" target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 underline font-semibold">
                      2. JMSE Manuscript 1: JMSE-D-20-04562 (Original Submission & Letter to Editor)
                    </a>
                  </li>
                  <li>
                    📄 <a href="/assets/aistudio/JMSE-D-20-04600_02f2ea05.pdf" target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 underline font-semibold">
                      3. JMSE Manuscript 2: JMSE-D-20-04600 (Full Manuscript Draft & Rebuttal)
                    </a>
                  </li>
                  <li>
                    📄 <a href="/assets/aistudio/_JMSE-D-20-04600-COMMENT_REPLY_2020__REVIEW_REPORT_Dec2020_d5c55675.pdf" target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 underline font-semibold">
                      4. JMSE Review Reports & Editorial Decision (Dec 17, 2020, Deputy Editor Prof. Patrick J. McNally)
                    </a>
                  </li>
                  <li>
                    📄 <a href="/assets/aistudio/JMSE-D-21-04067_c88b0d59.pdf" target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 underline font-semibold">
                      5. JMSE Manuscript 3: JMSE-D-21-04067 (Comments Draft & Cover Letter, 2021)
                    </a>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'fabrication' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* The Myth of Harmless Data Fabrication Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Substack Scholarly Monograph & Epistemological Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Myth of Harmless Data Fabrication: Why Top-Tier Journals Routinely Dismiss Fraud as "Copy-Paste Errors" That Never Affect Conclusions
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published on Substack: <a href="https://yueliusd.substack.com/p/the-myth-of-harmless-data-fabrication" target="_blank" rel="noreferrer" className="text-indigo-400 underline">The Myth of Harmless Data Fabrication</a></p>
                  <p className="font-mono text-slate-500">Academic Critique Hub • Preprints & Institutional Accountability</p>
                </div>
              </div>

              {/* Video Player for Fabrication / Corrigenda Analysis */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：顶刊论文数据整理复制错误说得通吗？为什么造假不影响结论？
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef6}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying6(true)}
                    onPause={() => setIsPlaying6(false)}
                    onError={(e) => console.error("Video 6 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441832071766404_38ca3da8.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Core Premise & Phenomenon</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  A bizarre phenomenon plagues modern science: when experimental data fabrication or image manipulation is exposed and verified, the offending researchers and journal editors routinely issue a casual "Author Correction" claiming that an assembly or copy-paste error occurred (e.g., mislabeled loading controls or duplicated Western blot bands), while asserting that the error "does not affect the overall conclusions or logic of the paper." This article dissects the profound logical fallacy and institutional complacency behind this standardized boilerplate defense.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Three Fundamental Questions of Academic Corrigenda</h3>
                <p>
                  When elite journals like <em>Nature</em> publish corrigenda stating that extended data figure panels contained assembly errors or swapped loading controls but that results remain unaltered, three critical questions arise:
                </p>
                <ul className="list-decimal pl-6 space-y-3 text-xs md:text-sm text-slate-300">
                  <li>
                    <strong>The Nature of Discovery:</strong> Being exposed for fabrication by external whistleblowers following public scrutiny vs. proactively discovering an oversight and requesting correction are fundamentally different ethical and epistemic actions. Treating forced disclosures as benign bookkeeping oversights rewards concealment.
                  </li>
                  <li>
                    <strong>The Unproven Claim of Immunity:</strong> Why fabricated or manipulated data supposedly "does not affect the conclusions and logic" is never scientifically explained or formally proven in the corrigendum. Readers are expected to accept on blind faith that corrupted evidence leaves pristine conclusions untouched.
                  </li>
                  <li>
                    <strong>The Avoidance of Logical Auditing:</strong> When investigatory committees are formed following allegations of data fabrication, they *never* audit the actual logic, hypotheses, or theoretical validity of the paper. They merely search for technical evidence of image splicing or require authors to swap in alternative TIFF files. 
                  </li>
                </ul>

                <h3 className="text-xl font-bold text-white pt-4">2. The Parallels in Doctoral Thesis Defenses</h3>
                <p>
                  This superficial oversight is not confined to journal editorial boards; it mirrors the bureaucratic rituals of doctoral thesis defenses. Review committees almost never probe deeply into the candidate's core hypotheses, logical foundations, or theoretical conclusions. Instead, experts nitpick superficial formatting, typographical errors, and citation styles—largely because challenging the candidate's core thesis risks confronting the influential faculty adviser presiding over the defense.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Erosion of Evidentiary Foundation</h3>
                <p>
                  Loading controls (such as GAPDH, actin, or tubulin) and experimental figure panels are not decorative illustrations; they are vital calibrators confirming that sample loading is uniform and that observed biological effects are authentic. Asserting that a conclusion still stands when the supporting evidence has been demonstrated to be defective turns empirical science into pure dogma. It rewards a risk-free gamble: if undetected, fraudulent work secures prestige and grants; if caught, authors simply swap substitute figures without penalty.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. Conclusion: Restoring Rigor Over Audit Culture</h3>
                <p>
                  To restore public trust in peer-reviewed science, journals and regulatory bodies must abandon perfunctory corrigenda. Any instance of verified data manipulation or duplicated figure assembly must trigger mandatory independent re-peer review of the paper's core logic, transparent provenance checks for replacement data, and proportional sanctions for willful distortion rather than shielding fraud under the guise of innocent "copy-paste mistakes."
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Substack Monograph</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Myth of Harmless Data Fabrication</em>, Substack Academic Critique Hub, 2026. <a href="https://yueliusd.substack.com/p/the-myth-of-harmless-data-fabrication" target="_blank" rel="noreferrer" className="text-indigo-400 underline">Read full post</a></li>
                  <li>[2] Nature Editorial Corrigenda on Figure Assembly and Loading Control Errors (2018–2026).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'poverty' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Theoretical Poverty Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  SSRN Scholarly Monograph & Institutional Critique
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  The Theoretical Poverty of Modern Academia: Evidence of Widespread Intellectual Decline in Contemporary Scientific Research
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Published: September 05, 2025</p>
                  <p className="font-mono text-indigo-400">
                    SSRN: <a href="https://ssrn.com/abstract=5463155" target="_blank" rel="noreferrer" className="underline">5463155</a> | DOI: <a href="http://dx.doi.org/10.2139/ssrn.5463155" target="_blank" rel="noreferrer" className="underline">10.2139/ssrn.5463155</a>
                  </p>
                </div>
              </div>

              {/* Video Player for Theoretical Poverty / Pedigree */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 专题视频：学术造假的院士带出杰青，三代学者一脉相承的造假江湖
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef5}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying5(true)}
                    onPause={() => setIsPlaying5(false)}
                    onError={(e) => console.error("Video 5 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441832091137910_97275411.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Abstract & Core Argument</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  Academic misconduct by CAS and CAE academicians breeds and propagates downward to fabricated National Science Fund for Distinguished Young Scholars ('Jieqing'). Only those with extremely low theoretical capability have the genuine motivation to fabricate data—Feynman would never fabricate. Modern scientists mistake experimenting for doing science, completely neglecting the elevation of their theoretical proficiency. When academic authorities rise to power via top-tier journal publications, occupy administrative positions, and dictate research directions, the entire academic system becomes deeply compromised and dark.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. The Pedigree of Academic Misconduct: From Academicians to "Jieqing"</h3>
                <p>
                  As Prof. Rao Yi and independent critics have long noted, the root cause of academic misconduct in contemporary science lies at the very apex of the institutional hierarchy: the CAS and CAE academicians. When academicians themselves are implicated in data fabrication or unpunished paper manipulation, their mentorship inevitably transmits these corrupt practices downward.
                </p>
                <p>
                  An academician engaged in questionable publications mentors graduate students who go on to become National Science Fund for Distinguished Young Scholars ("Jieqing"). These "Jieqing" recipients subsequently mentor associate researchers and PhD students who follow the exact same path. Across three generations—seniors, middle-tier elites, and junior researchers—we witness an unbroken hereditary lineage of academic fabrication, capable of "opening a sect and establishing a school" in the academic underworld.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. Why Feynman Would Never Fabricate: The Physics of Theoretical Poverty</h3>
                <p>
                  Why do researchers fabricate data? In Yue Liu’s analysis, <strong>only those with extremely low theoretical capability have the motivation to fabricate</strong>. 
                </p>
                <p>
                  A genuine physicist or theoretical scholar possesses rigorous logical frameworks, deep mathematical intuition, and absolute confidence in first principles. Richard Feynman would never fabricate data because when your theoretical understanding is profound, empirical results either validate your model or guide you to refine your abstract framework. Fabrication is the weapon of the intellectually destitute—those who lack the theoretical competence to uncover real truths and therefore must manufacture fake empirical triumphs to secure grants and promotions.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. Experimenting Is Not Doing Science</h3>
                <p>
                  Modern scientific culture suffers from an epidemic of anti-intellectual empiricism: scientists mistake operating laboratory instruments and accumulating data points for "doing science." 
                </p>
                <p>
                  They spend countless hours on tedious laboratory synthesis and data curve fitting while completely neglecting the elevation of their theoretical proficiency. Their theoretical level is abysmally poor. When experimental anomalies arise, instead of questioning their fundamental assumptions or deriving theoretical corrections, they resort to selective data curation, massaging numbers, or outright fabrication to fit consensus dogmas.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. The Dark Reality of Academic Authorities</h3>
                <p>
                  Many contemporary academic authorities owe their positions entirely to cumulative citation rings and top-tier journal (CNS) publication metrics rather than genuine theoretical breakthroughs. Once installed in leadership positions across universities and research institutes, they control funding allocation, dictate review panels, and suppress critical dissent. 
                </p>
                <p>
                  When institutional investigations into high-profile paper fabrication routinely issue superficial exonerations ("no fabrication found"), it exposes the profound insular protectionism of the academic elite. Only by confronting this theoretical poverty and breaking the hereditary chains of academic misconduct can genuine scientific progress be restored.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & SSRN Publication</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu, <em>The Theoretical Poverty of Modern Academia: Evidence of Widespread Intellectual Decline in Contemporary Scientific Research</em>, SSRN Electronic Journal, Sept 05, 2025. DOI: <a href="http://dx.doi.org/10.2139/ssrn.5463155" target="_blank" rel="noreferrer" className="text-indigo-400 underline">10.2139/ssrn.5463155</a>.</li>
                  <li>[2] Critical Reflections on Institutional Governance and Academic Misconduct Pedigree (2025-2026).</li>
                </ul>
              </div>
            </article>
          </div>
        )}

        {activeTab === 'alchemy' && (
          <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
            {/* Science vs. Alchemy Essay */}
            <article className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl space-y-8">
              <div className="border-b border-slate-800 pb-8 space-y-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Epistemological Monograph & University Capitalism
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  Why Experimentation Belongs to Alchemy: Yue Liu’s Epistemological Demarcation of Science
                </h1>
                <p className="text-base font-medium text-rose-300">
                  Yue Liu (刘跃)
                </p>
                <p className="text-xs text-slate-400">
                  On the Primacy of Theory, Metaphysical Idealism, and the Corporate Transformation of Modern Universities
                </p>
              </div>

              {/* Video Player for University Corporate Transformation */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> 视频反思：当大学沦为公司化 KPI 机器与炼金术工厂
                  </span>
                  <span>Local Media Asset</span>
                </div>
                <div className="relative bg-black flex items-center justify-center aspect-video rounded-lg overflow-hidden">
                  <video
                    ref={videoRef4}
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying4(true)}
                    onPause={() => setIsPlaying4(false)}
                    onError={(e) => console.error("Video 4 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441748129659855_d58641f6.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Abstract */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
                <h2 className="text-sm font-bold tracking-wider text-rose-400 uppercase">Abstract</h2>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  In Yue Liu’s epistemological framework, defining experimentation as a form of alchemy and excluding it from the strict definition of science is not a debate over whether experiment or theory is more crucial. The materialist natural world existed long before science was born, and excluding experiment from science does not deny the historical significance of accumulating phenomena and data in alchemy. Science was born not because of experiments, but because of thought, logic, and mature theoretical structures. The triumph of science is the triumph of idealistic metaphysics. Modern academia’s obsession with empirical accumulation over conceptual rigor threatens to drag science back into the dark ages of alchemy.
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
                <h3 className="text-xl font-bold text-white pt-4">1. Science is Theory, Not Experiment</h3>
                <p>
                  A common misunderstanding in modern scientific methodology is that empirical experimentation is the sole defining characteristic of science. However, in Yue Liu’s epistemological demarcation, <strong>science is theory, and science is not experiment</strong>. This classification is a matter of disciplinary taxonomy rather than a ranking of importance. 
                </p>
                <p>
                  Experiments and observational data have existed since antiquity. The materialist natural world operated perfectly well long before modern science emerged. Alchemists accumulated vast quantities of chemical phenomena, metallurgical data, and empirical observations over centuries, yet alchemy remained fundamentally pre-scientific because it lacked mature deductive theory and rigorous logical architecture.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">2. The Triumph of Idealistic Metaphysics</h3>
                <p>
                  The birth of genuine science did not originate from empirical accumulation; it arose from thought, logic, and abstract theory. The triumph of science is, at its philosophical core, <strong>the triumph of idealistic metaphysics</strong>—the power of pure human reason to model, deduce, and understand reality through mathematical and logical systems. 
                </p>
                <p>
                  Science places primary emphasis on thought rather than the endless accumulation of experimental phenomena. When modern academia demands that every new idea must be justified by exhaustive empirical data, and that overturning a flawed mainstream theory requires matching the cumulative volume of consensus-backed experimental papers, it completely denies the intellectual, conceptual, and logical essence of science.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">3. The Danger of "Theory Can Be Wrong, Experiments Cannot Be Wrong"</h3>
                <p>
                  A dangerous dogma in contemporary research laboratories is the uncritical elevation of empirical output: treating empirical data as infallible while reducing theory to an optional, redundant appendage ("drawing legs on a snake"). 
                </p>
                <p>
                  When researchers assume that experiments are immune to error while theories are endlessly malleable, they invert the scientific hierarchy. Without rigorous theoretical guidance, empirical data is merely a disorganized collection of artifacts—alchemy repackaged in high-tech jargon.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">4. The Corporate Transformation of Universities: KPIs, Alchemy, and the Death of Thought</h3>
                <p>
                  This degradation of science into alchemy is deeply intertwined with the corporate transformation of modern universities, as reflected in contemporary critiques. Today, when you walk into a modern university, you rarely hear words like scholarship, contemplation, or philosophical exploration. Instead, the lexicon is dominated by KPIs, performance rankings, audit metrics, efficiency ratios, and conversion rates.
                </p>
                <p>
                  As scholar Gu Yingjian sharply observed:
                </p>
                <blockquote className="border-l-4 border-rose-500 pl-4 py-2 italic text-slate-400 my-4 bg-slate-950/50 rounded-r-lg">
                  "Students increasingly resemble customers; teachers increasingly resemble employees; deans increasingly resemble corporate executives; university presidents increasingly resemble CEOs; and universities increasingly resemble companies that must grow year on year."
                </blockquote>
                <p>
                  A breakthrough that once took decades of deep contemplation, twenty years to write into a book, and a lifetime to await recognition is now squeezed into quarterly performance reports. Universities have established a perverted corporate feedback loop: rankings drive funding, funding drives student recruitment, student recruitment drives tuition, and publications/patents feed the funding cycle. 
                </p>
                <p>
                  When metrics become targets, they cease to be good metrics. Academic scholarship has been co-opted to serve statistics rather than truth. Under this asymmetric corporate governance—where institutions enjoy all the financial dividends while individual scholars bear all the career and ethical risks—genuine intellectual inquiry is suffocated.
                </p>

                <h3 className="text-xl font-bold text-white pt-4">5. Conclusion: Restoring the Primacy of Thought</h3>
                <p>
                  To rescue science from the clutches of institutional alchemy, we must restore the supremacy of logical thought and theoretical rigor. Science is not a factory producing high volumes of empirical data; it is a supreme intellectual endeavor driven by reason, critique, and metaphysical clarity. Only by stripping away the corporate KPI treadmill can true academic freedom and scientific progress be revived.
                </p>
              </div>

              {/* References */}
              <div className="border-t border-slate-800 pt-6 space-y-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">References & Monograph Sources</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>[1] Yue Liu (刘跃), <em>On the Epistemological Demarcation of Science and Alchemy: Theory vs. Empirical Accumulation</em>, 2025.</li>
                  <li>[2] Critical Reflections on Higher Education Governance and University Corporate Standardization (Gu Yingjian et al., 2025).</li>
                  <li>[3] Preprints.org & viXra Archives on Institutional Epistemology and Academic Reform.</li>
                </ul>
              </div>
            </article>
          </div>
        )}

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
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying3(true)}
                    onPause={() => setIsPlaying3(false)}
                    onError={(e) => console.error("Video 3 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441748073456892_5f4360c4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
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
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying2(true)}
                    onPause={() => setIsPlaying2(false)}
                    onError={(e) => console.error("Video 2 playback error:", e)}
                  >
                    <source src="/assets/aistudio/13441693095823422_6eeee9d3.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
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
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlaying1(true)}
                    onPause={() => setIsPlaying1(false)}
                    onError={(e) => console.error("Video 1 playback error:", e)}
                  >
                    <source src="/assets/aistudio/9d83313b457e02662f39dedbb2195d4c_ffeef8ab.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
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
