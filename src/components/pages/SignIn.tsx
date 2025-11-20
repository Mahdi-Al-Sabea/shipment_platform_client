import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage, type FormikProps } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import axios, { AxiosError } from "axios";
import type { SignInPayload } from "../../interfaces/signInPayload";
import { FaEnvelope, FaLock } from "react-icons/fa";
import {api} from "../../api/client";
import "./SignIn.css";
import { useAuth, type User } from "../../hooks/UserContext";
import type { ApiError, ApiResponse } from "../../interfaces/api";
import { ToastContainer, toast } from "react-toastify";

export default function SignIn() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const SignInSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be minimum 6 characters")
      .required("Password is required"),
  });

  const handleSubmit = async (
    values: SignInPayload,
    { setSubmitting}: FormikHelpers<SignInPayload>
  ) => {
    try {

      const response = await api.post("/login", values);
      const data: ApiResponse<{ user: User }> = response.data;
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
        <h1 style={{ zIndex: 99 }}>Welcome Back 👋</h1>
        <p>Log in to manage your meetings and tasks efficiently.</p>
      </div>

      <div className="right-pane">
        <div className="form-container">
          <h2>Sign In</h2>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={SignInSchema}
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="submit-btn"
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="submit-btn"
                >
                  Sign Up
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
