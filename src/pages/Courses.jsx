import CourseCard from "@/components/custom_ui/CourseCard";
import Loader from "@/components/custom_ui/Loader";
import SearchBar from "@/components/custom_ui/SearchBar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import api from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { useEffect, useState } from "react";
import { PiBookOpen } from "react-icons/pi";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [limit, setLimit] = useState(9);
  const [totalResult, setTotalResult] = useState(1);
  const [loading, setLoading] = useState(true);

  const { category } = useAuth();
  const { slug } = useParams()
  const categoryData = category.find(item => item.slug === slug);
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("src");

  useEffect(() => {
    const getCourses = async () => {
      setLoading(true);

      try {
        let url = '/courses/all';
        if (categoryData) url += `/${categoryData.slug}`;

        const { data } = await api.get(url, { params: { src: search, limit } });
        setCourses(data.courses);
        setTotalResult(data.totalCourses);
      } finally {
        setLoading(false);
      }
    }

    getCourses();
  }, [categoryData?.slug, search, limit])

  if (loading) return <Loader />;

  return (
    <>
      <div className="px-5 sm:px-10 pt-10 gradient-color">
        <h1 className="text-2xl font-semibold mb-5 capitalize">All {categoryData?.name} Courses</h1>

        <div className="flex flex-col md:flex-row md:items-center gap-3 sm:gap-10 w-full">
          <SearchBar className="flex-1 max-w-2xl" category={categoryData?.slug} search={search} />

          <div className="flex flex-wrap items-center gap-5 ms-auto">
            <p className="text-sm text-muted-foreground">
              {totalResult.toLocaleString("en-US")} Results
            </p>

            <Select
              value={categoryData?.slug || ""}
              onValueChange={value => value === "all" ? navigate("/courses") : navigate(`/courses/${value}`)}
              className="ms-auto"
            >
              <SelectTrigger className="btn-outline rounded px-3">
                <SelectValue placeholder="Filter By Category">
                  {categoryData?.name || "Filter By Category"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="w-full">
                <SelectItem value="all">All</SelectItem>
                {category.map(item => (
                  <SelectItem key={item.slug} value={item.slug}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div >

      {totalResult > 0 ? (
        <div className="px-5 sm:px-10 mt-15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
            {courses.map(course => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>

          {limit < totalResult && (
            <div className="flex justify-center mt-10">
              <Button onClick={() => setLimit((prev) => prev + 9)} className="btn-outline">
                Show More
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 text-center py-20 px-5">
          <div className="rounded-full bg-muted p-4">
            <PiBookOpen className="size-8 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">No Courses Available </h2>
            <p className="text-sm text-muted-foreground max-w-md">
              No courses available for this category or search.
              Try different filters or keywords.
            </p>
          </div>

          <Link to="/courses">
            <Button className="btn">Clear</Button>
          </Link>
        </div>
      )}
    </>
  )
}
