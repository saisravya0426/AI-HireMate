import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Clock,
  Award,
  Zap,
  Code2,
  Users,
  Cpu,
  MessageSquare,
  ShieldAlert,
  Play
} from 'lucide-react';

export default function CompanyDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await api.get(`/companies/${slug}`);
        const comp = res.data.company;
        setCompany(comp);
        if (comp.roles && comp.roles.length > 0) {
          setSelectedRole(comp.roles[0]);
        }
      } catch (err) {
        console.error('[Fetch company details error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [slug]);

  const handleStartFullSimulation = async () => {
    if (!selectedRole) return;
    setStarting(true);
    try {
      const res = await api.post('/simulations/start', {
        roleId: selectedRole.id
      });
      const sessionId = res.data.session.id;
      navigate(`/simulation/${sessionId}`);
    } catch (err) {
      console.error('[Start simulation error]:', err);
      alert('Failed to initiate simulation session. Please try again.');
    } finally {
      setStarting(false);
    }
  };

  const handlePracticeRound = async (roundType) => {
    if (!selectedRole) return;
    setStarting(true);
    try {
      const res = await api.post('/simulations/start', {
        roleId: selectedRole.id,
        standaloneRoundType: roundType
      });
      const sessionId = res.data.session.id;
      navigate(`/simulation/${sessionId}?round=${roundType}`);
    } catch (err) {
      console.error('[Practice round error]:', err);
    } finally {
      setStarting(false);
    }
  };

  const getRoundIcon = (type) => {
    switch (type) {
      case 'oa': return Zap;
      case 'coding': return Code2;
      case 'gd': return Users;
      case 'technical': return Cpu;
      case 'hr': return MessageSquare;
      default: return CheckCircle2;
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-400 text-xs">
        Loading recruitment specifications...
      </div>
    );
  }

  if (!company) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-400 text-xs">
        Company not found.{' '}
        <Link to="/companies" className="text-indigo-400 underline">
          Return to company directory.
        </Link>
      </div>
    );
  }

  const rounds = selectedRole?.rounds || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Hero Card */}
      <div className="p-8 rounded-3xl bg-[#0E1424] border border-[#1F293D] relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {company.name}
              </h1>
              <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                company.difficulty_level === 'High Difficulty'
                  ? 'bg-red-500/10 text-red-300 border border-red-500/20'
                  : company.difficulty_level === 'Challenging'
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
              }`}>
                {company.difficulty_level}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {company.description}
            </p>

            <div className="p-3.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-indigo-400">Recruitment Pattern: </span>
              {company.hiring_pattern_summary}
            </div>
          </div>

          <div className="shrink-0 flex flex-col gap-2.5 sm:w-64">
            <button
              onClick={handleStartFullSimulation}
              disabled={starting}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
            >
              <Play className="w-4 h-4" />
              {starting ? 'Initializing...' : 'Start Full 5-Round Simulation'}
            </button>
            <p className="text-[10px] text-slate-500 text-center">
              Covers OA, Coding, GD, Technical & HR rounds
            </p>
          </div>
        </div>
      </div>

      {/* Public Simulation Disclaimer */}
      <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-300/90 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-amber-300">Simulation Pattern Notice: </span>
          {company.disclaimer || 'Simulated recruitment pattern modeled after publicly available placement archives and recruitment patterns. Not officially affiliated with or endorsed by the company.'}
        </div>
      </div>

      {/* Role Picker & Eligibility Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
            Target Job Role
          </h2>
          {company.roles && company.roles.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRole(r)}
              className={`w-full p-3 rounded-xl border text-left transition-colors ${
                selectedRole?.id === r.id
                  ? 'bg-indigo-600/15 border-indigo-500 text-white'
                  : 'bg-[#0A0E1A] border-[#1F293D] text-slate-400 hover:text-slate-200'
              }`}
            >
              <p className="text-xs font-bold">{r.title}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{r.experience_level}</p>
            </button>
          ))}

          {selectedRole?.eligibility_criteria && (
            <div className="pt-3 border-t border-[#1F293D] space-y-2 text-xs">
              <p className="font-semibold text-slate-300">Typical Eligibility Criteria:</p>
              <div className="space-y-1 text-slate-400 text-[11px]">
                <p>• Min CGPA: {selectedRole.eligibility_criteria.minimum_cgpa || '6.5'}</p>
                <p>• Eligible Branches: {selectedRole.eligibility_criteria.branches?.join(', ') || 'All Engineering Branches'}</p>
                <p>• Backlogs: {selectedRole.eligibility_criteria.backlogs_allowed === 0 ? 'No active backlogs allowed' : '1 backlog tolerated'}</p>
              </div>
            </div>
          )}
        </div>

        {/* 5-Round Breakdown List */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">
              Simulated 5-Round Recruitment Stages
            </h2>
            <span className="text-xs text-slate-400">
              Select any round to practice individually
            </span>
          </div>

          <div className="space-y-3">
            {rounds.map((rnd) => {
              const Icon = getRoundIcon(rnd.round_type);
              return (
                <div
                  key={rnd.id}
                  className="p-4 rounded-xl bg-[#0E1424] border border-[#1F293D] hover:border-slate-600 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{rnd.title}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#151D2F] text-slate-400 font-mono">
                          {rnd.time_limit_minutes} mins
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 max-w-lg leading-relaxed">
                        {rnd.description}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePracticeRound(rnd.round_type)}
                    className="self-start sm:self-auto px-3.5 py-1.5 rounded-lg bg-[#151D2F] hover:bg-indigo-600 text-slate-300 hover:text-white text-xs font-semibold transition-colors shrink-0 flex items-center gap-1.5"
                  >
                    Practice Round
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
