import { NavLink } from "react-router-dom"
const Header = () => {
    return(
        <div className="">
           <ul className="flex justify-evenly">
            <li><NavLink to='/home'>Home</NavLink></li>
            <li><NavLink to='/aboutus'>About Us</NavLink></li>
            </ul> 
        </div>
    )
}
export default Header