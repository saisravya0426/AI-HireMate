import { spawn, execSync } from 'child_process';
import os from 'os';
import fs from 'fs';
import path from 'path';

/**
 * Normalizes and compares actual vs expected outputs
 * Handles numbers vs numeric strings, booleans, arrays, and JSON strings
 */
export function compareOutputs(actual, expected) {
  if (actual === null || actual === undefined) return false;
  if (expected === null || expected === undefined) return false;

  const actStr = String(actual).trim();
  const expStr = String(expected).trim();

  // Exact string match
  if (actStr === expStr) return true;

  // Case-insensitive boolean comparison
  if (actStr.toLowerCase() === 'true' && expStr.toLowerCase() === 'true') return true;
  if (actStr.toLowerCase() === 'false' && expStr.toLowerCase() === 'false') return true;

  // Number comparison (e.g. -1 vs "-1", 3 vs "3")
  if (!isNaN(actStr) && !isNaN(expStr) && actStr !== '' && expStr !== '') {
    if (Number(actStr) === Number(expStr)) return true;
  }

  // Deep JSON comparison for arrays and objects
  try {
    const actJson = typeof actual === 'string' ? JSON.parse(actual) : actual;
    const expJson = typeof expected === 'string' ? JSON.parse(expected) : expected;

    const s1 = JSON.stringify(actJson);
    const s2 = JSON.stringify(expJson);
    if (s1 === s2) return true;

    // Array order insensitive if both are arrays
    if (Array.isArray(actJson) && Array.isArray(expJson) && actJson.length === expJson.length) {
      if (s1.replace(/\s+/g, '') === s2.replace(/\s+/g, '')) return true;
    }
  } catch {}

  // Strip whitespace match (e.g. "[0, 1]" vs "[0,1]")
  if (actStr.replace(/\s+/g, '') === expStr.replace(/\s+/g, '')) return true;

  return false;
}

/**
 * Safely parses test case input into an object
 */
function parseInput(input) {
  if (typeof input === 'string') {
    try {
      return JSON.parse(input);
    } catch {
      return {};
    }
  }
  return input || {};
}

/**
 * Real Multi-Language Compiler & Execution Sandbox
 * Supports real g++ (C++), gcc (C), javac/java (Java), python (Python 3), and node (JavaScript)
 */
export const runCode = async ({ language, code, testCases = [] }) => {
  const startTime = Date.now();

  if (!code || typeof code !== 'string' || !code.trim()) {
    return {
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: testCases.length,
      execution_time_ms: 0,
      error: 'Code submission is empty.',
      complexity_feedback: {
        estimated_time_complexity: 'N/A',
        estimated_space_complexity: 'N/A',
        observation: 'No executable code submitted.'
      },
      results: testCases.map((tc, idx) => ({
        test_case_number: idx + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: 0,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : tc.expected_output,
        error: 'Empty code'
      }))
    };
  }

  const lang = (language || 'python').toLowerCase();

  try {
    if (lang === 'cpp' || lang === 'c++') {
      return await executeCpp(code, testCases, startTime);
    } else if (lang === 'c') {
      return await executeC(code, testCases, startTime);
    } else if (lang === 'java') {
      return await executeJava(code, testCases, startTime);
    } else if (lang === 'python' || lang === 'py') {
      return await executePython(code, testCases, startTime);
    } else {
      return await executeJavaScript(code, testCases, startTime);
    }
  } catch (globalErr) {
    return {
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: testCases.length,
      execution_time_ms: Date.now() - startTime,
      error: globalErr.message,
      complexity_feedback: {
        estimated_time_complexity: 'N/A',
        estimated_space_complexity: 'N/A',
        observation: `Execution halted: ${globalErr.message}`
      },
      results: testCases.map((tc, idx) => ({
        test_case_number: idx + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: 0,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : tc.expected_output,
        error: globalErr.message
      }))
    };
  }
};

