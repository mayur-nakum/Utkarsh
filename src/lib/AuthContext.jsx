import { createContext, useContext, useEffect, useState } from "react";
import api, { setAccessToken } from "./api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [student, setStudent] = useState(null);
    const [educator, setEducator] = useState(null);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState([]);
    const [currentPlayer, setCurrentPlayer] = useState(null);

    const getMe = async () => {
        const { data } = await api.get("/auth/get-me");

        if (data.user.role === "student") {
            setStudent(data.user);
            setEducator(null);
        } else if (data.user.role === "educator") {
            setEducator(data.user);
            setStudent(null);
        }
    }

    const setAuth = async (accessToken) => {
        setAccessToken(accessToken);
        localStorage.setItem("isLogin", "true");
        await getMe();
    }

    const clearAuth = () => {
        setAccessToken(null);
        setStudent(null);
        setEducator(null);
        localStorage.setItem("isLogin", "false");
    }

    useEffect(() => {
        const refresh = async () => {
            try {
                if (localStorage.getItem("isLogin") !== "true") {
                    setLoading(false);
                    return;
                }

                const { data } = await api.post("/auth/refresh");
                await setAuth(data.accessToken);
            } catch {
                clearAuth();
            } finally {
                setLoading(false);
            }
        }

        const getCategory = async () => {
            const { data } = await api.get("/courses/category");
            setCategory(data.category);
        }

        getCategory();
        refresh();
    }, [])

    const login = async (values) => {
        const { data } = await api.post("/auth/login", values);
        await setAuth(data.accessToken);
        return data;
    }

    const signup = async (values) => {
        const { data } = await api.post("/auth/signup", values);
        return data;
    }

    const verify = async (values) => {
        const { data } = await api.post("/auth/verify", values);
        await setAuth(data.accessToken);
        return data;
    }

    const logout = async () => {
        const { data } = await api.post("/auth/logout");
        clearAuth();
        return data;
    }

    return (
        <AuthContext.Provider value={{
            student, educator, loading, setLoading,
            category, login, signup, verify, logout,
            getMe, currentPlayer, setCurrentPlayer
        }}>
            {children}
        </AuthContext.Provider>
    )
}