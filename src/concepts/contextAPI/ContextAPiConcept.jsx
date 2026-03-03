import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1'
export const GlobalContext=createContext()

const ContextAPiConcept = () => {
    const data={
        username:"Supreet",
        message:"hello world"
    }
  return (
    <div>
        <GlobalContext.Provider value={data}>
            <C1/>
            <A1/>
        </GlobalContext.Provider>
       
    </div>
  )
}

export default ContextAPiConcept