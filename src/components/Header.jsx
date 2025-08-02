import React from 'react';
import Navbar from './Navbar';
import header_img from '../assets/header_img.png'; 
import { NavLink } from 'react-router-dom';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import { motion } from "motion/react"

function Header() {
  return (
    <div
      className='min-h-screen bg-cover bg-center flex items-center w-full overflow-hidden'
      style={{ backgroundImage: `url(${header_img})` }}
      id='Header'>
      <Navbar />
      <motion.div 
      initial={{opacity: 0, y:100}}
      transition={{duration: 1.5}}
      whileInView={{opacity: 1, y:0}}
      viewport={{once:true}}
      className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white flex flex-col items-center justify-center'>
        <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-[6.5rem]'>
          Explore homes that fit your dreams
        </h2>
        <div className='flex mx-auto mt-14 space-x-6'>
          <NavLink to="/Projects">
            <button className='border border-white px-8 py-3 rounded cursor-pointer'>Projects</button>
          </NavLink>
          <NavLink to="/Contact">
            <button className='px-8 py-3 rounded cursor-pointer bg-blue-500'>Contact Us</button>
          </NavLink>
        </div>
      </motion.div>
    </div>
  );
}

export default Header;