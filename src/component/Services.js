import React from 'react'
import '../Style/Services.css'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react';
import { MyContext } from '../component/UseContext';
import video from "../photos/video(3).mp4"


function Services() {
    const {setcategory}=useContext(MyContext)
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setcategory(category);
    navigate('/demoprojects');
  }

  return (
    <div className='services'>
     <h2>Our Services</h2>
      <div className='services-box'>
        <div className='service-cart'>
            <h1>Portfolio website</h1>
            <button onClick={()=>handleCategoryClick("Portfolio")}>See Demo</button>
        </div>
        <div className='service-cart'>
            <h1>E-commerce Website</h1>
            <button onClick={()=>handleCategoryClick("Ecommerce")}>See Demo</button>
        </div>
        <div className='service-cart'>
            <h1>Business Website</h1>
            <button onClick={() => handleCategoryClick("Business")}>See Demo</button>
        </div>
        <div className='service-cart'>
            <h1>Education Website</h1>
            <button onClick={() => handleCategoryClick("Education")}>See Demo</button>
        </div>
        <div className='service-cart'>
            <h1> Coustom website</h1>
            <button onClick={()=> navigate("/contact")}>for Coustom website Call us or contact with us.</button>
        </div>
      </div>
    </div>
  )
}

export default Services