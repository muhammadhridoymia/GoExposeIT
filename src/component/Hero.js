
import React from "react";
import"../Style/Hero.css";
import Herophoto from "../photos/Herophoto.png";
import { useContext } from "react";
import { MyContext } from "./UseContext";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate=useNavigate()
  const {setcategory}=useContext(MyContext)

  const handleCategoryClick = (category) => {
    setcategory(category);
    navigate('/demoprojects');
  }
  return (
    <div className="hero" style={{ backgroundImage: `url(${Herophoto})` }}>
      <div className="hero-content">
        <h1> With GoExposeIT, your E-commerce business will be faster, smarter and automated.</h1>
            <div className="hero-buttons">
              <button onClick={()=> handleCategoryClick('all')}>Watch Some Simple Demos</button>
              <button onClick={()=> navigate("/contact")}>Get Start</button>
            </div>
      </div>
    </div>
  );
}
