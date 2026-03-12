import React from 'react'
import { IoPersonCircleSharp } from "react-icons/io5";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

function Sec3() {
  return (
    <div className='p-20 bg-white'>

    <h2 className='font-bold text-3xl'>Our Creative Team</h2>
    <p className='text-gray-800 text-xl py-4'>An elite group of the best digital marketing experts.</p>



    <div className=' grid grid-cols-4 gap-5 m-auto  mt-7 w-11/12 '>
       <div className='rounded-3xl shadow-md hover:shadow-2xl relative h-96 group   overflow-hidden '>
            <div className='bg-gradient-to-br  from-blue-500 to-purple-400   h-3/5   m-auto '>
                <div className='m-auto  '>
                <IoPersonCircleSharp className='inline text-white text-8xl  mt-16 ' />
                </div>
                <div className='bg-blue-700 bg-opacity-55 hidden group-hover:flex   py-24  mx-auto text-center  gap-4 justify-center  absolute top-0  h-3/5 w-full '>
                    <div className='text-3xl size-11 rounded-full text-blue-500 bg-white'><FaFacebookF className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-blue-500 bg-white'><FaTwitter className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-blue-500 bg-white'><FaLinkedinIn className='inline mt-1'/></div>
                </div>
            </div>

            <div>
                <h2 className='font-bold mt-1 text-lg'>Ahmed Mohamed</h2>
                <p className='text-blue-500 '>Marketing Director</p>
                <p className='mt-3'>10 years of experience in digital marketing</p>
            </div>
       </div>

       <div className='rounded-3xl shadow-md hover:shadow-2xl relative h-96 group   overflow-hidden '>
            <div className='bg-gradient-to-br  from-purple-500 to-pink-400   h-3/5   m-auto '>
                <div className='m-auto  '>
                <IoPersonCircleSharp className='inline text-white text-8xl  mt-16 ' />
                </div>
                <div className='bg-purple-500 bg-opacity-55 hidden group-hover:flex   py-24  mx-auto text-center  gap-4 justify-center  absolute top-0  h-3/5 w-full '>
                    <div className='text-3xl size-11 rounded-full text-purple-500 bg-white'><FaFacebookF className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-purple-500 bg-white'><FaTwitter className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-purple-500 bg-white'><FaLinkedinIn className='inline mt-1'/></div>
                </div>
            </div>

            <div>
                <h2 className='font-bold mt-1 text-lg'>Sara Ahmed</h2>
                <p className='text-purple-500 '>SEO Specialist</p>
                <p className='mt-3'>Specialized in search engine optimization</p>
            </div>
       </div>

       <div className='rounded-3xl shadow-md hover:shadow-2xl relative h-96 group   overflow-hidden '>
            <div className='bg-gradient-to-br  from-green-500 to-blue-400   h-3/5   m-auto '>
                <div className='m-auto  '>
                <IoPersonCircleSharp className='inline text-white text-8xl  mt-16 ' />
                </div>
                <div className='bg-green-500 bg-opacity-55 hidden group-hover:flex   py-24  mx-auto text-center  gap-4 justify-center  absolute top-0  h-3/5 w-full '>
                    <div className='text-3xl size-11 rounded-full text-green-500 bg-white'><FaFacebookF className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-green-500 bg-white'><FaTwitter className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-green-500 bg-white'><FaLinkedinIn className='inline mt-1'/></div>
                </div>
            </div>

            <div>
                <h2 className='font-bold mt-1 text-lg'>Ahmed Mohamed</h2>
                <p className='text-green-500 '>Marketing Director</p>
                <p className='mt-3'>10 years of experience in digital marketing</p>
            </div>
       </div>


       <div className='rounded-3xl shadow-md hover:shadow-2xl relative h-96 group   overflow-hidden '>
            <div className='bg-gradient-to-br  from-yellow-300  to-yellow-500   h-3/5   m-auto '>
                <div className='m-auto  '>
                <IoPersonCircleSharp className='inline text-white text-8xl  mt-16 ' />
                </div>
                <div className='bg-yellow-300-700 bg-opacity-55 hidden group-hover:flex   py-24  mx-auto text-center  gap-4 justify-center  absolute top-0  h-3/5 w-full '>
                    <div className='text-3xl size-11 rounded-full text-yellow-300 bg-white'><FaFacebookF className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-yellow-300 bg-white'><FaTwitter className='inline mt-1'/></div>
                    <div className='text-3xl size-11 rounded-full text-yellow-300 bg-white'><FaLinkedinIn className='inline mt-1'/></div>
                </div>
            </div>

            <div>
                <h2 className='font-bold mt-1 text-lg'>Ahmed Mohamed</h2>
                <p className='text-yellow-300 '>Marketing Director</p>
                <p className='mt-3'>10 years of experience in digital marketing</p>
            </div>
       </div>
    </div>

    </div>
  )
}

export default Sec3