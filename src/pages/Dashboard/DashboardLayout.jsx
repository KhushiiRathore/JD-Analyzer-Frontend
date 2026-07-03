import NavLinks from "./NavLinks";
import HistoryList from "./HistoryList";
import Profile from "./Profile";

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-gray-50 dark:bg-slate-900 overflow-hidden">
            {/* Sidebar */}
            <div className="w-56 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 flex flex-col flex-shrink-0">
                <div className="p-4 border-b border-gray-200 dark:border-slate-700">
                    <h1 className="text-base font-semibold text-gray-900 dark:text-white">JobSense AI</h1>
                    <p className="text-xs text-gray-400 mt-0.5">JD Analyzer</p>
                </div>

                <NavLinks />
                <HistoryList />
                <Profile />
            </div>

            {/* Page content injected here */}
            <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
        </div>
    );
};

export default DashboardLayout;