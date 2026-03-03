import {useState} from 'react'
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaHeartBroken } from "react-icons/fa";



const UseStateTask01=()=>{
    const[proposal,setProposal]=useState(null)

    const acceptProposal=()=>{
        setProposal(true)
    }
    const rejectProposal=()=>{
        setProposal(false)
    }
    const reset=()=>{
        setProposal(null)
    }
    return(
        <div className="mainbox">
                <div className="container">
                    <div className='heart'>
                        {
                            (proposal===null)?<FaRegHeart fill='hotpink' className='default'/>:(proposal===true)? <FaHeart  fill='red' className='accept'/>:<FaHeartBroken fill='red' className='reject'/>


                        }
                    </div>
                <div className='buttons'>
                    <button onClick={acceptProposal}>Accept😍</button>
                    <button onClick={rejectProposal}>Reject😞</button>
                    <button onClick={reset}>Change mind🤔</button>
                </div>
                </div>
        </div>
    )
}
export default UseStateTask01