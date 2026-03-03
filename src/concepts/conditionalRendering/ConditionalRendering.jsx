const ConditionalRendering=()=>{
//!Conditional Rendering
    //It help to render a Component or element based on a condition.
    let condition=true;
    if(condition){
        return(
            <div>
                <h1>Hello</h1>
            </div>
        )
    }
    else{
        return(
            <div>
                <h1>Good, Bye</h1>
            </div>
        )
    }
    return(
        <div>
           <h1>{condition}</h1>
        </div>
    )
}

export default ConditionalRendering