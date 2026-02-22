import { Link } from "react-router-dom";
function Navbar() {
    return (

        <>
            <nav className="navbar navbar-expand-md navbar-dark bg-dark">

                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link className="nav-link" to={"/home"}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/counter"}>Counter</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/eve"}>Eve</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/student"}>Student</Link>


                    </li>

                </ul>
            </nav>
        </>
    )
}
export default Navbar;