import React, { useEffect, useState } from 'react'
import { HiH3 } from 'react-icons/hi2'

const AxiosConcept = () => {
    const[products,setProducts]=useState([])
    const fdata=async()=>{
        const {data}=await axios.get("https:://fakestoreapi.com/products")
        setProducts(data)
    }
    useEffect(()=>{
        fdata()
    },[])
  return (
   <div>
     <h1>AxiosConcept</h1>
    //!axios is a library .it is used to handle to handle the api/http request in frontend
    {
        products.length===0?<h1>Loading.....</h1>:products.map((ele)=>(
            <h3>{ele.title}</h3>

        ))
    }
   </div>
  )
}

export default AxiosConcept