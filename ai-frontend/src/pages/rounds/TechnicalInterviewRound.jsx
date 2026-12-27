import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/client';
import {
  Cpu,
  Mic,
  MicOff,
  Send,
  Volume2,
  Sparkles,
  MessageSquare,
  HelpCircle,
  Clock,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  FileText,
  UploadCloud,
  FileCheck,
  RefreshCw,
  X,
  Layers,
  Code2,
  Briefcase,
  Terminal,
  ChevronRight
} from 'lucide-react';

export default function TechnicalInterviewRound({
  round,
  content,
  onSubmitRound,
  companyName = 'Company',
  roleTitle = 'Software Engineer',
  onQuestionsUpdated
}) {
  const { sessionId } = useParams();

  // Questions state - either passed from parent or initialized
  const [questions, setQuestions] = useState(content?.questions || []);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [transcript, setTranscript] = useState([]);
  const [candidateAnswer, setCandidateAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState(null);

  // Resume states
  const [resumeData, setResumeData] = useState(content?.resume_data || null);
  const [isResumeBased, setIsResumeBased] = useState(Boolean(content?.is_resume_based));
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [resumePasteText, setResumePasteText] = useState('');
  const [activeResumeTab, setActiveResumeTab] = useState('upload'); // 'upload' | 'paste'
  const [isProcessingResume, setIsProcessingResume] = useState(false);
  const [resumeUploadError, setResumeUploadError] = useState('');

  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');
  const fileInputRef = useRef(null);

  // Synchronize when content prop updates from outside
  useEffect(() => {
    if (content?.questions && content.questions.length > 0) {
      setQuestions(content.questions);
    }
    if (content?.resume_data) {
      setResumeData(content.resume_data);
    }
    if (typeof content?.is_resume_based === 'boolean') {
      setIsResumeBased(content.is_resume_based);
    }
  }, [content]);

  // Prompt resume upload modal on round entry if no resume has been provided yet
  useEffect(() => {
    const hasExistingResume = Boolean(
      content?.has_resume ||
      content?.is_resume_based ||
      (content?.resume_data && Object.keys(content.resume_data).length > 0)
    );

    if (!hasExistingResume) {
      // Auto open modal on entering round
      const timer = setTimeout(() => setShowResumeModal(true), 400);
      return () => clearTimeout(timer);
    }
  }, [content?.has_resume, content?.is_resume_based]);

  const currentQuestion = questions[currentQIndex] || {
    id: 'tech-fallback',
    topic: 'Data Structures & System Architecture',
    question_text: 'Explain how you design high-throughput cache invalidation for distributed services. Compare Redis write-through vs write-behind caching under concurrent read-write loads.',
    rubric: { keywords: ['cache', 'redis', 'concurrency', 'invalidation', 'write-through', 'latency'] }
  };

  // Sync first question to transcript when question index changes
  useEffect(() => {
    if (currentQuestion?.question_text) {
      setTranscript([
        {
          speaker: 'interviewer',
          text: currentQuestion.question_text
        }
      ]);
      setCandidateAnswer('');
      setLatestFeedback(null);
    }
  }, [currentQIndex, questions]);

  // Clean Web Speech API without duplicate word bug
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
        setCandidateAnswer(fullDisplay);
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
      recognitionRef.current = recognition;
    }
  }, []);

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
        finalTranscriptRef.current = candidateAnswer.trim();
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (err) {
        console.error('Mic start error:', err);
        setIsRecording(false);
      }
    }
  };

  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleManualTextChange = (e) => {
    setCandidateAnswer(e.target.value);
    finalTranscriptRef.current = e.target.value;
  };

  // Upload or Submit Resume Handler
  const handleResumeSubmit = async (e) => {
    if (e) e.preventDefault();
    setResumeUploadError('');

    if (activeResumeTab === 'upload' && !resumeFile) {
      setResumeUploadError('Please choose a PDF or TXT resume file first.');
      return;
    }

    if (activeResumeTab === 'paste' && (!resumePasteText || resumePasteText.trim().length < 30)) {
      setResumeUploadError('Please paste your resume details (skills, projects, experience).');
      return;
    }

    try {
      setIsProcessingResume(true);
      const formData = new FormData();

      if (activeResumeTab === 'upload' && resumeFile) {
        formData.append('resume', resumeFile);
      } else {
        formData.append('resumeText', resumePasteText.trim());
      }

      const res = await api.post(`/simulations/${sessionId}/rounds/${round.id}/resume`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data?.success) {
        setResumeData(res.data.resume_data);
        setIsResumeBased(true);
        if (Array.isArray(res.data.questions) && res.data.questions.length > 0) {
          setQuestions(res.data.questions);
          setCurrentQIndex(0);
          if (onQuestionsUpdated) {
            onQuestionsUpdated({
              questions: res.data.questions,
              resume_data: res.data.resume_data,
              is_resume_based: true,
              has_resume: true
            });
          }
        }
        setShowResumeModal(false);
        setResumeFile(null);
        setResumePasteText('');
      }
    } catch (err) {
      console.error('Resume upload error:', err);
      setResumeUploadError(err.response?.data?.error || 'Failed to parse resume and generate technical questions.');
    } finally {
      setIsProcessingResume(false);
    }
  };

  // Load sample resume for instant 1-click testing
  const handleLoadSampleResume = () => {
    const sample = `SOWMYA SHARMA
Email: sowmya.dev@example.com | GitHub: github.com/sowmya-eng | Portfolio: sowmyadev.io
B.Tech in Computer Science and Engineering — CGPA: 8.9/10

TECHNICAL SKILLS:
- Programming Languages: Python, JavaScript, TypeScript, C++, Go, Java, SQL
- Web & Backend: React.js, Next.js, Node.js, Express, FastAPI, GraphQL, REST APIs
- Databases & Caching: PostgreSQL, MongoDB, Redis, Elasticsearch
- Cloud & DevOps: Docker, Kubernetes, AWS (S3, EC2, Lambda), GitHub Actions, CI/CD, Kafka
- Core CS: Distributed Systems, Operating Systems, Database Internals, DSA, Concurrency

KEY PROJECTS:
1. Distributed Event-Driven Order Processing Engine (Go, Kafka, Redis, PostgreSQL, Docker)
- Architected high-throughput microservices pipeline processing 12,000 orders/second with idempotency keys.
- Implemented distributed locking using Redis Redlock algorithm to eliminate double-spend race conditions.
- Utilized Apache Kafka partitioning to guarantee strict sequential message delivery across multiple worker nodes.

2. Real-Time Collaborative Code Editor & Sandbox (React, WebSockets, Node.js, WebAssembly, Docker)
- Engineered operational transformation (OT) and CRDT sync allowing up to 50 concurrent engineers to code concurrently.
- Isolated untrusted user code execution in ephemeral Docker containers with strict CPU/memory cgroups limits.
- Reduced WebSocket packet latency by 35% through custom binary protobuf serialization over TCP.

3. AI Semantic Resume & Candidate Readiness Evaluator (Python, FastAPI, PyTorch, Sentence Transformers)
- Built NLP parsing pipeline extracting competencies, project architectures, and tech stacks with 94% precision.
- Fine-tuned transformer embeddings to perform cosine semantic similarity scoring against job profiles.`;

    setActiveResumeTab('paste');
    setResumePasteText(sample);
  };

  // Submit adaptive conversational answer turn
  const handleSendResponse = async () => {
    if (!candidateAnswer.trim() || isThinking) return;

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    }

    const currentText = candidateAnswer.trim();
    const newTranscript = [
      ...transcript,
      { speaker: 'candidate', text: currentText }
    ];
    setTranscript(newTranscript);
    setCandidateAnswer('');
    finalTranscriptRef.current = '';
    setIsThinking(true);

    try {
      const response = await api.post(`/simulations/${sessionId}/rounds/${round.id}/adaptive-turn`, {
        transcript: newTranscript,
        latestAnswer: currentText,
        questionContext: currentQuestion.question_text,
        company: companyName,
        role: roleTitle,
        currentQuestion
      });

      const follow_up_question = response.data.follow_up_question || response.data.followUp;
      const feedback = response.data.feedback || response.data.evaluation?.observation;
      const score = response.data.score || response.data.evaluation?.score;

      setTranscript(prev => [
        ...prev,
        {
          speaker: 'interviewer',
          text: follow_up_question || 'How would your chosen architecture scale under heavy write traffic?',
          isFollowUp: true
        }
      ]);

      setLatestFeedback({
        score: score || 75,
        notes: feedback || 'Solid technical rationale. Defend your trade-off decisions below.'
      });

      // Auto speak follow-up
      if (follow_up_question) {
        speakText(follow_up_question);
      }
    } catch (err) {
      console.error('Turn submission error:', err);
      // Fallback follow-up
      setTranscript(prev => [
        ...prev,
        {
          speaker: 'interviewer',
          text: `Under high concurrency, how would your chosen data structure or system design prevent race conditions and maintain atomic invariants?`,
          isFollowUp: true
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  // Final round submission
  const handleFinalSubmit = async () => {
    try {
      setIsEvaluating(true);
      await onSubmitRound({
        transcript,
        questionsAnswered: currentQIndex + 1,
        totalQuestions: questions.length,
        is_resume_based: isResumeBased,
        resume_summary: resumeData?.headline || 'Candidate Technical Defense'
      });
    } catch (err) {
      console.error('Round submission error:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Resume Grounding Status Card */}
      <div className="p-4 rounded-2xl bg-[#0E1424] border border-[#1F293D] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className={`p-2.5 rounded-xl border ${
            isResumeBased
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}>
            {isResumeBased ? <FileCheck className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">
                {isResumeBased ? 'Resume-Personalized Technical Interview' : 'Standard Algorithmic & Systems Interview'}
              </h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                isResumeBased
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {isResumeBased ? 'Active • Grounded in Your Resume' : 'Standard Mode'}
              </span>
            </div>

            {isResumeBased && resumeData ? (
              <p className="text-xs text-slate-300 mt-0.5">
                Questions customized from your projects:{' '}
                <span className="text-indigo-300 font-medium">
                  {resumeData.projects?.map(p => p.title).slice(0, 2).join(' • ') || 'Verified Projects'}
                </span>
                {resumeData.all_skills?.length > 0 && (
                  <span className="text-slate-400 ml-1.5 font-mono text-[11px]">
                    ({resumeData.all_skills.slice(0, 5).join(', ')}...)
                  </span>
                )}
              </p>
            ) : (
              <p className="text-xs text-slate-400 mt-0.5">
                Upload your resume to have the AI interviewer ask questions directly about your real projects and tech stack for {companyName}.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setShowResumeModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-semibold transition-all hover:scale-[1.02] cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-indigo-400" />
            <span>{isResumeBased ? 'Change / Update Resume' : 'Upload Resume for Tailored Questions'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Interviewer & Transcript | Right Candidate Response Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Interviewer Avatar, Dynamic Questions Tabs & Live Transcript */}
        <div className="lg:col-span-7 space-y-4">
          {/* Question Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-1 border-b border-[#1F293D]">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              Focus Question:
            </span>
            {questions.map((q, idx) => (
              <button
                key={q.id || idx}
                onClick={() => setCurrentQIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  currentQIndex === idx
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-[#151D2F] text-slate-300 border border-[#1F293D] hover:bg-[#1E293B]'
                }`}
              >
                <span>Q{idx + 1}</span>
                {q.is_resume_tailored && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" title="Customized from your resume"></span>
                )}
              </button>
            ))}

            {currentQuestion.project_focus && (
              <span className="ml-auto text-[11px] px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium">
                🎯 {currentQuestion.project_focus}
              </span>
            )}
          </div>

          {/* AI Evaluator Card */}
          <div className="p-4 rounded-2xl bg-[#0E1424] border border-[#1F293D] shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
                  <Cpu className="w-5 h-5" />
                </div>
                {isThinking && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-indigo-400 animate-ping"></span>
                )}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-2">
                  <span>AI Technical Evaluator</span>
                  <span className="text-[10px] text-slate-400 font-normal">({companyName} Engineering Panel)</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  {isThinking
                    ? 'Analyzing code architecture & evaluating defense...'
                    : 'Listening & evaluating technical rigor and trade-offs...'}
                </p>
              </div>
            </div>

            <button
              onClick={() => speakText(currentQuestion.question_text)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151D2F] border border-[#1F293D] hover:bg-[#1E293B] text-slate-300 text-xs font-medium transition-all"
              title="Listen to interviewer voice"
            >
              <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-indigo-400 animate-pulse' : 'text-slate-400'}`} />
              <span>{isSpeaking ? 'Speaking...' : 'Listen to Audio'}</span>
            </button>
          </div>

          {/* Dynamic Technical Topic Badge */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-xs">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-semibold text-slate-300">{currentQuestion.topic || 'System & Algorithmic Design'}</span>
            </div>
            {currentQuestion.difficulty && (
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-mono">
                {currentQuestion.difficulty}
              </span>
            )}
          </div>

          {/* Conversation Transcript Stream */}
          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {transcript.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl text-xs leading-relaxed transition-all ${
                  item.speaker === 'interviewer'
                    ? item.isFollowUp
                      ? 'bg-purple-950/20 border border-purple-500/30 text-purple-100 ml-0 mr-4'
                      : 'bg-[#0E1424] border border-[#1F293D] text-slate-200 ml-0 mr-4 shadow-sm'
                    : 'bg-indigo-950/30 border border-indigo-500/30 text-indigo-100 ml-4 mr-0 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-white/5">
                  <span className={`font-bold tracking-wide uppercase text-[10px] ${
                    item.speaker === 'interviewer'
                      ? item.isFollowUp ? 'text-purple-400' : 'text-slate-400'
                      : 'text-indigo-400'
                  }`}>
                    {item.speaker === 'interviewer'
                      ? item.isFollowUp ? 'AI Follow-Up Question' : 'AI Interviewer'
                      : 'Candidate (You)'}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Turn {idx + 1}</span>
                </div>
                <p className="whitespace-pre-wrap">{item.text}</p>
              </div>
            ))}

            {isThinking && (
              <div className="p-3.5 rounded-xl bg-[#0E1424] border border-indigo-500/30 text-xs text-indigo-300 flex items-center gap-2 animate-pulse">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
                Interviewer is evaluating your response against system design principles...
              </div>
            )}
          </div>

          {/* Real-time Technical Defense Feedback Pill */}
          {latestFeedback && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2.5 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white">Defense Evaluation ({latestFeedback.score}%): </span>
                {latestFeedback.notes}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (5 cols): Candidate Defense Input, Voice Recognition & Submission */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                  Candidate Verbal Response
                </h3>
                <p className="text-[11px] text-slate-400">
                  Speak via microphone or formulate your technical defense below.
                </p>
              </div>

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

            {isRecording && (
              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-[11px] text-red-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                Microphone active. Speak your architectural decisions & trade-offs clearly...
              </div>
            )}

            <textarea
              rows="8"
              value={candidateAnswer}
              onChange={handleManualTextChange}
              placeholder={
                isResumeBased
                  ? "Defend your design choices step-by-step. E.g., 'In my distributed order service, I chose Redis Redlock to maintain mutual exclusion across nodes because our write-path required sub-5ms latency...'"
                  : "Structure your technical explanation step-by-step. E.g. 'In chaining, each bucket holds a linked list of entries that share the same hash value...'"
              }
              className="w-full p-3.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed resize-none font-mono"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>
                Words: <strong className="text-white font-mono">{candidateAnswer.trim().split(/\s+/).filter(Boolean).length}</strong>
              </span>
              <button
                onClick={handleSendResponse}
                disabled={!candidateAnswer.trim() || isThinking}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs disabled:opacity-40 shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>Send Turn</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Rubric Criteria / Dynamic Focus */}
            <div className="p-3.5 rounded-xl bg-[#111827] border border-[#1F293D] text-[11px] text-slate-300 space-y-1.5">
              <p className="font-semibold text-indigo-300 flex items-center gap-1.5">
                <Briefcase className="w-3 h-3" />
                Technical Evaluation Focus for {companyName}:
              </p>
              {currentQuestion.rubric?.keywords ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentQuestion.rubric.keywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[#1F293D] text-slate-300 text-[10px] font-mono">
                      #{kw}
                    </span>
                  ))}
                </div>
              ) : (
                <>
                  <p>• Data structure internals & time/space asymptotics</p>
                  <p>• Trade-offs between memory overhead, CPU throughput, and consistency</p>
                  <p>• Concurrency hazards, race conditions, and distributed locking mechanisms</p>
                </>
              )}
            </div>

            {/* Submit Round Button */}
            <div className="pt-3 border-t border-[#1F293D]">
              <button
                onClick={handleFinalSubmit}
                disabled={isEvaluating || transcript.length < 2}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {isEvaluating ? 'Evaluating Technical Defense...' : 'Submit Technical Interview Round'}
              </button>
              {transcript.length < 2 && (
                <p className="text-[10px] text-slate-500 text-center mt-1.5">
                  Complete at least one exchange turn with the interviewer before final submission.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= RESUME UPLOAD / PASTE MODAL ================= */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-2xl bg-[#0E1424] border border-[#1F293D] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#1F293D] flex items-center justify-between bg-[#111827]/50">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Upload Resume for Dynamic Technical Interview
                  </h3>
                  <p className="text-xs text-slate-400">
                    The AI will extract your projects and tech stack to ask real-world questions tailored to {companyName}.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowResumeModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1F293D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Tab Selector */}
              <div className="flex border-b border-[#1F293D]">
                <button
                  type="button"
                  onClick={() => setActiveResumeTab('upload')}
                  className={`pb-2.5 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
                    activeResumeTab === 'upload'
                      ? 'border-indigo-500 text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Upload PDF / TXT
                </button>
                <button
                  type="button"
                  onClick={() => setActiveResumeTab('paste')}
                  className={`pb-2.5 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
                    activeResumeTab === 'paste'
                      ? 'border-indigo-500 text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-4 h-4" />
                  Paste Resume Text
                </button>
                <button
                  type="button"
                  onClick={handleLoadSampleResume}
                  className="ml-auto text-xs text-indigo-300 hover:text-indigo-200 font-medium underline flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Use Sample NIT CSE Resume
                </button>
              </div>

              {/* Tab 1: File Upload */}
              {activeResumeTab === 'upload' && (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#1F293D] hover:border-indigo-500/60 bg-[#0A0E1A] p-8 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-indigo-950/10"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt"
                    onChange={(e) => setResumeFile(e.target.files[0] || null)}
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center mb-3">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  {resumeFile ? (
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-emerald-400 flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> {resumeFile.name}
                      </p>
                      <p className="text-xs text-slate-400 font-mono">
                        {(resumeFile.size / 1024).toFixed(1)} KB • Ready for AI extraction
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-200">
                        Click to browse or drag & drop your resume file
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Supports PDF and TXT (up to 10MB)
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Paste Text */}
              {activeResumeTab === 'paste' && (
                <div className="space-y-2">
                  <textarea
                    rows="9"
                    value={resumePasteText}
                    onChange={(e) => setResumePasteText(e.target.value)}
                    placeholder="Paste your resume contents here including: Technical Skills (Python, React, AWS, Docker), Projects (title, architecture, technologies used), and Experience..."
                    className="w-full p-3.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed font-mono resize-none"
                  />
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      Characters: <strong className="text-white font-mono">{resumePasteText.length}</strong>
                    </span>
                    <span>Contains skills, frameworks, & project titles</span>
                  </div>
                </div>
              )}

              {/* Error Alert */}
              {resumeUploadError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{resumeUploadError}</span>
                </div>
              )}

              {/* Company Note */}
              <div className="p-3.5 rounded-xl bg-[#111827] border border-[#1F293D] text-xs text-slate-300 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">How this works for {companyName}:</strong> Our NLP engine extracts your project architecture, tech stack, and systems decisions. The AI interviewer then probes your specific implementation choices, database bottlenecks, concurrency bugs, and scaling trade-offs as a real {companyName} engineering lead would.
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-[#1F293D] bg-[#111827]/50 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-[#1F293D] transition-colors"
              >
                Skip & Use Standard Questions
              </button>

              <button
                type="button"
                onClick={handleResumeSubmit}
                disabled={isProcessingResume}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50 cursor-pointer"
              >
                {isProcessingResume ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing Resume & Crafting Questions...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Resume Questions</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
