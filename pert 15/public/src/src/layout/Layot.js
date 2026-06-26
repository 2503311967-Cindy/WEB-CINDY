import { Outlet, NavLink } from "react-router-dom";

function Layout() {

    return (

        <div className="container mt-4">

            <nav className="navbar navbar-expand-lg navbar-dark bg-primary rounded">

                <div className="container-fluid">

                    <NavLink className="navbar-brand" to="/">
                        Library
                    </NavLink>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav">

                        <span className="navbar-toggler-icon"></span>

                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="navbarNav">

                        <ul className="navbar-nav">

                            <li className="nav-item">

                                <NavLink
                                    to="/"
                                    className="nav-link">
                                    Home
                                </NavLink>

                            </li>

                            <li className="nav-item">

                                <NavLink
                                    to="/about"
                                    className="nav-link">
                                    About
                                </NavLink>

                            </li>

                        </ul>

                    </div>

                </div>

            </nav>

            <div className="mt-4">
                <Outlet />
            </div>

        </div>

    );

}

export default Layout;