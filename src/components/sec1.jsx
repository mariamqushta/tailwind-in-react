import React from 'react'
import { GoGraph } from "react-icons/go";
import { FaCheck } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaCode } from "react-icons/fa6";
function Sec1() {
  return (
    <div className='bg-white py-10'>
        <div className='text-center'>
            <h2 className='font-bold text-3xl '>Our Integrated Services</h2>
            <p className='text-gray-800 text-xl'> We offer a comprehensive range of digital solutions to grow your business.</p>
            <hr className=' w-24 rounded-lg mx-auto  h-1 my-3 bg-blue-600'></hr>
        </div>

        <div className='grid grid-cols-3 gap-5 w-10/12 m-auto'>
            <div className='rounded-2xl border hover:border-blue-600 group hover:shadow-2xl  border-gray-400  p-6'>

                        <div className='bg-blue-100 text-blue-600 rounded-2xl size-16 m-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-75'>
                            <GoGraph className='inline text-4xl font-bold  mt-4'/>
                        </div>
                    
                    <h2 className='font-bold text-2xl my-5 text-start m-4'>Search Engine Optimization</h2>
                    <p className='text-gray-800 text-lg text-start m-4'>We ensure your website appears on the first pages of search engines and increases qualified visitors.</p>

                    <ul className='m-4'>
                        <il className="block text-start"> <FaCheck className='text-green-500 inline-block ' /> Keyword Analysis</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> Content Optimization</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> Link Building</il>
                    </ul>
            </div>


            <div className='rounded-2xl border hover:border-purple-600  group hover:shadow-2xl border-gray-400  p-6'>

                        <div className='bg-purple-100 text-purple-600 rounded-2xl size-16 m-4 group-hover:bg-purple-600 group-hover:text-white transition-all duration-75'>
                            <FaFacebook className='inline text-4xl font-bold  mt-4'/>
                        </div>
                    
                    <h2 className='font-bold text-2xl my-5 text-start m-4'>Social Media Marketing</h2>
                    <p className='text-gray-800 text-lg text-start m-4'>We manage your advertising campaigns on Facebook and Instagram with high professionalism.</p>

                    <ul className='m-4'>
                        <il className="block text-start"> <FaCheck className='text-green-500 inline-block ' /> Precise Targeting</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> Results Analysis</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> Campaign Optimization</il>
                    </ul>
            </div>


            <div className='rounded-2xl border hover:border-green-600 group hover:shadow-2xl border-gray-400  p-6'>

                        <div className='bg-green-100 text-green-600 rounded-2xl size-16 m-4 group-hover:bg-green-600 group-hover:text-white transition-all duration-75'>
                            <FaCode className='inline text-4xl font-bold  mt-4'/>
                        </div>
                    
                    <h2 className='font-bold text-2xl my-5 text-start m-4'>Website Design & Development</h2>
                    <p className='text-gray-800 text-lg text-start m-4'>We design professional websites that are compatible with all devices.</p>

                    <ul className='m-4'>
                        <il className="block text-start"> <FaCheck className='text-green-500 inline-block ' /> Responsive Design</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> High Speed</il>
                        <il className="block text-start"><FaCheck className='text-green-500 inline-block' /> Easy Management</il>
                    </ul>
            </div>

        </div>

    </div>
  )
}

export default Sec1;