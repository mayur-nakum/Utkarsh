import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react"
import { PiBookOpen, PiStarFill, PiStarHalfFill, PiUsers } from "react-icons/pi";
import { Link, useNavigate, useParams } from "react-router"
import api from "@/lib/api";
import UnitsAccordion from "@/components/custom_ui/UnitsAccordion";
import { RiArrowLeftLine } from "react-icons/ri";
import { useAuth } from "@/lib/AuthContext";
import toast from "react-hot-toast";
import { CgSpinner } from "react-icons/cg";
import { allLecturesAndTime } from "@/lib/converter";
import Loader from "@/components/custom_ui/Loader";

export default function CourseDetails() {
  const { student, educator } = useAuth();
  const { id } = useParams()
  const [course, setCourse] = useState(null);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  const [playVideo, setPlayVideo] = useState(null);
  const videoSectionRef = useRef();
  const navigate = useNavigate();

  const updatePlayVideo = (videoUrl) => {
    videoSectionRef.current.scrollIntoView({ behavior: "smooth" })
    setPlayVideo(videoUrl.split("/").pop())
  }

  useEffect(() => {
    const getCourse = async () => {
      setLoading(true);

      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data.course);
      } catch {
        navigate("/not-found");
      } finally {
        setLoading(false);
      }
    }
    
    getCourse();
  }, [id])

  const handlePurchaseCourse = async () => {
    try {
      setEnrollLoading(true);
      if (!student) {
        toast.error("Please login to enroll in this course.")
        return;
      }

      const { data } = await api.post("/student/purchase", { courseId: course._id });
      if (data.session_url) window.location.href = data.session_url;
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setEnrollLoading(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <>
      <div className="border-b border-zinc-100 px-5 sm:px-10 py-5 mb-10">
        <Link to='/courses' className="flex gap-1.5 items-center text-zinc-500 text-sm hover:text-black">
          <RiArrowLeftLine size={20} /> Back to Courses
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 sm:gap-10 px-5 sm:px-10 mb-10">
        <div className="flex-1 order-2 lg:order-1">
          <div className="text-sm text-indigo-600 font-light bg-indigo-50 rounded ring ring-indigo-200 px-3 py-1 w-fit mb-5">
            {course.category.name}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold mb-3">
            {course.title}
          </h1>
          <p className="text-zinc-500 text-sm sm:text-[15px] mb-5">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-sm mb-5">
            <div className="text-zinc-500">
              <span className="me-2">Created by</span>
              <span className="text-indigo-700">{course.educator.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <PiBookOpen className="size-4 text-indigo-600" />
              <span className="text-zinc-500">{course.units.length} lessons</span>
            </div>

            <div className="flex items-center gap-2">
              <PiUsers className="size-4 text-indigo-600" />
              <span className="text-zinc-500">{course.enrolledStudents.length} Enrolled</span>
            </div>
          </div>

          {course.avgRating > 0 && (
            <div className="flex items-center gap-2 mb-5">
              <span className="text-indigo-600 font-medium">{course.avgRating}</span>
              <div className="flex">
                {Array.from(({ length: Math.floor(course.avgRating) }), (_, index) => (
                  <PiStarFill key={index} size={20} className="text-yellow-500" />
                ))}
                {(course.avgRating > 4 && course.avgRating < 5) && <PiStarHalfFill size={20} className="text-yellow-500" />}
              </div>
            </div>
          )}

          {course.enrolledStudents.includes(student?._id?.toString())
            ? (
              <Link to={`/player/${course._id}/${course.units[0].lectures[0].lectureId}`} className="mt-auto w-full">
                <Button className="btn">Continue to Learning</Button>
              </Link>
            ) : (!educator && (
              <Button onClick={handlePurchaseCourse} className="btn" disabled={enrollLoading}>
                Enroll Now - ₹{course.price.toLocaleString("en-US")}
                {enrollLoading && <CgSpinner className="animate-spin size-5" />}
              </Button>
            ))}
        </div>

        <div ref={videoSectionRef} className="flex justify-center items-start w-full lg:w-1/2 order-1 lg:order-2">
          {playVideo
            ? <iframe className="w-full max-w-lg aspect-video rounded shadow-md" src={`https://www.youtube.com/embed/${playVideo}`} />
            : <img className="w-full max-w-lg rounded shadow-md object-cover" src={course.thumbnail} alt={course.title} />
          }
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 sm:gap-10 px-5 sm:px-10">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold mb-5">Course content</h1>
          <p className="text-sm font-light text-zinc-700 mb-2">{allLecturesAndTime(course.units)}total length</p>
          <UnitsAccordion units={course.units} updatePlayVideo={updatePlayVideo} />
        </div>

        <div className="max-w-md">
          <h1 className="text-2xl font-semibold mb-5">What's in the course?</h1>
          <ul className="space-y-2 text-zinc-700">
            <li>&#10003; Lifetime access with free updates.</li>
            <li className="whitespace-normal break-words">&#10003; Step-by-step, hands-on project guidance.</li>
            <li>&#10003; Downloadable resources and source code.</li>
            <li>&#10003; Certificate of completion</li>
          </ul>
        </div>
      </div>
    </>
  )
}
