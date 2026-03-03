import React, { useState } from 'react'

export const Controlledformhandling = () => {
    const[formdata,setformdata]=useState("")
    
    const handleInput=(e)=>{
        const{name,value}=e.target
        setformdata({...formdata,[name]:value})
    }
    const handleform=(e)=>{
        e.preventDefault()
    }
  return (
    <div>
        <form onSubmit={handleform}>
        <input type="text" placeholder='username' name='usename' onChange={handleInput}/>
        <br />
        <input type="password" placeholder='password' name='password' onChange={handleInput}/>
         <br />
         <input type="email" placeholder='Email' name='email'onChange={handleInput}/> 
         <br />
         <input type="number" placeholder='phone no' name='phone no'onChange={handleInput}/>
        <button>submit</button>
        </form>
        <h1>{username}</h1>
    </div>
  )
}
