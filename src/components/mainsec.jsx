import React from 'react'
import { FaPlay } from "react-icons/fa";
import { GoGraph } from "react-icons/go";
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosPeople } from "react-icons/io";
function Mainsec() {
  return (
    <div  className='grid grid-cols-2  gap-11 pb-20  pt-72 w-10/12 m-auto '>
    <div className=' w-full'>
        <h1 className='font-bold text-left text-6xl p-0 '>We Create <span className='text-blue-600'> Digital<br></br> Success</span> for Your <br></br>Brand</h1>
        <p className='my-7 text-left text-xl font-thin'>We provide integrated marketing solutions that help your company grow and increase sales through innovative strategies.</p>

        <div >
            <ul className='flex'>
                <il className='flex'><FaCircleCheck  className='text-green-500 text-2xl'/> <span className='px-2'> 10+ Years Experience </span></il>
                <il className='flex'><FaCircleCheck className='text-green-500 text-2xl'/> <span className='px-2'> +500 Clients </span></il>
                <il className='flex'><FaCircleCheck className='text-green-500 text-2xl'/> <span className='px-2'> Professional Team </span></il>
            </ul>
        </div>

        <div className='grid grid-cols-2 gap-5 my-4'>
         <button className='bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg cursor-pointer font-bold rounded-2xl mt-3 py-3 p-2'> Start Your Journey Now </button>
         <button className='border border-2 border-gray-500 text-gray-950 rounded-2xl mt-3  p-2 cursor-pointer  hover:border-blue-700 hover:text-blue-700 text-xl py-3 '> <span><FaPlay className=' inline '/></span>  Watch The Video</button>
        </div>

    </div>

 
    <div className='relative '>
            <div className='shadow-2xl bg-gradient-to-br from-blue-500 to-purple-400 h-5/6   rounded-xl flex flex-col'>

            <div className='rounded-full w-24  h-28  opacity-40 self-end m-3 bg-gray-200'></div>

            <div className='self-center text-gray-200 text-9xl opacity-40 '>
                <GoGraph />
            </div>

            <div className='rounded-full w-40  h-48 opacity-40  self-start m-3 bg-gray-200'></div>

            </div>


        <div className='bg-white shadow-2xl absolute rounded-2xl p-3 bottom-10 -left-5   flex  gap-2  '> 
          <div className='bg-green-200 text-green-600 rounded-full size-16 text-center  '><IoIosPeople className='inline text-4xl mt-4 '/></div>
          <div className='mt-2'>
           <p className=' text-gray-600'>Happy Clients</p>
           <h2 className='font-bold text-lg'>+500</h2>
           </div>
        </div>


    </div>



    </div>
  )
}

export default Mainsec;