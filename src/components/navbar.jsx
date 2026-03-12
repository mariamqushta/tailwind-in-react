import React from 'react'

function Nav() {
  return (
    <div className='w-full shadow-lg bg-white fixed z-40 top-0 left-0 p-2 flex justify-around'>
    <div className='flex mt-1'>
    <h2 className='text-blue-600 p-2 text-3xl font-bold'>DigitalPro</h2>
    <div className='bg-blue-100 text-blue-500 h-fit mt-3 text-sm rounded-xl '> 
   <p  className=' text-xs p-1 px-2'> Marketing Agency </p>
    </div>

    </div>


    <div>
     <ul className='mt-4 font-medium'>
        <il className='hover:text-blue-600 px-4 cursor-pointer '>Home</il>
        <il className='hover:text-blue-600 px-4 cursor-pointer'>Services</il>
        <il className='hover:text-blue-600 px-4 cursor-pointer'>Our Work</il>
        <il className='hover:text-blue-600 px-4 cursor-pointer'>Our Team</il>
        <il className='hover:text-blue-600 px-4 cursor-pointer'>Contact Us</il>
     </ul>
    </div>

    <div>
        <button className='bg-blue-600 text-white hover:bg-blue-700 shadow-lg cursor-pointer font-bold rounded-md mt-3 px-6 p-2'>Get a Consultation</button>
    </div>
    </div>
  )
}

export default Nav;