import { Link, useNavigate } from "react-router";
import Logo from "../custom_ui/Logo";
import { CgMenuLeftAlt } from "react-icons/cg";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "../ui/sheet";
import { Separator } from "../ui/separator";
import { XIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useAuth } from "@/lib/AuthContext";
import toast from "react-hot-toast";
import Loader from "../custom_ui/Loader";

const menus = [
  {
    title: 'Login',
    url: '/login'
  },
  {
    title: 'Signup',
    url: '/signup'
  }
]

export default function Header() {
  const { student, educator, category, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const data = await logout();
      toast.success(data.message);
      navigate("/");
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }

  if (loading) return <Loader />;

  return (
    <header className="fixed z-50 flex justify-between items-center border-b bg-white w-full px-5 sm:px-10 h-20">
      <div className="flex items-center gap-5">
        <Logo />
      </div>

      <div className="flex items-center gap-3">
        {(!student && !educator) && (
          <>
            <Link to="/login" className="hidden md:block">
              <Button variant="ghost" className="btn-ghost">
                Login
              </Button>
            </Link>

            <Link to="/signup" className="hidden md:block">
              <Button className="btn">Join For Free</Button>
            </Link>
          </>
        )}

        {student && (
          <Link to="/my-enrollments" className="hidden md:block">
            <Button variant="ghost" className="btn-ghost">
              My Enrollements
            </Button>
          </Link>
        )}

        {educator && (
          <Link to="/dashboard" className="hidden md:block">
            <Button variant="ghost" className="btn-ghost">
              Dashboard
            </Button>
          </Link>
        )}

        {(student || educator) && (
          <Button onClick={handleLogout} variant="destructive" className="hidden md:block">
            Sign Out
          </Button>
        )}

        <Sheet>
          <SheetTrigger render={<button className="md:hidden"><CgMenuLeftAlt size={25} /></button>} />
          <SheetContent className="py-3" showCloseButton={false}>
            <SheetClose
              className="absolute -left-12"
              render={<Button size="icon" variant="secondary" className="rounded-full"><XIcon className="size-4.5" /></Button>}
            />

            {(!student && !educator) && (menus.map((menu, index) => (
              <SheetClose
                key={index}
                nativeButton={false}
                className="text-blue-700 text-left text-base rounded-r hover:bg-gray-100 transition-colors py-2.5 px-5"
                render={<Link to={menu.url}>{menu.title}</Link>}
              />
            )))}

            {student && (
              <SheetClose
                nativeButton={false}
                className="text-blue-700 text-left text-base rounded-r hover:bg-gray-100 transition-colors py-2.5 px-5"
                render={<Link to='/my-enrollments'>My Enrollements</Link>}
              />
            )}

            {educator && (
              <SheetClose
                nativeButton={false}
                className="text-blue-700 text-left text-base rounded-r hover:bg-gray-100 transition-colors py-2.5 px-5"
                render={<Link to='/dashboard'>Dashboard</Link>}
              />
            )}

            {(student || educator) && (
              <SheetClose
                className="text-red-600 text-left text-base rounded-r hover:bg-red-50 transition-colors py-2.5 px-5"
                render={<button onClick={handleLogout}>Sign Out</button>}
              />
            )}

            <Separator className="bg-gray-200 my-3" />

            <h1 className="text-md font-semibold text-gray-500 px-5 my-1">Explore by category</h1>
            {category.map(item => (
              <SheetClose
                key={item.slug}
                nativeButton={false}
                className="capitalize text-gray-800 text-left text-base rounded-r hover:bg-gray-100 transition-colors py-2.5 px-8"
                render={<Link to={`/courses/${item.slug}`}>{item.name}</Link>}
              />

            ))}
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
