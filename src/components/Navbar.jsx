import { Link } from "react-router-dom";
import "../App.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <div className="navbar">
      <div>
        <img src={logo} alt="logo" />
      </div>
      <div>
        <ul>
          
          <li>
            <Link to="/login" className="login_btn">LogIn / SignUp</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
