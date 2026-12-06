import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export default function EnrolledCard({ enrolledCourse }) {
    return (

        <Card className="p-0 gap-0 shadow-none hover:ring-1 hover:ring-zinc-200 group h-full">
            <div className="relative w-full h-56 overflow-hidden">
                <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" src={enrolledCourse.thumbnail} alt={enrolledCourse.title} />
                <div className="absolute top-3 right-3 text-xs text-zinc-500 ring ring-zinc-50 bg-white rounded px-1 py-0.5 shadow">
                    {enrolledCourse.category.name}
                </div>
                <div className="absolute inset-0 bg-indigo-600 opacity-5 group-hover:opacity-0 transition-colors"></div>
            </div>

            <CardHeader className="px-5 py-3 mb-3">
                <p className="text-zinc-500">{enrolledCourse.educator.name}</p>
                <h1 className="text-lg font-semibold group-hover:text-indigo-600">{enrolledCourse.title}</h1>
                <p className="line-clamp-2 text-zinc-500 mb-5">
                    {enrolledCourse.description}
                </p>
                <Progress value={enrolledCourse.progressPercentage} className="w-full rounded-full">
                    <ProgressLabel>Completed</ProgressLabel>
                    <ProgressValue />
                </Progress>
            </CardHeader>

            <CardFooter className="mt-auto border-t !p-5">
                <Link to={`/player/${enrolledCourse._id}/${enrolledCourse.units[0].lectures[0].lectureId}`} className="mt-auto w-full">
                    <Button size="lg" className="btn w-full">Continue to Learning</Button>
                </Link>
            </CardFooter>
        </Card>
    )
}
