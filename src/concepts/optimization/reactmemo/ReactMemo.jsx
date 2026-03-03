import React, { useState } from 'react'
import Child from './Child'

const ReactMemo = () => {
    const[count,setCount]=useState(0)
    console.log("Parent");
    
  return (
    <div>
        <h1>ReactMemo</h1>
        <p className="font-bold text-2xl text-black">{count}</p>
        <button className="w-30 h-15  bg-blue-600 rounded-3xl p-4 text-xl text-white" onClick={()=>setCount(count+1)}>Update</button>
        <Child name="Debasish"/>
    </div>
  )
}

export default ReactMemo