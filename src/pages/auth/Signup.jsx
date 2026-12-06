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
import { useState } from "react";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please provide valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
})

export default function Signup() {
  const [role, setRole] = useState("student");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: ""
    }
  })

  const formSubmit = async (values) => {
    try {
      values.role = role;
      const data = await signup(values);
      toast.success(data.message);
      navigate(`/verify-otp?email=${encodeURIComponent(values.email)}`)
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl normal-case tracking-normal text-2xl">
            Signup
          </CardTitle>
          <CardDescription>
            Create your {role} account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form id="signupForm" onSubmit={handleSubmit(formSubmit)}>
            <FieldGroup className="gap-6">
              <CommonInput name="name" placeholder="Name" control={control} />
              <CommonInput name="email" placeholder="Email" control={control} />
              <PasswordInput control={control} />

              <div className="space-y-3">
                <p className="text-zinc-700">I want to</p>
                <div className="flex items-center gap-3">
                  {["student", "educator"].map((item, index) => (
                    <Button key={index} onClick={() => setRole(item)} size="sm" variant="secondary"
                      className={`text-[11px] ${role === item ? "btn-outline !bg-indigo-100" : ''}`} >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" size="lg" form="signupForm" className="btn w-full" disabled={isSubmitting}>
            Signup {isSubmitting && <CgSpinner className="animate-spin size-5" />}
          </Button>
          <CardDescription>
            Already have an accoun  t?{" "}
            <Link to="/login" className="text-indigo-600 hover:text-black">Login</Link>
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
