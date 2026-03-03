import { Fragment } from "react"

const ListAndKeys=()=>{
    let arr=["Debasish","Sikun","Kanha","Spandan"]
    return(
        <div>
            {
                arr.map((ele,index)=>{
                    return(
                        <Fragment key={index}>
                            <h1>{ele}</h1>
                        </Fragment>
                    )
                })
            }
        </div>
    )
}
export default ListAndKeys