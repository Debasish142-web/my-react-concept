const JsxExpression=()=>{
    //!<------javaScript code------->

    //jsx expression is used to access  javascript varibales and functions .
    //!Note-->inside the jsx expression is not possible to declare a variable but  initialization is possible
    //varibale
    let value="buddy";
    //function
    let demo=()=>{
        console.log("hello world");
    }
    //conditional  statement
     let  is_active=true;
        if(is_active){
            console.log("dark mode")
        }
        else{
            console.log("light mode")
        }

        let arr=['Sila','mala','sabita','Rohini']
return(
        //!<----jsx code------>
        // <div>
        // <h1>Hello,{value}</h1>
        // <br/>
        //     {value}
        // </div>
        <div>
            <button onClick={demo}>Click</button>
            {
                //Ternary operator
                is_active?<h1>hello</h1>:<h1>bye</h1>
            }
            <hr /> 
           {
             arr.map((ele,index,arr)=>{
                return <h1>{ele}{index}</h1>
            }) 
           }

        </div>
        
        
    )
}
export default JsxExpression