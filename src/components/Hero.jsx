import { useNavigate } from "react-router-dom"
import Feature_card from "./Feature_card"

function Hero() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="heading1">
        WELCOME TO <span className="do-it">DO'IT':)</span>
      </h1>
      <h3 className="tagline">"Your Journey, One Day At A Time."</h3>
      <Feature_card />
      
      <div 
        className="startbtn" 
        onClick={() => {
          setTimeout(() => {
            navigate("/login", { replace: true });
          }, 1200);
        }}
      >
        GET STARTED
      </div>
    </div>
  )
}

export default Hero
