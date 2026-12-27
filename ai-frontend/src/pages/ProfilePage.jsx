import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, GraduationCap, Building2, Target, Cpu, Check, AlertCircle, Save } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [college, setCollege] = useState(user?.college || '');
  const [degree, setDegree] = useState(user?.degree || 'B.Tech / B.E.');
  const [gradYear, setGradYear] = useState(user?.graduation_year || '2026');
  const [goals, setGoals] = useState(user?.preparation_goals || '');
  
  // Parse skills
  const initialSkills = Array.isArray(user?.technical_skills)
    ? user.technical_skills
    : typeof user?.technical_skills === 'string'
    ? JSON.parse(user.technical_skills || '[]')
    : ['Data Structures & Algorithms', 'Python', 'React', 'PostgreSQL', 'Operating Systems'];

  const [skills, setSkills] = useState(initialSkills);
  const [newSkill, setNewSkill] = useState('');

  // Target companies
  const initialCompanies = Array.isArray(user?.target_companies)
    ? user.target_companies
    : typeof user?.target_companies === 'string'
    ? JSON.parse(user.target_companies || '[]')
    : ['Amazon', 'Google', 'TCS'];

  const [targetCompanies, setTargetCompanies] = useState(initialCompanies);

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const allAvailableCompanies = ['Amazon', 'Google', 'Microsoft', 'TCS', 'Infosys', 'Accenture'];

  const toggleCompany = (comp) => {
    if (targetCompanies.includes(comp)) {
      setTargetCompanies(targetCompanies.filter(c => c !== comp));
    } else {
      setTargetCompanies([...targetCompanies, comp]);
    }
  };

  const addSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await updateProfile({
        full_name: fullName,
        college,
        degree,
        graduation_year: gradYear,
        technical_skills: skills,
        target_companies: targetCompanies,
        preparation_goals: goals
      });
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Student Profile & Placement Goals
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize your academic background, target firms, and technical proficiencies for personalized interview calibration.
        </p>
      </div>

      {successMsg && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Academic Info */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            Academic Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email (Registered)</label>
              <input
                type="text"
                disabled
                value={user?.email || ''}
                className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-[#1F293D] text-sm text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">College / University</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Graduation Year</label>
              <select
                value={gradYear}
                onChange={(e) => setGradYear(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
              </select>
            </div>
          </div>
        </div>

        {/* Target Companies */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            Target Placement Companies
          </h2>
          <p className="text-xs text-slate-400">
            Select the organizations whose recruitment pipelines you want prioritized on your dashboard.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allAvailableCompanies.map((comp) => {
              const isSelected = targetCompanies.includes(comp);
              return (
                <button
                  type="button"
                  key={comp}
                  onClick={() => toggleCompany(comp)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-indigo-600/15 border-indigo-500 text-white'
                      : 'bg-[#0A0E1A] border-[#1F293D] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                  }`}
                >
                  <span className="text-xs font-semibold">{comp}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" />
            Technical Skills & Topics
          </h2>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#151D2F] border border-[#1F293D] text-xs font-medium text-slate-200"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="text-slate-400 hover:text-red-400 text-sm leading-none ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g. Docker, Dynamic Programming, Kubernetes)"
              className="flex-1 px-3 py-2 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 rounded-xl bg-[#1E293B] hover:bg-[#283548] text-xs font-semibold text-slate-200 border border-[#2D3B52]"
            >
              Add Skill
            </button>
          </div>
        </div>

        {/* Preparation Goals */}
        <div className="p-6 rounded-2xl bg-[#0E1424] border border-[#1F293D] space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-indigo-400" />
            Preparation Goals & Aspirations
          </h2>
          <textarea
            rows="3"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="Describe your current preparation priorities, upcoming drive dates, and target package."
            className="w-full px-3 py-2.5 rounded-xl bg-[#0A0E1A] border border-[#1F293D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
