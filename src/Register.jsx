import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const { register, handleSubmit, reset } = useForm();

  let registerLogics = (userdata) => {
    // Get users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    users.push(userdata);

    // Store users in local storage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    reset();
  };

  return (
    <div className="register-container">
      <form
        className="register-form"
        onSubmit={handleSubmit(registerLogics)}
      >
        <h2>Create Account</h2>
        <p className="register-subtitle">
          Please fill in your details to register
        </p>

        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />

        <button type="submit">Register</button>

        <label>
          Already registered?
          <Link to="/login">Login</Link>
        </label>
      </form>
    </div>
  );
}

export default Register;