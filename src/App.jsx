import { ToastContainer } from "react-toastify"
import Tailwindcssconcept from "./concepts/tailwindCSSconcept/Tailwindcssconcept"
import Task01 from "./Tasks/Task01"
import RouterLayout from "./concepts/reactRouting/RouterLayout"
import PropsDrilling from "./concepts/propsDrilling/PropsDrilling"
import ContextAPiConcept from "./concepts/contextAPI/ContextAPiConcept"
import HOC from "./concepts/HigherOrderComponent/HOC"
import JsxRules from "./concepts/jsxRules/JsxRules"
import ConditionalRendering from "./concepts/conditionalRendering/ConditionalRendering"
import DefaultPropsConcept from "./concepts/props/defaultProps/DefaultPropsConcept"
import ReactOptimization from "./concepts/optimization/ReactOptimization"
import HooksHome from "./concepts/hooks/HooksHome"
// import ConditionalRendering from "./concepts/conditionalRendering/ConditionalRendering"
// import Formhandling from "./concepts/formhandling/Formhandling"
// import ProjectHome from "./concepts/projects/Project"
// import HooksHome from "./concepts/hooks/HooksHome"
// import AxiosConcept from "./concepts/axiosconcept/AxiosConcept"

const App=()=>{
    return(
        <div className="App">
            {/* <ProjectHome/> */}
            {/* <Formhandling/> */}
            <ToastContainer /> 
            {/* <HooksHome/> */}
            {/* <AxiosConcept/> */}
            {/* <Tailwindcssconcept/> */}
            {/* <Task01/> */}
            {/* <RouterLayout/> */}
            {/* <PropsDrilling/> */}
            {/* <ContextAPiConcept/> */}
            {/* <HOC/> */}
            {/* <JsxRules/> */}
            {/* <ConditionalRendering/> */}
            {/* <DefaultPropsConcept/> */}
            <ReactOptimization/>
            
        </div>
    )
}
export default App