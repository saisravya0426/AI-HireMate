import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/client';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  Zap,
  Code2,
  Users,
  Cpu,
  MessageSquare,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import OnlineAssessmentRound from './rounds/OnlineAssessmentRound';
import CodingRound from './rounds/CodingRound';
import GroupDiscussionRound from './rounds/GroupDiscussionRound';
import TechnicalInterviewRound from './rounds/TechnicalInterviewRound';
import HRInterviewRound from './rounds/HRInterviewRound';

export default function SimulationDashboard() {
  const { sessionId } = useParams();
  const [searchParams] = useSearchParams();
  const standaloneRound = searchParams.get('round');

  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [rounds, setRounds] = useState([]);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [roundContent, setRoundContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmissionFeedback, setLastSubmissionFeedback] = useState(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await api.get(`/simulations/${sessionId}`);
        const sess = res.data.session;
        setSession(sess);
        setRounds(sess.rounds || []);

        let targetIndex = sess.current_round_index || 0;
        if (standaloneRound) {
          const matchIdx = sess.rounds?.findIndex(r => r.round_type === standaloneRound);
          if (matchIdx !== -1) targetIndex = matchIdx;
        }

        setCurrentRoundIndex(targetIndex);
      } catch (err) {
        console.error('[Simulation load error]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId, standaloneRound]);

  // When round changes, load its questions and content
  useEffect(() => {
    const fetchRoundContent = async () => {
      const activeRound = rounds[currentRoundIndex];
      if (!activeRound) return;

      try {
        const res = await api.get(`/simulations/${sessionId}/rounds/${activeRound.id}`);
        setRoundContent(res.data.content);
      } catch (err) {
        console.error('[Fetch round content error]:', err);
      }
    };

    if (rounds.length > 0) {
      fetchRoundContent();
    }
  }, [currentRoundIndex, rounds, sessionId]);

  const handleSubmitCurrentRound = async (responses) => {
    const activeRound = rounds[currentRoundIndex];
    if (!activeRound) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/simulations/${sessionId}/rounds/${activeRound.id}/submit`, {
        round_type: activeRound.round_type,
        responses
      });

      const submitData = res.data;
      setLastSubmissionFeedback(submitData);

      // If finished last round or session completed, navigate to final report
      if (submitData.is_session_completed || currentRoundIndex >= rounds.length - 1) {
        setTimeout(() => {
          navigate(`/simulation/${sessionId}/report`);
        }, 1200);
      } else {
        // Advance to next round after short delay
        setTimeout(() => {
          setLastSubmissionFeedback(null);
          setCurrentRoundIndex(prev => prev + 1);
        }, 1500);
      }
    } catch (err) {
      console.error('[Submit round error]:', err);
      alert('Failed to submit round evaluation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-400 text-xs">
        Loading simulation environment...
      </div>
    );
  }

  if (!session || rounds.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-400 text-xs">
        Simulation session not found.
      </div>
    );
  }

  const activeRound = rounds[currentRoundIndex] || rounds[0];

  const roundIcons = {
    oa: Zap,
    coding: Code2,
    gd: Users,
    technical: Cpu,
    hr: MessageSquare
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Session Breadcrumb & Progress Tracker */}
      <div className="p-4 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
            <Sparkles className="w-3 h-3" />
            Active Recruitment Simulation
          </div>
          <h1 className="text-base sm:text-lg font-bold text-white">
            {session.company_name} — {session.role_title}
          </h1>
        </div>

        {/* 5-Stage Stepper Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {rounds.map((r, idx) => {
            const Icon = roundIcons[r.round_type] || CheckCircle2;
            const isCompleted = idx < currentRoundIndex;
            const isCurrent = idx === currentRoundIndex;

            return (
              <div
                key={r.id}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isCurrent
                    ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                    : isCompleted
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                    : 'bg-[#151D2F] text-slate-400 border border-[#1F293D]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>R{idx + 1}: {r.round_type.toUpperCase()}</span>
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Immediate Round Submission Feedback Toast (if just submitted) */}
      {lastSubmissionFeedback && (
        <div className="p-4 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-xs text-white flex items-center justify-between shadow-lg animate-fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>
              <strong>Round {activeRound.round_type.toUpperCase()} Evaluated:</strong> Scored{' '}
              <span className="font-mono font-bold text-emerald-300">{lastSubmissionFeedback.score_percentage}%</span>.{' '}
              {lastSubmissionFeedback.is_session_completed
                ? 'All rounds completed! Navigating to Final AI Performance Analysis...'
                : 'Advancing to next recruitment round...'}
            </span>
          </div>
          <span className="font-mono text-[10px] text-indigo-300">Auto-proceeding</span>
        </div>
      )}

      {/* Round Sub-Bar */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{activeRound.title}</span> — dynamically tailored for {session.company_name}.
        </div>
      </div>

      {/* Dynamic Round Interface Container */}
      <div className="min-h-[580px]">
        {activeRound.round_type === 'oa' && (
          <OnlineAssessmentRound
            round={activeRound}
            content={roundContent}
            onSubmitRound={handleSubmitCurrentRound}
            timeLimitMinutes={activeRound.time_limit_minutes || 20}
          />
        )}

        {activeRound.round_type === 'coding' && (
          <CodingRound
            round={activeRound}
            content={roundContent}
            onSubmitRound={handleSubmitCurrentRound}
          />
        )}

        {activeRound.round_type === 'gd' && (
          <GroupDiscussionRound
            round={activeRound}
            content={roundContent}
            onSubmitRound={handleSubmitCurrentRound}
            timeLimitMinutes={activeRound.time_limit_minutes || 15}
          />
        )}

        {activeRound.round_type === 'technical' && (
          <TechnicalInterviewRound
            round={activeRound}
            content={roundContent}
            onSubmitRound={handleSubmitCurrentRound}
            companyName={session.company_name}
            roleTitle={session.role_title}
            onQuestionsUpdated={(updated) => setRoundContent(updated)}
          />
        )}

        {activeRound.round_type === 'hr' && (
          <HRInterviewRound
            round={activeRound}
            content={roundContent}
            onSubmitRound={handleSubmitCurrentRound}
            companyName={session.company_name}
            roleTitle={session.role_title}
            onQuestionsUpdated={(updated) => setRoundContent(updated)}
          />
        )}
      </div>
    </div>
  );
}