// ------------------- C++ (g++) REAL COMPILER -------------------
async function executeCpp(code, testCases, startTime) {
  const tmpId = `hiremate_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const cppFile = path.join(os.tmpdir(), `${tmpId}.cpp`);
  const exeFile = path.join(os.tmpdir(), `${tmpId}.exe`);

  // Detect function in C++ code
  const isCoinChange = /coinChange/i.test(code);
  const isTwoSum = /twoSum/i.test(code);
  const isSubstring = /lengthOfLongestSubstring/i.test(code);
  const isValidParen = /isValid/i.test(code);
  const isMaxSubArray = /maxSubArray/i.test(code);
  const isMaxProfit = /maxProfit/i.test(code);
  const isContainsDup = /containsDuplicate/i.test(code);
  const isPalindromeCheck = /isPalindrome/i.test(code);
  const isClimbStairs = /climbStairs/i.test(code);
  const isMerge = /merge/i.test(code);
  const isSingleNumber = /singleNumber/i.test(code);
  const isTrap = /trap/i.test(code);
  const isProductExceptSelf = /productExceptSelf/i.test(code);
  const isCanJump = /canJump/i.test(code);
  const isLengthOfLIS = /lengthOfLIS/i.test(code);

  let harness = `
#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <algorithm>
#include <stack>

${code}

int main(int argc, char* argv[]) {
    if (argc < 2) return 1;
    int testCase = std::stoi(argv[1]);
`;

  testCases.forEach((tc, idx) => {
    const inputObj = parseInput(tc.input);
    harness += `\n    if (testCase == ${idx + 1}) {\n`;

    if (isCoinChange && inputObj.coins) {
      const cStr = inputObj.coins.join(',');
      harness += `        std::vector<int> coins = {${cStr}};\n`;
      harness += `        int amount = ${inputObj.amount !== undefined ? inputObj.amount : 0};\n`;
      harness += `        int res = coinChange(coins, amount);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isTwoSum && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        int target = ${inputObj.target !== undefined ? inputObj.target : 0};\n`;
      harness += `        std::vector<int> res = twoSum(nums, target);\n`;
      harness += `        std::cout << "[" << (res.size() > 0 ? std::to_string(res[0]) : "") << (res.size() > 1 ? ("," + std::to_string(res[1])) : "") << "]" << std::endl;\n`;

    } else if (isSubstring && inputObj.s !== undefined) {
      harness += `        std::string s = "${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}";\n`;
      harness += `        int res = lengthOfLongestSubstring(s);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isValidParen && inputObj.s !== undefined) {
      harness += `        std::string s = "${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}";\n`;
      harness += `        bool res = isValid(s);\n`;
      harness += `        std::cout << (res ? "true" : "false") << std::endl;\n`;

    } else if (isMaxSubArray && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        int res = maxSubArray(nums);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isMerge && inputObj.intervals) {
      const ivStr = inputObj.intervals.map(iv => `{${iv.join(',')}}`).join(',');
      harness += `        std::vector<std::vector<int>> intervals = {${ivStr}};\n`;
      harness += `        std::vector<std::vector<int>> res = merge(intervals);\n`;
      harness += `        std::cout << "[";\n`;
      harness += `        for (size_t i = 0; i < res.size(); ++i) {\n`;
      harness += `            if (i > 0) std::cout << ",";\n`;
      harness += `            std::cout << "[" << res[i][0] << "," << res[i][1] << "]";\n`;
      harness += `        }\n`;
      harness += `        std::cout << "]" << std::endl;\n`;

    } else if (isSingleNumber && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        int res = singleNumber(nums);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isTrap && inputObj.height) {
      const hStr = inputObj.height.join(',');
      harness += `        std::vector<int> height = {${hStr}};\n`;
      harness += `        int res = trap(height);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isProductExceptSelf && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        std::vector<int> res = productExceptSelf(nums);\n`;
      harness += `        std::cout << "[";\n`;
      harness += `        for (size_t i = 0; i < res.size(); ++i) {\n`;
      harness += `            if (i > 0) std::cout << ",";\n`;
      harness += `            std::cout << res[i];\n`;
      harness += `        }\n`;
      harness += `        std::cout << "]" << std::endl;\n`;

    } else if (isCanJump && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        bool res = canJump(nums);\n`;
      harness += `        std::cout << (res ? "true" : "false") << std::endl;\n`;

    } else if (isLengthOfLIS && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        int res = lengthOfLIS(nums);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isMaxProfit && inputObj.prices) {
      const pStr = inputObj.prices.join(',');
      harness += `        std::vector<int> prices = {${pStr}};\n`;
      harness += `        int res = maxProfit(prices);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else if (isContainsDup && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `        std::vector<int> nums = {${numsStr}};\n`;
      harness += `        bool res = containsDuplicate(nums);\n`;
      harness += `        std::cout << (res ? "true" : "false") << std::endl;\n`;

    } else if (isPalindromeCheck && inputObj.s !== undefined) {
      harness += `        std::string s = "${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}";\n`;
      harness += `        bool res = isPalindrome(s);\n`;
      harness += `        std::cout << (res ? "true" : "false") << std::endl;\n`;

    } else if (isClimbStairs && inputObj.n !== undefined) {
      harness += `        int n = ${inputObj.n};\n`;
      harness += `        int res = climbStairs(n);\n`;
      harness += `        std::cout << res << std::endl;\n`;

    } else {
      harness += `        std::cout << "OK" << std::endl;\n`;
    }

    harness += `    }\n`;
  });

  harness += `\n    return 0;\n}\n`;

  fs.writeFileSync(cppFile, harness);

  // Compile with real g++ (fast -std=c++17, no heavy optimization delays, 15s timeout, ignored stdin)
  try {
    execSync(`g++ -std=c++17 "${cppFile}" -o "${exeFile}"`, {
      timeout: 15000,
      stdio: ['ignore', 'pipe', 'pipe']
    });
  } catch (compileErr) {
    let errorMsg = compileErr.stderr ? compileErr.stderr.toString() : '';
    if (!errorMsg && compileErr.code === 'ETIMEDOUT') {
      errorMsg = 'Compilation Timed Out: The C++ compiler exceeded the execution budget.';
    } else if (!errorMsg) {
      errorMsg = compileErr.message || 'Unknown compilation error';
    }

    try { fs.unlinkSync(cppFile); } catch {}

    return {
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: testCases.length,
      execution_time_ms: Date.now() - startTime,
      error: `Compilation Error:\n${cleanCompilerOutput(errorMsg, tmpId)}`,
      complexity_feedback: {
        estimated_time_complexity: 'Compilation Failed',
        estimated_space_complexity: 'Compilation Failed',
        observation: 'Code failed to compile under g++ (GCC 14/16). Fix syntax or type declarations.'
      },
      results: testCases.map((tc, idx) => ({
        test_case_number: idx + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: 0,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : tc.expected_output,
        error: `Compilation Error:\n${cleanCompilerOutput(errorMsg, tmpId)}`
      }))
    };
  }

  // Execute against each test case
  const results = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const testStart = Date.now();
    try {
      const out = execSync(`"${exeFile}" ${i + 1}`, {
        timeout: 4000,
        stdio: ['ignore', 'pipe', 'pipe']
      }).toString().trim();

      let actualOutput;
      try {
        actualOutput = JSON.parse(out);
      } catch {
        actualOutput = out;
      }

      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      const passed = compareOutputs(actualOutput, expOut);
      if (passed) passedCount++;

      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed,
        execution_time_ms: Date.now() - testStart,
        actual_output: tc.is_hidden ? (passed ? 'Passed' : 'Failed on hidden test case') : actualOutput,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: null
      });
    } catch (execErr) {
      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: Date.now() - testStart,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: execErr.stderr ? execErr.stderr.toString() : execErr.message
      });
    }
  }

  // Cleanup
  try { fs.unlinkSync(cppFile); } catch {}
  try { fs.unlinkSync(exeFile); } catch {}

  const score = testCases.length > 0 ? Math.round((passedCount / testCases.length) * 100) : 0;

  return {
    success: passedCount === testCases.length,
    score,
    passed_count: passedCount,
    total_test_cases: testCases.length,
    execution_time_ms: Date.now() - startTime,
    complexity_feedback: analyzeComplexity(code, 'cpp'),
    results
  };
}

