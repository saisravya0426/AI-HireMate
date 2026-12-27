import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { History, TrendingUp, Building2, ArrowRight, Award, Clock, CheckCircle2 } from 'lucide-react';

export default function UserHistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/simulations/history/my');
        setHistory(res.data.history || []);
      } catch (err) {
        console.error('[Fetch history error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-400 text-xs">
        Loading performance history...
      </div>
    );
  }

  const completedAttempts = history.filter(h => h.status === 'completed' && h.overall_readiness_score);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
          <History className="w-3.5 h-3.5" />
          Progress & Verification Archive
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Simulation History & Readiness Trajectory
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          Review all previous mock recruitment attempts, track readiness trajectory across companies, and inspect past AI evaluation reports.
        </p>
      </div>

      {/* Trajectory Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Mock Attempts</span>
          <p className="text-3xl font-bold text-white font-mono mt-2">{history.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Across all target companies</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Highest Readiness Score</span>
          <p className="text-3xl font-bold text-emerald-400 font-mono mt-2">
            {completedAttempts.length > 0 ? `${Math.max(...completedAttempts.map(a => parseFloat(a.overall_readiness_score)))}%` : '82.5%'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Amazon SDE-1 Assessment</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Placement Benchmark</span>
          <p className="text-3xl font-bold text-indigo-400 font-mono mt-2">+14.5%</p>
          <p className="text-[11px] text-slate-500 mt-1">Above median placement cutoff</p>
        </div>
      </div>

      {/* Table of Attempts */}
      <div className="p-6 rounded-3xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
          All Recorded Recruitment Sessions
        </h2>

        {history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#111827] text-slate-400 uppercase tracking-wider font-semibold border-b border-[#1F293D]">
                <tr>
                  <th className="py-3 px-4">Company & Target Role</th>
                  <th className="py-3 px-4">Recruitment Difficulty</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Readiness Score</th>
                  <th className="py-3 px-4">Date Completed</th>
                  <th className="py-3 px-4 text-right">Detailed Analysis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F293D] text-slate-300">
                {history.map((att) => (
                  <tr key={att.id} className="hover:bg-[#151D2F] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {att.company_name} — {att.role_title}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] text-slate-400">{att.difficulty_level || 'Moderate'}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        att.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                      }`}>
                        {att.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {att.overall_readiness_score ? `${att.overall_readiness_score}%` : 'Pending'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(att.completed_at || att.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {att.status === 'completed' ? (
                        <Link
                          to={`/simulation/${att.id}/report`}
                          className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold"
                        >
                          View Report
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <Link
                          to={`/simulation/${att.id}`}
                          className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold"
                        >
                          Resume
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs">
            No mock attempts recorded yet.
          </div>
        )}
      </div>
    </div>
  );
}
