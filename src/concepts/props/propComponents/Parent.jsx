import Child from "./Child"
    let employee={
        ename:"Debasish",
        esalary:20000,
        eage:22,

    }
const Parent=()=>{
    return(
        <div id="parent" className="parent">
            <Child name="sundari" age={22} gender="female"/>
            <Child name="Debasish" age={24} gender="male"/>
        </div>
    )
}
export default Parent