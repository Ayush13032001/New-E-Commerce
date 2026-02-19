import Button from "@mui/material/Button";
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CgLogIn } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { BsFacebook } from "react-icons/bs";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingFb, setLoadingFb] = useState(false);

  const handleGoogleSignup = () => {
    setLoadingGoogle(true);
    setTimeout(() => setLoadingGoogle(false), 2000);
  };

  const handleFbSignup = () => {
    setLoadingFb(true);
    setTimeout(() => setLoadingFb(false), 2000);
  };

  return (
    <section className="bg-white w-full min-h-screen relative overflow-y-auto">
      
      {/* HEADER */}
      <header className="w-full fixed top-0 left-0 px-4 py-3 flex items-center justify-between z-50 bg-white">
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
              <CgLogIn size={18} />
              Login
            </Button>
          </NavLink>

          <NavLink to="/signup">
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 gap-1 flex">
              <FaRegUser size={15} />
              Sign Up
            </Button>
          </NavLink>
        </div>
      </header>

      {/* BACKGROUND */}
      <img
        src="/patern.webp"
        alt=""
        className="w-full fixed top-0 left-0 opacity-5 pointer-events-none"
      />

      {/* SIGNUP CARD */}
      <div className="relative z-10 w-full md:w-[45%] mx-auto mt-32 px-6 md:px-10 py-8 rounded-xl shadow-lg bg-white mb-10">
        
        <h1 className="text-center text-[36px] font-extrabold leading-tight">
          Create Account
          <br />
          <span className="text-[18px] font-medium text-gray-500">
            Sign up to get started.
          </span>
        </h1>

        {/* SOCIAL BUTTONS */}
        <div className="flex items-center justify-center gap-4 w-full mt-8">
          <Button
            onClick={handleGoogleSignup}
            startIcon={<FcGoogle />}
            loading={loadingGoogle}
            loadingPosition="start"
            variant="outlined"
            className="!capitalize !px-6 !py-2"
          >
            Sign up with Google
          </Button>

          <Button
            onClick={handleFbSignup}
            startIcon={<BsFacebook />}
            loading={loadingFb}
            loadingPosition="start"
            variant="outlined"
            className="!capitalize !px-6 !py-2"
          >
            Sign up with Facebook
          </Button>
        </div>

        {/* DIVIDER */}
        <div className="w-full flex items-center justify-center gap-3 my-6">
          <span className="w-[100px] h-[1px] bg-gray-200"></span>
          <span className="text-[14px] text-gray-500">
            Or, sign up with email
          </span>
          <span className="w-[100px] h-[1px] bg-gray-200"></span>
        </div>

        {/* FORM */}
        <form className="flex flex-col gap-5">

          {/* NAME */}
          <div className="flex flex-col gap-1">
            <label className="text-[15px] font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full h-[48px] border border-gray-300 rounded-md px-4 text-[15px]
              focus:outline-none focus:border-black"
            />
          </div>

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
                placeholder="Create a password"
                className="w-full h-[48px] border border-gray-300 rounded-md px-4 pr-12 text-[15px]
                focus:outline-none focus:border-black"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </span>
            </div>
          </div>

          {/* TERMS */}
          <label className="flex items-center gap-2 text-[14px] cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}
              className="w-4 h-4 accent-black"
            />
            I agree to the Terms & Conditions
          </label>

          {/* SUBMIT */}
          <Button
            variant="contained"
            disabled={!agree}
            className="!bg-black !text-white !h-[48px] !rounded-md !text-[16px] !capitalize hover:!bg-black"
          >
            Create Account
          </Button>

          {/* FOOTER */}
          <p className="text-center text-[14px] text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Signup;
