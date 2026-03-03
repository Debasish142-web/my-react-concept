import { useRef } from "react";
import { toast } from "react-toastify";

const Uncontrolledformhandling=()=>{
    const usernameRef=useRef(null)
    const userpasswordRef=useRef(null)
    const handleForm=(e)=>{
        e.preventDefault()
        // console.log(e);
        // console.log("form submited");  
        const username=usernameRef.current.value;
        
        if(!username){
            toast.error("All field are required....",{position:"top-center"},2000)
            return
        }

    }
    return(
        <>
            <form onSubmit={handleForm}>
                <input type="text" placeholder="Enter your name..." ref={usernameRef}/>
                <input type="password" placeholder="Enter your password..." ref={userpasswordRef}/>
                <label htmlFor="male">
                    <input type="radio" value="male" id="male" name="gender" />
                </label>
                <label htmlFor="female">
                    <input type="radio" value="female" id="female" name="gender"/>
                </label>
                <label htmlFor="others">
                    <input type="radio" value="others" id="others" name="gender"/>
                </label>
                <button>Submit</button>
            </form>
        </>
    )
}
export default Uncontrolledformhandling