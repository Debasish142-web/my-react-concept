const Child=(props)=>{
    console.log(props)
    return(
        <div>
            <h1>{props.name}</h1>
            <h1>{props.age}</h1>
            <h1>{props.gender}</h1> <hr />
        </div>
    )
}
export default Child