import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const useUserAuth = () => {
    const { user, updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) return;

        const fetchUser = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER);
                if (response.data) {
                    updateUser(response.data);
                }
            } catch {
                localStorage.clear();
                navigate("/login");
            }
        };

        fetchUser();
    }, []);
};

export default useUserAuth;