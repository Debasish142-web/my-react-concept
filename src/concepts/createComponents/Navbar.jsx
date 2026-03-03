import Button from "./Button"
import Logo from "./Logo"
import NavList from "./NavList"

const Navbar=()=>{
    return(
        <div className="nav">
            <Logo/>
            <NavList/>
            <Button/>
        </div>
    )
}
export default Navbar