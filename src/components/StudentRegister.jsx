import React from "react";
import useForm from "../hooks/useForm";


export default function StudentRegister() {
  const submitRegister = (data) => {
    console.log("Registration Successful ", data);
  };

  const { values, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "" },
    submitRegister
  );

  return (
    <div className="p-4 max-w-sm mx-auto border rounded-xl shadow mt-6">
      <h2 className="text-xl font-semibold mb-3">Student Registration</h2>
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={values.name}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />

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
          placeholder="Create Password"
          value={values.password}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded-lg"
        >
          Register
        </button>

      </form>
    </div>
  );
}
