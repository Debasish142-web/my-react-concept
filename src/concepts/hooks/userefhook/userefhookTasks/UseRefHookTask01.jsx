import { useRef } from "react"
import "./userefhook.css"
const UseRefHookTask01=()=>{
    const themeRef=useRef()
    const changeTheme=()=>{
        themeRef.current.classList.toggle("dark")
    }
    return(
        <div className="homepage" ref={themeRef}>
            <button onClick={changeTheme}>Click me</button>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, quae. Aut rerum veniam commodi nihil sapiente doloremque? Corporis cumque delectus reprehenderit. Blanditiis sit aliquam doloremque quibusdam repellat illo maxime. Esse?
            Ad, facere cum. Quos, aspernatur eius ducimus aperiam deleniti similique officiis delectus harum qui autem eligendi, reprehenderit aliquam eveniet a hic explicabo blanditiis et repellendus! Sed voluptatem corporis temporibus vitae!</p>
        </div>
    )
}
export default UseRefHookTask01