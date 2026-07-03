import { useState, useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
import useUserAuth from "../../hooks/useUserAuth";
import DashboardLayout from "./DashboardLayout";

const Home = () => {
    useUserAuth();
    const { user } = useContext(UserContext);
    const [searchParams] = useSearchParams();

    const [jdText, setJdText] = useState("");
    const [loading, setLoading] = useState(false);
    const [currentAnalysis, setCurrentAnalysis] = useState(null);

    // Load a specific analysis if the sidebar linked here with ?id=...
    useEffect(() => {
        const id = searchParams.get("id");
        if (id) {
            loadAnalysisById(id);
        } else {
            setCurrentAnalysis(null);
            setJdText("");
        }
    }, [searchParams]);

    const loadAnalysisById = async (id) => {
        try {
            const response = await axiosInstance.get(API_PATHS.ANALYZER.GET_BY_ID(id));
            setCurrentAnalysis(response.data);
            setJdText(response.data.jdText);
        } catch (error) {
            toast.error("Failed to load analysis");
        }
    };

    const handleAnalyze = async () => {
        if (!jdText.trim()) {
            toast.error("Please paste a job description first");
            return;
        }

        setLoading(true);
        setCurrentAnalysis(null);
        try {
            const response = await axiosInstance.post(API_PATHS.ANALYZER.ANALYZE, { jdText });
            setCurrentAnalysis(response.data);
        } catch (error) {
            toast.error("Analysis failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getMatchColor = (percentage) => {
        if (percentage >= 70) return "text-green-600 bg-green-50 border-green-200";
        if (percentage >= 40) return "text-amber-600 bg-amber-50 border-amber-200";
        return "text-red-600 bg-red-50 border-red-200";
    };

    return (
        <DashboardLayout>
            {!currentAnalysis && !loading ? (
                /* Empty State */
                <div className="flex-1 flex flex-col items-center justify-center p-8">
                    <div className="w-full max-w-2xl">
                        <h2 className="text-xl font-medium text-gray-900 dark:text-white mb-2 text-center">
                            Analyze a Job Description
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-slate-400 text-center mb-6">
                            Paste any JD below — AI will break it down and match it against your skills
                        </p>
                        <textarea
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                            placeholder="Paste the full job description here..."
                            className="w-full h-56 px-4 py-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white rounded-xl text-sm outline-none focus:border-indigo-400 resize-none"
                        />
                        <button
                            onClick={handleAnalyze}
                            className="w-full mt-3 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-medium"
                        >
                            Analyze JD
                        </button>
                    </div>
                </div>
            ) : loading ? (
                /* Loading */
                <div className="flex-1 flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-gray-500 dark:text-slate-400">Analyzing job description...</p>
                </div>
            ) : (
                /* Analysis Result */
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                {currentAnalysis.jobTitle}
                            </h2>
                            <p className="text-sm text-gray-500 mt-0.5">{currentAnalysis.companyName}</p>
                        </div>
                        <span className={`text-sm font-medium px-3 py-1.5 rounded-full border ${getMatchColor(currentAnalysis.analysis?.matchPercentage)}`}>
                            {currentAnalysis.analysis?.matchPercentage}% match
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Summary */}
                        <div className="col-span-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Summary</p>
                            <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">{currentAnalysis.analysis.summary}</p>
                        </div>

                        {/* Skill Match */}
                        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Skill match</p>
                            <div className="flex flex-wrap gap-1.5">
                                {currentAnalysis.analysis.matchingSkills.map((skill) => (
                                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">{skill}</span>
                                ))}
                                {currentAnalysis.analysis.missingMustHave.map((skill) => (
                                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-200">{skill}</span>
                                ))}
                                {currentAnalysis.analysis.missingNiceToHave.map((skill) => (
                                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">{skill}</span>
                                ))}
                            </div>
                            <div className="flex gap-3 mt-3">
                                <span className="text-xs text-gray-400">🟢 You have</span>
                                <span className="text-xs text-gray-400">🔴 Must learn</span>
                                <span className="text-xs text-gray-400">🟡 Optional</span>
                            </div>
                        </div>

                        {/* Experience */}
                        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Experience needed</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{currentAnalysis.analysis.experienceLevel}</p>
                            <p className="text-xs text-gray-500 mt-1">{currentAnalysis.analysis?.actualExperience}</p>
                        </div>

                        {/* Salary */}
                        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Estimated salary</p>
                            <p className="text-2xl font-semibold text-gray-900 dark:text-white">{currentAnalysis.analysis.salaryRange}</p>
                        </div>

                        {/* Red Flags */}
                        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Red flags</p>
                            {currentAnalysis.analysis.redFlags.length === 0 ? (
                                <p className="text-sm text-green-600">No red flags found ✓</p>
                            ) : (
                                currentAnalysis.analysis.redFlags.map((flag, i) => (
                                    <div key={i} className="flex gap-2 mb-2">
                                        <span className="text-red-500 flex-shrink-0">⚠</span>
                                        <p className="text-xs text-gray-600 dark:text-slate-300">{flag}</p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Must Learn */}
                        <div className="col-span-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">What to learn next</p>
                            <div className="flex gap-6">
                                <div>
                                    <p className="text-xs text-red-500 mb-2">Must have (missing)</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {currentAnalysis.analysis.missingMustHave.length === 0 ? (
                                            <p className="text-xs text-green-600">You have all must-have skills ✓</p>
                                        ) : (
                                            currentAnalysis.analysis.missingMustHave.map((skill) => (
                                                <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-200">{skill}</span>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-amber-500 mb-2">Nice to have (missing)</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {currentAnalysis.analysis.missingNiceToHave.length === 0 ? (
                                            <p className="text-xs text-green-600">You have all nice-to-have skills ✓</p>
                                        ) : (
                                            currentAnalysis.analysis.missingNiceToHave.map((skill) => (
                                                <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">{skill}</span>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Analyze Another */}
                    <div className="mt-4">
                        <textarea
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                            placeholder="Paste another job description to analyze..."
                            className="w-full h-32 px-4 py-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white rounded-xl text-sm outline-none focus:border-indigo-400 resize-none"
                        />
                        <button
                            onClick={handleAnalyze}
                            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-sm font-medium"
                        >
                            Analyze new JD
                        </button>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default Home;