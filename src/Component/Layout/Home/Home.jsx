import React from 'react'
import Hero from './Hero'
import Category from './Category'
import Products from './Products'
import HowItWorks from './howItWorks'
import Contact from './Contact'
import footer from '../footer'



const Home = () => {
  return (
    <>
        <Hero/>
        <Category/>
        <Products/>
        <HowItWorks/>
        <Contact/>
        <footer/>
    </>
  )
}

export default Home