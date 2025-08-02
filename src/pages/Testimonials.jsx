import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react';

function Testimonials() {

  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 200, x:200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0, x:0 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center container mx-auto p-3
        md:px-20 lg:px-32 w-full overflow-hidden relative'>
      <div className='absolute top-[10px] left-[10px]'>
        <button
          onClick={() => navigate(-1)}
          className='flex items-center text-white bg-gray-700 rounded hover:bg-gray-600 transition-colors duration-200 cursor-pointer text-sm sm:text-base sm:px-4 sm:py-2 px-2 py-1'>
          <span className='text-sm'>⬅</span>
          <span className='hidden sm:inline ml-1'>Back</span>
        </button>
      </div>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        Customer
        <span className='underline underline-offset-4 decoration-1 under font-light'> Testimonials</span>
      </h1>
      <p className='text-gray-500 max-w-80 text-center '>
        Real Stories from Those Who Found Home with Us
      </p>

      <div className='flex flex-col md:flex-row items-center justify-center gap-8 mt-10'>
        {
          testimonialsData.map((testimonial, index) => (
            <div key={index} className='max-w-[340px] border border-gray-300 shadow-md rounded-lg px-8 py-12 text-center bg-white'>
              <img className='w-20 h-20 rounded-full mx-auto mb-4' src={testimonial.image} alt={testimonial.alt}></img>
              <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
              <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>
              <div className='flex justify-center gap-1 text-red-500 mb-4'>
                {Array.from({ length: testimonial.rating }, (item, index) => (
                  <img key={index} src={assets.star_icon}></img>
                ))}
              </div>
              <p className='text-gray-600'>{testimonial.text}</p>
            </div>
          ))
        }
      </div>

    </motion.div>
  )

}

export default Testimonials