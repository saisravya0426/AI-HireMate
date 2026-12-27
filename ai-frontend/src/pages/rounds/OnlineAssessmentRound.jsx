import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, Bookmark, ArrowRight, ArrowLeft, Send, AlertCircle } from 'lucide-react';

export default function OnlineAssessmentRound({ round, content, onSubmitRound, timeLimitMinutes = 20 }) {
  const questions = content?.questions || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionId: selectedOption }
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(timeLimitMinutes * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinalSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Reset when questions change
  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setMarkedForReview(new Set());
  }, [questions]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentIndex];

  const handleSelectOption = (option) => {
    if (!currentQ) return;
    setAnswers({
      ...answers,
      [currentQ.id]: option
    });
  };

  const handleToggleMarkReview = () => {
    if (!currentQ) return;
    const nextSet = new Set(markedForReview);
    if (nextSet.has(currentQ.id)) {
      nextSet.delete(currentQ.id);
    } else {
      nextSet.add(currentQ.id);
    }
    setMarkedForReview(nextSet);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setShowConfirmModal(false);
    try {
      await onSubmitRound({
        answers
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!questions.length) {
    return (
      <div className="p-8 text-center text-slate-400 text-xs">
        Loading assessment questions...
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Left: Main Question Interface */}
      <div className="flex-1 flex flex-col justify-between p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
        <div>
          {/* Top Header of Question */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1F293D] mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-400 font-mono">
                QUESTION {currentIndex + 1} OF {questions.length}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#151D2F] text-slate-300">
                {currentQ.topic || 'General Aptitude'}
              </span>
            </div>

            {/* Timer */}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-semibold ${
              timeLeft < 300 ? 'bg-red-500/10 text-red-400 border border-red-500/30 animate-pulse' : 'bg-[#151D2F] text-slate-300 border border-[#1F293D]'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="text-sm font-medium text-white mb-6 leading-relaxed">
            {currentQ.question_text}
          </div>

          {/* Multiple-Choice Options */}
          <div className="space-y-3">
            {currentQ.options && currentQ.options.map((option, idx) => {
              const isSelected = answers[currentQ.id] === option;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option)}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white font-medium shadow-sm'
                      : 'bg-[#0A0E1A] border-[#1F293D] text-slate-300 hover:text-white hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-[#151D2F] text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-[#1F293D] mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151D2F] hover:bg-[#1E293B] text-slate-300 text-xs font-semibold disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous
            </button>

            <button
              onClick={handleToggleMarkReview}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                markedForReview.has(currentQ.id)
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-[#151D2F] border-[#1F293D] text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {markedForReview.has(currentQ.id) ? 'Marked' : 'Mark for Review'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                Next Question
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setShowConfirmModal(true)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/30 transition-all hover:scale-[1.02]"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Assessment
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right: Question Palette & Navigation */}
      <div className="w-full lg:w-72 p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col justify-between shrink-0 shadow-xl">
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
            Question Palette
          </h3>

          <div className="grid grid-cols-5 gap-2 mb-6">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isMarked = markedForReview.has(q.id);
              const isCurrent = currentIndex === idx;

              let btnClass = 'bg-[#0A0E1A] text-slate-400 border-[#1F293D]';
              if (isCurrent) {
                btnClass = 'ring-2 ring-indigo-500 text-white bg-indigo-600/30 border-indigo-400';
              } else if (isMarked) {
                btnClass = 'bg-amber-500/20 text-amber-300 border-amber-500/40';
              } else if (isAnswered) {
                btnClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 rounded-lg border text-xs font-mono font-bold transition-all ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Palette Legend */}
          <div className="space-y-2 text-[11px] text-slate-400 pt-4 border-t border-[#1F293D]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40"></span>
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500/20 border border-amber-500/40"></span>
              <span>Marked for Review ({markedForReview.size})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#0A0E1A] border border-[#1F293D]"></span>
              <span>Not Answered ({questions.length - answeredCount})</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowConfirmModal(true)}
          disabled={isSubmitting}
          className="w-full mt-6 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {isSubmitting ? 'Evaluating...' : 'Submit Assessment'}
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-400" />
              Submit Assessment?
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              You have answered <span className="text-white font-semibold">{answeredCount} of {questions.length}</span> questions.
              {questions.length - answeredCount > 0 && (
                <span className="text-amber-400 block mt-1">
                  Warning: You have {questions.length - answeredCount} unanswered questions.
                </span>
              )}
            </p>
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg bg-[#151D2F] text-slate-300 text-xs font-semibold"
              >
                Keep Practicing
              </button>
              <button
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md"
              >
                Confirm Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
