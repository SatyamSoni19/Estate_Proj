import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets';
import { projectsData } from '../assets/assets';
import Card from './Card';
import { motion } from 'motion/react';

function Projects() {

    const navigate = useNavigate();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(1);

    useEffect(() => {
        const updateCardsToShow = () => {
            if (window.innerWidth >= 1024) {
                setCardsToShow(projectsData.length);
            }
            else {
                setCardsToShow(1)
            }
        }
        updateCardsToShow();

        window.addEventListener('resize', updateCardsToShow);
        return () => window.removeEventListener('resize', updateCardsToShow);
    }, [])

    function nextProj() {
        setCurrentIndex((prevIndex) => prevIndex === projectsData.length ? (0) : (prevIndex + 1))
    }

    function prevProj() {
        setCurrentIndex((prevIndex) => prevIndex === 0 ? (projectsData.length - 1) : (prevIndex - 1))
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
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
                Projects
                <span className='underline underline-offset-4 decoration-1 under font-light'> Completed</span>
            </h1>
            <p className='text-gray-500 max-w-80 text-center '>
                Crafting Spaces, Building Legacies—Explore Our Portfolio
            </p>

            {/* slider buttons */}

            <div className='flex justify-end items-center mb-8 w-full mt-6'>
                <button className='p-3 bg-gray-200 rounded mr-2 cursor-pointer' aria-label='Previous-Project'
                    onClick={prevProj}>
                    <img src={assets.left_arrow} alt='previous'></img>
                </button>
                <button className='p-3 bg-gray-200 rounded mr-2 cursor-pointer' aria-label='Next-Project'
                    onClick={nextProj}>
                    <img src={assets.right_arrow} alt='Next'></img>
                </button>
            </div>

            {/* project slider container */}

            <div className='overflow-hidden'>
                <div className='flex gap-8 transition-transform duration-500 ease-in-out' style={{ transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)` }}>
                    {
                        projectsData.map((project, index) => {
                            return (
                                <Card key={index} project={project} />
                            )
                        })
                    }
                </div>
            </div>

        </motion.div>
    )

}

export default Projects