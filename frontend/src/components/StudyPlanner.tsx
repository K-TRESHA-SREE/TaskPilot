"use client";

import { useState } from "react";
import api from "../services/api";
import {
    CalendarDays,
    Clock,
    BookOpen,
    Loader2,
} from "lucide-react";

export default function StudyPlanner() {
    const [subjects, setSubjects] = useState("");
    const [hours, setHours] = useState("3");
    const [examDate, setExamDate] = useState("");
    const [plan, setPlan] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const generatePlan = async () => {
        if (!subjects.trim() || !hours) {
            setError("Please enter your subjects and available hours.");
            return;
        }

        const prompt = `
Create a realistic study plan.

Subjects: ${subjects}
Available study hours per day: ${hours}
Examination date: ${examDate || "Not specified"}

Requirements:
1. Divide subjects into manageable sessions.
2. Include breaks.
3. Include revision and practice.
4. Prioritize difficult subjects.
5. Present the schedule in a table.
6. Do not invent examination dates.
`;

        try {
            setLoading(true);
            setError("");
            setPlan("");

            const response = await api.post("/api/assistant/chat", {
                message: prompt,
            });

            setPlan(response.data.reply);
        } catch (error) {
            console.error(error);
            setError("Unable to generate your study plan.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Study Planner
                </h1>

                <p className="mt-2 text-gray-500">
                    Create personalized study schedules with AI.
                </p>
            </div>

            <div className="rounded-xl border bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">
                    <CalendarDays className="text-indigo-600" size={28} />

                    <h2 className="text-lg font-semibold">
                        Create Your Study Plan
                    </h2>
                </div>

                <div className="space-y-5">

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Subjects
                        </label>

                        <textarea
                            value={subjects}
                            onChange={(e) => setSubjects(e.target.value)}
                            placeholder="DBMS, Computer Networks, NLP..."
                            rows={3}
                            className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                            <Clock size={17} />
                            Available study hours per day
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="16"
                            value={hours}
                            onChange={(e) => setHours(e.target.value)}
                            className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Examination date (optional)
                        </label>

                        <input
                            type="date"
                            value={examDate}
                            onChange={(e) => setExamDate(e.target.value)}
                            className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        />
                    </div>

                    <button
                        onClick={generatePlan}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Generating...
                            </>
                        ) : (
                            <>
                                <BookOpen size={18} />
                                Generate Study Plan
                            </>
                        )}
                    </button>

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                </div>
            </div>

            {plan && (
                <div className="rounded-xl border border-indigo-100 bg-white p-6 shadow-sm">

                    <h2 className="mb-4 text-lg font-bold text-indigo-700">
                        Your AI-Generated Study Plan
                    </h2>

                    <div className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
                        {plan}
                    </div>

                </div>
            )}

        </div>
    );
}