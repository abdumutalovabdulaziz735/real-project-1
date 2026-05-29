import axios from "axios";
import { getCookie } from "../utils/getCookies";

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
});
api.interceptors.request.use(
    (config) => {
        const accessToken = getCookie('access');
        if (accessToken) {
            config.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);