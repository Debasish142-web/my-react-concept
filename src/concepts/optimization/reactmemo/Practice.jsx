import React, { useState } from 'react'

const Practice = () => {
    const[isVisible,setIsVisible]=useState(false)
    //javascript

  return (
    <div className='w-full h-screen bg-gray-100 flex relative'>
        <button className='w-20 h-10 rounded-2xl text-xl bg-red-400 tracking-normal  absolute z-10 top-2.5 left-[20%]' onClick={()=>{setIsVisible(!isVisible)}}>click me</button>
        {
            isVisible && <div className='w-[100%] h-[100%] bg-[black] text-white absolute'><h1>Hello world</h1></div>
        }
    </div>
  )
}

export default Practice