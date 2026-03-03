import { useEffect, useState } from "react"
import Table01 from "./Table01"

const UseEffectTask01=()=>{
  //javascript
  const[product,setProduct]=useState([])
  const fdata=async()=>{
    try {
      const promise=await fetch("https://fakestoreapi.com/products")
      const data=await promise.json()
      // console.log(data);
      setProduct(data);
      
    } catch (error) {
      console.log(error);
      
    }  
  }
  useEffect(()=>{fdata()},[]);
  //You do not call the callback directly,React calls it,But inside the callback, you MUST call fdata()
  return(
    <div>
      <button>fetch data</button>
      <Table01 userData={product}/>
    </div>
  )
}
export default UseEffectTask01