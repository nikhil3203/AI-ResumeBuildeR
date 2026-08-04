import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import { loginUser, registerUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);

  // Check URL query param to decide which tab to show initially
  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "signup") {
      setIsLogin(false);
    }
  }, [searchParams]);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
  e.preventDefault();

  if (!loginData.email || !loginData.password) {
    toast.error("Please fill in all fields!");
    return;
  }

  try {
    setLoading(true);

    const response = await loginUser({
      email: loginData.email,
      password: loginData.password,
    });

    localStorage.setItem("token", response.data.token);

    toast.success("Login Successful 🎉", {
      duration: 2000,
      position: "top-center",
    });

    window.dispatchEvent(new Event("auth-change"));

    setTimeout(() => {
      navigate("/");
    }, 1000);

  } catch (error) {

    toast.error(
      error.response?.data?.message || "Invalid Email or Password"
    );

  } finally {
    setLoading(false);
  }
};

const handleSignupSubmit = async (e) => {
  e.preventDefault();

  if (
    !signupData.name ||
    !signupData.email ||
    !signupData.password ||
    !signupData.confirmPassword
  ) {
    toast.error("Please fill in all fields!");
    return;
  }

  if (signupData.password !== signupData.confirmPassword) {
    toast.error("Passwords do not match!");
    return;
  }

  if (signupData.password.length < 6) {
    toast.error("Password must be at least 6 characters!");
    return;
  }

  try {
    setLoading(true);

    // Register User
    await registerUser({
      name: signupData.name,
      email: signupData.email,
      password: signupData.password,
    });

    // Auto Login
    const loginResponse = await loginUser({
      email: signupData.email,
      password: signupData.password,
    });

    // Save JWT Token
    localStorage.setItem("token", loginResponse.data.token);

    window.dispatchEvent(new Event("auth-change"));

    toast.success("Account Created Successfully 🎉");

    navigate("/");

  } catch (error) {

    toast.error(
      error.response?.data?.message || "Registration Failed"
    );

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body">
          {/* Tab Switcher */}
          <div className="tabs tabs-boxed bg-base-200 mb-6">
            <button
              className={`tab flex-1 ${isLogin ? "tab-active" : ""}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`tab flex-1 ${!isLogin ? "tab-active" : ""}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleLoginSubmit}>
              <h2 className="text-2xl font-bold text-center mb-2">Welcome Back!</h2>
              <p className="text-center text-gray-500 mb-6">
                Login to access your AI Resume Maker
              </p>

              {/* Email */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaEnvelope className="text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="grow bg-transparent outline-none"
                    value={loginData.email}
                    onChange={handleLoginChange}
                  />
                </label>
              </div>

              {/* Password */}
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaLock className="text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    className="grow bg-transparent outline-none"
                    value={loginData.password}
                    onChange={handleLoginChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="btn btn-ghost btn-xs"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading && <span className="loading loading-spinner"></span>}
                Login
              </button>

              <p className="text-center mt-4 text-sm text-gray-500">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="link link-primary"
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </button>
              </p>
            </form>
          ) : (
            /* Signup Form */
            <form onSubmit={handleSignupSubmit}>
              <h2 className="text-2xl font-bold text-center mb-2">Create Account</h2>
              <p className="text-center text-gray-500 mb-6">
                Join AI Resume Maker today
              </p>

              {/* Name */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Full Name</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaUser className="text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    className="grow bg-transparent outline-none"
                    value={signupData.name}
                    onChange={handleSignupChange}
                  />
                </label>
              </div>

              {/* Email */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaEnvelope className="text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="grow bg-transparent outline-none"
                    value={signupData.email}
                    onChange={handleSignupChange}
                  />
                </label>
              </div>

              {/* Password */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaLock className="text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Min 6 characters"
                    className="grow bg-transparent outline-none"
                    value={signupData.password}
                    onChange={handleSignupChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="btn btn-ghost btn-xs"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </label>
              </div>

              {/* Confirm Password */}
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text">Confirm Password</span>
                </label>
                <label className="input input-bordered flex items-center gap-2">
                  <FaLock className="text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    className="grow bg-transparent outline-none"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                  />
                </label>
              </div>

              {/* Signup Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading && <span className="loading loading-spinner"></span>}
                Create Account
              </button>

              <p className="text-center mt-4 text-sm text-gray-500">
                Already have an account?{" "}
                <button
                  type="button"
                  className="link link-primary"
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
