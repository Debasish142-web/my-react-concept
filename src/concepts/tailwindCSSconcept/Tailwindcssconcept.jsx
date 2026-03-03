import React, { useEffect, useState } from 'react'
import StartCard from './StartCard'
import TableRow from './TableRow'
import { IoIosSunny, IoMdSearch } from 'react-icons/io'
import axios from 'axios'
import { GoBellFill } from 'react-icons/go'

const Tailwindcssconcept = () => {
  const options=["Dashboard","Forms","Cards","Chart","Buttons","Models","Tasks","pages"]
  const[userdata,setUserData]=useState([])
  const fdata=async()=>{
    const{data}=await axios.get("https://api.github.com/users")
    setUserData(data)
  }
  useEffect(()=>{
    fdata()
  },[])
  return (
   <div className='min-h-screen flex'>
        <section className='w-72 h-full border-none flex flex-col gap-2 bg-[#353131] justify-start items-center'>
          <h2 className="w-full h-16 flex justify-start items-center p-3  text-xl text-white font-bold">ChartMedia</h2>
            <ul className='space-y-2 text-sm w-full'>
          {
            options.map((option,index)=>(
                <li className="text-red-500 px-2 py-4 m-1.5 rounded-2xl hover:bg-white/15" key={index}> 
                <a href="#" className='text-lg font-medium text-gray-400 hover:text-white '>{option}</a>
                </li>
            ))
          }
          </ul> 
          <button className="w-32 mt-10 py-2 bg-purple-500 text-white rounded-lg cursor-pointer">Create account</button>
        </section>

          {/* Rigth Section */}
        <section className='flex-1 flex flex-col bg-amber-400'>
          <div className="w-full h-16 border-none bg-[#353131] flex justify-between items-center">

          <div className="relative w-[600px] ml-48">
      <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-lg" />
      <input
        type="text"
        placeholder="Search for projects"
        className="w-full bg-[#4a4848] text-black pl-10 pr-4 py-2 rounded-lg text-sm outline-none placeholder-[#817c7c]"
      />
    </div>

    {/* Right box */}
    <div className="w-[120px] h-10 text-white flex justify-between items-center">
      <IoIosSunny />
      <GoBellFill />
      <div className='w-8 h-8 rounded-full bg-amber-300'></div>
    </div>
  </div>

          <div className='w-full flex flex-col flex-1 gap-4 bg-black rounded-l p-4'>
            <h1 className='text-2xl font-bold text-white'>Dashboard</h1>
            <p className="w-full h-12 bg-purple-500 text-white font-medium rounded-xl flex justify-start p">Start with github🔗</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <StartCard title="Total clients" value="6389" />
            <StartCard title="Account balance" value="$46,760.89" />
            <StartCard title="New sales" value="376" />
            <StartCard title="Pending contacts" value="35" />
          </div>

            <div className="bg-[#2d2d30] rounded-xl p-4 h-[300px] overflow-y-auto">
                <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-[#2d2d30] z-10 text-gray-400 border-b border-gray-700">
                      <tr className='w-full h-10'>
                          <th>Client</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        userdata.map((user)=>(
                           <TableRow  key={user.id} user={user}/>
                        ))
                      }
                    </tbody>
                </table>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Tailwindcssconcept 