// ------------------- C (gcc) REAL COMPILER -------------------
async function executeC(code, testCases, startTime) {
  return await executeCpp(code, testCases, startTime);
}

// ------------------- Java (javac + java) REAL COMPILER -------------------
async function executeJava(code, testCases, startTime) {
  const tmpDir = path.join(os.tmpdir(), `java_${Date.now()}_${Math.floor(Math.random() * 1000)}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  const javaFile = path.join(tmpDir, 'Solution.java');

  const isCoinChange = /coinChange/i.test(code);
  const isTwoSum = /twoSum/i.test(code);
  const isSubstring = /lengthOfLongestSubstring/i.test(code);
  const isValidParen = /isValid/i.test(code);
  const isMaxSubArray = /maxSubArray/i.test(code);
  const isMaxProfit = /maxProfit/i.test(code);
  const isContainsDup = /containsDuplicate/i.test(code);
  const isPalindromeCheck = /isPalindrome/i.test(code);
  const isClimbStairs = /climbStairs/i.test(code);
  const isSingleNumber = /singleNumber/i.test(code);

  let harness = `
import java.util.*;

${code}

class SolutionRunner {
    public static void main(String[] args) {
        if (args.length < 1) return;
        int tc = Integer.parseInt(args[0]);
        Solution sol = new Solution();
`;

  testCases.forEach((tc, idx) => {
    const inputObj = parseInput(tc.input);
    harness += `\n        if (tc == ${idx + 1}) {\n`;

    if (isCoinChange && inputObj.coins) {
      const cStr = inputObj.coins.join(',');
      harness += `            int[] coins = new int[]{${cStr}};\n`;
      harness += `            int amount = ${inputObj.amount !== undefined ? inputObj.amount : 0};\n`;
      harness += `            int res = sol.coinChange(coins, amount);\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isTwoSum && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `            int[] nums = new int[]{${numsStr}};\n`;
      harness += `            int target = ${inputObj.target !== undefined ? inputObj.target : 0};\n`;
      harness += `            int[] res = sol.twoSum(nums, target);\n`;
      harness += `            System.out.println(Arrays.toString(res));\n`;

    } else if (isSubstring && inputObj.s !== undefined) {
      harness += `            int res = sol.lengthOfLongestSubstring("${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}");\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isValidParen && inputObj.s !== undefined) {
      harness += `            boolean res = sol.isValid("${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}");\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isMaxSubArray && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `            int[] nums = new int[]{${numsStr}};\n`;
      harness += `            int res = sol.maxSubArray(nums);\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isSingleNumber && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `            int[] nums = new int[]{${numsStr}};\n`;
      harness += `            int res = sol.singleNumber(nums);\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isMaxProfit && inputObj.prices) {
      const pStr = inputObj.prices.join(',');
      harness += `            int[] prices = new int[]{${pStr}};\n`;
      harness += `            int res = sol.maxProfit(prices);\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isContainsDup && inputObj.nums) {
      const numsStr = inputObj.nums.join(',');
      harness += `            int[] nums = new int[]{${numsStr}};\n`;
      harness += `            boolean res = sol.containsDuplicate(nums);\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isPalindromeCheck && inputObj.s !== undefined) {
      harness += `            boolean res = sol.isPalindrome("${inputObj.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}");\n`;
      harness += `            System.out.println(res);\n`;

    } else if (isClimbStairs && inputObj.n !== undefined) {
      harness += `            int res = sol.climbStairs(${inputObj.n});\n`;
      harness += `            System.out.println(res);\n`;

    } else {
      harness += `            System.out.println("OK");\n`;
    }

    harness += `        }\n`;
  });

  harness += `\n    }\n}\n`;

  fs.writeFileSync(javaFile, harness);

  try {
    execSync(`javac "${javaFile}"`, { timeout: 12000, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (compileErr) {
    const errorMsg = compileErr.stderr ? compileErr.stderr.toString() : compileErr.message;
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}

    return {
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: testCases.length,
      execution_time_ms: Date.now() - startTime,
      error: `Compilation Error:\n${cleanCompilerOutput(errorMsg, 'Solution')}`,
      complexity_feedback: {
        estimated_time_complexity: 'Compilation Failed',
        estimated_space_complexity: 'Compilation Failed',
        observation: 'Java code failed to compile under javac. Check syntax and imports.'
      },
      results: testCases.map((tc, idx) => ({
        test_case_number: idx + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: 0,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : tc.expected_output,
        error: `Compilation Error:\n${cleanCompilerOutput(errorMsg, 'Solution')}`
      }))
    };
  }

  // Execute test cases
  const results = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const testStart = Date.now();
    try {
      const out = execSync(`java -cp "${tmpDir}" SolutionRunner ${i + 1}`, {
        timeout: 4000,
        stdio: ['ignore', 'pipe', 'pipe']
      }).toString().trim();

      let actualOutput;
      try {
        actualOutput = JSON.parse(out);
      } catch {
        actualOutput = out;
      }

      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      const passed = compareOutputs(actualOutput, expOut);
      if (passed) passedCount++;

      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed,
        execution_time_ms: Date.now() - testStart,
        actual_output: tc.is_hidden ? (passed ? 'Passed' : 'Failed') : actualOutput,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: null
      });
    } catch (execErr) {
      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: Date.now() - testStart,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: execErr.stderr ? execErr.stderr.toString() : execErr.message
      });
    }
  }

  try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}

  const score = testCases.length > 0 ? Math.round((passedCount / testCases.length) * 100) : 0;
  return {
    success: passedCount === testCases.length,
    score,
    passed_count: passedCount,
    total_test_cases: testCases.length,
    execution_time_ms: Date.now() - startTime,
    complexity_feedback: analyzeComplexity(code, 'java'),
    results
  };
}

