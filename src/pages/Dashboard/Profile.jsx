import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";

const Profile = () => {
    const { user, clearUser, darkMode, toggleDarkMode } = useContext(UserContext);
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate("/login");
    };

    return (
        <div className="p-3 border-t border-gray-200 dark:border-slate-700 relative">
            <button
                onClick={() => setShowProfile(!showProfile)}
                className="w-full flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg p-2"
            >
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                        {user?.fullName?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </span>
                </div>
                <span className="text-xs text-gray-600 dark:text-slate-300 truncate">{user?.fullName}</span>
            </button>

            {showProfile && (
                <div className="absolute bottom-14 left-3 right-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-600 rounded-xl shadow-lg p-3 z-10">
                    <p className="text-xs text-gray-500 dark:text-slate-400 truncate mb-3">{user?.email}</p>

                    {/* Dark mode toggle */}
                    <div className="flex items-center justify-between py-2">
                        <span className="text-xs text-gray-600 dark:text-slate-300">
                            {darkMode ? "🌙 Dark mode" : "☀ Light mode"}
                        </span>
                        <button
                            onClick={toggleDarkMode}
                            className={`relative rounded-full transition-colors duration-200 ${
                                darkMode ? "bg-indigo-600" : "bg-gray-300"
                            }`}
                            style={{ width: "40px", height: "22px" }}
                        >
                            <span
                                className="absolute top-0.5 left-0.5 bg-white rounded-full shadow transition-transform duration-200"
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    transform: darkMode ? "translateX(18px)" : "translateX(0)",
                                }}
                            />
                        </button>
                    </div>

                    <div className="border-t border-gray-100 dark:border-slate-700 my-2" />

                    <button
                        onClick={handleLogout}
                        className="w-full text-left text-xs text-red-500 hover:text-red-700 py-1"
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
};

export default Profile;