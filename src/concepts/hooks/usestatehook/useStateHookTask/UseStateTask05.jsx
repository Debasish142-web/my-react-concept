import { useState } from "react"
import ShopPage from "./ShopPage";

const UseStateTask05=()=>{
    const[itemData,setItemData]=useState([])
    const fdata=async()=>{
        try {
            const data=await fetch("https://fakestoreapi.com/products");
            const result=await data.json();
            setItemData(result)
        } catch (error) {
            console.log(error);    
        }
    }
    return(
        <div>
            <button onClick={fdata} style={{width:70,height:40,background:"red"}}>See more -</button>
            <ShopPage itemData={itemData}/>
        </div>
    )
}
export default UseStateTask05 