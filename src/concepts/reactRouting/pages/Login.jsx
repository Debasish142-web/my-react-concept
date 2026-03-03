import React, { useState } from 'react'
import { IoEye, IoEyeOff } from 'react-icons/io5'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () =>{
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const [passwordicon,setpasswordicon]=useState(false)
  
   
   const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }
  const user = JSON.parse(localStorage.getItem("user"))
// console.log(user)

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem("jwt_token",JSON.stringify("hdjfbjdcSBDBFJBDJjbscjbdjncjdv"))
    if(!formData.email){
      toast.error("Please Enter The Email",{position:"top-center",theme:"dark"})
    }
     else if(!formData.password){
      toast.error("Please Enter The Password",{position:"top-center",theme:"dark"})
    }
    else{
      toast.success("RESISTRATION SUCESSFULL")
      setFormData({
        email:"",
        password:""
      })
      navigate("/dashboard")
    }
    
  }
  
 
  return (
    <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-r from-slate-900 to-slate-700'>
      <div className='h-[500px] w-[450px] bg-gradient-to-r from-emerald-500 to-emerald-900 text-white border-2 rounded-2xl'>
        <h1 className='text-center text-[40px] font-bold mt-[10%]'>LOGIN</h1>
        <form onSubmit={handleSubmit} className='flex-col items-center justify-center'>
          <input type="Email" value={formData.email}  name="email" placeholder='Enter your Email' onChange={handleChange} className=' h-[50px] w-[70%] rounded-[20px] mt-[15%] ml-[17%] pl-[20px] border-2 text-black focus:outline-none' />
          <input type={passwordicon?"text":"password"} value={formData.password}  name="password" placeholder='Enter your Password'  onChange={handleChange} className=' h-[50px] w-[70%] rounded-[20px] mt-[30px] ml-[17%] pl-[20px] border-2 text-black focus:outline-none relative'/>
          <div className=' relative right-[-350px] top-[-35px]' onClick={() => setpasswordicon(!passwordicon)}>
            {
                passwordicon?<IoEye size={20} fill='black' />:<IoEyeOff size={20} fill='black' />
            }

          </div>
          <button type='submit' className='h-[50px] w-[70%] bg-[blue] rounded-2xl ml-[17%] mt-[10%] hover:bg-[darkblue] transition-all duration-75 text-[white] font-bold'>LOGIN</button>
        </form>
        
        <p className='text-center mt-[30px]'>Dont have account? <span className=' text-[orange] cursor-pointer'><Link to="/register">REGISTER</Link></span></p>
      </div>
    </div>
  )
}

export default Login