import React, { useContext, useState } from "react";
import { Button, Spinner } from "@heroui/react";
import { Input } from "@heroui/react";
import { Label, ListBox, Select } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../../schema/loginSchema";
import { AuthContext } from "../../Context/AuthContext";

export default function Login() {
  let { setuserToken } = useContext(AuthContext);
  let navigate = useNavigate();
  const [apiError, setapiError] = useState(null);
  const [isLoading, setisLoading] = useState(false);
  let { register, handleSubmit, setError, formState } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
    resolver: zodResolver(loginSchema),
  });
  function submitForm(userData) {
    setisLoading(true);
    axios
      .post("https://route-posts.routemisr.com/users/signin", userData)
      .then((response) => {
        console.log(response);
        if (response.data.message === "signed in successfully") {
          setuserToken(response.data.data.token);
          localStorage.setItem("token", response.data.data.token);
          navigate("/home");
        }
      })
      .catch((error) => {
        setapiError(error.response.data.message);
      })
      .finally(() => {
        setisLoading(false);
      });
    console.log(userData);
  }

  return (
    <>
      <div className="bg-yellow min-h-screen p-3 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border-base border-ink shadow-hard-lg p-6 sm:p-8">
          <h2 className="text-sky-600 font-syne font-extrabold text-2xl my-3 text-center">
            Login Now
          </h2>

          <form onSubmit={handleSubmit(submitForm)}>
            <div className="flex flex-col gap-7">
              {/* email input */}
              <div>
                <Input
                  {...register("email")}
                  aria-label="email"
                  className="w-full input"
                  placeholder="Enter your email"
                />
                {formState.errors.email && formState.touchedFields.email && (
                  <p className="text-red-600 font-space text-center p-1 text-sm">
                    {formState.errors.email?.message}
                  </p>
                )}
              </div>

              {/* password input */}
              <div>
                <Input
                  {...register("password")}
                  aria-label="password"
                  className="w-full input"
                  type="password"
                  placeholder="Enter your password"
                />
                {formState.errors.password &&
                  formState.touchedFields.password && (
                    <p className="text-red-600 font-space text-center p-1 text-sm">
                      {formState.errors.password?.message}
                    </p>
                  )}
              </div>
            </div>

            {apiError && (
              <div className="bg-red-950 text-red-300 p-3 w-full border-2 border-red-400 font-space text-center mt-4">
                {apiError}
              </div>
            )}

            <Button
              isDisabled={isLoading}
              type="submit"
              className="interactive my-4 w-full bg-yellow text-ink font-space font-bold rounded-none py-3"
            >
              {isLoading ? <Spinner color="current" /> : "Log in"}
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
