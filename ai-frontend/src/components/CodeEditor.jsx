import React, { useState, useRef, useEffect } from 'react';
import { Play, Send, RefreshCw, CheckCircle2, XCircle, Clock, Zap, Cpu, Code2, AlertTriangle } from 'lucide-react';
import api from '../api/client';

export default function CodeEditor({
  problem,
  onCodeSubmitted,
  defaultLanguage = 'python'
}) {
  const [language, setLanguage] = useState(defaultLanguage);
  const [code, setCode] = useState('');
  const [activeTab, setActiveTab] = useState('testcases'); // 'testcases' | 'complexity' | 'compilation'
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runResults, setRunResults] = useState(null);
  const [compileError, setCompileError] = useState('');

  const textareaRef = useRef(null);

  // Initialize starter code when language or problem changes
  useEffect(() => {
    if (problem && problem.starter_code) {
      setCode(problem.starter_code[language] || problem.starter_code['python'] || '// Write your code here\n');
    }
  }, [problem, language]);

  // Handle Tab key for indentation in the editor
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart, selectionEnd, value } = e.target;
      const newValue = value.substring(0, selectionStart) + '  ' + value.substring(selectionEnd);
      setCode(newValue);

      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = selectionStart + 2;
        }
      }, 0);
    }
  };

  const handleResetCode = () => {
    if (problem && problem.starter_code) {
      setCode(problem.starter_code[language] || '');
    }
    setCompileError('');
    setRunResults(null);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setCompileError('');
    try {
      const testCases = problem.visible_test_cases || problem.test_cases || [];
      const res = await api.post('/coding/run', {
        language,
        code,
        testCases
      });

      const data = res.data;
      setRunResults(data);

      if (!data.success && data.error) {
        setCompileError(data.error);
        setActiveTab('testcases');
      } else {
        setCompileError('');
        setActiveTab('testcases');
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Compiler execution error';
      setCompileError(errMsg);
      setRunResults({
        success: false,
        score: 0,
        passed_count: 0,
        total_test_cases: (problem.visible_test_cases || []).length,
        results: [],
        complexity_feedback: {
          estimated_time_complexity: 'Compilation Failed',
          estimated_space_complexity: 'Compilation Failed',
          observation: errMsg
        }
      });
      setActiveTab('testcases');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (onCodeSubmitted) {
        await onCodeSubmitted({
          problemId: problem.id,
          language,
          code
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="flex flex-col h-full bg-[#0D121F] rounded-xl border border-[#1F293D] overflow-hidden shadow-2xl">
      {/* Editor Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#090D17] border-b border-[#1F293D]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Code2 className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-slate-200">Real Compiler:</span>
          </div>

          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setCompileError('');
              setRunResults(null);
            }}
            className="bg-[#151D2F] border border-[#1F293D] text-xs font-medium text-slate-200 rounded-lg px-2.5 py-1 focus:outline-none focus:border-indigo-500"
          >
            <option value="cpp">C++ (GCC 14 / g++ 16)</option>
            <option value="python">Python 3.14</option>
            <option value="javascript">JavaScript (Node.js 24)</option>
            <option value="java">Java (OpenJDK 21)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetCode}
            title="Reset code template"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#151D2F] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleRunCode}
            disabled={isRunning || isSubmitting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1E293B] hover:bg-[#283548] text-slate-200 border border-[#2D3B52] transition-colors disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 text-emerald-400 ${isRunning ? 'animate-spin' : ''}`} />
            {isRunning ? 'Compiling & Running...' : 'Run Code'}
          </button>

          <button
            onClick={handleSubmit}
            disabled={isRunning || isSubmitting}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            {isSubmitting ? 'Evaluating...' : 'Submit Code'}
          </button>
        </div>
      </div>

      {/* Editor Body with Line Numbers */}
      <div className="relative flex-1 flex overflow-hidden font-mono text-xs leading-relaxed">
        {/* Line Numbers */}
        <div className="w-12 py-3 bg-[#0A0E18] text-[#475569] select-none text-right pr-3 font-mono border-r border-[#1F293D]/60 shrink-0">
          {lines.map((_, i) => (
            <div key={i} className="h-5 leading-5">{i + 1}</div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
          className="flex-1 py-3 px-4 bg-transparent text-slate-100 resize-none focus:outline-none overflow-y-auto leading-5 font-mono selection:bg-indigo-600/40"
          placeholder="Write your algorithmic solution here..."
        />
      </div>

      {/* Bottom Results & Test Runner Pane */}
      <div className="h-60 border-t border-[#1F293D] bg-[#0A0E18] flex flex-col">
        {/* Tabs */}
        <div className="flex items-center justify-between px-4 bg-[#070B13] border-b border-[#1F293D] text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('testcases')}
              className={`px-3 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'testcases'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Test Results
            </button>
            <button
              onClick={() => setActiveTab('complexity')}
              className={`px-3 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'complexity'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Complexity Analysis
            </button>
          </div>

          {runResults && (
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" />
                {runResults.execution_time_ms || 18}ms
              </span>
              <span className={`font-semibold ${runResults.score === 100 ? 'text-emerald-400' : 'text-red-400'}`}>
                {runResults.passed_count}/{runResults.total_test_cases} Passed ({runResults.score}%)
              </span>
            </div>
          )}
        </div>

        {/* Tab Content */}
        <div className="flex-1 p-3 overflow-y-auto font-mono text-xs">
          {/* Compilation / Syntax Error Box */}
          {compileError && (
            <div className="p-3 mb-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 font-mono text-[11px] whitespace-pre-wrap leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold text-red-400 mb-1">
                <AlertTriangle className="w-4 h-4" /> Real Compiler Error Output:
              </div>
              {compileError}
            </div>
          )}

          {activeTab === 'testcases' && (
            <div>
              {runResults && runResults.results && runResults.results.length > 0 ? (
                <div className="space-y-2">
                  {runResults.results.map((res, i) => (
                    <div
                      key={i}
                      className={`p-2.5 rounded-lg border text-xs ${
                        res.passed
                          ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-300'
                          : 'bg-red-500/5 border-red-500/20 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold flex items-center gap-1.5">
                          {res.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-red-400" />
                          )}
                          Test Case {res.test_case_number} {res.is_hidden ? '(Hidden Verification)' : ''}
                        </span>
                        <span className="text-[10px] text-slate-500">{res.execution_time_ms}ms</span>
                      </div>

                      {!res.is_hidden && (
                        <div className="grid grid-cols-2 gap-2 mt-1.5 text-[11px] text-slate-400">
                          <div>
                            <span className="text-slate-500">Expected:</span>{' '}
                            <code className="text-slate-200">{JSON.stringify(res.expected_output)}</code>
                          </div>
                          <div>
                            <span className="text-slate-500">Actual Output:</span>{' '}
                            <code className={res.passed ? 'text-emerald-300 font-bold' : 'text-red-300 font-bold'}>
                              {res.actual_output !== null && res.actual_output !== undefined ? JSON.stringify(res.actual_output) : 'null'}
                            </code>
                          </div>
                        </div>
                      )}

                      {res.error && !compileError && (
                        <div className="mt-1.5 text-red-400 text-[11px] whitespace-pre-wrap">
                          {res.error}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : !compileError ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 py-6">
                  <Play className="w-6 h-6 mb-2 opacity-40" />
                  <p>Click "Run Code" to compile with {language.toUpperCase()} and test against sample inputs.</p>
                </div>
              ) : null}
            </div>
          )}

          {activeTab === 'complexity' && (
            <div>
              {runResults && runResults.complexity_feedback ? (
                <div className="space-y-3 font-sans">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-[#111827] border border-[#1F293D]">
                      <div className="flex items-center gap-1.5 text-xs text-indigo-400 mb-1">
                        <Zap className="w-3.5 h-3.5" /> Time Complexity
                      </div>
                      <p className="text-base font-bold text-white font-mono">
                        {runResults.complexity_feedback.estimated_time_complexity}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#111827] border border-[#1F293D]">
                      <div className="flex items-center gap-1.5 text-xs text-violet-400 mb-1">
                        <Cpu className="w-3.5 h-3.5" /> Space Complexity
                      </div>
                      <p className="text-base font-bold text-white font-mono">
                        {runResults.complexity_feedback.estimated_space_complexity}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed bg-[#111827] p-3 rounded-lg border border-[#1F293D]">
                    <span className="text-slate-400 font-semibold">Observation: </span>
                    {runResults.complexity_feedback.observation}
                  </p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 py-6 font-sans">
                  <Cpu className="w-6 h-6 mb-2 opacity-40" />
                  <p>Compile and run code to view asymptotic time & space complexity feedback.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