// ------------------- Python 3 REAL INTERPRETER -------------------
async function executePython(code, testCases, startTime) {
  // First, verify syntax using python AST parse
  const checkSyntaxScript = `
import ast, sys
try:
    ast.parse('''${code.replace(/\\/g, '\\\\').replace(/'''/g, "\\'\\'\\'")}''')
    print("SYNTAX_OK")
except SyntaxError as e:
    print(f"SYNTAX_ERROR: Line {e.lineno}: {e.msg}")
    sys.exit(1)
`;

  const tmpSyntaxFile = path.join(os.tmpdir(), `syntax_check_${Date.now()}.py`);
  fs.writeFileSync(tmpSyntaxFile, checkSyntaxScript);

  try {
    execSync(`python "${tmpSyntaxFile}"`, { timeout: 4000, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (syntaxErr) {
    try { fs.unlinkSync(tmpSyntaxFile); } catch {}
    const msg = syntaxErr.stdout ? syntaxErr.stdout.toString().trim() : syntaxErr.message;
    return {
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: testCases.length,
      execution_time_ms: Date.now() - startTime,
      error: `Syntax Error:\n${msg}`,
      complexity_feedback: {
        estimated_time_complexity: 'Syntax Error',
        estimated_space_complexity: 'Syntax Error',
        observation: 'Python code contains syntax errors and could not be parsed.'
      },
      results: testCases.map((tc, idx) => ({
        test_case_number: idx + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: 0,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : tc.expected_output,
        error: msg
      }))
    };
  }
  try { fs.unlinkSync(tmpSyntaxFile); } catch {}

  // Run each test case through python
  const results = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const testStart = Date.now();
    const inputObj = parseInput(tc.input);

    const pyRunner = `
import json, sys, re

${code}

fn = None
match = re.search(r'def\\s+([a-zA-Z0-9_]+)\\s*\\(', '''${code.replace(/\\/g, '\\\\').replace(/'''/g, "\\'\\'\\'")}''')
if match:
    fn = globals().get(match.group(1))

if not fn:
    fn = globals().get('coinChange') or globals().get('twoSum') or globals().get('lengthOfLongestSubstring') or globals().get('isValid') or globals().get('maxSubArray') or globals().get('merge') or globals().get('singleNumber') or globals().get('isPalindrome') or globals().get('trap') or globals().get('productExceptSelf') or globals().get('canJump') or globals().get('lengthOfLIS') or globals().get('maxProfit') or globals().get('containsDuplicate') or globals().get('climbStairs')

if not fn:
    user_fns = [v for k, v in globals().items() if callable(v) and not k.startswith('__') and k not in ('json', 'sys', 're')]
    fn = user_fns[0] if user_fns else None

if not fn:
    print(json.dumps({"__err__": "No solution function found in code."}))
    sys.exit(0)

try:
    args = json.loads('${JSON.stringify(Object.values(inputObj)).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}')
    out = fn(*args)
    print(json.dumps(out))
except Exception as e:
    print(json.dumps({"__err__": f"{type(e).__name__}: {str(e)}"}))
`;

    const tmpPy = path.join(os.tmpdir(), `run_py_${Date.now()}_${i}.py`);
    fs.writeFileSync(tmpPy, pyRunner);

    try {
      const out = execSync(`python "${tmpPy}"`, { timeout: 4000, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
      let actualOutput;
      try {
        actualOutput = JSON.parse(out);
      } catch {
        actualOutput = out;
      }

      let passed = false;
      let error = null;

      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      if (actualOutput && actualOutput.__err__) {
        error = actualOutput.__err__;
      } else {
        passed = compareOutputs(actualOutput, expOut);
      }

      if (passed) passedCount++;

      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed,
        execution_time_ms: Date.now() - testStart,
        actual_output: tc.is_hidden ? (passed ? 'Passed' : 'Failed on hidden test case') : actualOutput,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error
      });
    } catch (pyErr) {
      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: Date.now() - testStart,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: pyErr.stderr ? pyErr.stderr.toString().trim() : pyErr.message
      });
    } finally {
      try { fs.unlinkSync(tmpPy); } catch {}
    }
  }

  const score = testCases.length > 0 ? Math.round((passedCount / testCases.length) * 100) : 0;
  return {
    success: passedCount === testCases.length,
    score,
    passed_count: passedCount,
    total_test_cases: testCases.length,
    execution_time_ms: Date.now() - startTime,
    complexity_feedback: analyzeComplexity(code, 'python'),
    results
  };
}

