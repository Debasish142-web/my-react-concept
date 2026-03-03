import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-20 bg-gradient-to-r from-teal-400 to-yellow-200 flex justify-around items-center'>
        <div className="w-[20%] h-full text-2xl font-bold  flex justify-center items-center"><Link to="/home">Logo</Link></div>
        <ul className='w-[50%] h-full  flex justify-evenly items-center'>
            <li className='p-3 text-10 font-bold capitalize cursor-pointer'><Link to="/home">home</Link></li>
            <li className='p-3 text-10 font-bold capitalize cursor-pointer'><Link to="/about">about</Link></li>
            <li className='p-3 text-10 font-bold capitalize cursor-pointer'><Link to="/project">project</Link></li>
            <li className='p-3 text-10 font-bold capitalize cursor-pointer'><Link to="/contact">contact</Link></li>
        </ul>
        <button className="w-[8%] h-[50%] bg-black p-4 flex justify-center  text-white items-center rounded-xl text-[15px] font-bold"><Link to="/login">Login</Link></button>
    </div>
  )
}

export default Navbar