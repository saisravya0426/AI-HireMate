import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import {
  Sparkles,
  Shield,
  Cpu,
  Database,
  CheckCircle2,
  Star,
  MessageSquare,
  Send,
  Check,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RefreshCw,
  HeartHandshake
} from 'lucide-react';

export default function Footer() {
  const { user } = useAuth();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState('Simulation Realism & Company Patterns');
  const [name, setName] = useState(user?.full_name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Update name/email if user logs in
  React.useEffect(() => {
    if (user) {
      if (!name) setName(user.full_name || '');
      if (!email) setEmail(user.email || '');
    }
  }, [user]);

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!message || message.trim().length < 5) {
      setErrorMsg('Please share a few words about your experience (minimum 5 characters).');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/feedback', {
        rating,
        category,
        message: message.trim(),
        user_name: name || user?.full_name || 'Candidate',
        user_email: email || user?.email || 'candidate@hiremate.ai'
      });
      setSubmitted(true);
      setMessage('');
      setTimeout(() => {
        // Keep submitted open for a few seconds
      }, 5000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const starLabels = {
    1: 'Needs Major Work',
    2: 'Below Expectations',
    3: 'Average Experience',
    4: 'Very Good & Helpful',
    5: 'Outstanding / Placement-Ready'
  };

  return (
    <footer className="border-t border-[#1F293D] bg-[#080C15] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                AI <span className="text-indigo-400">HireMate</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              AI-powered company-specific hiring simulator. Helping college students and job seekers master online assessments, live coding rounds, group discussions, technical defense, and behavioral interviews with actionable feedback.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Database className="w-3.5 h-3.5 text-indigo-400" /> PostgreSQL
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Cpu className="w-3.5 h-3.5 text-violet-400" /> Python FastAPI
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Scikit-Learn NLP
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/companies" className="hover:text-white transition-colors">
                  Explore Companies
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-white transition-colors">
                  Performance History
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition-colors">
                  Profile & Skills
                </Link>
              </li>
            </ul>
          </div>

          {/* 5-Round Pipeline */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Recruitment Rounds
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> Online Assessment (OA)
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> Hands-On Coding Round
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> Group Discussion (GD)
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> Adaptive Technical Interview
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> HR & STAR Behavioral
              </li>
            </ul>
          </div>
        </div>

        {/* FEEDBACK SECTION */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#0E1424] to-[#121A2F] border border-[#1F293D] overflow-hidden">
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>How is your preparation experience?</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Community Feedback
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Your feedback helps calibrate company question banks, compiler execution, and interview readiness rubrics.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setFeedbackOpen(!feedbackOpen);
                if (submitted) setSubmitted(false);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02] cursor-pointer shrink-0"
            >
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>{feedbackOpen ? 'Hide Feedback Form' : 'Give Platform Feedback'}</span>
              {feedbackOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Collapsible Feedback Form */}
          {feedbackOpen && (
            <div className="p-5 sm:p-6 border-t border-[#1F293D] bg-[#0A0E1A]">
              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">Thank You for Your Feedback!</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                    Your evaluation has been stored in the AI HireMate database and forwarded to platform administrators to enhance simulation fidelity.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFeedbackOpen(false);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold border border-emerald-500/30 transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitFeedback} className="space-y-4 max-w-2xl">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Rating Stars */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Overall Rating:
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-1 text-slate-600 hover:text-amber-400 transition-colors cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 transition-all ${
                                (hoverRating || rating) >= star
                                  ? 'text-amber-400 fill-amber-400 scale-110'
                                  : 'text-slate-600'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-amber-300 ml-2">
                        {starLabels[hoverRating || rating]}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Category & Identity */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
                      >
                        <option value="Simulation Realism & Company Patterns">Simulation Realism</option>
                        <option value="Coding Round & Real Compiler">Coding Round & Compiler</option>
                        <option value="Technical & HR Interview Questions">Technical / HR Questions</option>
                        <option value="Group Discussion AI">Group Discussion AI</option>
                        <option value="General Experience">General Platform Feedback</option>
                        <option value="Bug Report">Bug Report</option>
                        <option value="Feature Request">Feature Request</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Jane"
                        className="w-full px-3 py-2 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Your Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. candidate@domain.edu"
                        className="w-full px-3 py-2 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Message Comments */}
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Feedback & Recommendations:
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What did you like about the recruitment rounds? Did any question feel inaccurate or did compiler output need refinement? Share your honest review..."
                      className="w-full p-3 rounded-xl bg-[#0E1424] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <p className="text-[11px] text-slate-500">
                      Feedback is stored in the PostgreSQL database and reviewed on the Admin Portal.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving to Database...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Feedback</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Ethical Disclaimer & Bottom bar */}
        <div className="pt-8 border-t border-[#1F293D] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-2xl text-slate-400">
            <span className="font-medium text-slate-400">Simulation Disclaimer:</span> Recruitment rounds, patterns, and question formats presented on AI HireMate are simulations derived from public placement archives and industry practices. AI HireMate is not affiliated with, endorsed by, or representing any company.
          </p>
          <p className="text-slate-400 shrink-0">
            © {new Date().getFullYear()} AI HireMate. Prepare Smarter. Practice Better. Get Hired.
          </p>
        </div>
      </div>
    </footer>
  );
}
