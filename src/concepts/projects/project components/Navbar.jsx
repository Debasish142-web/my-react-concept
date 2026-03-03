import { FaFile } from "react-icons/fa6"

const Navbar = () => {
  return (
         <nav>
            <h1 className="myname">Debasish Parida</h1>
            <div className="Links">
                <a href="#home" className="nav-link">Home</a>
                <a href="#about" className="nav-link">About</a>
                <a href="#project" className="nav-link">Projects</a>
                <a href="#get" className="nav-link">Contact</a>
                
            </div>

            <a href="" download className="download-btn">Download Cv <FaFile/></a>

        </nav>
  ) 
}
export default Navbar