import EnrolledCard from "@/components/custom_ui/EnrolledCard";
import Loader from "@/components/custom_ui/Loader";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { useEffect, useState } from "react";
import { PiBookOpen } from "react-icons/pi";
import { Link } from "react-router";

export default function MyEnrollements() {
  const { student } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState(null)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getEnrolledCourses = async () => {
      setLoading(true);
      
      try {
        const { data } = await api.get("/student/enrolled-courses");
        setEnrolledCourses(data.enrolledCourses);
      } finally {
        setLoading(false);
      }
    }

    getEnrolledCourses();
  }, [])

  if (loading) return <Loader />;

  return (
    <>
      <div className="px-5 sm:px-10 py-10 sm:py-15">
        <h1 className="text-lg sm:text-xl uppercase tracking-wide font-semibold text-center">
          Hi {student.name}, Welcome to your courses!
        </h1>
      </div>

      <div className="px-5 sm:px-10">
        <h1 className="text-2xl font-semibold mb-8">Courses</h1>

        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
            {enrolledCourses.map((course) => (
              <EnrolledCard key={course._id} enrolledCourse={course} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 text-center py-20 px-5">
            <div className="rounded-full bg-muted p-5">
              <PiBookOpen className="size-10 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold">
                No Courses Yet!
              </h2>
              <p className="text-sm text-muted-foreground max-w-md">
                You haven't enrolled in any courses yet. Explore courses and start learning today!
              </p>
            </div>

            <Link to="/courses">
              <Button className="btn">Explore Courses </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
