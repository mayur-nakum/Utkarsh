import { Link } from "react-router";
import { Card, CardFooter, CardHeader} from "../ui/card";
import { Button } from "../ui/button";
import { TfiUser } from "react-icons/tfi";
import { PiArrowRight, PiStarFill } from "react-icons/pi";

export default function CourseCard({ course }) {
    return (
        <Link to={`/course/${course._id}`}>
            <Card className="p-0 gap-0 shadow-none hover:ring-1 hover:ring-zinc-200 group h-full">
                <div className="relative w-full h-56 overflow-hidden">
                    <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" src={course.thumbnail} alt={course.title} />
                    <div className="absolute top-3 right-3 text-xs text-zinc-500 ring ring-zinc-50 bg-white rounded px-2 py-0.5 shadow">
                        {course.category.name}
                    </div>
                    <div className="absolute bottom-0 right-0 flex items-center gap-1 text-indigo-600 font-medium bg-white rounded-tl-lg px-3 p-1.5">
                        <PiStarFill className="size-4 text-yellow-500" /> {course.avgRating}
                    </div>
                    <div className="absolute inset-0 z-10 bg-indigo-600 opacity-5 group-hover:opacity-0 transition-colors"></div>
                </div>

                <CardHeader className="px-5 py-3 mb-3">
                    <h1 className="text-lg font-semibold group-hover:text-indigo-600">{course.title}</h1>
                    <p className="line-clamp-2 text-zinc-500">
                        {course.description}
                    </p>
                </CardHeader>

                <CardFooter className="flex-wrap gap-2 mt-auto border-t !p-5">
                    <div className="flex items-center gap-2">
                        <TfiUser className="size-4 text-indigo-600" /> 
                        <span className="text-zinc-500">{course.educator.name}</span>
                    </div>
                    <div className="flex items-center gap-3 ms-auto" aria-label="More Details">
                        <p className="text-indigo-600 font-medium">₹{course.price.toLocaleString("en-US")}</p>
                        <Button size="icon-xs" className="btn">
                            <PiArrowRight className="size-3.5" />
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </Link>
    )
}
