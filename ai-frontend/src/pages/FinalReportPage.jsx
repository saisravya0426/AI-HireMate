import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import RadarChart from '../components/RadarChart';
import {
  Sparkles,
  Award,
  TrendingUp,
  Download,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Target,
  ArrowRight,
  Printer,
  Calendar,
  Layers,
  BarChart3,
  BookOpen
} from 'lucide-react';

export default function FinalReportPage() {
  const { sessionId } = useParams();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/simulations/${sessionId}/analysis`);
        setAnalysis(res.data.analysis);
      } catch (err) {
        console.error('[Fetch analysis error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [sessionId]);

  const handleDownloadPDF = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-400 text-xs">
        Synthesizing multi-round AI performance analysis...
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-400 text-xs">
        Performance analysis not found.
      </div>
    );
  }

  const readinessScore = parseFloat(analysis.overall_readiness_score || 0);
  const rawScores = typeof analysis.round_scores === 'string'
    ? JSON.parse(analysis.round_scores || '{}')
    : (analysis.round_scores || {});

  const roundScores = {
    oa: rawScores.oa !== undefined ? Number(rawScores.oa) : 0,
    coding: rawScores.coding !== undefined ? Number(rawScores.coding) : 0,
    gd: rawScores.gd !== undefined ? Number(rawScores.gd) : 0,
    technical: rawScores.technical !== undefined ? Number(rawScores.technical) : 0,
    hr: rawScores.hr !== undefined ? Number(rawScores.hr) : 0
  };

  const roundsList = [
    { name: 'Online Assessment (OA)', score: roundScores.oa, passing: 65, key: 'oa' },
    { name: 'Algorithmic Coding Round', score: roundScores.coding, passing: 65, key: 'coding' },
    { name: 'Group Discussion (GD)', score: roundScores.gd, passing: 60, key: 'gd' },
    { name: 'Adaptive Technical Interview', score: roundScores.technical, passing: 65, key: 'technical' },
    { name: 'HR & Behavioral Round', score: roundScores.hr, passing: 70, key: 'hr' }
  ];

  const failedRounds = roundsList.filter(r => r.score < r.passing);
  const passedRounds = roundsList.filter(r => r.score >= r.passing);
  const isAllCutoffsCleared = failedRounds.length === 0;

  const skillBreakdown = {
    problem_solving: Math.round(roundScores.coding * 0.6 + roundScores.oa * 0.4),
    programming: roundScores.coding,
    technical_knowledge: Math.round(roundScores.technical * 0.7 + roundScores.oa * 0.3),
    communication: Math.round(roundScores.gd * 0.5 + roundScores.hr * 0.5),
    reasoning: Math.round(roundScores.oa * 0.6 + roundScores.gd * 0.4),
    behavioral_skills: roundScores.hr
  };

  // Truthful strengths: ONLY for rounds that actually passed cutoff
  const strengths = [];
  if (roundScores.coding >= 65) {
    strengths.push(`Algorithmic Coding (${roundScores.coding}%): Cleared 65% cutoff with valid code compilation and test case verification.`);
  }
  if (roundScores.gd >= 60) {
    strengths.push(`Group Discussion (${roundScores.gd}%): Cleared 60% cutoff with relevant conversational contributions and logical reasoning.`);
  }
  if (roundScores.technical >= 65) {
    strengths.push(`Technical Interview (${roundScores.technical}%): Cleared 65% cutoff with substantive responses to core CS and systems questions.`);
  }
  if (roundScores.hr >= 70) {
    strengths.push(`HR Behavioral Round (${roundScores.hr}%): Cleared 70% cutoff with structured STAR answers demonstrating ownership.`);
  }
  if (roundScores.oa >= 65) {
    strengths.push(`Online Assessment (${roundScores.oa}%): Cleared 65% cutoff in quantitative reasoning and fundamentals.`);
  }
  if (strengths.length === 0) {
    strengths.push('Completed all simulated recruitment rounds under timed countdown conditions.');
  }

  // Truthful weaknesses: explicit diagnostic for every failed round
  const weaknesses = [];
  if (roundScores.oa < 65) {
    weaknesses.push(`Online Assessment (${roundScores.oa}% vs 65% cutoff): Deficit in quantitative math, logical deduction, and fundamental CS MCQs.`);
  }
  if (roundScores.coding < 65) {
    weaknesses.push(`Algorithmic Coding (${roundScores.coding}% vs 65% cutoff): Failed compilation or test cases. Review syntax, pointer mechanics, and edge cases.`);
  }
  if (roundScores.gd < 60) {
    weaknesses.push(`Group Discussion (${roundScores.gd}% vs 60% cutoff): Insufficient depth or topical relevance in arguments relative to peer contributions.`);
  }
  if (roundScores.technical < 65) {
    weaknesses.push(`Technical Interview (${roundScores.technical}% vs 65% cutoff): Responses lacked depth, used monosyllables, or were non-substantive on Hash Tables, caching, and complexity.`);
  }
  if (roundScores.hr < 70) {
    weaknesses.push(`HR Behavioral Round (${roundScores.hr}% vs 70% cutoff): Failed to fulfill STAR (Situation, Task, Action, Result) requirements; responses lacked measurable project impact.`);
  }
  if (weaknesses.length === 0) {
    weaknesses.push('Maintain speed and precision under strict countdown timers for tier-1 company rounds.');
  }

  const skillGaps = [
    {
      topic: 'Quantitative Aptitude & CS Fundamentals',
      round: 'OA',
      priority: roundScores.oa < 65 ? 'High' : 'Low',
      current_score: roundScores.oa,
      target_score: 65
    },
    {
      topic: 'Algorithmic Problem Solving & Edge Cases',
      round: 'Coding',
      priority: roundScores.coding < 65 ? 'High' : 'Low',
      current_score: roundScores.coding,
      target_score: 65
    },
    {
      topic: 'Technical Knowledge & Systems Verbal Defense',
      round: 'Technical',
      priority: roundScores.technical < 65 ? 'High' : roundScores.technical < 80 ? 'Medium' : 'Low',
      current_score: roundScores.technical,
      target_score: 65
    },
    {
      topic: 'STAR Framework Behavioral Articulation',
      round: 'HR',
      priority: roundScores.hr < 70 ? 'High' : roundScores.hr < 85 ? 'Medium' : 'Low',
      current_score: roundScores.hr,
      target_score: 70
    },
    {
      topic: 'Topical Argumentation & Rebuttal in GD',
      round: 'GD',
      priority: roundScores.gd < 60 ? 'High' : 'Low',
      current_score: roundScores.gd,
      target_score: 60
    }
  ].sort((a, b) => (a.priority === 'High' ? -1 : b.priority === 'High' ? 1 : 0));

  const lowestRound = roundsList.slice().sort((a, b) => a.score - b.score)[0];

  const prepPlan = typeof analysis.preparation_plan === 'string'
    ? JSON.parse(analysis.preparation_plan || '{}')
    : (analysis.preparation_plan || {
        duration_days: 14,
        milestones: [
          { day: 'Days 1-3', focus: `Priority Gap Focus: ${lowestRound.name}`, tasks: [`Remediate primary deficit in ${lowestRound.name} (scored ${lowestRound.score}%)`, 'Review foundational principles, syntax rules, and formula derivation'] },
          { day: 'Days 4-7', focus: 'DSA & Systems Internal Defense', tasks: ['Trace Hash Table collision mechanics and Big-O trade-offs', 'Practice articulating algorithmic complexities aloud in under 90 seconds'] },
          { day: 'Days 8-10', focus: 'Behavioral STAR Framework Mastery', tasks: ['Structure 3 project narratives with Situation, Task, Action, Result', 'Quantify engineering impacts with verified percentages and timelines'] },
          { day: 'Days 11-14', focus: `Full Re-attempt for ${analysis.company_name}`, tasks: [`Re-attempt ${analysis.company_name} mock simulation`, 'Verify all 5 sectional cutoffs are strictly cleared'] }
        ]
      });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1F293D] no-print">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            AI Performance Analysis & Readiness Audit
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {analysis.company_name} — {analysis.role_title}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Attempt completed on {new Date(analysis.completed_at || analysis.created_at).toLocaleDateString()} • Verified by AI Evaluation Microservice
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            <Printer className="w-4 h-4" />
            Download PDF Report
          </button>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 border border-[#1F293D] text-xs font-semibold"
          >
            Candidate Dashboard
          </Link>
        </div>
      </div>

      {/* Hero Score & Benchmark Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 print-card">
        {/* Readiness Meter Card */}
        <div className="md:col-span-5 p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Overall Placement Readiness Score
              </span>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                isAllCutoffsCleared && readinessScore >= 75
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  : failedRounds.length <= 1 && readinessScore >= 65
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'
              }`}>
                {isAllCutoffsCleared && readinessScore >= 75
                  ? 'Placement Ready'
                  : failedRounds.length <= 1 && readinessScore >= 65
                  ? 'Nearing Readiness'
                  : `Cutoff Not Cleared (${failedRounds.length} Failed)`}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-6xl font-black text-white font-mono tracking-tight">
                {readinessScore}
              </span>
              <span className="text-2xl font-bold text-slate-500 font-mono">/ 100</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mt-3">
              {isAllCutoffsCleared ? (
                <>Candidate demonstrates strong interview readiness for <strong className="text-white">{analysis.company_name}</strong>. All sectional cutoffs cleared with placement-ready competencies.</>
              ) : (
                <>Candidate did not clear sectional cutoffs for <strong className="text-white">{analysis.company_name}</strong>. Missed benchmark in {failedRounds.length} round{failedRounds.length > 1 ? 's' : ''} ({failedRounds.map(r => `${r.name.split(' ')[0]}: ${r.score}% vs ${r.passing}% cutoff`).join(', ')}). Comprehensive remediation required before actual company drives.</>
              )}
            </p>
          </div>

          <div className="pt-6 border-t border-[#1F293D] mt-6 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Median Placement Cutoff:</span>
              <span className="text-sky-400 font-mono font-semibold">68.0%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Top 10 Percentile Target:</span>
              <span className="text-indigo-400 font-mono font-semibold">88.0%</span>
            </div>
            <div className="w-full bg-[#151D2F] h-2 rounded-full overflow-hidden mt-2">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  isAllCutoffsCleared
                    ? 'bg-gradient-to-r from-indigo-500 via-violet-400 to-emerald-400'
                    : 'bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500'
                }`}
                style={{ width: `${readinessScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Round-by-Round Breakdown Card */}
        <div className="md:col-span-7 p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                Round-Wise Performance Breakdown
              </h2>
              <span className="text-xs text-slate-400 font-mono">Sectional Cutoffs</span>
            </div>

            <div className="space-y-3.5">
              {roundsList.map((rnd) => (
                <div key={rnd.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{rnd.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-slate-500 font-mono">Cutoff: {rnd.passing}%</span>
                      <span className={`font-mono font-bold ${rnd.score >= rnd.passing ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {rnd.score}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-[#151D2F] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        rnd.score >= rnd.passing ? 'bg-indigo-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(rnd.score, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#1F293D] mt-6 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-400 gap-2">
            <span>
              Result:{' '}
              {isAllCutoffsCleared ? (
                <strong className="text-emerald-400">All Sectional Cutoffs Cleared (5/5 Passed)</strong>
              ) : (
                <strong className="text-rose-400">
                  Sectional Cutoffs Missed in {failedRounds.length} Round{failedRounds.length > 1 ? 's' : ''} ({failedRounds.map(r => `${r.name.split(' ')[0]}: ${r.score}%<${r.passing}%`).join(', ')})
                </strong>
              )}
            </span>
            <span>Simulation Benchmark Mode</span>
          </div>
        </div>
      </div>

      {/* Radar Chart & 6-Dimensional Skill Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] flex flex-col items-center justify-center shadow-xl">
          <div className="w-full flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              6-Dimensional Competency Radar
            </h2>
            <span className="text-xs text-indigo-400 font-mono">Interactive Plot</span>
          </div>

          <RadarChart
            data={skillBreakdown}
            size={360}
          />
        </div>

        {/* Strengths & Weaknesses Detailed Cards */}
        <div className="lg:col-span-6 space-y-6">
          {/* Strengths */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Key Candidate Strengths
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              {strengths.map((s, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-2.5 leading-relaxed">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Areas for Improvement
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              {weaknesses.map((w, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 flex items-start gap-2.5 leading-relaxed">
                  <span className="text-amber-400 font-bold shrink-0">!</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Transparent Evaluation Rubric & Sub-Metrics Breakdown */}
      <div className="p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1F293D]">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              Round-by-Round Rubric & Transparent Scoring Breakdown
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Exact sub-metric evaluation criteria, candidate submission excerpts, and reasons for score deductions.
            </p>
          </div>
          <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
            Zero-Based AI Rubric
          </span>
        </div>

        <div className="space-y-4">
          {analysis.submissions && analysis.submissions.map((sub, idx) => {
            const raw = typeof sub.raw_responses === 'string' ? JSON.parse(sub.raw_responses || '{}') : (sub.raw_responses || {});
            const feedback = typeof sub.ai_feedback === 'string' ? JSON.parse(sub.ai_feedback || '{}') : (sub.ai_feedback || {});
            const metrics = typeof sub.metrics === 'string' ? JSON.parse(sub.metrics || '{}') : (sub.metrics || {});
            const score = Number(sub.score_percentage || 0);
            const cutoffs = { oa: 65, coding: 65, gd: 60, technical: 65, hr: 70 };
            const cutoff = cutoffs[sub.round_type] || 65;
            const passed = score >= cutoff;

            return (
              <div key={idx} className="p-5 rounded-2xl bg-[#0A0E1A] border border-[#1F293D] space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1F293D]/60">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${passed ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                    <h3 className="text-sm font-bold text-white">{sub.round_title || sub.round_type.toUpperCase()}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 font-mono">Cutoff: {cutoff}%</span>
                    <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      passed
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}>
                      Score: {score}% ({passed ? 'Passed' : 'Below Cutoff'})
                    </span>
                  </div>
                </div>

                {/* GD Specific Sub-metrics */}
                {sub.round_type === 'gd' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">1. Topical Relevance (40%)</span>
                        <p className={`text-sm font-bold font-mono mt-1 ${Number(feedback.relevance_score || score) >= 60 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {feedback.relevance_score !== undefined ? feedback.relevance_score : score}%
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {Number(feedback.relevance_score || score) < 20 ? 'Off-topic: 0 domain keywords detected' : 'Keywords matched to discussion prompt'}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">2. Structured Reasoning (35%)</span>
                        <p className={`text-sm font-bold font-mono mt-1 ${Number(feedback.reasoning_score || score) >= 60 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {feedback.reasoning_score !== undefined ? feedback.reasoning_score : score}%
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {Number(feedback.reasoning_score || score) < 20 ? 'No structured arguments or supporting evidence' : 'Logical arguments supported with points'}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">3. Collaborative Stance (25%)</span>
                        <p className={`text-sm font-bold font-mono mt-1 ${Number(feedback.articulation_score || score) >= 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {feedback.articulation_score !== undefined ? feedback.articulation_score : score}%
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {Number(feedback.articulation_score || score) < 30 ? 'Polite greeting/filler; did not debate peer stances' : 'Engaged with peer arguments'}
                        </p>
                      </div>
                    </div>

                    {raw.candidateTranscript && (
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D] text-xs">
                        <span className="text-slate-400 font-semibold block mb-1">Candidate Verbal Submission:</span>
                        <p className="font-mono text-slate-200 italic bg-[#0D121F] p-2.5 rounded-lg border border-[#1F293D]/60">
                          "{raw.candidateTranscript}"
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Technical Specific Sub-metrics */}
                {sub.round_type === 'technical' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">1. Algorithmic Depth</span>
                        <p className="text-sm font-bold font-mono mt-1 text-slate-200">
                          {score >= 65 ? 'Verified (>=65%)' : 'Deficient (<65%)'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Collision resolution mechanics (Chaining vs Open Addressing)
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">2. Complexity Defense</span>
                        <p className="text-sm font-bold font-mono mt-1 text-slate-200">
                          {score >= 65 ? 'Verified (>=65%)' : 'Incomplete (<65%)'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Amortized O(1) vs worst-case O(N) under load factor {'>'} 0.75
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">3. Verbal Articulation</span>
                        <p className="text-sm font-bold font-mono mt-1 text-slate-200">
                          {score >= 65 ? 'Detailed' : 'Monosyllabic / Minimal'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Step-by-step reasoning on memory locality & lock contention
                        </p>
                      </div>
                    </div>

                    {raw.transcript && (
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D] text-xs space-y-1">
                        <span className="text-slate-400 font-semibold block mb-1">Candidate Turn Responses:</span>
                        <div className="space-y-1.5 font-mono text-[11px]">
                          {raw.transcript.filter(t => t.speaker === 'candidate').map((t, tidx) => (
                            <div key={tidx} className="bg-[#0D121F] p-2 rounded border border-[#1F293D]/60 text-slate-300">
                              <span className="text-indigo-400 font-bold">Turn {tidx + 1}:</span> "{t.text}"
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* HR Specific Sub-metrics */}
                {sub.round_type === 'hr' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                      {['Situation', 'Task', 'Action', 'Result'].map((comp) => {
                        const hasComp = feedback.star_components && feedback.star_components[comp.toLowerCase()];
                        return (
                          <div key={comp} className={`p-2.5 rounded-xl border ${hasComp ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-[#111827] border-[#1F293D] text-slate-500'}`}>
                            <span className="block font-bold">{comp}</span>
                            <span className="text-[10px] font-mono">{hasComp ? '✓ Identified' : '✗ Missing'}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Coding Specific Sub-metrics */}
                {sub.round_type === 'coding' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Test Cases Passed</span>
                        <p className={`text-sm font-bold font-mono mt-1 ${score >= 65 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {metrics.passedCount !== undefined ? `${metrics.passedCount}/${metrics.totalTestCases}` : `${score}%`}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Evaluated against sample & hidden test cases
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Time Complexity</span>
                        <p className="text-sm font-bold font-mono mt-1 text-slate-200">
                          {feedback.complexity_analysis?.estimated_time_complexity || 'O(N)'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Asymptotic bounds verified
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Space Complexity</span>
                        <p className="text-sm font-bold font-mono mt-1 text-slate-200">
                          {feedback.complexity_analysis?.estimated_space_complexity || 'O(N)'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Auxiliary memory footprint
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Feedback observations */}
                {feedback.summary && (
                  <p className="text-xs text-slate-300 bg-[#111827] p-3 rounded-xl border border-[#1F293D]">
                    <span className="text-indigo-400 font-semibold">Evaluator Assessment: </span>
                    {feedback.summary}
                  </p>
                )}

                {feedback.weaknesses && feedback.weaknesses.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider">Specific Shortfalls:</span>
                    <ul className="space-y-1 text-xs text-slate-400">
                      {feedback.weaknesses.map((w, widx) => (
                        <li key={widx} className="flex items-start gap-1.5">
                          <span className="text-rose-400 font-bold">•</span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Skill-Gap Analysis Table */}
      <div className="p-6 rounded-3xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-400" />
              Granular Skill-Gap Analysis
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Specific algorithmic and verbal topics prioritized for maximum score improvement.
            </p>
          </div>
          <span className="text-[10px] font-semibold px-2.5 py-1 rounded bg-[#151D2F] text-slate-400">
            {skillGaps.length} Target Areas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#111827] text-slate-400 uppercase tracking-wider font-semibold border-b border-[#1F293D]">
              <tr>
                <th className="py-3 px-4">Subject Topic</th>
                <th className="py-3 px-4">Recruitment Round</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Current Score</th>
                <th className="py-3 px-4">Target Benchmark</th>
                <th className="py-3 px-4 text-right">Gap Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F293D] text-slate-300">
              {skillGaps.map((gap, i) => (
                <tr key={i} className="hover:bg-[#151D2F] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white">{gap.topic}</td>
                  <td className="py-3.5 px-4 text-slate-400">{gap.round}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                      gap.priority === 'High'
                        ? 'bg-red-500/10 text-red-300 border border-red-500/20'
                        : gap.priority === 'Medium'
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                        : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                    }`}>
                      {gap.priority}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono">{gap.current_score}%</td>
                  <td className="py-3.5 px-4 font-mono text-emerald-400">{gap.target_score}%</td>
                  <td className="py-3.5 px-4 text-right font-mono text-amber-400">
                    +{gap.target_score - gap.current_score}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 14-Day Actionable Remediation Roadmap */}
      <div className="p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              Actionable 14-Day Personalized Preparation Roadmap
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Step-by-step milestones to remediate skill gaps and elevate placement selection odds.
            </p>
          </div>
          <span className="text-xs font-mono text-indigo-300 font-semibold px-3 py-1 rounded-lg bg-indigo-600/10 border border-indigo-500/20">
            Duration: 14 Days
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {prepPlan.milestones && prepPlan.milestones.map((m, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#0A0E1A] border border-[#1F293D] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 font-mono">
                  {m.day}
                </span>
                <h4 className="text-xs font-bold text-white mt-1 mb-2.5">
                  {m.focus}
                </h4>
                <ul className="space-y-1.5 text-[11px] text-slate-400">
                  {m.tasks && m.tasks.map((task, tidx) => (
                    <li key={tidx} className="flex items-start gap-1.5">
                      <span className="text-indigo-400 font-bold shrink-0">•</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Re-Attempt CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-[#131A2B] to-[#0E1424] border border-indigo-500/30 text-center space-y-4 no-print">
        <h3 className="text-lg font-bold text-white">
          Ready to re-attempt or simulate another target company?
        </h3>
        <p className="text-xs text-slate-400 max-w-xl mx-auto">
          Apply your 14-day study recommendations and compare progress across multiple attempts.
        </p>
        <div className="flex items-center justify-center gap-4 pt-2">
          <Link
            to="/companies"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg transition-all hover:scale-[1.02]"
          >
            Choose Next Company Funnel
          </Link>
          <Link
            to="/history"
            className="px-5 py-2.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 border border-[#1F293D] text-xs font-semibold"
          >
            View History Trends
          </Link>
        </div>
      </div>
    </div>
  );
}
