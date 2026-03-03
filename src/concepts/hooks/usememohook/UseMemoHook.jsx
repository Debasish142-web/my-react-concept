import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
    const[count,setCount]=useState(0)
    const expensiveCalculation=useMemo(()=>{
        let sum=0;
        for(let i=1;i<=10000000000;i++){
            sum+=i;
        }
        return sum
    },[])
    console.log(expensiveCalculation);
    
  return (
      <div>
        <h1>UseMemoHook</h1>
        <h1>{count}</h1>
        <button className='w-25 w-20 text-2xl p-7 bg-amber-700' onClick={()=>{setCount(count+1)}}>Update</button>
      </div>
    )
}

export default UseMemoHook