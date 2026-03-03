import { useState } from "react"
import { TbEdit } from "react-icons/tb"
import penguin from "../../../../assets/penguin.jpg"
const UseStateTask03=()=>{
    const[userData,setUserData]=useState({
        username:"Debasish",
        age:22,
        email:"parida@gmail.com",
        phone:992339945,
        gender:"female",
        loc:"BBSR",
        b_group:"O+"
    })
    const{username,age,email,phone,gender,loc,b_group}=userData
    const UpdateName=()=>{
        const newName=prompt("Enter the name :")
        setUserData({...userData,username:newName})
    }
    const UpdateAge=()=>{
        const newAge=prompt("Enter the age :")
        setUserData({...userData,age:newAge})
    }
    const UpdateEmail=()=>{
        const newEmail=prompt("Enter the Email :")
        setUserData({...userData,email:newEmail})
    }
    const UpdatePhoneNo=()=>{
        const newPhoneNo=prompt("Enter the PhoneNo :")
        setUserData({...userData,phone:newPhoneNo})
    }
    const UpdateGender=()=>{
        const newGender=prompt("Enter the gender :")
        setUserData({...userData,gender:newGender})
    }
    const UpdateBloodGroup=()=>{
        const newBgroup=prompt("Enter the Blood group :")
        setUserData({...userData,b_group:newBgroup})
    }
    const UpdateLocation=()=>{
        const newLoc=prompt("Enter the Location :")
        setUserData({...userData,loc:newLoc})
    }
    // UpdateName()-----
    return(
        <div className="frame">
            <div className="frame-header">
                <div className="img">
                <img src={penguin} alt="" />
                </div>
            </div>
            <div className="frame-footer">
               <div className="text">
                 <h3>UseName:{username}<TbEdit  onClick={UpdateName}/></h3>
                {/* <h2>UseName:{username}<TbEdit  onClick={()=>{setUserData({...userData,username:newName})}}/></h2> */}
                <p>Age:{age}<TbEdit onClick={UpdateAge}/></p>
                <p>Email:{email}<TbEdit onClick={UpdateEmail}/></p>
                <p>PhoneNo:{phone}<TbEdit onClick={UpdatePhoneNo}/></p>
                <p>Gender{gender}<TbEdit onClick={UpdateGender}/></p>
                <p>Blood Group:{b_group}<TbEdit onClick={UpdateBloodGroup}/></p>
                <p>Location:{loc}<TbEdit onClick={UpdateLocation}/></p>
               </div>
            </div>
        </div>
    )
}
export default UseStateTask03