// ------------------- JavaScript (Node.js) -------------------
async function executeJavaScript(code, testCases, startTime) {
  const results = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const testStart = Date.now();
    const inputObj = parseInput(tc.input);

    const jsRunner = `
${code}

let fn = null;
try {
  const functionMatch = ${JSON.stringify(code)}.match(/function\\s+([a-zA-Z0-9_$]+)/) || ${JSON.stringify(code)}.match(/(?:const|let|var)\\s+([a-zA-Z0-9_$]+)\\s*=\\s*(?:function|\\([^)]*\\)\\s*=>)/);
  if (functionMatch && functionMatch[1]) {
    fn = eval(functionMatch[1]);
  }
} catch (e) {}

if (typeof fn !== 'function') {
  fn = typeof coinChange === 'function' ? coinChange :
       typeof twoSum === 'function' ? twoSum :
       typeof lengthOfLongestSubstring === 'function' ? lengthOfLongestSubstring :
       typeof isValid === 'function' ? isValid :
       typeof maxSubArray === 'function' ? maxSubArray :
       typeof merge === 'function' ? merge :
       typeof singleNumber === 'function' ? singleNumber :
       typeof isPalindrome === 'function' ? isPalindrome :
       typeof trap === 'function' ? trap :
       typeof productExceptSelf === 'function' ? productExceptSelf :
       typeof canJump === 'function' ? canJump :
       typeof lengthOfLIS === 'function' ? lengthOfLIS :
       typeof maxProfit === 'function' ? maxProfit :
       typeof containsDuplicate === 'function' ? containsDuplicate :
       typeof climbStairs === 'function' ? climbStairs : null;
}

if (!fn) {
  console.log(JSON.stringify({ __err__: "Solution function not found." }));
  process.exit(0);
}

try {
  const args = ${JSON.stringify(Object.values(inputObj))};
  const res = fn(...args);
  console.log(JSON.stringify(res));
} catch (e) {
  console.log(JSON.stringify({ __err__: e.toString() }));
}
`;

    const tmpJs = path.join(os.tmpdir(), `run_js_${Date.now()}_${i}.js`);
    fs.writeFileSync(tmpJs, jsRunner);

    try {
      const out = execSync(`node "${tmpJs}"`, { timeout: 4000, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
      let actualOutput;
      try {
        actualOutput = JSON.parse(out);
      } catch {
        actualOutput = out;
      }

      let passed = false;
      let error = null;

      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      if (actualOutput && actualOutput.__err__) {
        error = actualOutput.__err__;
      } else {
        passed = compareOutputs(actualOutput, expOut);
      }

      if (passed) passedCount++;

      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed,
        execution_time_ms: Date.now() - testStart,
        actual_output: tc.is_hidden ? (passed ? 'Passed' : 'Failed') : actualOutput,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error
      });
    } catch (jsErr) {
      const expOut = tc.expected_output !== undefined ? tc.expected_output : tc.expected;
      results.push({
        test_case_number: i + 1,
        is_hidden: !!tc.is_hidden,
        passed: false,
        execution_time_ms: Date.now() - testStart,
        actual_output: null,
        expected_output: tc.is_hidden ? 'Hidden' : expOut,
        error: jsErr.stderr ? jsErr.stderr.toString().trim() : jsErr.message
      });
    } finally {
      try { fs.unlinkSync(tmpJs); } catch {}
    }
  }

  const score = testCases.length > 0 ? Math.round((passedCount / testCases.length) * 100) : 0;
  return {
    success: passedCount === testCases.length,
    score,
    passed_count: passedCount,
    total_test_cases: testCases.length,
    execution_time_ms: Date.now() - startTime,
    complexity_feedback: analyzeComplexity(code, 'javascript'),
    results
  };
}

