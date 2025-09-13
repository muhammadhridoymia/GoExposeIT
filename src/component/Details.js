import React from "react";
import "../Style/details.css"; // custom css

const services = [
  {
    title: "Portfolio Website",
    price: " Start from ৳ 2,990",
    description: "Perfect for individuals, freelancers, and small businesses looking to establish an online presence.",
    features: [
      "5 Custom Pages",
      "Mobile Responsive Design",
      "Contact Form",
      "Basic SEO Setup",
      "Social Media Integration",
      "1 Year Free Hosting",
    ],
    extras: [
      "Professional Design",
      "Fast Loading Speed",
      "3 Rounds of Revisions",
      "30 Days Support",
    ],
  },
  {
    title: "Business Website",
    price: "Start from ৳ 2,990",
    description: "Comprehensive solution for businesses looking to establish a strong online presence.",
    features: [
      "10 Custom Pages",
      "Mobile Responsive Design",
      "Advanced Contact Forms",
      "Blog/News Section",
      "Complete SEO Setup",
      "Google Analytics Integration",
      "1 Year Free Hosting",
    ],
    extras: [
      "Premium Business Design",
      "Content Management System",
      "5 Rounds of Revisions",
      "60 Days Support",
    ],
  },
  {
    title: "E-Commerce Website",
    price: "Start from ৳ 5,000",
    description: "Complete online store solution with everything you need to sell products online.",
    features: [
      "Unlimited Products",
      "Secure Payment Gateway",
      "Inventory Management",
      "Order Tracking System",
      "Customer Accounts",
      "Product Reviews & Ratings",
      "Mobile Shopping Experience",
      "2 Years Free Hosting",
    ],
    extras: [
      "Conversion-Optimized Design",
      "Sales Dashboard & Reports",
      "SEO & Marketing Tools",
      "90 Days Support",
    ],
  },
  {
    title: "Custom Web Application",
    price: " Start from ৳ 30,000",
    description: "Tailor-made web applications designed to solve your specific business challenges.",
    features: [
      "Custom Functionality",
      "User Authentication System",
      "Database Design & Integration",
      "API Development",
      "Admin Dashboard",
      "Advanced Security Measures",
      "Scalable Architecture",
      "3 Years Free Hosting",
    ],
    extras: [
      "Full Requirements Analysis",
      "Custom Development",
      "Scalable Solutions",
    ],
  },
];

export default function Services() {
  return (
    <div className="services-container">
      <h2 className="title">WebSite Solutions</h2>
      <p className="subtitle">
        Professional web development solutions for your business. From simple portfolios to complex web apps, we are here for your every project.
      </p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <h4>{service.price}</h4>
            <p className="desc">{service.description}</p>
            <h5>Features</h5>
            <ul>
              {service.features.map((item, i) => (
                <li key={i}>✔ {item}</li>
              ))}
            </ul>
            <h5>What You Will Get</h5>
            <ul>
              {service.extras.map((item, i) => (
                <li key={i}>💡 {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
