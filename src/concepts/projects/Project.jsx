import About from "./project components/About"
import Contact from "./project components/Contact"
import Footer from "./project components/Footer"
import Home from "./project components/Home"
import Navbar from "./project components/Navbar"
import Project from "./project components/Project"

const ProjectHome=()=>{
    return(
        <div className="main">
            <Navbar/>
            <Home/>
            <About/>
            <Project/>
            <Contact/>
            <Footer/>
        </div>
    )
}
export default ProjectHome