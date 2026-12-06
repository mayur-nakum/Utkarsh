import { useAuth } from "@/lib/AuthContext"
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute({ role }) {
    const { student, educator } = useAuth();
    
    if (role === "student" && !student) {
        return <Navigate to="/" replace />;
    }

    if (role === "educator" && !educator) {
        return <Navigate to="/" replace />;
    }

    return <Outlet  />
}
