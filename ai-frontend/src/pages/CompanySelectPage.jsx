import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import {
  Search,
  Filter,
  Building2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Layers,
  CheckCircle2
} from 'lucide-react';

export default function CompanySelectPage() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const params = {};
        if (search) params.search = search;
        if (industry !== 'all') params.industry = industry;
        if (difficulty !== 'all') params.difficulty = difficulty;

        const res = await api.get('/companies', { params });
        setCompanies(res.data.companies || []);
      } catch (err) {
        console.error('[Fetch companies error]:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchCompanies, 250);
    return () => clearTimeout(timer);
  }, [search, industry, difficulty]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
          <Building2 className="w-3.5 h-3.5" />
          Simulated Recruitment Funnels
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Explore Target Companies & Recruitment Pipelines
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          Choose a targeted technology employer to simulate their complete multi-round recruitment funnel or practice individual rounds with company-specific cutoffs.
        </p>
      </div>

      {/* Simulation Disclaimer Callout */}
      <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-300/90 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-amber-300">Public Simulation Disclosure: </span>
          All recruitment patterns, sectional breakdowns, and difficulty levels are simulated based on publicly accessible placement archives, previous candidate interview experiences, and academic hiring patterns. AI HireMate is not affiliated with or endorsed by these companies.
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company (e.g. Amazon, TCS, Google)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Difficulty:</span>
          </div>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="all">All Difficulties</option>
            <option value="Moderate">Moderate</option>
            <option value="Challenging">Challenging</option>
            <option value="High Difficulty">High Difficulty</option>
          </select>
        </div>
      </div>

      {/* Companies Grid */}
      {loading ? (
        <div className="text-center py-16 text-slate-400 text-xs">
          Loading company simulation funnels...
        </div>
      ) : companies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((comp) => {
            const role = comp.roles && comp.roles[0];
            return (
              <div
                key={comp.id}
                className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] hover:border-indigo-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {comp.name}
                    </h3>
                    <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      comp.difficulty_level === 'High Difficulty'
                        ? 'bg-red-500/10 text-red-300 border border-red-500/20'
                        : comp.difficulty_level === 'Challenging'
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                        : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                    }`}>
                      {comp.difficulty_level}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-3 line-clamp-2 leading-relaxed">
                    {comp.description}
                  </p>

                  <div className="mb-4 p-3 rounded-xl bg-[#0A0E1A] border border-[#1F293D]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1">
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      {role?.title || 'Software Engineering Track'}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Standard 5 Rounds: OA • Coding • GD • Technical • HR
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to={`/companies/${comp.slug}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#151D2F] group-hover:bg-indigo-600 text-xs font-semibold text-slate-200 group-hover:text-white transition-all shadow-sm"
                  >
                    View Recruitment Pattern & Start
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 text-slate-400 text-xs">
          No companies match your search criteria.
        </div>
      )}
    </div>
  );
}
