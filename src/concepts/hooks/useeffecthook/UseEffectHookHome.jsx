import React, { useEffect, useState } from 'react'

const UseEffectHookHome = () => {
    const[count,setcount]=useState(0)
    const[val,setval]=useState(10)
    const fdata=()=>{
        console.log("fdata function");
    }
    //!empty dependency
    //  useEffect(()=>{
    //     fdata()
    // },[])

    //!with Dependency(if the dependency value change or update the function will that many time execute) 
   useEffect(()=>{
    fdata()
   },[count])
   
   //!useEffect hook without dependency
//    useEffect(()=>{
//     fdata
//    })
  return (
     <div>
        <h1>{count}</h1>
        <h1>{val}</h1>
        <button onClick={()=>setcount(count+1)}>count</button>
        <button onClick={()=>setval(val+1)}>update val</button>
    </div>
  )
}

export default UseEffectHookHome