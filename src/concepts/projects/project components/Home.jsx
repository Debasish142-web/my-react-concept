import { FaDribbble, FaFile, FaInstagram } from "react-icons/fa6";
import { CiLinkedin, CiTwitter } from "react-icons/ci";
import { Typewriter } from "react-simple-typewriter";
const Home = () => {
  return (
    <section className="home_page" id="home">
            <div  className="leftdiv">
                <div className="Debasish"> Debasish Parida</div>
                <h1 className="iam">I'm </h1>
                <h1 className="frontend">  
                   <span>
                     <Typewriter
                            words={["React Developer", "Frontend Developer", "UI & UX developer","Java Developer"]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={100}
                            deleteSpeed={50}
                            delaySpeed={1000}
                        /> 
                   </span>
                </h1>
                <h4 className="experience">Experienced frontend developer with a passion for creating visually stunning <br/>
                and user-friendly websites. </h4>
                 <button className="hierme">Hier Me</button>
                <a href="src/assets/SATYAJEET_JENA_protfolio.pdf" download>
                <button className="cvbutton">Download_cv <FaFile size={25} id="cvicon"/></button>
                </a>
                <div className="homepage_icon">
                <span id="insta"><FaInstagram size={30}/></span>
                <span id="linkedin"><CiLinkedin size={30}/></span>
                <span id="dribble"><FaDribbble size={30}/></span>
                <span id="twitter"><CiTwitter size={30}/></span>

                </div>
                
            </div>

            <div  className="rightdiv">
                <div className="ball">
                  
                </div>
            </div>
        </section>
  )
}
export default Home