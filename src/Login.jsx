import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  let { register, handleSubmit, reset } = useForm();

  let navigate = useNavigate();

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check login details
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      navigate("/veg");

      // Refresh page
      window.location.reload();
    } else {
      alert("Invalid Email or Password. Please try again!");
    }

    reset();
  };

  return (
    <div className="login-container">
      <form
        className="login-form"
        onSubmit={handleSubmit(loginLogics)}
      >
        <h2>Welcome Back</h2>

        <p className="login-subtitle">
          Login to continue
        </p>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>

        <label>
          New user?
          <Link to="/register">Register</Link>
        </label>
      </form>
    </div>
  );
}

export default Login;