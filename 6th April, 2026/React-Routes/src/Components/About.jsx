import './About.css'
import myImage from './img.png'; 

function AboutUs() {
  return (
    <div className='main'>
      <div className="left">
        
        <h1>About Us</h1>
        <h3>Lorem ipsum adipi sicing tempora.</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur quis aliquid sed quia consequuntur adipisci saepe, aut nihil fuga, voluptates corporis? Magnam cumque deleniti dignissimos.</p>
      </div>
      <div className="right">
        <img src={myImage} alt="image" />
      </div>
    </div>
  )
}

export default AboutUs
