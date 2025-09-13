import React from 'react'
import "../Style/Navbar.css"
import { useNavigate } from 'react-router-dom'


function Navbar() {
    const navigate= useNavigate()
  return (
    <div className='navbar-container'>
      <p onClick={()=> navigate("/")}>GoExposeIT</p>
        <div className='navbar-box'>
            <button onClick={()=> navigate("/aboutus")}>About Us</button>
            <button onClick={()=> navigate("/contact")}>Contact</button>
        </div>
    </div>
  )
}

export default Navbar

