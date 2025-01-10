import axios from "axios";
import { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate } from "react-router-dom";

export const axiosSecure = axios.create({
    baseURL: process.env.NODE_ENV === "development"
        ? `${import.meta.env.VITE_url}`
        : "https://service-review-system-server-drab.vercel.app",
    withCredentials: true,
});


const useAxios = () => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
         axiosSecure.interceptors.response.use(
            (res) => res,
            async(error) => {
                if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                    await logout();
                    navigate('/login', { replace: true });
                }
                return Promise.reject(error); 
            }
        );
    }, [logout, navigate]);

    return axiosSecure;

}

export default useAxios;