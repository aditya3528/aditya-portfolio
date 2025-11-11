import React, { useState, useEffect } from "react";
import {
  auth,
  googleProvider,
  signInWithPopup,
} from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import "./Auth.css";

export default function Auth() {
  const { user } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [status, setStatus] = useState("");
  const [captchaValid, setCaptchaValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  // Clear status when logged out
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) setStatus("");
    });
    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCaptcha = (value) => {
    setCaptchaValid(!!value);
  };

  // ✅ Password strength validation
  const isStrongPassword = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleGoogleSignIn = async () => {
    setStatus("Signing in...");
    try {
      await signInWithPopup(auth, googleProvider);
      setStatus("✅ Login successful!");
      navigate("/");
    } catch (error) {
      console.error(error);
      setStatus("❌ Google sign-in failed.");
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setStatus("");

    if (mode === "signup") {
      if (!captchaValid) {
        setStatus("⚠️ Please complete the CAPTCHA verification.");
        return;
      }

      if (!isStrongPassword(form.password)) {
        setStatus(
          "⚠️ Password must be at least 8 characters, with 1 uppercase, 1 number, and 1 special character."
        );
        return;
      }

      if (form.password !== form.confirmPassword) {
        setStatus("⚠️ Passwords do not match.");
        return;
      }

      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );
        await updateProfile(userCredential.user, { displayName: form.name });

        setStatus("✅ Account created successfully!");
        setForm({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        setTimeout(() => navigate("/"), 1000);
      } catch (error) {
        console.error(error);
        setStatus("❌ Signup failed. Try again later.");
      }
    } else {
      try {
        await signInWithEmailAndPassword(auth, form.email, form.password);
        setStatus("✅ Logged in successfully!");
        setTimeout(() => navigate("/"), 1000);
      } catch (error) {
        console.error(error);
        setStatus("❌ Login failed. Please check credentials.");
      }
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h2 className="auth-title">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="auth-desc">
          {mode === "login"
            ? "Sign in to continue exploring my portfolio!"
            : "Sign up to stay connected with my latest projects!"}
        </p>

        <form onSubmit={handleEmailAuth} className="auth-form">
          {mode === "signup" && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* 🔒 Password field */}
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="#00bfff"
                >
                  <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="#00bfff"
                >
                  <path d="M12 5c-7 0-11 7-11 7s4 7 11 7c2.3 0 4.3-.7 6-1.7l1.8 1.8 1.4-1.4-18-18-1.4 1.4 2.1 2.1C3.8 7.6 1 12 1 12s4 7 11 7c2.3 0 4.3-.7 6-1.7l1.8 1.8 1.4-1.4L12 5zm0 2.2a4.8 4.8 0 0 1 4.8 4.8c0 1.3-.5 2.5-1.4 3.4L8.6 8.6A4.8 4.8 0 0 1 12 7.2z" />
                </svg>
              )}
            </button>
          </div>

          {/* Inline password validation warning */}
          {status.startsWith("⚠️ Password") && (
            <p className="inline-warning">{status}</p>
          )}

          {mode === "signup" && (
            <>
              <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="#00bfff"
                    >
                      <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="#00bfff"
                    >
                      <path d="M12 5c-7 0-11 7-11 7s4 7 11 7c2.3 0 4.3-.7 6-1.7l1.8 1.8 1.4-1.4-18-18-1.4 1.4 2.1 2.1C3.8 7.6 1 12 1 12s4 7 11 7c2.3 0 4.3-.7 6-1.7l1.8 1.8 1.4-1.4L12 5zm0 2.2a4.8 4.8 0 0 1 4.8 4.8c0 1.3-.5 2.5-1.4 3.4L8.6 8.6A4.8 4.8 0 0 1 12 7.2z" />
                    </svg>
                  )}
                </button>
              </div>

              {status === "⚠️ Passwords do not match." && (
                <p className="inline-warning">{status}</p>
              )}

              {status === "⚠️ Please complete the CAPTCHA verification." && (
                <p className="inline-warning">{status}</p>
              )}

              <div className="captcha-container">
                <ReCAPTCHA
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                  onChange={handleCaptcha}
                  theme="dark"
                />
              </div>
            </>
          )}

          <button type="submit" className="auth-btn">
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="switch-text">
          {mode === "login" ? (
            <>
              New here?{" "}
              <span onClick={() => setMode("signup")}>Create an account</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Login</span>
            </>
          )}
        </p>

        <div className="divider">or</div>

        <button onClick={handleGoogleSignIn} className="google-btn">
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="google-icon"
          />
          Continue with Google
        </button>

        {/* ✅ only show success at bottom */}
        {status.startsWith("✅") && <p className="status">{status}</p>}
        {user && <p className="status">Logged in as {user.email}</p>}
      </div>
    </div>
  );
}
