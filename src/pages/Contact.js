import React, { useState } from "react";
import "./Contact.css";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
        await fetch(
        "https://script.google.com/macros/s/AKfycbz_vq7L0siiBCmxg7pocQ_BbQFWgzQ46_pzZVcniy_FslSqKYDVw_l9mNuPUn21CoQ2/exec",
        {
          method: "POST",
          mode: "no-cors", // required for Google Sheets
          body: JSON.stringify(form),
          headers: { "Content-Type": "application/json" },
        }
      );

      // even though no-cors hides the response, this means data sent
      setStatus("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("❌ Network error. Try again later.");
    }
  };

  return (
  <div className="contact-wrapper">
    <div className="contact-box">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">
        Have a project idea or a question? Drop me a message below!
      </p>

      {/* 👇 CHECK IF USER IS LOGGED IN */}
      {!user ? (
        <div className="login-warning">
          <p className="warning-text">
            🚫 You must be logged in to send a message.
          </p>
          <Link to="/auth" className="login-btn">
            Login / Signup
          </Link>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="send-btn">
              Send Message
            </button>
          </form>

          {status && <p className="status-text">{status}</p>}
        </>
      )}
    </div>
  </div>
);
}
