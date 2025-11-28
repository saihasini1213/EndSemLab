import React from "react";
import useForm from "../hooks/useForm";

export default function StudentLogin() {
  const submitLogin = (data) => {
    console.log("Login Successful ", data);
  };

  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    submitLogin
  );

  return (
    <div className="p-4 max-w-sm mx-auto border rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-3">Student Login</h2>
      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={values.email}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={values.password}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-lg"
        >
          Login
        </button>

      </form>
    </div>
  );
}
