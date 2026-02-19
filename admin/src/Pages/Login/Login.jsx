import Button from "@mui/material/Button";
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CgLogIn } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { BsFacebook } from "react-icons/bs";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Login = () => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingFb, setLoadingFb] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleClickGoogle = () => {
    setLoadingGoogle(true);
    setTimeout(() => setLoadingGoogle(false), 2000);
  };

  const handleClickFb = () => {
    setLoadingFb(true);
    setTimeout(() => setLoadingFb(false), 2000);
  };

  return (
    <section className="bg-[#fff] w-full h-full fixed top-0 left-0">

      {/* HEADER */}
      <header className="w-full fixed top-0 left-0 px-4 py-3 flex items-center justify-between z-50">
        <Link to="/">
          <img
            src="https://ecme-react.themenate.net/img/logo/logo-light-streamline.png"
            className="w-[80px]"
            alt="logo"
          />
        </Link>

        <div className="flex items-center">
          <NavLink to="/login">
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 gap-1 flex">
              <CgLogIn className="text-[18px]" />
              Login
            </Button>
          </NavLink>

          <NavLink to="/signup">
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 gap-1 flex">
              <FaRegUser className="text-[15px]" />
              Sign Up
            </Button>
          </NavLink>
        </div>
      </header>

      {/* BACKGROUND (FIXED) */}
      <img
        src="/patern.webp"
        alt=""
        className="w-full fixed top-0 left-0 opacity-5 pointer-events-none"
      />

      {/* LOGIN CARD */}
      <div className="loginBox card relative z-10 w-[45%] min-h-[300px] mx-auto mt-28 px-10 py-8 rounded-xl shadow-lg bg-white">

        <h1 className="text-center text-[36px] font-extrabold leading-tight">
          Welcome Back!
          <br />
          <span className="text-[18px] font-medium text-gray-500">
            Sign in with your credentials.
          </span>
        </h1>

        {/* SOCIAL BUTTONS */}
        <div className="flex items-center justify-center gap-4 w-full mt-8">
          <Button
            onClick={handleClickGoogle}
            startIcon={<FcGoogle />}
            loading={loadingGoogle}
            loadingPosition="start"
            variant="outlined"
            className="!text-[16px] !capitalize !px-6 !py-2"
          >
            Google
          </Button>

          <Button
            onClick={handleClickFb}
            startIcon={<BsFacebook />}
            loading={loadingFb}
            loadingPosition="start"
            variant="outlined"
            className="!text-[16px] !capitalize !px-6 !py-2"
          >
            Facebook
          </Button>
        </div>

        {/* DIVIDER */}
        <div className="w-full flex items-center justify-center gap-3 my-6">
          <span className="w-[100px] h-[2px] bg-[rgba(0,0,0,0.1)]" />
          <span className="text-[15px] text-gray-500">
            Or, sign in with your email
          </span>
          <span className="w-[100px] h-[2px] bg-[rgba(0,0,0,0.1)]" />
        </div>

        {/* EMAIL FORM */}
        <form className="w-full mt-6 flex flex-col gap-5">

          {/* EMAIL */}
          <div className="flex flex-col gap-1">
            <label className="text-[15px] font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full h-[48px] border border-gray-300 rounded-md px-4 text-[15px]
              focus:outline-none focus:border-black"
            />
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col gap-1">
            <label className="text-[15px] font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full h-[48px] border  border-gray-300 rounded-md px-4 pr-12 text-[15px]
                focus:outline-none focus:border-black"
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </span>
            </div>
          </div>

          {/* REMEMBER + FORGOT */}
          <div className="flex items-center justify-between text-[14px]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="w-4 h-4 accent-black"
              />
              Remember Me
            </label>
            <Link to ='/forgot-password'>
            <span className="cursor-pointer underline">
              Forgot Password?
            </span>
            </Link>
          </div>

          {/* SIGN IN */}
          <Button
            variant="contained"
            className="!bg-black !text-white !h-[48px] !rounded-md !text-[16px] !capitalize hover:!bg-black"
          >
            Sign In
          </Button>

          {/* FOOTER */}
          <p className="text-center text-[14px] text-gray-600">
            Don&apos;t have an account?{" "}
            <Link to = '/signup'>
            <span className="font-semibold cursor-pointer">
              Sign Up
            </span>
            </Link>
          </p>

        </form>
      </div>
    </section>
  );
};

export default Login;
