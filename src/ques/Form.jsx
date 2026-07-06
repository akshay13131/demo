import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validation Handler
  const handleValidation = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Gender is required";
    }

    if (!formData.country) {
      newErrors.country = "Country is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!handleValidation()) return;

    alert("Form submitted successfully!");
    console.log(formData);

    setFormData({
      name: "",
      gender: "",
      country: "",
    });

    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />
      <br />
      <span style={{ color: "red" }}>{errors.name}</span>

      <br />
      <br />

      <label>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={formData.gender === "Male"}
          onChange={handleChange}
        />
        Male
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={formData.gender === "Female"}
          onChange={handleChange}
        />
        Female
      </label>

      <br /> 
      <span style={{ color: "red" }}>{errors.gender}</span>

      <br />
      <br />

      <select name="country" value={formData.country} onChange={handleChange}>
        <option value="">Select Country</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="Canada">Canada</option>
      </select>

      <br />
      <span style={{ color: "red" }}>{errors.country}</span>

      <br />
      <br />

      <button type="submit">Submit</button>
    </form>
  );
}
