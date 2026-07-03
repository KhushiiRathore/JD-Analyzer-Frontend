import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import useUserAuth from "../../hooks/useUserAuth";

const AnalysisResult = () => {
    useUserAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalysis = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.ANALYZER.GET_BY_ID(id));
                setAnalysis(response.data);
            } catch (error) {
                navigate("/dashboard");
            } finally {
                setLoading(false);
            }
        };

        fetchAnalysis();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-violet-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!analysis) return null;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <button
                onClick={() => navigate("/dashboard")}
                className="text-sm text-gray-500 hover:text-violet-600 mb-6 flex items-center gap-1"
            >
                ← Back to dashboard
            </button>

            <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl font-semibold text-gray-900">{analysis.jobTitle}</h1>
                <p className="text-gray-500 mt-1">{analysis.companyName}</p>
                <p className="text-sm text-gray-400 mt-1">
                    Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
                </p>

                <div className="mt-6 bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Summary</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{analysis.analysis.summary}</p>
                </div>
            </div>
        </div>
    );
};

export default AnalysisResult;