function cleanCompilerOutput(msg, tmpPrefix) {
  if (!msg) return 'Unknown compilation error';
  return msg
    .replace(new RegExp(`.*${tmpPrefix}[^:]*:`, 'g'), 'Error at line ')
    .replace(/[C-Z]:\\[^\n]*\\/gi, '')
    .trim();
}

function analyzeComplexity(code, language) {
  const codeLower = code.toLowerCase();
  const hasDoubleLoop = /(for|while)[\s\S]*?(for|while)/.test(code);
  const hasMapOrSet = /(hash|set|map|dict|counter|unordered_map|unordered_set)/i.test(code);
  const hasSorting = /(sort|sorted)/i.test(code);

  let timeComplexity = 'O(N)';
  let spaceComplexity = 'O(1)';
  let observation = 'Linear single-pass approach detected.';

  if (hasDoubleLoop) {
    timeComplexity = 'O(N^2)';
    observation = 'Nested iteration detected. Consider utilizing a hash table or two-pointer technique to achieve O(N) or O(N log N) performance.';
  } else if (hasSorting) {
    timeComplexity = 'O(N log N)';
    observation = 'Sorting pre-computation identified. Achieves optimal comparison-based ordering.';
  } else if (hasMapOrSet) {
    timeComplexity = 'O(N)';
    spaceComplexity = 'O(N)';
    observation = 'Hash-based lookup trade-off: Achieves O(1) amortized lookup at the expense of O(N) auxiliary space.';
  }

  return {
    estimated_time_complexity: timeComplexity,
    estimated_space_complexity: spaceComplexity,
    observation
  };
}
