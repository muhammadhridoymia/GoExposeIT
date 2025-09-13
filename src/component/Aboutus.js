import React from "react";
import "../Style/AboutUs.css";
import { useNavigate } from "react-router-dom";

function AboutUs() {
  const navigate=useNavigate()
  const services = [
    {
      title: "Web Development",
      description: "Modern, responsive, and SEO-friendly websites using React, Next.js, and Node.js.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile apps built with Kotlin, Java, and React Native.",
      icon: "📱",
    },
    {
      title: "Cloud & API Integration",
      description: "Secure and scalable solutions with Firebase, Google Cloud, and AWS.",
      icon: "☁️",
    },
    {
      title: "E-Commerce Solutions",
      description: "Custom online stores with secure payment integration and user-friendly design.",
      icon: "🛍️",
    },
    {
      title: "Game Development",
      description: "Immersive 2D/3D gaming experiences using Unity and Unreal Engine.",
      icon: "🎮",
    },
    {
      title: "Custom Software",
      description: "Tailor-made business software to improve efficiency and automation.",
      icon: "⚙️",
    },
  ];

  return (
    <>
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header">
        <h1>About Us</h1>
        <p>Building software solutions that empower businesses worldwide.</p>
      </div>


      <div className="info-container">
      {/* Company Info */}
      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          We are a passionate software development company based in Bangladesh,
          delivering world-class web, mobile, and cloud solutions. Our mission is
          to help businesses grow through innovative technology and reliable
          services.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To create smart, scalable, and user-friendly software that solves
          real-world problems and drives success for our clients.
        </p>
        <h2>Our Vision</h2>
        <p>
          To become a leading software company recognized globally for
          excellence, creativity, and customer satisfaction.
        </p>
      </div>

      {/* Services */}
      <div className="about-section">
        <h2>What We Do</h2>
        <ul>
          <li>💻 Web Development (React, Next.js, Node.js, MongoDB)</li>
          <li>📱 Mobile Apps (Android, iOS, React Native, Kotlin)</li>
          <li>☁️ Cloud & API Integration (Firebase, Google Cloud, AWS)</li>
          <li>🛍️ E-Commerce Solutions</li>
          <li>🎮 Game Development (Unity, Unreal)</li>
        </ul>
      </div>

      {/* Why Choose Us */}
      <div className="about-section">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>Skilled and passionate team</li>
          <li>Customized solutions for every client</li>
          <li> Affordable pricing and transparent process</li>
          <li> On-time project delivery</li>
          <li>Strong after-sales support</li>
        </ul>
      </div>
      </div>
    </div>


    <div className="about-services-container">
      <div className="about-services-header">
        <h1>Our Services</h1>
        <p>We provide a wide range of software solutions to help your business grow.</p>
      </div>

      <div className="about-services-grid">
        {services.map((service, index) => (
          <div className="about-service-card" key={index}>
            <div className="about-service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      <div className="about-services-footer">
        <h2>Ready to Start Your Project?</h2>
        <p>Let’s bring your idea to life with our expertise.</p>
        <button onClick={()=> navigate("/contact")} className="about-services-btn">Contact Us</button>
      </div>
    </div>
    </>
  );
}

export default AboutUs;
