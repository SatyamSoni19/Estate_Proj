import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    function toggleMobileMenu() {
        setShowMobileMenu(!showMobileMenu);
    }

    return (
        <div className='absolute top-0 left-0 w-full z-10'>
            <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
                <NavLink to="/">
                    <img src={assets.logo} alt="logo" />
                </NavLink>

                <ul className='hidden md:flex gap-7 text-white'>
                    <NavLink to="/" className='cursor-pointer hover:text-gray-400'>Home</NavLink>
                    <NavLink to="/About" className='cursor-pointer hover:text-gray-400'>About</NavLink>
                    <NavLink to="/Projects" className='cursor-pointer hover:text-gray-400'>Projects</NavLink>
                    <NavLink to="/Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</NavLink>
                </ul>

                <button className='hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer'>
                    Sign Up
                </button>

                {!showMobileMenu && (
                    <img
                        src={assets.menu_icon}
                        alt='menu'
                        className='md:hidden w-7 cursor-pointer'
                        onClick={toggleMobileMenu}
                    />
                )}

            </div>

            {/* --------- Mobile Menu --------- */}
            <div
                className={`md:hidden fixed top-0 right-0 h-full w-2/5 transition-transform duration-700 z-20 ${showMobileMenu ? 'translate-x-0' : 'translate-x-full'} text-white`}
                style={{ backgroundColor: 'rgba(70, 72, 84, 0.9)' }}
            >

                <div className='flex justify-end p-6 cursor-pointer'>
                    <img src={assets.cross_icon} className='w-6' alt='close' onClick={toggleMobileMenu} />
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                    <NavLink to="/" className='px-4 py-2 rounded-full inline-block'>Home</NavLink>
                    <NavLink to="/About" className='px-4 py-2 rounded-full inline-block'>About</NavLink>
                    <NavLink to="/Projects" className='px-4 py-2 rounded-full inline-block'>Projects</NavLink>
                    <NavLink to="/Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</NavLink>
                </ul>
            </div>
        </div>
    );
}

export default Navbar;
