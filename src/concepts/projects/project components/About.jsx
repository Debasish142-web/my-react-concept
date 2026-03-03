import { FaFile } from "react-icons/fa6"

const About = () => {
  return (
   <div>
  <h1 className="aboutheading" id="about">About Me</h1>

  <section className="about_page">
    <div className="leftabout">
      <div className="intro">
        <h1>My Introduction</h1>

        <h4>
          I am well-versed in HTML, CSS, and JavaScript, along with modern <br />
          frameworks and libraries that allow me to build interactive features. <br />
          Additionally, I have experience working with content management <br />
          systems (CMS) like WordPress.
        </h4>

        <a
          href="src/assets/SATYAJEET_JENA_protfolio.pdf"
          download
          className="aboutseccvdownload"
        > Download CV <FaFile size={15}/> 
        </a>
      </div>
    </div>

    <div className="rightabout">
      <div className="front">
        <h1>Frontend</h1>
        
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        
      </div>

      <div className="backend">
        <h1>Backend</h1>
        
          <li>Python</li>
        
      </div>

      <div className="database">
        <h1>Database</h1>
       
          <li>SQL</li>
        
      </div>
    </div>
  </section>
</div>

        
  )
}
export default About