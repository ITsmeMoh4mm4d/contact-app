import { useFormik } from "formik";
import * as Yup from "yup";

import styles from "../styles/form.module.css";
import { useContext } from "react";
import { FluxContext } from "../Context/UserProvider";

const SignUpForm = () => {
  const { dispatch } = useContext(FluxContext);

  // const errorHandler = (error) => {
  //   switch (error) {
  //     case "firstName":
  //       return "First Name is Required";
  //     case "lastName":
  //       return "Last Name is Required";
  //     case "email":
  //       return "email is Required";
  //     case "phone":
  //       return "phone number is Required";

  //     default:
  //       return "make sure fields filled with correct Value(email must be correct & phone has to be 11 digit)";
  //   }
  // };

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      status: false,
    },
    validationSchema: Yup.object({
      firstName: Yup.string()
        .max(15, "Must be 15 characters or less")
        .required("Required firstName"),
      lastName: Yup.string()
        .max(20, "Must be 20 characters or less")
        .required("Required lastName"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Required email")
        .matches(/(^\D*?\d*)@(g|e)+mail.com/, "use a currect email"),
      phoneNumber: Yup.string()
        .matches(/(09)(\d{9})/, "please insert your number Correctly")
        .max(11)
        .required("Required phone"),
    }),
    onSubmit: (values) => {
      dispatch({ type: "ADD_USER", payload: values });
      formik.resetForm();
    },
  });

  return (
    <>
      <form onSubmit={formik.handleSubmit} className={styles.form}>
        <div>
          <input
            placeholder="firstName"
            id="firstName"
            name="firstName"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
          />

          {formik.touched.firstName &&
          formik.errors.firstName &&
          Object.keys(formik.errors).length <= 1 ? (
            <span>{formik.errors.firstName}</span>
          ) : null}

          {Object.keys(formik.errors).length > 1 ? (
            <span>
              make sure fields filled with correct Value(email must be correct &
              phone has to be 11 digit)
            </span>
          ) : null}

          <input
            placeholder="lastName"
            id="lastName"
            name="lastName"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lastName}
          />
          {formik.touched.lastName &&
          formik.errors.lastName &&
          Object.keys(formik.errors).length <= 1 ? (
            <span>{formik.errors.lastName}</span>
          ) : null}

          <input
            placeholder="Email Address"
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.touched.email &&
          formik.errors.email &&
          Object.keys(formik.errors).length <= 1 ? (
            <span>{formik.errors.email}</span>
          ) : null}

          <input
            placeholder="phone number"
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phoneNumber}
          />
          {formik.touched.phoneNumber &&
          formik.errors.phoneNumber &&
          Object.keys(formik.errors).length <= 1 ? (
            <span>{formik.errors.phoneNumber}</span>
          ) : null}

          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
};

export default SignUpForm;
