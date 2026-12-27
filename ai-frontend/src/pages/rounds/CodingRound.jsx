import React, { useState, useEffect } from 'react';
import CodeEditor from '../../components/CodeEditor';
import { Code2, Clock, CheckCircle2, Lightbulb, Zap, HelpCircle } from 'lucide-react';

export default function CodingRound({ round, content, onSubmitRound }) {
  const problems = content?.problems || [];
  const [selectedProblemIndex, setSelectedProblemIndex] = useState(0);

  useEffect(() => {
    setSelectedProblemIndex(0);
  }, [problems]);

  const problem = problems[selectedProblemIndex] || {
    id: 'code-q-001',
    topic: 'Arrays & Hash Table',
    difficulty: 'easy',
    question_text: 'Two Sum: Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    starter_code: {
      python: 'def twoSum(nums, target):\n    # Write your code here\n    pass',
      javascript: 'function twoSum(nums, target) {\n  // Write your code here\n}',
      cpp: '#include <vector>\n\nstd::vector<int> twoSum(std::vector<int>& nums, int target) {\n    // Write your code here\n}',
      java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        return new int[]{};\n    }\n}'
    },
    visible_test_cases: [
      { input: { nums: [2, 7, 11, 15], target: 9 }, expected_output: [0, 1] },
      { input: { nums: [3, 2, 4], target: 6 }, expected_output: [1, 2] }
    ],
    rubric: {
      optimal_time: 'O(N)',
      optimal_space: 'O(N)',
      hints: ['Use a hash map to look up the complement in O(1) time.']
    }
  };

  const handleCodeSubmission = async (submissionData) => {
    await onSubmitRound({
      problemId: problem.id,
      language: submissionData.language,
      code: submissionData.code
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-190px)] min-h-[580px]">
      {/* Left Column: Problem Statement & Sample Cases */}
      <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] overflow-y-auto">
        <div className="space-y-5">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-400 font-mono">
                PROBLEM {selectedProblemIndex + 1} OF {problems.length || 1}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {problem.difficulty}
              </span>
            </div>
            <h2 className="text-base font-bold text-white">
              {problem.topic || 'Algorithmic Problem'}
            </h2>
          </div>

          {/* Problem Statement */}
          <div className="text-xs text-slate-300 leading-relaxed space-y-2">
            <p>{problem.question_text}</p>
          </div>

          {/* Sample Cases */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Sample Examples
            </h3>
            {problem.visible_test_cases && problem.visible_test_cases.map((tc, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#0A0E1A] border border-[#1F293D] font-mono text-xs space-y-1.5">
                <div>
                  <span className="text-slate-500">Input: </span>
                  <span className="text-slate-300">{JSON.stringify(tc.input)}</span>
                </div>
                <div>
                  <span className="text-slate-500">Output: </span>
                  <span className="text-emerald-400">{JSON.stringify(tc.expected_output)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Constraints & Optimal Complexity Target */}
          <div className="p-3.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-slate-300">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> Target Asymptotic Bounds
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="text-slate-400">Time: <span className="text-white">{problem.rubric?.optimal_time || 'O(N)'}</span></div>
              <div className="text-slate-400">Space: <span className="text-white">{problem.rubric?.optimal_space || 'O(N)'}</span></div>
            </div>
          </div>

          {/* Hints */}
          {problem.rubric?.hints && problem.rubric.hints.length > 0 && (
            <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-indigo-300">
                <Lightbulb className="w-3.5 h-3.5" /> Approach Hint
              </div>
              <p className="text-[11px]">{problem.rubric.hints[0]}</p>
            </div>
          )}
        </div>

        {/* Problem selector if multiple */}
        {problems.length > 1 && (
          <div className="pt-4 border-t border-[#1F293D] flex items-center gap-2">
            {problems.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelectedProblemIndex(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  selectedProblemIndex === i
                    ? 'bg-indigo-600 text-white'
                    : 'bg-[#151D2F] text-slate-400 hover:text-white'
                }`}
              >
                Problem {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Column: Code Editor & Multi-Language Runner */}
      <div className="lg:col-span-7 h-full">
        <CodeEditor
          problem={problem}
          onCodeSubmitted={handleCodeSubmission}
          defaultLanguage="python"
        />
      </div>
    </div>
  );
}
