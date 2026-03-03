import { FaSmile } from "react-icons/fa"
import ANIMAL from "../../assets/penguin.jpg"

const Icon_Implement=()=>{
    return(
        <div className="main" style={{width:200,height:300}}>
            <FaSmile size={100} color="red" fill="yellow"/>
            <img src={ANIMAL} alt="" width={40} height={50}/>
        </div>


    )
}
export default Icon_Implement