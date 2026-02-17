import { Link, NavLink } from "react-router-dom"
import "./NavBar.css"

const NavBar = () => {
  return (
    <nav>
   {/* 
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link> 
   */}
    <NavLink to="/" >Home</NavLink>
    <NavLink to="/about">About</NavLink>

        
   
   
    </nav>
  )
}

export default NavBar