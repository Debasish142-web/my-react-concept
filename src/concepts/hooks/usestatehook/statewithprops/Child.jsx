const Child=({count,setCount})=>{
    return(
        <div>
            <h1>{count} is child</h1>
            <button onClick={()=>{setCount(count+1)}}>Click Child</button>
        </div>
    )
}
export default Child