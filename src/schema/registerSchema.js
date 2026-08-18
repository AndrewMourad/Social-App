import * as zod from "zod";

export let schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is Required")
      .min(3, "Min 3 Letters")
      .max(8, "Max 8 Letters"),
    username: zod
      .string()
      .nonempty("username is required")
      .regex(/^[a-zA-Z0-9_-]{3,16}$/, "invalid username"),
    email: zod
      .string()
      .nonempty("Email is Required")
      .email("Check your email format (e.g., name@example.com)."),
    password: zod
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must contain 8+ characters, an uppercase letter, a lowercase letter, a number, and a special character.",
      ),
    gender: zod.string().nonempty("Gender is Required"),
    dateOfBirth: zod.coerce.date("Date of Birth Required").refine((dateVal) => {
      let current = new Date().getFullYear();
      let year = dateVal.getFullYear();
      let age = current - year;
      return age > 20;
    }, "Age must be greater than 20"),
    rePassword: zod.string().nonempty("Confirm your password"),
  })
  .refine(
    (obj) => {
      return obj.password === obj.rePassword;
    },
    { path: ["rePassword"], message: "Password not matched" },
  );
