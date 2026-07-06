import { useState } from "react";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    address: "",
    accept: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.firstName.trim()) {
        newErrors.firstName = "First Name is required";
      }

      if (!formData.lastName.trim()) {
        newErrors.lastName = "Last Name is required";
      }
    }

    if (step === 2) {
      if (!formData.age) {
        newErrors.age = "Age is required";
      }

      if (!formData.gender) {
        newErrors.gender = "Gender is required";
      }
    }

    if (step === 3) {
      if (!formData.address.trim()) {
        newErrors.address = "Address is required";
      }

      if (!formData.accept) {
        newErrors.accept = "Please accept terms";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;

    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStep()) return;

    alert("Form Submitted Successfully");

    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Step {step}</h2>

      {/* Step 1 */}
      {step === 1 && (
        <>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          <br />
          <span>{errors.firstName}</span>

          <br />
          <br />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <br />
          <span>{errors.lastName}</span>
        </>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />
          <br />
          <span>{errors.age}</span>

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
          <span>{errors.gender}</span>
        </>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <>
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <br />
          <span>{errors.address}</span>

          <br />
          <br />

          <label>
            <input
              type="checkbox"
              name="accept"
              checked={formData.accept}
              onChange={handleChange}
            />
            Accept Terms & Conditions
          </label>

          <br />
          <span>{errors.accept}</span>
        </>
      )}

      <br />
      <br />

      {step > 1 && (
        <button type="button" onClick={handlePrev}>
          Previous
        </button>
      )}

      {step < 3 ? (
        <button type="button" onClick={handleNext}>
          Next
        </button>
      ) : (
        <button type="submit">Submit</button>
      )}
    </form>
  );
}