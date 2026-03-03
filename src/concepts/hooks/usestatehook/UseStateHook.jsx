import { useState } from "react"
const UseStateHook=()=>{
    const[count,setcount]=useState(0)

        const updateValue=()=>{
            setcount(count+1)
        }
        const decrease=()=>{
            setcount(count-1)
        }
        const reset=()=>{
            setcount(0)
        }
        console.log("hello");

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={updateValue}>Add</button>
            <button onClick={updateValue}>Sub</button>
            <button onClick={updateValue}>reset</button>
        </div>
    )
}
export default UseStateHook