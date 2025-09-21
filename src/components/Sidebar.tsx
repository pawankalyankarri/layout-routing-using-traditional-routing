import { NavLink } from "react-router-dom"

const Sidebar = () => {
    return(
        <div>
            <ul className="flex  sm:flex-col gap-10">
                <li><NavLink to='/profile'>Profile</NavLink></li>
                <li><NavLink to='/options'>options</NavLink></li>
            </ul>
        </div>
    )
}
export default Sidebar