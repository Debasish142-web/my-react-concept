import React, { useCallback, useState } from 'react'
import Child from './Child';

const UseCallBackHook = () => {
    const[count,setCount]=useState(0)
    console.log("parent");
    const deleteUser=useCallback(()=>{
        console.log("data deleted");
        
    })
  return (
    <div>
        <h1>UseCallBackHook</h1>
        <h1>{count}</h1>
        <button className='w-25 h-10 bg-green-500 text-xl p-7 cursor-pointer rounded-3xl' onClick={()=>{setCount(count+1)}}>Click me</button>
        <Child data={deleteUser}/>
    </div>
    
    
  )
}

export default UseCallBackHook