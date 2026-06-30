import { Link } from "react-router-dom"
import "../styles/Navbar.css"

export const NavBar = () =>{
    return(
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <img src="/moviehub_favicon.svg" alt="Movie Hub Icon" style={{ width: "28px", height: "28px" }} />
                    Movie Hub
                </Link>
            </div>
            <div className="nav-links">
                <Link to = "/" className="nav-link">Home</Link>
                 <Link to = "/favorites" className="nav-link">Favorites</Link>

            </div>

        </nav>

    )

}