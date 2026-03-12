import React from 'react'

function Sec2() {
  return (
    <div className='bg-gradient-to-r from-blue-700  relative  to-purple-600 h-52 '>
   
        <div className='rounded-br-full absolute  w-24  h-28  opacity-40 self-end  top-0 left-0 bg-gray-200'></div>

   <div className='grid grid-cols-4 gap-9  pt-16  w-10/12 m-auto   text-white '>
   
        <div>
            <h2 className='text-6xl font-bold'>+500</h2>
            <p className='text-xl m-3'>Clients Worldwide</p>
        </div>
        <div>
            <h2 className='text-6xl font-bold'>+1000</h2>
            <p className='text-xl m-3'>Projects Completed</p>
        </div>
        <div>
            <h2 className='text-6xl font-bold'>+50</h2>
            <p className='text-xl m-3'>Marketing Experts</p>
        </div>
        <div>
            <h2 className='text-6xl font-bold'>+10</h2>
            <p className='text-xl m-3'>Years of Experience</p>
        </div>
    </div>


          <div className='rounded-tl-full  w-24  h-28  opacity-40 self-start  absolute bottom-0 right-0   bg-gray-200'></div>

    </div>
  )
}

export default Sec2