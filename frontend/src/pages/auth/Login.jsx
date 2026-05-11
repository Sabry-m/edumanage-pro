import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import API
from "../../services/api";

import toast
from "react-hot-toast";

import {
  useDispatch,
} from "react-redux";

import {
  loginSuccess,
} from "../../redux/slices/authSlice";

function Login() {

  const navigate =
    useNavigate();

  const dispatch =
    useDispatch();

  const [loading,
    setLoading] = useState(false);

  const [formData,
    setFormData] = useState({

    email: "",
    password: "",

  });

  /* =========================
     HANDLE CHANGE
  ========================= */

  const handleChange =
    (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value,

    });

  };

  /* =========================
     HANDLE LOGIN
  ========================= */

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const { data } =
        await API.post(

          "/auth/login",

          formData

        );

      /* SAVE TOKEN */

      localStorage.setItem(
        "token",
        data.token
      );

      /* SAVE REDUX */

      dispatch(
        loginSuccess(data)
      );

      toast.success(
        "Login Successful"
      );

      /* ROLE NAVIGATION */

      if (
        data.user.role === "teacher"
      ) {

        navigate(
          "/teacher/dashboard"
        );

      }

      else {

        navigate(
          "/student/dashboard"
        );

      }

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Login Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 grid md:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="hidden md:flex flex-col justify-center items-center text-white p-12">

        <h1 className="text-6xl font-extrabold mb-6">
          EduManage Pro
        </h1>

        <p className="text-xl text-slate-300 text-center max-w-lg">

          Advanced Institute Management
          System for Students and Teachers.

        </p>

      </div>

      {/* RIGHT SIDE */}

      <div className="flex items-center justify-center px-6">

        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">

            <h1 className="text-4xl font-extrabold text-slate-800">

              Login

            </h1>

            <p className="text-gray-500 mt-2">
              Welcome back
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border border-gray-300 p-4 rounded-xl"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full border border-gray-300 p-4 rounded-xl"
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white p-4 rounded-xl hover:bg-slate-700 transition-all"
            >

              {
                loading
                ? "Logging in..."
                : "Login"
              }

            </button>

          </form>

          <p className="text-center text-gray-500 mt-6">

            Don’t have an account?

            <Link
              to="/register"
              className="text-slate-900 font-semibold ml-2"
            >

              Register

            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default Login;
