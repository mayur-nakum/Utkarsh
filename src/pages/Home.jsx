import CourseCard from "@/components/custom_ui/CourseCard"
import TestimonialCard from "@/components/custom_ui/TestimonialCard"
import { Button } from "@/components/ui/button"
import api from "@/lib/api"
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { RiArrowRightDoubleFill, RiStarSFill } from "react-icons/ri";
import { BsStars } from "react-icons/bs";
import { Avatar, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/lib/AuthContext"
import Loader from "@/components/custom_ui/Loader"

const avatarImg = ['avatar-1.avif', 'avatar-2.avif', 'avatar-3.avif', 'avatar-4.jfif', 'avatar-5.jpg']

const dummyTestimonial = [
  {
    name: 'Donald Jackman',
    role: 'SWE 1 @ Amazon',
    image: "https://img.magnific.com/free-photo/handsome-bearded-guy-posing-against-white-wall_273609-20597.jpg?semt=ais_hybrid&w=740&q=80",
    rating: 5,
    feedback: 'Imagify has completely transformed the way I create and edit images. The interface is simple, the results are impressive, and it saves me so much time.',
  },
  {
    name: 'Richard Nelson',
    role: 'SWE 2 @ Samsung',
    image: "https://img.magnific.com/free-photo/handsome-young-cheerful-man-with-arms-crossed_171337-1073.jpg?semt=ais_hybrid&w=740&q=80",
    rating: 4,
    feedback: 'I love how quickly Imagify processes images while maintaining excellent quality. It makes everyday image editing effortless and convenient.',
  },
  {
    name: 'James Washington',
    role: 'SWE 2 @ Google',
    image: "https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80",
    rating: 4.5,
    feedback: 'A fantastic tool for anyone who works with images regularly. The features are easy to use, and the overall experience is smooth and reliable.',
  },
];

export default function Home() {
  const [topCourses, setTopCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTopCourses = async () => {
      setLoading(true);
      
      try {
        const { data } = await api.get("/courses/top-courses");
        setTopCourses(data.topCourses);
      } finally {
        setLoading(false);
      }
    }
    getTopCourses();
  }, [])

  if (loading) return <Loader />;

  return (
    <>
      <div className="flex flex-col md:flex-row gap-10 items-start justify-between w-full my-10 px-5 sm:px-10 lg:px-20 bg-[url('/bg-with-grid.png')] bg-no-repeat bg-center bg-cover">
        <div className="flex-1 min-w-0 space-y-5 sm:space-y-8 order-2 md:order-1">
          <h1 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.1] bg-linear-to-r from-zinc-900 to-indigo-400 text-transparent bg-clip-text">
            Build Skills That <br className="hidden md:block" /> Get You Hired
          </h1>

          <p className="text-zinc-700 leading-relaxed">
            We combine outstanding instructors, interactive
            learning, and a supportive community to help you succeed,
            personally and professionally.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/signup">
              <Button className="btn sm:py-5.5">Get Started</Button>
            </Link>

            <Link to="/courses">
              <Button className="btn-outline sm:py-5.5"><BsStars /> Our Courses</Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <AvatarGroup>
              {avatarImg.map((url, i) => (
                <Avatar size="lg" key={i}>
                  <AvatarImage src={url} alt="avatar" />
                </Avatar>
              ))}
            </AvatarGroup>

            <div className="space-y-1">
              <div className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <RiStarSFill key={i} className="size-4.5 text-yellow-500" />
                ))}
              </div>
              <p className="text-zinc-700 text-sm">
                Used by 1,000+ people
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center order-1 md:order-2 w-full">
          <img className="w-full max-w-lg h-auto object-contain" src="/people.png" />
        </div>
      </div>

      <div className="px-5 sm:px-10">
        <h1 className="text-2xl font-semibold mb-8">Trending courses</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
          {topCourses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>

        <div className="flex justify-center my-10">
          <Link to="/courses">
            <Button className="btn-outline">View All <RiArrowRightDoubleFill /></Button>
          </Link>
        </div>

        <div className="px-5 sm:px-10">
          <h1 className="text-2xl font-semibold mb-8">Why people choose Utkarsh</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {dummyTestimonial.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
