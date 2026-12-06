import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import PasswordInput from "@/components/custom_ui/PasswordInput";
import CommonInput from "@/components/custom_ui/CommonInput";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { CgSpinner } from "react-icons/cg";
import { RiArrowLeftUpLine } from "react-icons/ri";
import { useAuth } from "@/lib/AuthContext";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z.email("Please provide valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
})

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  const formSubmit = async (values) => {
    try {
      const data = await login(values);
      toast.success(data.message);
      data.user.role === "student"
        ? navigate("/")
        : navigate("/dashboard");
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl text-xl normal-case tracking-normal text-2xl">
            Login
          </CardTitle>
          <CardDescription>Login to continue your account</CardDescription>
        </CardHeader>

        <CardContent>
          <form id="loginForm" onSubmit={handleSubmit(formSubmit)}>
            <FieldGroup className="gap-6">
              <CommonInput name="email" control={control} placeholder="Email" />
              <PasswordInput control={control} />
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" size="lg" form="loginForm" className="btn w-full" disabled={isSubmitting}>
            Login {isSubmitting && <CgSpinner className="animate-spin size-5" />}
          </Button>
          <CardDescription>
            Don't have an account?{" "}
            <Link to='/signup' className="text-indigo-600 hover:text-black">Sign up</Link>
          </CardDescription>
        </CardFooter>
      </Card>

      <div className="fixed top-5 left-5 hover:top-4.5 transition-all duration-300">
        <Link to='/' className="flex gap-1.5 items-center text-zinc-500 text-sm hover:text-black">
          <RiArrowLeftUpLine size={20} /> Back to Courses
        </Link>
      </div>
    </div>
  )
}
