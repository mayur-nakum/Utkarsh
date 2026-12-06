import axios from "axios";

const api = axios.create({
    baseURL: "https://utkarsh-backend.vercel.app/api",
    withCredentials: true
});

let accessToken = null;
export const setAccessToken = (token) => accessToken = token;

api.interceptors.request.use((config) => {
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
})

api.interceptors.response.use(res => res, async (error) => {
    const original = error.config;

    if(error.response?.status === 401 && !original._retry && !original.url.includes('/auth/')) {
        original._retry = true;
        try {
            const { data } = await api.post("/auth/refresh");
            setAccessToken(data.accessToken);
            return api(original);
        } catch (err) {
            setAccessToken(null);
            window.location.href = '/login';
        }
    }

    return Promise.reject(error);
})

export default api;