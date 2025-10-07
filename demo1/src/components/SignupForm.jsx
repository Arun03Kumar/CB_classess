import React from "react";
import { useFormik } from "formik";

const SignupForm = () => {
  // 1. Initialize Formik using the hook
  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
    },

    // 2. Define the validation function
    validate: (values) => {
      const errors = {};

      if (!values.firstName) {
        errors.firstName = "Required";
      } else if (values.firstName.length > 15) {
        errors.firstName = "Must be 15 characters or less";
      }

      if (!values.email) {
        errors.email = "Required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
      ) {
        errors.email = "Invalid email address";
      }

      return errors;
    },

    // 3. Define the submission handler
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  // 4. Render the form and connect Formik's helpers
  return (
    <form onSubmit={formik.handleSubmit}>
      <h2>Sign Up</h2>

      {/* First Name Field */}
      <label htmlFor="firstName">First Name</label>
      <input
        id="firstName"
        name="firstName"
        type="text"
        onChange={formik.handleChange} // Handles field value change
        onBlur={formik.handleBlur} // Marks field as touched
        value={formik.values.firstName} // Gets current field value
      />
      {/* Display Error Message */}
      {formik.touched.firstName && formik.errors.firstName ? (
        <div style={{ color: "red" }}>{formik.errors.firstName}</div>
      ) : null}

      {/* Email Field */}
      <label htmlFor="email">Email Address</label>
      <input
        id="email"
        name="email"
        type="email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {/* Display Error Message */}
      {formik.touched.email && formik.errors.email ? (
        <div style={{ color: "red" }}>{formik.errors.email}</div>
      ) : null}

      <button type="submit">Submit</button>
    </form>
  );
};

export default SignupForm;
