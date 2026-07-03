import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
import useUserAuth from "../../hooks/useUserAuth";

const SUGGESTED_SKILLS = [
    "JavaScript", "Python", "Java", "C++", "TypeScript",
    "React.js", "Node.js", "Express.js", "Next.js", "Vue.js",
    "MongoDB", "MySQL", "PostgreSQL", "Redis",
    "Docker", "Kubernetes", "AWS", "Git", "Linux",
    "REST APIs", "GraphQL", "Microservices", "DSA",
    "Machine Learning", "TensorFlow", "Prompt Engineering",
];

// mode: "onboarding" (full-screen, no sidebar) | "settings" (lives inside DashboardLayout)
const MySkills = ({ mode = "settings" }) => {
    useUserAuth();
    const { user, updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const [skills, setSkills] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user?.skills) {
            setSkills(user.skills);
        }
    }, [user]);

    const addSkill = (skill) => {
        const trimmed = skill.trim();
        if (!trimmed) return;
        if (skills.includes(trimmed)) {
            toast.error("Skill already added");
            return;
        }
        setSkills((prev) => [...prev, trimmed]);
        setInputValue("");
    };

    const removeSkill = (skillToRemove) => {
        setSkills((prev) => prev.filter((s) => s !== skillToRemove));
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addSkill(inputValue);
        }
    };

    const handleSave = async () => {
        if (skills.length === 0) {
            toast.error("Please add at least one skill");
            return;
        }

        setLoading(true);
        try {
            const response = await axiosInstance.put(API_PATHS.AUTH.UPDATE_SKILLS, { skills });
            updateUser(response.data);

            if (mode === "onboarding") {
                toast.success("Skills saved successfully");
                navigate("/dashboard");
            } else {
                toast.success("Skills updated");
                // stay on the page in settings mode
            }
        } catch (error) {
            toast.error("Failed to save skills");
        } finally {
            setLoading(false);
        }
    };

    const isOnboarding = mode === "onboarding";

    const content = (
        <div className={isOnboarding ? "w-full max-w-2xl" : "w-full max-w-2xl"}>
            <div className="text-center mb-8">
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {isOnboarding ? "Set up your skills" : "Manage your skills"}
                </h1>
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-2">
                    These skills are used to personalize every JD analysis for you.
                    Add, remove, or update them anytime.
                </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
                {/* Input */}
                <div className="mb-6">
                    <label className="text-sm text-gray-600 dark:text-slate-300 mb-2 block">
                        Type a skill and press Enter
                    </label>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g. React.js, Node.js, Python..."
                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition"
                    />
                </div>

                {/* Your Skills */}
                {skills.length > 0 && (
                    <div className="mb-6">
                        <p className="text-sm text-gray-600 dark:text-slate-300 mb-3">
                            Your skills ({skills.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm px-3 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-700"
                                >
                                    {skill}
                                    <button
                                        onClick={() => removeSkill(skill)}
                                        className="text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-200 font-medium"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Suggested Skills */}
                <div className="mb-8">
                    <p className="text-sm text-gray-500 dark:text-slate-400 mb-3">Suggested skills — click to add</p>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((skill) => (
                            <button
                                key={skill}
                                onClick={() => addSkill(skill)}
                                className="text-sm px-3 py-1.5 rounded-full border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition"
                            >
                                + {skill}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
                >
                    {loading ? "Saving..." : isOnboarding ? "Save and continue" : "Save changes"}
                </button>
            </div>
        </div>
    );

    if (isOnboarding) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center p-4">
                {content}
            </div>
        );
    }

    // settings mode: fits inside DashboardLayout's content area
    return (
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-slate-900 flex items-start justify-center p-8">
            {content}
        </div>
    );
};

export default MySkills;