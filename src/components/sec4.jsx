import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaMap } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
function Sec4() {
  return (
    <div className='bg-black py-24 '>
       <div className='grid grid-cols-2 gap-5 m-auto w-10/12'>
           <div className='rounded-3xl   bg-gray-800 px-10 p-6 m-auto  my-6'>
              <h2 className='text-2xl text-white text-start'>Contact Us</h2>

              <input type='text' placeholder='Full Name' className='bg-slate-500 p-6 rounded-2xl w-full m-4 focus:ring-2 focus:ring-blue-500 focus:outline-none ' />

              <input type='email' placeholder='Email Address' className='bg-slate-500 p-6 rounded-2xl w-full m-4 focus:ring-2 focus:ring-blue-500 focus:outline-none ' />

              <textarea placeholder='Your message...' className='bg-slate-500 p-6 rounded-2xl w-full m-4 focus:ring-2 focus:ring-blue-500 focus:outline-none h-52 '  ></textarea>

               <button className='bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg cursor-pointer font-bold rounded-2xl m-4 w-full p-6'> Send message </button>
           </div>


           <div>
             <h2 className='text-2xl text-white text-start'>Contact Information</h2>

             <div className='m-5 flex'>
                <div className='p-5  bg-blue-800 bg-opacity-40 text-blue-700 rounded-xl text-2xl '> <FaLocationDot /> </div>
                <div className='m-2'>
                        <p className='text-gray-500 text-start '>Address</p>
                        <h3 className='font-bold text-white text-lg'>Cairo, Egypt</h3>
                </div>
             </div>

            <div className='m-5 my-7 flex'>
                <div className='p-5  bg-blue-800 bg-opacity-40 text-blue-700 rounded-xl text-2xl '> <FaPhoneAlt /> </div>
                <div className='m-2'>
                        <p className='text-gray-500 text-start '>Phone</p>
                        <h3 className='font-bold text-white text-lg'>+20 123 456 7890</h3>
                </div>
             </div>


                     
            <div className='m-5  flex'>
                <div className='p-5  bg-blue-800 bg-opacity-40 text-blue-700 rounded-xl text-2xl '> <MdEmail /> </div>
                <div className='m-2'>
                        <p className='text-gray-500 text-start '>Email</p>
                        <h3 className='font-bold text-white text-lg'>info@digitalpro.com</h3>
                </div>
             </div>
            


            <div className='shadow-2xl bg-gradient-to-br from-blue-500 to-purple-400 opacity-55  h-52   rounded-xl flex flex-col'>
                   <div className='self-center text-gray-200 text-3xl opacity-40 m-auto'>
                                <FaMap className='inline ' /> site map  
                    </div>
            </div>

           </div>
       </div>

       <hr className='border border-1 border-gray-600 '></hr>

       <div className='flex justify-between mt-5 w-10/12 m-auto'>
         <p className=' text-gray-500 '>© 2024 DigitalPro. All rights reserved.</p>
         <div className=' text-gray-500  flex text-2xl gap-4'>
            <FaFacebookF className='hover:text-white ' />
            <FaTwitter className='hover:text-white ' />
            <FaLinkedinIn className='hover:text-white '/>
            <FaInstagram className='hover:text-white '/>
         </div>
       </div>

    </div>
  )
}

export default Sec4;