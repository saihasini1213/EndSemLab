import { useState } from "react";

export default function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    console.log(`Input Changed → ${name}:`, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted →", values);
    onSubmit(values);
  };

  return {
    values,
    handleChange,
    handleSubmit,
  };
}
