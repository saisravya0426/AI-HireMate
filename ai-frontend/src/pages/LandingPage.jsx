import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Brain,
  Code2,
  Users,
  MessageSquare,
  ShieldAlert,
  TrendingUp,
  Building2,
  Cpu,
  Award,
  Zap
} from 'lucide-react';

export default function LandingPage() {
  const { isAuthenticated, demoLogin } = useAuth();
  const navigate = useNavigate();

  const handleQuickDemo = async () => {
    try {
      await demoLogin('student');
      navigate('/dashboard');
    } catch {
      navigate('/login');
    }
  };

  const rounds = [
    {
      number: '01',
      title: 'Online Assessment (OA)',
      description: 'Timed quantitative aptitude, logical reasoning, and computer science fundamentals with an authentic question palette and section timer.',
      icon: Zap,
      tags: ['Quant', 'Logic', 'CS Fundamentals']
    },
    {
      number: '02',
      title: 'Algorithmic Coding Round',
      description: 'Solve real algorithmic challenges in a built-in code editor with multi-language test runners and time/space complexity analysis.',
      icon: Code2,
      tags: ['Python', 'C++', 'Java', 'Complexity O(N)']
    },
    {
      number: '03',
      title: 'Group Discussion (GD)',
      description: 'Participate in structured debates with AI peers on modern engineering dilemmas with speech-to-text and argumentation evaluation.',
      icon: Users,
      tags: ['AI Peers', 'Speech-to-Text', 'Reasoning']
    },
    {
      number: '04',
      title: 'Adaptive Technical Interview',
      description: 'AI interviewer tests data structures, systems, and database internals, dynamically adapting follow-up questions to your answers.',
      icon: Cpu,
      tags: ['DSA', 'DBMS', 'OS', 'Adaptive Probing']
    },
    {
      number: '05',
      title: 'HR & Behavioral Interview',
      description: 'Behavioral and situational scenarios evaluated strictly against the industry-standard STAR competency framework.',
      icon: MessageSquare,
      tags: ['STAR Framework', 'Situation', 'Action', 'Result']
    },
    {
      number: '06',
      title: 'Final AI Analysis & Roadmap',
      description: 'Holistic readiness score, 6-dimensional radar chart, granular skill-gap identification, and a personalized 14-day remediation plan.',
      icon: TrendingUp,
      tags: ['Radar Chart', 'Readiness Score', 'PDF Report']
    }
  ];

  const companies = [
    { name: 'Amazon', role: 'Software Development Engineer (SDE-I)', difficulty: 'High Difficulty', tags: ['AWS', 'DSA', 'Leadership Principles'], logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Google', role: 'Software Engineer (University Grad)', difficulty: 'High Difficulty', tags: ['Algorithms', 'Googleyness', 'Graph Theory'], logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Microsoft', role: 'Software Engineer', difficulty: 'Challenging', tags: ['Azure', 'System Design', 'Growth Mindset'], logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'TCS', role: 'Software Developer (Ninja / Digital / Prime)', difficulty: 'Moderate', tags: ['TCS NQT', 'Aptitude', 'Core CS'], logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg' },
    { name: 'Infosys', role: 'Specialist Programmer / Systems Engineer', difficulty: 'Moderate', tags: ['InfyTQ', 'Pseudocode', 'Digital Services'], logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
    { name: 'Accenture', role: 'Associate Software Engineer (ASE / Adv ASE)', difficulty: 'Moderate', tags: ['Cognitive OA', 'Agile', 'Consulting'], logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent pointer-events-none blur-3xl -z-10" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          Intelligent Recruitment Preparation Platform
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
          Your Personal <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-indigo-200 bg-clip-text text-transparent">AI Interview Coach</span>.
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Experience realistic company-specific hiring simulations, improve your technical and communication skills with intelligent feedback, and discover how ready you are for your dream job.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            Start Your Mock Interview
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={handleQuickDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-200 border border-[#1F293D] font-semibold text-sm transition-all hover:border-slate-500"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            1-Click Candidate Demo
          </button>
        </div>

        {/* Value Proposition Pills */}
        <div className="mt-14 pt-8 border-t border-[#1F293D]/60 max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
            Company-Specific Multi-Round Funnels
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
            Live Voice & Adaptive Probing
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
            PostgreSQL & ML Placement Calibration
          </span>
        </div>
      </section>

      {/* Complete 6-Stage Recruitment Journey */}
      <section className="py-20 bg-[#080C15] border-y border-[#1F293D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              The Complete Hiring Journey
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Simulate Every Stage of the Recruitment Funnel
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Unlike disjointed aptitude sites, AI HireMate walks you through the exact end-to-end recruitment process used by top technology employers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rounds.map((round) => {
              const Icon = round.icon;
              return (
                <div
                  key={round.number}
                  className="relative p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] hover:border-indigo-500/40 transition-all hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-700 font-mono group-hover:text-indigo-400/50 transition-colors">
                      {round.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">{round.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{round.description}</p>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#1F293D]/60">
                    {round.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#151D2F] text-[10px] font-medium text-slate-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Companies Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              Targeted Preparation
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Supported Company Recruitment Patterns
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Calibrated recruitment rounds modeled on public interview archives and placement drives.
            </p>
          </div>
          <Link
            to="/companies"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            View All Companies & Cutoffs
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((c) => (
            <div
              key={c.name}
              className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between hover:border-slate-600 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-8 flex items-center">
                    <span className="text-lg font-bold text-white">{c.name}</span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    c.difficulty === 'High Difficulty'
                      ? 'bg-red-500/10 text-red-300 border border-red-500/20'
                      : c.difficulty === 'Challenging'
                      ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  }`}>
                    {c.difficulty}
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-300 mb-3">{c.role}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {c.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded bg-[#151D2F] text-[10px] text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/companies`}
                className="w-full text-center py-2 px-3 rounded-lg bg-[#151D2F] hover:bg-indigo-600 text-xs font-medium text-slate-200 hover:text-white transition-colors"
              >
                View 5-Round Simulation
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Problem vs Solution Comparison */}
      <section className="py-20 bg-[#080C15] border-t border-[#1F293D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* The Problem */}
            <div className="p-8 rounded-3xl bg-[#0F1422] border border-red-500/20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-xs font-semibold mb-6">
                <ShieldAlert className="w-3.5 h-3.5" />
                The Placement Problem
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                Why Traditional Campus Preparation Fails
              </h3>
              <ul className="space-y-3.5 text-xs text-slate-400">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold shrink-0">✕</span>
                  <span>Students practice random MCQs without understanding specific company sectional cutoffs and time budgets.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold shrink-0">✕</span>
                  <span>Zero realistic mock interview practice with live follow-up questions when a concept is half-answered.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold shrink-0">✕</span>
                  <span>No breakdown of behavioral questions, leading to vague answers that fail HR leadership evaluations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold shrink-0">✕</span>
                  <span>Candidates cannot identify if their weakness is time management, DSA optimization, or verbal articulation.</span>
                </li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="p-8 rounded-3xl bg-[#0F1422] border border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-6">
                <Award className="w-3.5 h-3.5" />
                The AI HireMate Solution
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                Structured, Intelligent, Company-Aligned Simulation
              </h3>
              <ul className="space-y-3.5 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Authentic 5-round recruitment pipelines mirroring real campus placement patterns (TCS, Amazon, Google, etc.).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Interactive Group Discussions with AI peers and speech-to-text argumentation analysis.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>STAR methodology parsing for HR interviews with component-by-component scoring and suggestions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Multi-dimensional Placement Readiness score with personalized 14-day study milestones.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 max-w-5xl mx-auto px-4 text-center">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-b from-[#141B2D] to-[#0D121F] border border-indigo-500/30 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Ace Your Next Placement Drive?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Select your dream company, attempt authentic hiring rounds, and get your AI readiness evaluation today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              Start Free Preparation
            </Link>
            <Link
              to="/companies"
              className="px-6 py-3.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 text-sm font-semibold border border-[#1F293D]"
            >
              Browse All Companies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
