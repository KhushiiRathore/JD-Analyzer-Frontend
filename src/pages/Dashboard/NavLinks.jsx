import { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { UserContext } from "../../context/userContext";

const NavLinks = () => {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navBtnClass = (path) =>
        `w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg mt-1 transition ${
            isActive(path)
                ? "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                : "text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700"
        }`;

    return (
        <div className="p-3 border-b border-gray-200 dark:border-slate-700">
            <button onClick={() => navigate("/dashboard")} className={navBtnClass("/dashboard")}>
                ✦ New Analysis
            </button>
            <button onClick={() => navigate("/skills")} className={navBtnClass("/skills")}>
                ⚡ My Skills ({user?.skills?.length || 0})
            </button>
        </div>
    );
};

export default NavLinks;