import React from 'react'

const StartCard = ({title,value}) => {
  return (
    <div className="bg-[#2d2d30] p-4 rounded-xl flex  items-center gap-3">
      <div className='w-10 h-10 rounded-full bg-red-500 flex justify-center items-center'>D</div>
      <div>
         <p className="text-gray-400 text-sm">{title}</p>
        <h3 className="text-xl font-bold mt-1 text-white">{value}</h3>
      </div>
  </div>
  )
}

export default StartCard 