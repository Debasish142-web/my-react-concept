import { useRef } from "react";
import { toast } from "react-toastify";

const Contact = () => {
  const usernameRef=useRef(null)
    const usermailRef=useRef(null)
    const usermessageRef=useRef(null)
    const handleForm=(e)=>{
        e.preventDefault()
        const username=usernameRef.current.value.trim();
        const email=usermailRef.current.value.trim();
        const message=usermessageRef.current.value.trim();
        if(!username){
            toast.error("username is required!",{position:"bottom-right",autoClose:2000})
            return
        }
        if(!email){
            toast.error("Email is required!",{position:"bottom-right",autoClose:2000})
            return
        }
        if(!message){
            toast.error("message is required!",{position:"bottom-right",autoClose:2000})
            return
        }
        const data={username,email,message}
        localStorage.setItem("details",JSON.stringify(data))
        toast.success("Details saved👍")
        usernameRef.current.value=""
        usermailRef.current.value=""
        usermessageRef.current.value=""
      };
  return (
    <div>
      <h1 className="getname" id="get">Get in touch</h1>
      <h4 className="belowget">
        Do you have a project in your mind, contact me here
      </h4>

      <section className="getin">
        <div className="leftgetdiv">
          <div className="leftinsiddiv">
            <h1>Find Me</h1>
            <h3>
              <i className="fa-regular fa-envelope"></i> Email: paridadebasis57@gmail.com
            </h3>
            <h3>
              <i className="fa-solid fa-phone"></i> Tel: +91 9938832003
            </h3>
          </div>
        </div>
 
        <div className="rightgetdiv">
          <form onSubmit={handleForm}>
            <div className="row">
              <input type="text" placeholder="Name" className="names" ref={usernameRef} />
              <input type="email" placeholder="Email" className="texts" ref={usermailRef}/>
            </div>
            <textarea className="mess" placeholder="Write your message..." ref={usermessageRef}></textarea>
            <button className="send">
              Send <i className="fa-regular fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact