import React from "react";
import { useForm } from "react-hook-form";
import { useAuthStorе } from "../../../../store/auth-store";
import { useNavigate } from "react-router";

export default function Loginoage() {
  const { setIsLoggedIn } = useAuthStorе();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = async (data) => {
    const response = await fetch(
      "https://news-nextjs-fullstack.vercel.app/api/admin/login",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
    const responseData = await response.json();
    if (responseData.success) {
      setIsLoggedIn(true);
      navigate("/admin");
    }
    console.log("Response", responseData);
  };

  const onSubmit = (data) => handleLogin(data);

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-blue-200">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 bg-green-400 w-[500px] p-6 rounded-lg"
      >
        <input
          type="text"
          placeholder="Username"
          {...register("username", { required: true })}
          className="border-b-2 border-black outline-none text-lg"
        />
        {errors.username && (
          <span className="text-red-600">Invalid username</span>
        )}
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Password"
            {...register("password", { required: true, min: 8 })}
            className="border-b-2 border-black outline-none text-lg "
          />
        </div>
        <div className="flex flex-col gap-2">
          {errors.password && (
            <span className="text-red-600">
              Password must be at least 8 characters
            </span>
          )}
          <input type="submit" className="bg-black text-white rounded h-10" />
        </div>
      </form>
    </div>
  );
}
