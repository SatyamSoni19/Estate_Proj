import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
import { motion } from 'motion/react';

function Contact() {

    const navigate = useNavigate();

    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "cd09a8a9-8b6a-4847-bd14-d378716425d2");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("");
            toast.success("Form Submitted Successfully")
            event.target.reset();
        } else {
            console.log("Error", data);
            toast.error(data.message);
            setResult("");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            transition={{ duration: 1.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='flex flex-col items-center justify-center container mx-auto p-3
        md:px-20 lg:px-32 w-full overflow-hidden mt-3'>
            <div className='absolute top-[10px] left-[10px]'>
                <button
                    onClick={() => navigate(-1)}
                    className='flex items-center text-white bg-gray-700 rounded hover:bg-gray-600 transition-colors duration-200 cursor-pointer text-sm sm:text-base sm:px-4 sm:py-2 px-2 py-1'>
                    <span className='text-sm'>⬅</span>
                    <span className='hidden sm:inline ml-1'>Back</span>
                </button>
            </div>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
                Contact
                <span className='underline underline-offset-4 decoration-1 under font-light'> With Us</span>
            </h1>
            <p className='text-gray-500 max-w-80 text-center '>
                Ready to Make a Move? Let’s Build Your Future Together
            </p>

            <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
                <div className='flex flex-wrap mt-15'>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
                            type='text' placeholder='Your Name...' required name='Name' />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>
                        Your Email
                        <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
                            type='email' placeholder='Your Email...' required name='Email' />
                    </div>
                </div>

                <div className='my-6 text-left'>
                    Message
                    <textarea
                        className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
                        name="Message" placeholder='Message...' required></textarea>
                </div>

                <button className='bg-blue-600 text-white py-2 px-12 mb-10 rounded cursor-pointer'>
                    {result ? result : "Send Message"}
                </button>

            </form>

        </motion.div>
    )

}

export default Contact