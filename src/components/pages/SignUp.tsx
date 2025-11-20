import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage, type FormikProps } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import axios, { AxiosError } from "axios";
import type { SignUpPayload } from "../../interfaces/signUpPayload";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "./SignIn.css";
import { useAuth, type User } from "../../hooks/UserContext";
import type { ApiResponse, ApiError } from "../../interfaces/api";
import { ToastContainer, toast } from "react-toastify";
import {api} from "../../api/client";

export default function SignUp() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const SignUpSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be minimum 6 characters")
      .required("Password is required"),
    passwordConfirm: Yup.string()
      .oneOf([Yup.ref("password"), undefined], "Passwords must match")
      .required("Password confirmation is required"),
  });

  const handleSubmit = async (
    values: SignUpPayload,
    { setSubmitting }: FormikHelpers<SignUpPayload>
  ) => {
    try {

      const response = await api.post("/signup", { email: values.email, password: values.password });

      const data: ApiResponse<{ user: User }> = response.data;
      console.log(data.data); 
      setUser(data.data.user);

      navigate("/");
    } catch (err) {
      const axiosError = err as AxiosError;

      const apiError = axiosError.response?.data as ApiError;

      console.log(apiError);

      toast.error(apiError?.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <ToastContainer />
      <div className="left-pane">
        <div className="balls-container">
          {[...Array(10)].map((_, i) => (
            <div key={i} className={`ball ball-${i + 1}`}></div>
          ))}
        </div>
        <h1 style={{ zIndex: 99 }}>Create Account 👋</h1>
        <p>Sign up to manage your meetings and tasks efficiently.</p>
      </div>

      <div className="right-pane">
        <div className="form-container">
          <h2>Sign Up</h2>
          <Formik
            initialValues={{ email: "", password: "", passwordConfirm: "" }}
            validationSchema={SignUpSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                <div className="input-group">
                  <FaEnvelope className="input-icon" />
                  <Field type="email" name="email" placeholder="Email" />
                </div>
                <ErrorMessage name="email" component="div" className="error" />

                <div className="input-group">
                  <FaLock className="input-icon" />
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                  />
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="error"
                />

                <div className="input-group">
                  <FaLock className="input-icon" />
                  <Field
                    type="password"
                    name="passwordConfirm"
                    placeholder="Confirm Password"
                  />
                </div>
                <ErrorMessage
                  name="passwordConfirm"
                  component="div"
                  className="error"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="submit-btn"
                >
                  {isSubmitting ? "Signing up..." : "Sign Up"}
                </button>
                <button
                  onClick={() => navigate("/signin")}
                  className="submit-btn"
                >
                  Sign In
                </button>
                <ErrorMessage
                  name="serverError"
                  component="div"
                  className="error"
                />
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
