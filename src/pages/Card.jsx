import React from 'react'
import { assets } from '../assets/assets'

function Card({project}) {

  return (
    <div className='relative flex-shrink-0 w-full sm:w-1/4'>
        <img src={project.image} className='w-full h-auto mb-14'></img>
        <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
            <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                <h2>{project.title}</h2>
                <p className='text-gray-500 text-sm'>
                    {project.price}
                    <span className='px-1'>{project.location}</span>
                </p>
            </div>
        </div>
    </div>
  )
}

export default Card