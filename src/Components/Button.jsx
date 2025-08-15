import React from 'react'
import { IoIosReturnRight } from "react-icons/io";


function Button({title = "Get Started"}) {
  //agar title ke koi value nahi de to default valye ye ho jayege 
  return (
    <div className='w-40 px-4 py-2 bg-zinc-100 text-black rounded-full flex justify-between items-center '>
    <span className='text-sm font-medium'>{title}</span>
    <IoIosReturnRight />
    </div>
  )
}

export default Button