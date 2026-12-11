import React from 'react'
import { useNavigate } from "react-router-dom";

const Hero = () => {
    const navigate = useNavigate() ;
  return (
    <div className='bg-gradient-to-br from-indigo-800  via-indigo-700  to-indigo-600 h-120 w-screen p-20' >
        {/* paragraph */}
        <p>Premium Shopping Experience</p>

        {/* Header */}
        <h1 className='font-bold text-5xl w-100 pt-3 pb-6' >Shop the future, delivered today</h1>

        <p className='w-100' >Discover premium products at unbeatable prices. Fast delivery, easy returns, and exceptional quality.</p>

        {/* Buttons */}
        <div className='pt-10 flex gap-7' >
            <button className='py-3 px-4 rounded-lg bg-white text-indigo-700 text-md hover:bg-blue-100  ' 
            onClick={ ()=> navigate( "../Shop" ) } 
            >
              Shop Now
            </button>


            <button className='py-3 px-4 rounded-lg bg-transport text-white font-bold text-md border hover:bg-white/10  ' 
              onClick={()=> 
                document.getElementById("category")?.scrollIntoView({
                behavior : "smooth"
              })  
            }
            >
              View Categories
            </button>

        </div>
    </div>
  )
}

export default Hero