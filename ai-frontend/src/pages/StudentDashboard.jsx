import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import {
  Sparkles,
  Play,
  ArrowRight,
  TrendingUp,
  Building2,
  CheckCircle2,
  AlertTriangle,
  History,
  Target,
  Clock,
  BookOpen,
  Calendar,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeSession, setActiveSession] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [activeRes, historyRes] = await Promise.all([
          api.get('/simulations/active').catch(() => ({ data: { session: null } })),
          api.get('/simulations/history/my').catch(() => ({ data: { history: [] } }))
        ]);

        setActiveSession(activeRes.data.session);
        setHistory(historyRes.data.history || []);
      } catch (err) {
        console.error('[Dashboard fetch error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Compute readiness metric from latest completed simulation or sample benchmark
  const latestCompleted = history.find(h => h.status === 'completed' && h.overall_readiness_score);
  const readinessScore = latestCompleted ? parseFloat(latestCompleted.overall_readiness_score) : 82.5;

  const getTier = (score) => {
    if (score >= 80) return { label: 'Job Ready', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (score >= 65) return { label: 'Nearing Readiness', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
    return { label: 'Foundational Stage', color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' };
  };

  const tier = getTier(readinessScore);

  // Resume or start simulation handler
  const handleResumeActive = () => {
    if (activeSession) {
      navigate(`/simulation/${activeSession.id}`);
    }
  };

  const handleStartNewMock = () => {
    navigate('/companies');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1F293D]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Candidate Workspace
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {user?.full_name?.split(' ')[0] || 'Candidate'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {user?.college || 'University Engineering'} • Class of {user?.graduation_year || '2026'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/companies"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            <Play className="w-3.5 h-3.5" />
            Start New Mock Simulation
          </Link>
          <Link
            to="/profile"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 border border-[#1F293D] text-xs font-semibold transition-colors"
          >
            Target Companies
          </Link>
        </div>
      </div>

      {/* Continue Incomplete Simulation Banner (if active) */}
      {activeSession && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-[#131A2B] to-[#0E1424] border border-indigo-500/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Simulation In Progress
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200">
                  Round {(activeSession.current_round_index || 0) + 1} of 5
                </span>
              </div>
              <p className="text-sm font-semibold text-white mt-0.5">
                {activeSession.company_name} — {activeSession.role_title}
              </p>
              <p className="text-xs text-slate-400">
                You have an unfinished recruitment assessment session. Resume where you left off.
              </p>
            </div>
          </div>

          <button
            onClick={handleResumeActive}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02] shrink-0"
          >
            Continue Assessment
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top 3 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Readiness Score */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Overall Placement Readiness
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border ${tier.color}`}>
                {tier.label}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white font-mono tracking-tight">
                {readinessScore}
              </span>
              <span className="text-slate-500 text-sm font-mono">/ 100</span>
            </div>
            <div className="w-full bg-[#151D2F] h-2 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-1000"
                style={{ width: `${readinessScore}%` }}
              ></div>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-4">
            Top 10 percentile cutoff is ~88.0%. You are currently tracking above the median campus selection threshold.
          </p>
        </div>

        {/* Primary Target Company */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Target Role & Funnel
              </span>
              <Building2 className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-lg font-bold text-white">
              Amazon — SDE-I
            </p>
            <p className="text-xs text-slate-400 mt-1">
              5-Round Pipeline: OA → Coding → GD → Tech → HR
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1F293D] flex items-center justify-between text-xs">
            <span className="text-slate-400">Recruitment Difficulty:</span>
            <span className="text-amber-400 font-semibold">High Difficulty</span>
          </div>
        </div>

        {/* Mock Simulations Completed */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Completed Simulations
              </span>
              <History className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white font-mono tracking-tight">
                {history.filter(h => h.status === 'completed').length || 1}
              </span>
              <span className="text-slate-400 text-xs">attempts logged</span>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Recent attempt scored {readinessScore}% with strong programming & STAR behavioral ratings.
            </p>
          </div>
          <Link
            to="/history"
            className="mt-4 pt-3 border-t border-[#1F293D] flex items-center justify-between text-xs font-medium text-indigo-400 hover:text-indigo-300"
          >
            <span>View detailed history & trends</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Middle Section: Skill Overview (Strongest & Weakest) + 14-Day Practice Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skill Overview: Strengths vs Weaknesses */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              Skill Overview & Observations
            </h2>
            <Link
              to={latestCompleted ? `/simulation/${latestCompleted.id}/report` : '/history'}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Full AI Analysis →
            </Link>
          </div>

          {/* Strongest Areas */}
          <div>
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Strongest Performance Areas
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-2">
                <span className="text-emerald-400 font-bold shrink-0">•</span>
                <span><strong>Algorithmic Execution (88%):</strong> Optimal O(N) linear time complexity on array & hash map challenges with clean test case coverage.</span>
              </li>
              <li className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-2">
                <span className="text-emerald-400 font-bold shrink-0">•</span>
                <span><strong>Behavioral Communication (86%):</strong> Adhered to the STAR method, framing situation and individual actions effectively.</span>
              </li>
            </ul>
          </div>

          {/* Weakest Areas (Skill Gaps) */}
          <div>
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Identified Skill Gaps
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15 flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">•</span>
                <span><strong>Group Discussion (72%):</strong> Need more proactive interventions and counter-arguments when addressing AI peers.</span>
              </li>
              <li className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15 flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">•</span>
                <span><strong>Core Systems Probing (75%):</strong> Deepen verbal explanations of B-Tree database indexing and OS deadlock avoidance.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 14-Day Remediation & Practice Roadmap */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              Personalized 14-Day Remediation Plan
            </h2>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              AI-Generated
            </span>
          </div>

          <p className="text-xs text-slate-400">
            Targeted preparation exercises calibrated to close your specific interview skill gaps before real campus placement drives.
          </p>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-white">Days 1–3: DSA Sliding Window & Two Pointers</span>
                <span className="text-[10px] font-mono text-indigo-400">High Priority</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Solve 6 medium LeetCode problems on substring frequency and practice explaining O(N) space tradeoffs aloud.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-white">Days 4–7: OS Deadlocks & Concurrency Mechanics</span>
                <span className="text-[10px] font-mono text-violet-400">Systems Focus</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Review Coffman conditions, Mutex vs Semaphore race conditions, and practice verbal answers in under 90 seconds.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-white">Days 8–10: Database Normalization & Index Selectivity</span>
                <span className="text-[10px] font-mono text-sky-400">DBMS Focus</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Compare B-Tree vs Hash index selectivity in PostgreSQL and draft 3 architectural narratives for resume projects.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-white">Days 11–14: Full Mock Re-attempt & STAR Metrics</span>
                <span className="text-[10px] font-mono text-emerald-400">Final Verification</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Re-attempt a full Amazon SDE 5-round simulation and quantify all behavioral interview outcomes with tangible metrics.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Simulation History Table */}
      <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-400" />
            Recent Mock Simulation Attempts
          </h2>
          <Link to="/history" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">
            View Complete Archive →
          </Link>
        </div>

        {history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#111827] text-slate-400 uppercase tracking-wider font-semibold border-b border-[#1F293D]">
                <tr>
                  <th className="py-3 px-4">Company & Target Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Readiness Score</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F293D] text-slate-300">
                {history.slice(0, 5).map((attempt) => (
                  <tr key={attempt.id} className="hover:bg-[#151D2F] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {attempt.company_name} — {attempt.role_title}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        attempt.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                      }`}>
                        {attempt.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {attempt.overall_readiness_score ? `${attempt.overall_readiness_score}%` : 'Pending'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(attempt.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {attempt.status === 'completed' ? (
                        <Link
                          to={`/simulation/${attempt.id}/report`}
                          className="text-indigo-400 hover:text-indigo-300 font-semibold"
                        >
                          View Analysis →
                        </Link>
                      ) : (
                        <Link
                          to={`/simulation/${attempt.id}`}
                          className="text-emerald-400 hover:text-emerald-300 font-semibold"
                        >
                          Resume →
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-xs">
            No previous mock attempts recorded yet. Click "Start New Mock Simulation" to attempt your first round!
          </div>
        )}
      </div>
    </div>
  );
}
