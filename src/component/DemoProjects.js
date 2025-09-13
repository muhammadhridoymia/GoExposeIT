import React from 'react'
import { useNavigate } from 'react-router-dom';
import Portfolio from "../photos/Portfolio.png";
import Ecommerce from "../photos/Ecommerce.jpeg";
import Ecommerceadmin from "../photos/Dashboard.png"
import Business from "../photos/Business.jpeg";
import Educational from "../photos/Educational.jpeg"

import { useContext,useEffect } from 'react';
import { MyContext } from '../component/UseContext';

export default function DemoProjects() {
    const navigate=useNavigate()
    const {category}=useContext(MyContext)

    useEffect(() => {
    if (!category) {
      navigate("/");
    }
  }, []);
    
    if (category==="Portfolio"){
        return(
            <div>
                <img src={Portfolio} alt='Portfolio'/>
            </div>
        )
    }
    else if (category==="Business"){
        return(
            <div>
                <img src={Business} alt='Business'/>
            </div>
        )
    }
    else if (category==="Ecommerce"){
        return(
            <div>
                <img src={Ecommerce} alt='Ecommerce'/>
                <img src={Ecommerceadmin} alt='adminDashbord'/>
            </div>
        )
    }
    else if (category==="Education"){
        return(
            <div>
                <img src={Educational} alt='Educational'/>
            </div>
        )
    }
    else if (category==="all"){
        return(
            <div style={{textAlign:'center',backgroundColor:'rgb(224, 240, 6)'}}>
                <h1>Portfolio</h1>
                <img src={Portfolio} alt='Portfolio'/>
                <h1>Business</h1>
                <img src={Business} alt='Business'/>
                <h1>Ecommerce</h1>
                <img src={Ecommerce} alt='Ecommerce'/>
                <h1>Educational</h1>
                <img src={Educational} alt='Educational'/>
            </div>
        )
    
}
}
