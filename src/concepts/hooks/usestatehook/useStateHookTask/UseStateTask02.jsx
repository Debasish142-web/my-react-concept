import { useState } from "react"

const UseStateTask02=()=>{
        const[name,setDetails]=useState()
    return(
        <div className="Homepage">
            <div className="card">
                <div className="profile-img">
                    <img src="" alt="" />
                </div>
                <div className="profile-details">
                    <form action="">
                        <label htmlFor="">Name:</label>
                        <input type="text" /> <br />
                        <label htmlFor="">Age:</label>
                        <input type="text" /> <br />
                        <label htmlFor="">Email:</label>
                        <input type="text" /> <br />
                        <label htmlFor="">Gender:</label>
                        <input type="text" /> <br />
                        <label htmlFor="">Phone:</label>
                        <input type="text" /> <br />
                        <div className="profile-footer">
                            <label htmlFor="">Blood Group:</label>
                            <input type="text" />
                            <label htmlFor="">Location:</label>
                            <input type="text" />
                        </div>
                    </form>
                </div>
                
            </div>
        </div>
    )
}
export default UseStateTask02