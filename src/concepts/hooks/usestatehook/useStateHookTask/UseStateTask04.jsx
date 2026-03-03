import { useState } from "react"
import Card from "./Card"
import { Commet } from "react-loading-indicators"

const UseStateTask04=()=>{
    const[userData,setUserData]=useState([])
    const[loading,setLoading]=useState(false)
    const fdata=async()=>{
        setLoading(true)
        try {
            const data=await fetch("https://api.github.com/users")
            const result=await data.json()
            // console.log(result)
            setTimeout(() => {
                setLoading(false)
                 setUserData(result)
            }, 1000);
           


        } catch (error) {
            console.log(error)
        }
    }
    const deleteUser=(id)=>{
        const filterUsers=userData.filter((user)=>user.id!==id)
        setUserData(filterUsers)
    }
    return(
        <div>
                
                <button className="fetch-button" onClick={fdata}>Fetch Data</button>
                <div>
                    {
                        loading?<div className="load"><Commet color="#3731cc" size="small" text="loading.." textColor="#695894" /></div>: <Card userData={userData} deleteUser={deleteUser}/>
                    }
                </div>
               
        </div>
    )
}
export default UseStateTask04