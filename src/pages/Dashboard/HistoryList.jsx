import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

const HistoryList = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [deleteTarget, setDeleteTarget] = useState(null); // holds the item pending delete

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.ANALYZER.GET_HISTORY);
            setHistory(response.data);
        } catch (error) {
            console.error("Failed to fetch history");
        }
    };

    const handleHistoryClick = (id) => {
        navigate(`/dashboard?id=${id}`);
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;
        try {
            await axiosInstance.delete(API_PATHS.ANALYZER.DELETE(deleteTarget._id));
            setHistory((prev) => prev.filter((h) => h._id !== deleteTarget._id));
            toast.success("Deleted successfully");
        } catch (error) {
            toast.error("Failed to delete");
        } finally {
            setDeleteTarget(null);
        }
    };

    return (
        <div className="flex-1 overflow-y-auto p-3 relative">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 px-2">Recent</p>
            {history.length === 0 ? (
                <p className="text-xs text-gray-400 px-2">No analyses yet</p>
            ) : (
                history.map((item) => (
                    <div
                        key={item._id}
                        onClick={() => handleHistoryClick(item._id)}
                        className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer mb-1"
                    >
                        <div className="overflow-hidden">
                            <p className="text-xs font-medium text-gray-700 dark:text-slate-300 truncate">{item.jobTitle}</p>
                            <p className="text-xs text-gray-400 truncate">{item.companyName}</p>
                        </div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setDeleteTarget(item);
                            }}
                            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs ml-2 flex-shrink-0"
                        >
                            ✕
                        </button>
                    </div>
                ))
            )}

            {/* Confirmation Modal */}
            {deleteTarget && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-[#2a2a2a] rounded-2xl shadow-2xl w-full max-w-md p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                            Delete analysis?
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed mb-6">
                            This will delete{" "}
                            <span className="font-semibold text-gray-900 dark:text-white">
                                {deleteTarget.jobTitle}
                            </span>
                            . This action cannot be undone.
                        </p>
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setDeleteTarget(null)}
                                className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-white bg-gray-100 dark:bg-[#3a3a3a] hover:bg-gray-200 dark:hover:bg-[#454545] rounded-full transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-5 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-full transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistoryList;