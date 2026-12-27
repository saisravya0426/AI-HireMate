import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import {
  ShieldCheck,
  Shield,
  Users,
  Building2,
  BookOpen,
  BarChart3,
  TrendingUp,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Star,
  MessageSquare,
  Clock,
  Zap,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  ExternalLink,
  Lock,
  Mail,
  User,
  Filter,
  RefreshCw,
  Sparkles,
  Check,
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, isAuthenticated, isAdmin, login, demoLogin, logout } = useAuth();
  const navigate = useNavigate();

  // Tab State: 'feedbacks' | 'add-company' | 'companies' | 'overview' | 'questions' | 'candidates'
  const [activeTab, setActiveTab] = useState('feedbacks');

  // Auth Form State (for unauthenticated admin login)
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Admin Data States
  const [overview, setOverview] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  // Feedback Filter States
  const [feedbackCategoryFilter, setFeedbackCategoryFilter] = useState('all');
  const [feedbackRatingFilter, setFeedbackRatingFilter] = useState('all');

  // Add Company Form State
  const initialCompanyForm = {
    name: '',
    slug: '',
    industry: 'Technology / Product',
    difficulty_level: 'Challenging',
    description: '',
    hiring_pattern_summary: '',
    logo_url: '',
    tags: 'Product, FAANG, High Package, Distributed Systems',
    disclaimer: 'Simulated recruitment pattern modeled after publicly available placement archives and recruitment patterns. Not officially affiliated with or endorsed by the company.',
    // Role fields
    role_title: 'Software Development Engineer (SDE-1)',
    experience_level: 'Freshers / 0-1 Years',
    minimum_cgpa: '7.0',
    branches: 'CSE, IT, ECE, EE',
    backlogs_allowed: '0',
    // 5 Default Rounds
    rounds: [
      {
        round_number: 1,
        round_type: 'oa',
        title: 'Round 1: Cognitive Aptitude & Tech Fundamentals (OA)',
        description: 'Quantitative aptitude, logical reasoning, programming MCQs, and core CS fundamentals.',
        time_limit_minutes: 45,
        passing_percentage: 65
      },
      {
        round_number: 2,
        round_type: 'coding',
        title: 'Round 2: Hands-On Algorithmic Coding Round',
        description: 'Data structures & algorithm programming challenges executed against real compilers (C++, Java, Python).',
        time_limit_minutes: 60,
        passing_percentage: 65
      },
      {
        round_number: 3,
        round_type: 'gd',
        title: 'Round 3: AI-Led Group Discussion (GD)',
        description: 'Interactive peer debate and structured reasoning on industry technology and engineering trade-offs.',
        time_limit_minutes: 15,
        passing_percentage: 60
      },
      {
        round_number: 4,
        round_type: 'technical',
        title: 'Round 4: Adaptive Technical & Resume Defense',
        description: 'Deep-dive inquiry into system architecture, data structures, concurrency, and live candidate resume projects.',
        time_limit_minutes: 35,
        passing_percentage: 65
      },
      {
        round_number: 5,
        round_type: 'hr',
        title: 'Round 5: HR & STAR Behavioral Interview',
        description: 'Situational judgment, culture alignment, conflict resolution, and structured behavioral responses.',
        time_limit_minutes: 25,
        passing_percentage: 70
      }
    ]
  };

  const [companyForm, setCompanyForm] = useState(initialCompanyForm);
  const [companyCreating, setCompanyCreating] = useState(false);
  const [companySuccessMsg, setCompanySuccessMsg] = useState(null);
  const [companyErrorMsg, setCompanyErrorMsg] = useState('');

  // Question Form State
  const [newQuestion, setNewQuestion] = useState({
    round_type: 'oa',
    topic: 'Quantitative Aptitude',
    difficulty: 'medium',
    question_text: '',
    options: ['', '', '', ''],
    correct_answer: '',
    explanation: ''
  });
  const [questionSearch, setQuestionSearch] = useState('');
  const [questionTypeFilter, setQuestionTypeFilter] = useState('all');
  const [formMsg, setFormMsg] = useState('');

  // Fetch admin data on tab change or auth change
  useEffect(() => {
    if (!isAdmin) return;

    const fetchAdminData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'feedbacks') {
          const res = await api.get('/admin/feedbacks');
          setFeedbacks(res.data.feedbacks || []);
        } else if (activeTab === 'companies') {
          const res = await api.get('/admin/companies');
          setCompanies(res.data.companies || []);
        } else if (activeTab === 'overview') {
          const res = await api.get('/admin/overview');
          setOverview(res.data);
        } else if (activeTab === 'questions') {
          const res = await api.get('/admin/questions', {
            params: { round_type: questionTypeFilter, search: questionSearch }
          });
          setQuestions(res.data.questions || []);
        } else if (activeTab === 'candidates') {
          const res = await api.get('/admin/candidates');
          setCandidates(res.data.candidates || []);
        }
      } catch (err) {
        console.error('[Admin fetch error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [activeTab, isAdmin, questionTypeFilter, questionSearch]);

  // Handle Admin Login
  const handleAdminAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const loggedUser = await login(adminEmail, adminPassword);
      if (loggedUser.role !== 'admin') {
        logout();
        setAuthError('Access Denied: This account does not have administrator privileges.');
      }
    } catch (err) {
      setAuthError(err.response?.data?.error || 'Authentication failed. Please verify credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminDemoLogin = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      await demoLogin('admin');
    } catch (err) {
      setAuthError(err.response?.data?.error || 'Failed to authenticate demo admin.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Feedback Handlers
  const handleToggleFeedbackStatus = async (fbId, currentStatus) => {
    const nextStatus = currentStatus === 'reviewed' ? 'new' : 'reviewed';
    try {
      await api.patch(`/admin/feedbacks/${fbId}/status`, { status: nextStatus });
      setFeedbacks((prev) =>
        prev.map((f) => (f.id === fbId ? { ...f, status: nextStatus } : f))
      );
    } catch (err) {
      alert('Failed to update feedback status.');
    }
  };

  const handleDeleteFeedback = async (fbId) => {
    if (!window.confirm('Delete this feedback entry permanently?')) return;
    try {
      await api.delete(`/admin/feedbacks/${fbId}`);
      setFeedbacks((prev) => prev.filter((f) => f.id !== fbId));
    } catch (err) {
      alert('Failed to delete feedback.');
    }
  };

  // Add Company Handlers
  const handleCompanyNameChange = (e) => {
    const name = e.target.value;
    const autoSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setCompanyForm((prev) => ({
      ...prev,
      name,
      slug: autoSlug,
      role_title: prev.role_title.includes('—')
        ? `${name} — ${prev.role_title.split('—')[1].trim()}`
        : `${name} — Software Development Engineer`
    }));
  };

  const handleRoundChange = (index, field, value) => {
    setCompanyForm((prev) => {
      const newRounds = [...prev.rounds];
      newRounds[index] = { ...newRounds[index], [field]: value };
      return { ...prev, rounds: newRounds };
    });
  };

  const handleAddRound = () => {
    const roundNumber = companyForm.rounds.length + 1;
    setCompanyForm((prev) => ({
      ...prev,
      rounds: [
        ...prev.rounds,
        {
          round_number: roundNumber,
          round_type: 'technical',
          title: `Round ${roundNumber}: Advanced Domain Evaluation`,
          description: 'Specialized technical assessment tailored to team requirements.',
          time_limit_minutes: 30,
          passing_percentage: 65
        }
      ]
    }));
  };

  const handleRemoveRound = (index) => {
    if (companyForm.rounds.length <= 1) {
      alert('A company recruitment funnel must contain at least 1 round.');
      return;
    }
    setCompanyForm((prev) => ({
      ...prev,
      rounds: prev.rounds.filter((_, i) => i !== index).map((r, i) => ({ ...r, round_number: i + 1 }))
    }));
  };

  const handleLoad5RoundTemplate = () => {
    setCompanyForm((prev) => ({
      ...prev,
      rounds: initialCompanyForm.rounds
    }));
  };

  const handleCreateCompanySubmit = async (e) => {
    e.preventDefault();
    setCompanyErrorMsg('');
    setCompanySuccessMsg(null);

    if (!companyForm.name.trim()) {
      setCompanyErrorMsg('Company Name is required.');
      return;
    }

    setCompanyCreating(true);
    try {
      const payload = {
        name: companyForm.name.trim(),
        slug: companyForm.slug.trim(),
        industry: companyForm.industry,
        difficulty_level: companyForm.difficulty_level,
        description: companyForm.description.trim() || `${companyForm.name} recruitment and hiring simulation track.`,
        hiring_pattern_summary: companyForm.hiring_pattern_summary.trim() || 'Comprehensive multi-round candidate assessment.',
        logo_url: companyForm.logo_url.trim() || null,
        tags: companyForm.tags ? companyForm.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        disclaimer: companyForm.disclaimer.trim(),
        role_title: companyForm.role_title.trim(),
        experience_level: companyForm.experience_level,
        eligibility_criteria: {
          minimum_cgpa: companyForm.minimum_cgpa || '6.5',
          branches: companyForm.branches.split(',').map((b) => b.trim()).filter(Boolean),
          backlogs_allowed: parseInt(companyForm.backlogs_allowed || '0', 10)
        },
        rounds: companyForm.rounds
      };

      const res = await api.post('/admin/companies', payload);
      setCompanySuccessMsg({
        name: companyForm.name,
        slug: companyForm.slug,
        roundCount: companyForm.rounds.length
      });

      // Reset form
      setCompanyForm(initialCompanyForm);

      // Refresh companies list if cached
      const updated = await api.get('/admin/companies');
      setCompanies(updated.data.companies || []);
    } catch (err) {
      setCompanyErrorMsg(err.response?.data?.error || 'Failed to create company and recruitment funnel.');
    } finally {
      setCompanyCreating(false);
    }
  };

  const handleDeleteCompany = async (companyId, companyName) => {
    if (!window.confirm(`Are you sure you want to delete ${companyName} and all its associated roles and rounds?`)) {
      return;
    }
    try {
      await api.delete(`/admin/companies/${companyId}`);
      setCompanies((prev) => prev.filter((c) => c.id !== companyId));
    } catch (err) {
      alert('Failed to delete company.');
    }
  };

  // Question Form Handler
  const handleAddQuestion = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/questions', {
        round_type: newQuestion.round_type,
        topic: newQuestion.topic,
        difficulty: newQuestion.difficulty,
        question_text: newQuestion.question_text,
        options: newQuestion.options.filter(Boolean),
        correct_answer: newQuestion.correct_answer,
        explanation: newQuestion.explanation
      });
      setFormMsg('Question successfully added to question bank!');
      setNewQuestion({
        round_type: 'oa',
        topic: 'Quantitative Aptitude',
        difficulty: 'medium',
        question_text: '',
        options: ['', '', '', ''],
        correct_answer: '',
        explanation: ''
      });
      const qRes = await api.get('/admin/questions');
      setQuestions(qRes.data.questions || []);
      setTimeout(() => setFormMsg(''), 4000);
    } catch (err) {
      alert('Failed to add question');
    }
  };

  // ------------------- VIEW 1: DEDICATED ADMIN AUTHENTICATION SCREEN -------------------
  if (!isAdmin) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 mb-4 shadow-lg shadow-indigo-600/20">
              <ShieldCheck className="w-7 h-7 text-indigo-400" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-[11px] font-semibold uppercase tracking-wider mb-2">
              <Shield className="w-3 h-3" />
              Restricted Operations Portal
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              AI HireMate Administration
            </h1>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              Authorized administrator credentials required to manage recruitment funnels, review user feedback, and configure question banks.
            </p>
          </div>

          {/* 1-Click Demo Administrator Section */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#0E1424] to-[#121A2F] border border-[#1F293D] space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="uppercase tracking-wider text-[11px] text-slate-400">
                Authorized Instant Sign In
              </span>
              <span className="text-[10px] text-indigo-400 font-mono">admin@hiremate.ai</span>
            </div>
            <button
              type="button"
              onClick={handleAdminDemoLogin}
              disabled={authLoading}
              className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>⚡ Sign in as Demo Administrator</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#1F293D] w-full"></div>
            <span className="bg-[#0B0F19] px-3 text-[11px] text-slate-500 uppercase font-medium absolute">
              Or authenticate with admin credentials
            </span>
          </div>

          {/* Manual Admin Form */}
          <form onSubmit={handleAdminAuth} className="space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@hiremate.ai"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Security Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
            >
              {authLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Verifying Administrator Token...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authorize & Access Admin Console</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-400 transition-colors"
            >
              <span>Not an administrator? Return to Student Dashboard →</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ------------------- VIEW 2: AUTHENTICATED ADMIN WORKSPACE -------------------
  // Filtered feedbacks
  const filteredFeedbacks = feedbacks.filter((fb) => {
    const matchCategory =
      feedbackCategoryFilter === 'all' || fb.category === feedbackCategoryFilter;
    const matchRating =
      feedbackRatingFilter === 'all' || fb.rating === parseInt(feedbackRatingFilter, 10);
    return matchCategory && matchRating;
  });

  const avgRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((acc, curr) => acc + (curr.rating || 5), 0) /
          feedbacks.length
        ).toFixed(1)
      : '5.0';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1F293D]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Executive Administration Console
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            AI HireMate Platform Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage company simulation funnels, audit candidate feedback, and configure multi-round recruitment cutoffs.
          </p>
        </div>

        {/* Admin Session Info & Logout */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#0E1424] border border-[#1F293D] flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-300 flex items-center justify-center font-bold text-xs">
              A
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-white leading-tight">
                {user?.full_name || 'HireMate Admin'}
              </p>
              <p className="text-[10px] text-slate-400 leading-tight">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              navigate('/admin');
            }}
            title="Log Out of Admin Portal"
            className="p-2.5 rounded-xl bg-[#151D2F] hover:bg-red-500/20 text-slate-400 hover:text-red-300 border border-[#1F293D] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tab Navigation Controls */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0E1424] border border-[#1F293D] overflow-x-auto">
        {[
          { id: 'feedbacks', label: 'Candidate Feedbacks', icon: MessageSquare, badge: feedbacks.length },
          { id: 'add-company', label: 'Add Company & Funnel', icon: Plus },
          { id: 'companies', label: 'Company Catalog', icon: Building2, badge: companies.length },
          { id: 'overview', label: 'Platform KPIs', icon: BarChart3 },
          { id: 'questions', label: 'Question Bank', icon: BookOpen },
          { id: 'candidates', label: 'Candidate Profiles', icon: Users }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-[#151D2F]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {typeof tab.badge !== 'undefined' && tab.badge > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    activeTab === tab.id
                      ? 'bg-white/20 text-white'
                      : 'bg-[#151D2F] text-indigo-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ------------------- TAB 1: CANDIDATE FEEDBACKS ------------------- */}
      {activeTab === 'feedbacks' && (
        <div className="space-y-6">
          {/* Feedback KPI Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Total Submissions
              </span>
              <p className="text-3xl font-bold text-white font-mono mt-1">{feedbacks.length}</p>
              <p className="text-[11px] text-slate-500 mt-1">Recorded in PostgreSQL</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Average Rating
              </span>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-3xl font-bold text-white font-mono">{avgRating}</p>
                <div className="flex items-center text-amber-400">
                  <Star className="w-5 h-5 fill-amber-400" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Across all candidate reviews</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                5-Star Reviews
              </span>
              <p className="text-3xl font-bold text-amber-300 font-mono mt-1">
                {feedbacks.filter((f) => f.rating === 5).length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Placement readiness validated</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Pending Review
              </span>
              <p className="text-3xl font-bold text-indigo-400 font-mono mt-1">
                {feedbacks.filter((f) => f.status === 'new').length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">New submissions to audit</p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="p-4 rounded-xl bg-[#0E1424] border border-[#1F293D] flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 flex items-center gap-1.5 mr-2">
                <Filter className="w-3.5 h-3.5" />
                Category:
              </span>
              {[
                { id: 'all', label: 'All Categories' },
                { id: 'Simulation Realism & Company Patterns', label: 'Simulation Realism' },
                { id: 'Coding Round & Real Compiler', label: 'Compiler & Coding' },
                { id: 'Technical & HR Interview Questions', label: 'Technical / HR' },
                { id: 'Bug Report', label: 'Bugs' }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setFeedbackCategoryFilter(c.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    feedbackCategoryFilter === c.id
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                      : 'bg-[#0A0E1A] text-slate-400 hover:text-white border border-[#1F293D]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Rating:</span>
              <select
                value={feedbackRatingFilter}
                onChange={(e) => setFeedbackRatingFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Stars (1 - 5)</option>
                <option value="5">5 Stars Only</option>
                <option value="4">4 Stars Only</option>
                <option value="3">3 Stars Only</option>
                <option value="2">2 Stars Only</option>
                <option value="1">1 Star Only</option>
              </select>
            </div>
          </div>

          {/* Feedback Cards List */}
          {loading ? (
            <div className="text-center py-12 text-xs text-slate-400">Loading feedbacks...</div>
          ) : filteredFeedbacks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFeedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                    fb.status === 'new'
                      ? 'bg-gradient-to-b from-[#0E1424] to-[#121A2F] border-indigo-500/40'
                      : 'bg-[#0E1424] border-[#1F293D]'
                  }`}
                >
                  <div>
                    {/* Top Row: Stars + Category + Status */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= fb.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-600'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#151D2F] text-indigo-300 border border-[#1F293D] font-medium">
                          {fb.category}
                        </span>
                        <span
                          className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider ${
                            fb.status === 'new'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {fb.status}
                        </span>
                      </div>
                    </div>

                    {/* Message */}
                    <p className="text-xs text-slate-200 leading-relaxed font-sans mb-4">
                      "{fb.message}"
                    </p>
                  </div>

                  {/* Bottom Row: User Info + Actions */}
                  <div className="pt-3 border-t border-[#1F293D]/60 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-white text-xs">{fb.user_name || 'Candidate'}</p>
                      <p className="text-[11px] text-slate-400">{fb.user_email}</p>
                      {fb.candidate_college && (
                        <p className="text-[10px] text-slate-500">{fb.candidate_college}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleFeedbackStatus(fb.id, fb.status)}
                        className="px-2.5 py-1 rounded-lg bg-[#151D2F] hover:bg-[#1E293B] text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                      >
                        {fb.status === 'new' ? 'Mark Reviewed' : 'Mark New'}
                      </button>
                      <button
                        onClick={() => handleDeleteFeedback(fb.id)}
                        className="p-1.5 rounded-lg bg-[#151D2F] hover:bg-red-500/20 text-slate-500 hover:text-red-300 transition-colors cursor-pointer"
                        title="Delete Feedback"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-xs text-slate-400 p-8 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              No feedbacks found for the selected category/rating filters.
            </div>
          )}
        </div>
      )}

      {/* ------------------- TAB 2: ADD COMPANY & RECRUITMENT FUNNEL ------------------- */}
      {activeTab === 'add-company' && (
        <form onSubmit={handleCreateCompanySubmit} className="space-y-8">
          {/* Header & Quick Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/40 to-[#0E1424] border border-indigo-500/30">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-400" />
                <span>Simulated Company & Recruitment Pipeline Creator</span>
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Configure all fields visible to students on the Companies page: company overview, primary job role, and multi-round recruitment stages with durations and passing cutoffs.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoad5RoundTemplate}
              className="px-3.5 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>Load 5-Round Template</span>
            </button>
          </div>

          {companyErrorMsg && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{companyErrorMsg}</span>
            </div>
          )}

          {companySuccessMsg && (
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Check className="w-4 h-4" />
                <span>Company Successfully Published!</span>
              </div>
              <p>
                <strong>{companySuccessMsg.name}</strong> was created with {companySuccessMsg.roundCount} recruitment rounds.
              </p>
              <Link
                to={`/companies/${companySuccessMsg.slug}`}
                className="inline-flex items-center gap-1.5 text-emerald-400 underline font-semibold mt-1"
              >
                <span>View Live Company Recruitment Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* SECTION 1: Company Profile Fields */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xs">
                1
              </span>
              <span>Company Information (Visible in Company Directory)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyForm.name}
                  onChange={handleCompanyNameChange}
                  placeholder="e.g. Tesla, Uber, Flipkart"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  URL Slug (Auto-generated) *
                </label>
                <input
                  type="text"
                  required
                  value={companyForm.slug}
                  onChange={(e) => setCompanyForm({ ...companyForm, slug: e.target.value })}
                  placeholder="e.g. tesla"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Industry / Domain
                </label>
                <select
                  value={companyForm.industry}
                  onChange={(e) => setCompanyForm({ ...companyForm, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Technology / Product">Technology / Product</option>
                  <option value="IT Services / Consulting">IT Services / Consulting</option>
                  <option value="Financial Tech / Banking">Financial Tech / Banking</option>
                  <option value="E-Commerce & Supply Chain">E-Commerce & Supply Chain</option>
                  <option value="Autonomous & Robotics">Autonomous & Robotics</option>
                  <option value="Enterprise AI & Infrastructure">Enterprise AI & Infrastructure</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Difficulty Level (Visible on Badge)
                </label>
                <select
                  value={companyForm.difficulty_level}
                  onChange={(e) => setCompanyForm({ ...companyForm, difficulty_level: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Moderate">Moderate (e.g. Service MNCs)</option>
                  <option value="Challenging">Challenging (e.g. High-growth product firms)</option>
                  <option value="High Difficulty">High Difficulty (e.g. FAANG / Top Tier tech)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Search & Filter Tags (Comma separated)
                </label>
                <input
                  type="text"
                  value={companyForm.tags}
                  onChange={(e) => setCompanyForm({ ...companyForm, tags: e.target.value })}
                  placeholder="e.g. Product, High Package, Distributed Systems"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Company Description (Card summary)
              </label>
              <textarea
                rows={2}
                value={companyForm.description}
                onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })}
                placeholder="High-level summary of what the company does and candidate recruitment expectations..."
                className="w-full p-3 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Hiring Pattern Summary (Hero card highlight)
              </label>
              <input
                type="text"
                value={companyForm.hiring_pattern_summary}
                onChange={(e) => setCompanyForm({ ...companyForm, hiring_pattern_summary: e.target.value })}
                placeholder="e.g. 5-Stage Process: OA (Aptitude & Coding) -> Coding DSA -> GD -> Technical -> HR"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* SECTION 2: Target Job Role Fields */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xs">
                2
              </span>
              <span>Primary Job Role & Eligibility Criteria</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Job Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={companyForm.role_title}
                  onChange={(e) => setCompanyForm({ ...companyForm, role_title: e.target.value })}
                  placeholder="e.g. Software Development Engineer (SDE-1)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Experience Level
                </label>
                <input
                  type="text"
                  value={companyForm.experience_level}
                  onChange={(e) => setCompanyForm({ ...companyForm, experience_level: e.target.value })}
                  placeholder="e.g. Campus Placements / Freshers (0-1 Years)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Minimum CGPA
                </label>
                <input
                  type="text"
                  value={companyForm.minimum_cgpa}
                  onChange={(e) => setCompanyForm({ ...companyForm, minimum_cgpa: e.target.value })}
                  placeholder="e.g. 7.0"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Eligible Branches (Comma separated)
                </label>
                <input
                  type="text"
                  value={companyForm.branches}
                  onChange={(e) => setCompanyForm({ ...companyForm, branches: e.target.value })}
                  placeholder="e.g. CSE, IT, ECE, EE"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Backlogs Allowed
                </label>
                <select
                  value={companyForm.backlogs_allowed}
                  onChange={(e) => setCompanyForm({ ...companyForm, backlogs_allowed: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="0">0 (No active backlogs allowed)</option>
                  <option value="1">1 backlog tolerated</option>
                  <option value="2">2 backlogs tolerated</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 3: Recruitment Rounds Builder */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xs">
                  3
                </span>
                <span>Recruitment Stages Builder (Rounds, Durations & Cutoffs)</span>
              </h3>

              <button
                type="button"
                onClick={handleAddRound}
                className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Extra Round</span>
              </button>
            </div>

            <div className="space-y-4 pt-2">
              {companyForm.rounds.map((rnd, idx) => (
                <div
                  key={idx}
                  className="p-4.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] space-y-3 relative group"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-[#1F293D]">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        Stage {idx + 1} Configuration
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={rnd.round_type}
                        onChange={(e) => handleRoundChange(idx, 'round_type', e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-[#0E1424] border border-[#1F293D] text-xs text-indigo-300 font-semibold focus:outline-none"
                      >
                        <option value="oa">Online Assessment (OA)</option>
                        <option value="coding">Hands-on Coding</option>
                        <option value="gd">Group Discussion (GD)</option>
                        <option value="technical">Technical Interview</option>
                        <option value="hr">HR & Behavioral</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRemoveRound(idx)}
                        className="text-slate-500 hover:text-red-400 transition-colors p-1"
                        title="Remove Round"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        Round Title (Student view)
                      </label>
                      <input
                        type="text"
                        value={rnd.title}
                        onChange={(e) => handleRoundChange(idx, 'title', e.target.value)}
                        placeholder="e.g. Round 1: Online Assessment (OA)"
                        className="w-full px-3 py-1.5 rounded-lg bg-[#0E1424] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">
                          Duration (Mins)
                        </label>
                        <input
                          type="number"
                          min="5"
                          max="180"
                          value={rnd.time_limit_minutes}
                          onChange={(e) => handleRoundChange(idx, 'time_limit_minutes', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#0E1424] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">
                          Pass Cutoff (%)
                        </label>
                        <input
                          type="number"
                          min="10"
                          max="100"
                          value={rnd.passing_percentage}
                          onChange={(e) => handleRoundChange(idx, 'passing_percentage', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#0E1424] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Round Description & Syllabus Focus
                    </label>
                    <input
                      type="text"
                      value={rnd.description}
                      onChange={(e) => handleRoundChange(idx, 'description', e.target.value)}
                      placeholder="e.g. Quantitative aptitude, logical reasoning, and programming fundamentals MCQs."
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0E1424] border border-[#1F293D] text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setCompanyForm(initialCompanyForm)}
              className="px-5 py-2.5 rounded-xl bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 text-xs font-semibold transition-colors"
            >
              Reset Form
            </button>

            <button
              type="submit"
              disabled={companyCreating}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
            >
              {companyCreating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Creating Company & Configuring Rounds...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Create Company & Recruitment Funnel</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* ------------------- TAB 3: COMPANY CATALOG ------------------- */}
      {activeTab === 'companies' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Active Company Simulation Directory ({companies.length})
            </h2>
            <button
              onClick={() => setActiveTab('add-company')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Company</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((comp) => (
              <div
                key={comp.id}
                className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between hover:border-indigo-500/30 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-bold text-white">{comp.name}</h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                      {comp.difficulty_level || 'Moderate'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {comp.description}
                  </p>

                  <div className="p-3 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-[11px] text-slate-400 space-y-1 mb-4">
                    <p>• Industry: <strong className="text-white">{comp.industry}</strong></p>
                    <p>• Track: <strong className="text-white">{comp.role_count || 1} Job Roles Active</strong></p>
                    <p>• Total Candidate Attempts: <strong className="text-white">{comp.simulation_count || 0}</strong></p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1F293D] flex items-center justify-between">
                  <Link
                    to={`/companies/${comp.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    <span>View Student Page</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>

                  <button
                    onClick={() => handleDeleteCompany(comp.id, comp.name)}
                    className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                    title="Delete Company"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ------------------- TAB 4: PLATFORM KPIS ------------------- */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Registered Candidates
              </span>
              <p className="text-3xl font-bold text-white font-mono mt-2">
                {overview?.metrics?.total_candidates || 24}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Across 12 engineering universities</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Simulations Initiated
              </span>
              <p className="text-3xl font-bold text-indigo-400 font-mono mt-2">
                {overview?.metrics?.total_simulations || 48}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {overview?.metrics?.completed_simulations || 18} full funnels completed
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Avg Placement Readiness
              </span>
              <p className="text-3xl font-bold text-emerald-400 font-mono mt-2">
                {overview?.metrics?.avg_readiness_score || '78.4'}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">NLP & Compiler rubric weighted</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Overall Pass Rate
              </span>
              <p className="text-3xl font-bold text-violet-400 font-mono mt-2">
                {overview?.metrics?.platform_pass_rate || '68.5%'}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Cleared sectional round benchmarks</p>
            </div>
          </div>

          {/* Recent Candidate Activity */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
            <h2 className="text-base font-bold text-white mb-4">
              Recent Placement Simulation Attempts
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1F293D] text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3">Candidate</th>
                    <th className="pb-3">University</th>
                    <th className="pb-3">Target Company & Role</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Readiness</th>
                    <th className="pb-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F293D]/50 text-slate-300">
                  {overview?.recent_activity && overview.recent_activity.length > 0 ? (
                    overview.recent_activity.map((act) => (
                      <tr key={act.id} className="hover:bg-[#151D2F]/50 transition-colors">
                        <td className="py-3 font-semibold text-white">{act.candidate_name}</td>
                        <td className="py-3 text-slate-400">{act.college}</td>
                        <td className="py-3">
                          <span className="font-semibold text-indigo-300">{act.company_name}</span>
                          <span className="text-slate-400 text-[11px] block">{act.role_title}</span>
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                              act.status === 'completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {act.status}
                          </span>
                        </td>
                        <td className="py-3 font-mono font-bold text-white">
                          {act.overall_readiness_score ? `${act.overall_readiness_score}/100` : '—'}
                        </td>
                        <td className="py-3 text-slate-500 text-[11px]">
                          {new Date(act.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-6 text-center text-slate-500">
                        No recent simulations recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ------------------- TAB 5: QUESTION BANK ------------------- */}
      {activeTab === 'questions' && (
        <div className="space-y-8">
          {/* Add Question Form */}
          <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D]">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>Add Question to Platform Bank</span>
            </h2>

            {formMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                {formMsg}
              </div>
            )}

            <form onSubmit={handleAddQuestion} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Recruitment Round
                  </label>
                  <select
                    value={newQuestion.round_type}
                    onChange={(e) => setNewQuestion({ ...newQuestion, round_type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="oa">Online Assessment (OA)</option>
                    <option value="coding">Hands-on Coding</option>
                    <option value="technical">Technical Interview</option>
                    <option value="hr">HR & Behavioral</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Topic</label>
                  <input
                    type="text"
                    required
                    value={newQuestion.topic}
                    onChange={(e) => setNewQuestion({ ...newQuestion, topic: e.target.value })}
                    placeholder="e.g. Dynamic Programming, Normalization"
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Difficulty</label>
                  <select
                    value={newQuestion.difficulty}
                    onChange={(e) => setNewQuestion({ ...newQuestion, difficulty: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Question Statement
                </label>
                <textarea
                  rows={2}
                  required
                  value={newQuestion.question_text}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question_text: e.target.value })}
                  placeholder="Enter the full question prompt..."
                  className="w-full p-3 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              {newQuestion.round_type === 'oa' && (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Multiple Choice Options (OA only)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {newQuestion.options.map((opt, i) => (
                      <input
                        key={i}
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const updated = [...newQuestion.options];
                          updated[i] = e.target.value;
                          setNewQuestion({ ...newQuestion, options: updated });
                        }}
                        placeholder={`Option ${String.fromCharCode(65 + i)}`}
                        className="px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Correct Answer / Key Solution
                  </label>
                  <input
                    type="text"
                    required
                    value={newQuestion.correct_answer}
                    onChange={(e) => setNewQuestion({ ...newQuestion, correct_answer: e.target.value })}
                    placeholder="Correct MCQ option or key technical solution"
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Solution Explanation & Rubric
                  </label>
                  <input
                    type="text"
                    value={newQuestion.explanation}
                    onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                    placeholder="Step-by-step logic shown to candidates in post-round review"
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                >
                  Save Question to Database
                </button>
              </div>
            </form>
          </div>

          {/* Existing Questions List */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Browse Question Bank ({questions.length})
            </h3>
            <div className="space-y-2">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#0E1424] border border-[#1F293D] flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-600/20 text-indigo-300 uppercase">
                        {q.round_type}
                      </span>
                      <span className="text-xs font-bold text-white">{q.topic}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({q.difficulty})</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">{q.question_text}</p>
                  </div>
                  <span className="text-[11px] text-emerald-400 shrink-0 font-mono">
                    Ans: {q.correct_answer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ------------------- TAB 6: CANDIDATE DIRECTORY ------------------- */}
      {activeTab === 'candidates' && (
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-base font-bold text-white">
            Registered Student Placement Candidates ({candidates.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1F293D] text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3">Candidate</th>
                  <th className="pb-3">University</th>
                  <th className="pb-3">Degree & Batch</th>
                  <th className="pb-3">Simulations</th>
                  <th className="pb-3">Peak Readiness</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F293D]/50 text-slate-300">
                {candidates.map((c) => (
                  <tr key={c.id} className="hover:bg-[#151D2F]/50 transition-colors">
                    <td className="py-3">
                      <p className="font-semibold text-white">{c.full_name}</p>
                      <p className="text-[11px] text-slate-500">{c.email}</p>
                    </td>
                    <td className="py-3 text-slate-300">{c.college}</td>
                    <td className="py-3 text-slate-400">
                      {c.degree} ({c.graduation_year})
                    </td>
                    <td className="py-3 font-mono">{c.total_simulations}</td>
                    <td className="py-3 font-mono font-bold text-emerald-400">
                      {c.highest_readiness ? `${c.highest_readiness}/100` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
