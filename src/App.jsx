import { Route, Routes } from "react-router";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import VerifyOTP from "./pages/auth/VerifyOTP";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Player from "./pages/Player";
import Dashboard from "./pages/Dashboard";
import AddCourse from "./pages/AddCourse";
import Layout from "./components/layout/Index";
import PlayerLayout from "./components/layout/player/Index";
import MyEnrollements from "./pages/MyEnrollments";
import ProtectedRoute from "./components/custom_ui/ProtectedRoute";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />

      <Route element={<Layout />}>
        <Route  path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetails />} />
      </Route>

      <Route element={<ProtectedRoute role="student" />}>
        <Route element={<Layout />}>
          <Route path="/my-enrollments" element={<MyEnrollements />} />
        </Route>
        <Route element={<PlayerLayout />}>
          <Route path="/player/:courseId/:lectureId" element={<Player />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="educator" />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-course" element={<AddCourse />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
      <Route path="/not-found" element={<NotFound />} />
    </Routes>
  )
}
