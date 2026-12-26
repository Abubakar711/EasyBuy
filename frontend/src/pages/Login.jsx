import React, { useState } from "react";
import { logo } from "../assets/assests.js";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginAction } from "../redux/auth/authAction.js";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setValues({ ...values, [name]: value });
  };

  const errorHandler = () => {
    let error = {};

    if (!values?.email) {
      error.email = "Please enter email!";
    } else {
      // Added regex for email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values?.email)) {
        error.email = "Email is not valid!";
      }
    }

    if (!values?.password) {
      error.password = "Please enter password!";
    }

    setErrors(error);

    // console.log("error", error);
    // console.log("Object.keys(error)", Object.keys(error));

    return Object.keys(error).length !== 0;
  };

  const submitHandler = async () => {
    if (errorHandler()) {
      return;
    }

    dispatch(
      loginAction(values, () => {
        navigate("/");
      })
    );

    // try {
    //   const response = await axios.post(`${baseUrl}/api/auth/login`, values);
    //   //console.log(data);
    //   const token = response?.data?.data?.token;
    //   localStorage.setItem("token", token);
    //   const user = response?.data?.data?.user;
    //   setLoading(false);
    //   setToken(token);
    //   localStorage.setItem("token", token);
    //   setUser(user);

    // } catch (err) {
    //   setLoginError(err?.response?.data?.message || "Something went wrong");
    // }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-sm space-y-6 rounded-2xl bg-white p-6 shadow-lg">
        <div className="text-center">
          <img src={logo} alt="Easybuy logo" className="mx-auto h-12 w-auto" />
          <h2 className="mt-4 text-2xl font-bold text-green-600">
            Log in to Easybuy
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              value={values?.email}
              id="email"
              type="email"
              name="email"
              onChange={onChangeHandler}
              placeholder="you@example.com"
              className={`"mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-green-500 focus:ring-green-500 sm:text-sm" ${
                errors?.email && "border-red-500"
              }`}
            />
            {errors?.email && (
              <span className="text-red-500">{errors?.email}</span>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              value={values?.password}
              id="password"
              type="password"
              name="password"
              onChange={onChangeHandler}
              placeholder="••••••••"
              className={`"mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-green-500 focus:ring-green-500 sm:text-sm" ${
                errors?.email && "border-red-500"
              }`}
            />
            {errors?.password && (
              <span className="text-red-500">{errors?.password}</span>
            )}
          </div>
        </div>

        <button
          disabled={loading}
          onClick={submitHandler}
          type="button"
          className="w-full rounded-md bg-green-500 px-4 py-2 text-white font-semibold hover:bg-green-600"
        >
          {loading ? "Loading...." : "Log in"}
        </button>

        {error && <div className="text-red-500 text-center">{error}</div>}
      </div>
    </div>
  );
};

export default Login;
