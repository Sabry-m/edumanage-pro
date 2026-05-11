import { useState }
from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast
from "react-hot-toast";

import API
from "../../services/api";

function Register() {

  const navigate =
    useNavigate();

  const [loading,
    setLoading] = useState(false);

  const [formData,
    setFormData] = useState({

    name: "",
    email: "",
    password: "",
    role: "student",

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
     HANDLE REGISTER
  ========================= */

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const { data } =
        await API.post(

          "/auth/register",

          formData

        );

      toast.success(
        data.message
      );

      navigate("/");

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Registration Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 grid md:grid-cols-2">

      {/* LEFT */}

      <div className="hidden md:flex flex-col justify-center items-center text-white p-12">

        <h1 className="text-6xl font-extrabold mb-6">

          EduManage Pro

        </h1>

        <p className="text-xl text-slate-300 text-center max-w-lg">

          Create your account and
          access the professional
          institute management system.

        </p>

      </div>

      {/* RIGHT */}

      <div className="flex items-center justify-center px-6">

        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">

            <h1 className="text-4xl font-extrabold text-slate-800">

              Create Account

            </h1>

            <p className="text-gray-500 mt-2">

              Student & Teacher Registration

            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full border border-gray-300 p-4 rounded-xl"
              onChange={handleChange}
              required
            />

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

            <select
              name="role"
              className="w-full border border-gray-300 p-4 rounded-xl"
              onChange={handleChange}
            >

              <option value="student">
                Student
              </option>

              <option value="teacher">
                Teacher
              </option>

            </select>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white p-4 rounded-xl hover:bg-gray-800 transition-all"
            >

              {
                loading
                ? "Creating..."
                : "Register"
              }

            </button>

          </form>

          <p className="text-center mt-6 text-gray-500">

            Already have an account?

            <Link
              to="/"
              className="ml-2 font-semibold text-black"
            >

              Login

            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default Register;
