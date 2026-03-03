const Footer = () => {
  return (
     <footer class="last">
            <h1 class="fname">Satyajeet Jena</h1>
            <div class="footerbutton">
                <a href="#home">
                    <button class="butt">Home</button>
                </a>

                <a href="#about">
                    <button class="butt">About</button>
                </a>
                <a href="#project">
                <button class="butt">Projects</button>
                </a>
                <a href="#get"> 
                    <button class="butt">Contact</button>
                </a>
                
            </div>
            <div class="footericon">
                <span><i class="fa-brands fa-instagram" id="insta"></i></span>
                <span><i class="fa-brands fa-linkedin" id="linkedin"></i></span>
                <span><i class="fa-brands fa-square-dribbble" id="dribble"></i></span>
                <span><i class="fa-brands fa-twitter" id="twitter"></i></span>
            </div>
            <h4 class="copyright">
                Copyright © John Doe - All rights reserved
            </h4>
        </footer>
  )
}
export default Footer