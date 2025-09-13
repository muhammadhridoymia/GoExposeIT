import React, { useState } from "react";
import "../Style/Contact.css";
import video from "../photos/video(1).mp4"

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    message: "",
  });

  const url = process.env.REACT_APP_API_URL;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(""); // clear previous messages

    // AbortController for timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    try {
      const response = await fetch(`${url}/api/user/form`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      const data = await response.json();

      if (data.success) {
        setMessageType("success");
        setMessage(data.message+" Our team will call you soon.Thank you");
        setFormData({ name: "", phone: "", email: "", product: "", message: "" });
      } else {
        setMessageType("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      clearTimeout(timeout);
      if (error.name === "AbortError") {
        setMessageType("error");
        setMessage("Request timed out. Please try again.");
      } else {
        setMessageType("error");
        setMessage("Server error. Please try later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container">

       {/* Background Video */}
    <video autoPlay loop muted playsInline className="background-video">
      <source src={video} type="video/mp4" />
      Your browser does not support the video tag.
    </video>

      <h2>Contact Us</h2>
      <p className="contact-subtitle">
        Have questions or want to work with us? Fill out the form below or reach
        us directly.
      </p>

      <div className="contact-grid">
        {/* Left - Contact Info */}
        <div className="contact-info">
          <h3>Our Information</h3>
          <p><strong>Phone:</strong> 01850511158</p>
          <p><strong>Email:</strong> raikikhan@gmail.com </p>
          <p><strong>Address:</strong> Dhaka, Uttara Sector-17, Road-4, House-402, Bangladesh</p>
        </div>

        {/* Right - Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Show message */}
          {message && (
            <p className={`form-message ${messageType}`}>
              {message}
            </p>
          )}

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="phone"
            placeholder="Enter Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="product">Select Your Need:</label>
          <select
            id="product"
            name="product"
            value={formData.product}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose a product --</option>
            <option value="Portfolio Website">Portfolio Website</option>
            <option value="Business Website">Business Website</option>
            <option value="E-Commerce Website">E-Commerce Website</option>
            <option value="Custom Web App">Custom Web App</option>
          </select>

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <p className='privacy'>We respect your privacy. We’ll only use this information to respond to your request. We will never sell your data. By submitting, you agree to our Privacy Policy.<a href='/policy'>See Policy</a></p>
          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span> Waiting for server...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
