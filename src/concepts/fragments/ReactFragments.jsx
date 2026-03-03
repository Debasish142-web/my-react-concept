import { Fragment } from "react"

const ReactFragments=()=>{
    let arr=["Sundari","Debasish","Lavan"]
    return(
        <>//Empty Fragments
        <ul>
            {
            arr.map((ele)=>{
                return(
                    <h1>{ele}</h1>
                )
            })
            }
        </ul>//react fragment
        <Fragment>
            <h2>Hii</h2>
        </Fragment>
        </>
    )
}
export default ReactFragments