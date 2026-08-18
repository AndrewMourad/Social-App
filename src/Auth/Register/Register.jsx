import React, { useContext, useState } from "react";
import { Button, Spinner } from "@heroui/react";
import { Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../../schema/registerSchema";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function Register() {
  let { setuserToken } = useContext(AuthContext);
  let navigate = useNavigate();
  const [apiError, setapiError] = useState(null);
  const [isLoading, setisLoading] = useState(false);
  let { register, handleSubmit, setError, formState } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    mode: "onBlur",
    resolver: zodResolver(schema),
  });

  function submitForm(userData) {
    setisLoading(true);
    axios
      .post("https://route-posts.routemisr.com/users/signup", userData)
      .then((response) => {
        if (response.data.message === "account created") {
          setuserToken(response.data.data.token);
          localStorage.setItem("token", response.data.data.token);
          navigate("/");
        }
      })
      .catch((error) => {
        setapiError(error.response.data.message);
      })
      .finally(() => {
        setisLoading(false);
      });
  }

  return (
    <div className="bg-yellow min-h-screen p-3 flex flex-col items-center justify-center gap-6 py-12">
      <div className="border-base border-ink bg-white px-4 py-1.5 shadow-hard-sm font-mono text-xs uppercase tracking-wider">
        Join the network
      </div>

      <div className="w-full max-w-md bg-white border-base border-ink shadow-hard-lg p-8 sm:p-10">
        <h2 className="text-sky-600 font-syne font-extrabold text-3xl mb-8 text-center">
          Register Now
        </h2>

        <form onSubmit={handleSubmit(submitForm)}>
          <div className="flex flex-col gap-6">
            {/* name input */}
            <div>
              <Input
                {...register("name")}
                aria-label="Name"
                className="w-full input"
                placeholder="Enter your name"
              />
              {formState.errors.name && formState.touchedFields.name && (
                <p className="text-red-600 font-space text-center p-1 text-sm">
                  {formState.errors.name?.message}
                </p>
              )}
            </div>

            {/* username input */}
            <div>
              <Input
                {...register("username")}
                aria-label="username"
                className="w-full input"
                placeholder="Enter your username"
              />
              {formState.errors.username &&
                formState.touchedFields.username && (
                  <p className="text-red-600 font-space text-center p-1 text-sm">
                    {formState.errors.username?.message}
                  </p>
                )}
            </div>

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

            {/* repassword input */}
            <div>
              <Input
                {...register("rePassword")}
                aria-label="repassword"
                className="w-full input"
                type="password"
                placeholder="Confirm your password"
              />
              {formState.errors.rePassword &&
                formState.touchedFields.rePassword && (
                  <p className="text-red-600 font-space text-center p-1 text-sm">
                    {formState.errors.rePassword?.message}
                  </p>
                )}
            </div>

            <div className="flex gap-4">
              {/* birth input */}
              <div className="w-full">
                <Input
                  {...register("dateOfBirth")}
                  aria-label="dateOfBirth"
                  className="w-full input"
                  type="date"
                  placeholder="Enter your date of birth"
                />
                {formState.errors.dateOfBirth &&
                  formState.touchedFields.dateOfBirth && (
                    <p className="text-red-600 font-space text-center p-1 text-sm">
                      {formState.errors.dateOfBirth?.message}
                    </p>
                  )}
              </div>

              {/* gender select */}
              <div className="w-full">
                <select
                  {...register("gender")}
                  defaultValue=""
                  className="select block w-full px-3 py-2.5 font-space text-ink text-sm"
                >
                  <option value="" disabled>
                    Choose a Gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                {formState.errors.gender && formState.touchedFields.gender && (
                  <p className="text-red-600 font-space text-center p-1 text-sm">
                    {formState.errors.gender?.message}
                  </p>
                )}
              </div>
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
            className="interactive mt-6 mb-2 w-full bg-yellow text-ink font-space font-bold rounded-none py-3"
          >
            {isLoading ? <Spinner color="current" /> : "Sign Up"}
          </Button>
        </form>
      </div>
    </div>
  );
}
