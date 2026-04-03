"use client";
import { useState } from "react";

export default function YouthSportsDevelopmentPage() {
  const [childAge, setChildAge] = useState("");
  const [sports, setSports] = useState("");
  const [competitiveLevel, setCompetitiveLevel] = useState("");
  const [seasonTiming, setSeasonTiming] = useState("");
  const [schoolCommitment, setSchoolCommitment] = useState("");
  const [parentGoals, setParentGoals] = useState("");
  const [coaching, setCoaching] = useState("");
  const [injuryHistory, setInjuryHistory] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ childAge, sports, competitiveLevel, seasonTiming, schoolCommitment, parentGoals, coaching, injuryHistory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(175, 70%, 40%)" }}>
            AI Youth Sports Development Plan Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate long-term athlete development plans for young athletes with age-appropriate training loads, skill progressions, and burnout prevention.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Child's Age (years) *</label>
              <input type="number" required min="4" max="18" value={childAge} onChange={(e) => setChildAge(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                placeholder="e.g. 10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport(s) *</label>
              <input type="text" required value={sports} onChange={(e) => setSports(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                placeholder="e.g. Soccer, swimming, gymnastics..." />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Competitive Level</label>
              <select value={competitiveLevel} onChange={(e) => setCompetitiveLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors">
                <option value="">Select level...</option>
                <option>Recreational (fun-focused)</option>
                <option>Club/Rec Travel</option>
                <option>Competitive (state-level)</option>
                <option>High-level (regional/national)</option>
                <option>Elite youth pathway</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Season Timing</label>
              <input type="text" value={seasonTiming} onChange={(e) => setSeasonTiming(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                placeholder="e.g. Fall soccer, year-round swimming..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">School Commitment</label>
            <textarea value={schoolCommitment} onChange={(e) => setSchoolCommitment(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
              rows={2} placeholder="e.g. 6th grade, moderate homework load, 3 days/week tutoring..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Parent Goals</label>
            <textarea value={parentGoals} onChange={(e) => setParentGoals(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
              rows={2} placeholder="e.g. Keep it fun, college scholarship pathway, build confidence, healthy habits..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Available Coaching</label>
              <input type="text" value={coaching} onChange={(e) => setCoaching(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                placeholder="e.g. School team, private coach, club program..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Injury History</label>
              <input type="text" value={injuryHistory} onChange={(e) => setInjuryHistory(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                placeholder="e.g. None, previous ankle sprain..." />
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(175, 70%, 38%)" }}>
            {loading ? "Generating Development Plan..." : "Generate Youth Development Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Youth Development Plan</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Youth development plans are general guidance. Work with certified youth sports coaches and pediatric specialists for personalized advice.
        </p>
      </div>
    </div>
  );
}
