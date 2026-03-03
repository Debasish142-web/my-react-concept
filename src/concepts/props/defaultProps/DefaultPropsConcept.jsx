
import DefaultCard from "./DefaultCard"

const DefaultPropsConcept=()=>{
    let data=[
        {
            username:"Debasish",
            age:22
        },
        {
            age:21
        },
        {
            username:"Supreet"
        }
    ]
    return(
        <div>
            {
                data.map((ele)=>(
                    <DefaultCard user={ele}/>
                ))
            }
        </div>
    )
}
export default DefaultPropsConcept