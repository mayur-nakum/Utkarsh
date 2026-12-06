import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { PiBookOpen, PiEye, PiTrash, PiUsers, PiPlus } from "react-icons/pi";
import { HiDocumentCurrencyRupee } from "react-icons/hi2";
import { Link } from "react-router"
import { allLecturesAndTime, formatDate } from "@/lib/converter";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import StatCard from "@/components/custom_ui/StatCard";
import Loader from "@/components/custom_ui/Loader";

export default function Dashboard() {
  const [dashboardData, setdashboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCourses = async () => {
      setLoading(true);
      
      try {
        const { data } = await api.get("/educator/dashboard");
        setdashboardData(data);
      } finally {
        setLoading(false)
      }
    }

    getCourses();
  }, [])

  if (loading) return <Loader />;

  return (
    <div className="space-y-10 p-5 sm:p-10 pb-0">
      <div className="flex flex-wrap items-center gap-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Create courses, manage and track your students.</p>
        </div>

        <Link to="/add-course" className="ms-auto">
          <Button className="btn"><PiPlus className="size-3.5" /> Add New Course</Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard stat={{ title: "Total Enrollments", value: dashboardData?.totalEnrollments, icon: PiUsers }} />
        <StatCard stat={{ title: "Total Courses", value: dashboardData?.totalCourses, icon: PiBookOpen }} />
        <StatCard stat={{ title: "Total Earnings", value: dashboardData?.totalEarnings, icon: HiDocumentCurrencyRupee, }} />
      </div>

      <Card className="gap-3 ring-0 p-0 pt-5">
        <CardHeader className="px-5">
          <CardTitle>Your Courses</CardTitle>
          <CardDescription>
            View and manage your published courses.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="w-full">
            <div className="min-w-3xl">
              <Table>
                <TableBody>
                  {dashboardData.courses.map(course => (
                    <TableRow key={course._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img src={course.thumbnail} alt={course.title} className="h-10 w-16 rounded border object-cover" />
                          <div className="flex flex-col gap-0.5">
                            <p className="font-medium">{course.title}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span className="text-indigo-600">{course.category.name}</span>
                              <span>{course.units.length} units • {allLecturesAndTime(course.units)}</span>
                              <span>{course.enrolledStudents.length} students</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="text-end font-medium text-indigo-600">
                        ₹{course.price.toLocaleString("en-US")}
                      </TableCell>

                      <TableCell className="text-end text-muted-foreground">
                        {formatDate(course.createdAt)}
                      </TableCell>

                      <TableCell className="text-end">
                        <Link to={`/course/${course._id}`} className="me-2">
                          <Button size="icon-sm" variant="secondary">
                            <PiEye className="size-4" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}