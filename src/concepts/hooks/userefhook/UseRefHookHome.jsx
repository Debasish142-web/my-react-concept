import { useRef, useState } from "react"

const UseRefHookHome=()=>{
    // const[data,setData]=useState("Debasish")
    // console.log(data);
    const nameRef=useRef()

    const nameUpdate=()=>{
        nameRef.current.innerText="kanha"
    }

    console.log("hii")
    return(
        <div>
            {/* <h1>{data}</h1>
            <button onClick={()=>setData("Supreet")}>Click me</button> */}

            <h1 ref={nameRef}>Sundari</h1>
            <button onClick={nameUpdate}>Click me</button>
        </div>
    )
}
export default UseRefHookHome