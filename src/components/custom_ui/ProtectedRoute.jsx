import { useAuth } from "@/lib/AuthContext"
import { Navigate, Outlet } from "react-router";
import Loader from "./Loader";

export default function ProtectedRoute({ role }) {
    const { student, educator, loading } = useAuth();
    
    if (loading) return <Loader />;

    if (role === "student" && !student) {
        return <Navigate to="/" replace />;
    }

    if (role === "educator" && !educator) {
        return <Navigate to="/" replace />;
    }

    return <Outlet  />
}
