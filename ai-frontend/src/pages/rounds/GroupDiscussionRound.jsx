import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  Mic,
  MicOff,
  Send,
  Clock,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Volume2
} from 'lucide-react';

export default function GroupDiscussionRound({ round, content, onSubmitRound, timeLimitMinutes = 15 }) {
  const topic = content?.topic || {
    id: 'gd-topic-001',
    title: 'Generative AI in Software Engineering: Augmenting Productivity vs. Displacing Entry-Level Developers',
    context_brief: 'With modern AI assistants generating code and test suites rapidly, the tech industry is divided between rapid productivity gains and fears of shallow algorithmic understanding.',
    key_talking_points: [
      'Productivity gains in boilerplate code vs deep architecture',
      'Diminished debugging depth if fundamentals are neglected',
      'The evolution of developers into system orchestrators'
    ],
    ai_peer_opinions: [
      {
        speaker: 'Arjun (AI Peer 1 - Pro-Automation)',
        statement: 'Generative AI is a force multiplier rather than a job killer. In our projects, it reduced boilerplate development by 40%, allowing juniors to learn distributed systems and WebSocket streaming much earlier.'
      },
      {
        speaker: 'Priya (AI Peer 2 - Cautious Fundamentals)',
        statement: 'While speed is valuable, relying on AI before mastering memory locality and time complexity creates developers who cannot debug production outages when the AI hallucinates a race condition.'
      }
    ]
  };

  const [candidateText, setCandidateText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimitMinutes * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');

  // Initialize Web Speech API cleanly without interim repetition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscriptRef.current += (finalTranscriptRef.current ? ' ' : '') + chunk.trim();
          } else {
            interimTranscript += chunk;
          }
        }
        const fullDisplay = (finalTranscriptRef.current + (interimTranscript ? ' ' + interimTranscript : '')).trim();
        setCandidateText(fullDisplay);
      };

      recognition.onerror = (event) => {
        console.warn('[Web Speech Error]:', event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const toggleRecording = () => {
    if (!speechSupported) {
      alert('Speech Recognition is not supported in this browser. Please type your response.');
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        finalTranscriptRef.current = candidateText.trim();
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (err) {
        console.warn('Speech start error:', err);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleManualTextChange = (e) => {
    setCandidateText(e.target.value);
    finalTranscriptRef.current = e.target.value;
  };

  const handleSubmit = async () => {
    if (!candidateText.trim()) {
      alert('Please provide your argument or perspective before submitting the round.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitRound({
        topicTitle: topic.title,
        candidateTranscript: candidateText,
        peerTranscripts: topic.ai_peer_opinions || []
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const wordCount = candidateText.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Left Column: Topic Brief & AI Peer Transcripts */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl overflow-y-auto">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1F293D]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Group Discussion Room (Simulation)
              </span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#151D2F] border border-[#1F293D] font-mono text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Topic Brief */}
          <div className="p-4 rounded-xl bg-[#0A0E1A] border border-[#1F293D] space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
              Discussion Topic & Case
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
              {topic.title}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {topic.context_brief}
            </p>
          </div>

          {/* AI Peer Arguments */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
              Simulated Peer Contributions
            </h3>

            {topic.ai_peer_opinions && topic.ai_peer_opinions.map((peer, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#111827] border border-[#1F293D] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300">
                    {peer.speaker}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Opening Turn</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "{peer.statement}"
                </p>
              </div>
            ))}
          </div>

          {/* Key Talking Points */}
          {topic.key_talking_points && (
            <div className="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/15 space-y-1.5 text-xs">
              <p className="font-semibold text-indigo-300">Suggested Angles to Address:</p>
              <ul className="list-disc list-inside text-slate-400 text-[11px] space-y-1">
                {topic.key_talking_points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Candidate's Speech & Articulation Input */}
      <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1F293D]">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Your Verbal Contribution
              </h3>
              <p className="text-[11px] text-slate-400">
                Speak via microphone (speech-to-text) or type your argument.
              </p>
            </div>

            {/* Microphone Toggle Button */}
            <button
              onClick={toggleRecording}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isRecording
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                  : 'bg-[#151D2F] text-slate-300 border border-[#1F293D] hover:bg-[#1E293B]'
              }`}
            >
              {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-indigo-400" />}
              {isRecording ? 'Listening...' : 'Voice Input'}
            </button>
          </div>

          {/* Recording indicator */}
          {isRecording && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-[11px] text-red-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              Microphone active. Speak your argument clearly...
            </div>
          )}

          {/* Textarea for Candidate Response */}
          <textarea
            rows="10"
            value={candidateText}
            onChange={handleManualTextChange}
            placeholder="Address the peer arguments. For example: 'While I agree with Arjun that AI accelerates development, I believe Priya makes an essential point regarding debugging depth. For instance...'"
            className="w-full p-3.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed resize-none"
          />

          {/* Metrics & Guidelines */}
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Word count: <strong className="text-white font-mono">{wordCount}</strong> words</span>
            <span className={wordCount >= 30 ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
              {wordCount >= 30 ? '✓ Adequate depth' : 'Aim for 30+ substantive words'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#111827] border border-[#1F293D] text-[11px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300">GD Real Evaluation Focus:</p>
            <p>• Semantic relevance to prompt (Generative AI & engineering)</p>
            <p>• Logical structure & argument reasoning (causes, trade-offs, solutions)</p>
            <p>• Conversational etiquette (addressing peer perspectives)</p>
          </div>
        </div>

        {/* Submit Round Button */}
        <div className="pt-4 border-t border-[#1F293D] mt-6">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !candidateText.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            {isSubmitting ? 'Evaluating Contribution...' : 'Submit Group Discussion Round'}
          </button>
        </div>
      </div>
    </div>
  );
}
