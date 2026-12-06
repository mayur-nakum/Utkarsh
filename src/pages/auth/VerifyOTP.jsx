import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CgSpinner } from "react-icons/cg";
import { Field, FieldError } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/AuthContext";
import { useNavigate, useSearchParams } from "react-router";

const OTPSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "OTP must be exactly 6 digits")
})

export default function VerifyOTP() {
  const { verify } = useAuth();
  const [searchParmas] = useSearchParams();
  const email = searchParmas.get("email");
  const navigate = useNavigate();

  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(OTPSchema),
    defaultValues: { otp: "" }
  })

  const formSubmit = async (values) => {
    try {
      values.email = email;
      const data = await verify(values);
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
          <CardTitle className="text-xl text-xl normal-case tracking-normal text-2xl">Verify OTP</CardTitle>
          <CardDescription>
            Enter the 6-digit code sent to {email}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex justify-center">
          <form id="otpForm" onSubmit={handleSubmit(formSubmit)}>
            <Controller 
              name="otp"
              control={control}
              render={({ field, fieldState }) => (
                  <Field>
                      <InputOTP  
                        { ...field }
                        maxLength={6} 
                        pattern={REGEXP_ONLY_DIGITS} 
                        aria-invalid={fieldState.invalid}
                      >
                        <InputOTPGroup>
                          {Array.from({ length: 6 }).map((_, index) => (
                            <InputOTPSlot key={index} index={index} className="bg-gray-100" />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                  </Field>
              )}  
            />
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" size="lg" form="otpForm" className="dark-btn w-full" disabled={isSubmitting}>
            Verify OTP {isSubmitting && <CgSpinner className="animate-spin size-5" />}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
