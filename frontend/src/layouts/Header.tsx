import { Form, NavLink, useRouteLoaderData } from "react-router-dom";

export default function Header() {
    const token = useRouteLoaderData('root');

    return (
        <header id="header" className="header d-flex align-items-center fixed-top">
            <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

                <a href="index.html" className="logo d-flex align-items-center me-auto me-xl-0">

                    <img src="assets/img/logo.webp" alt="" />
                    <h1 className="sitename">TheProperty</h1>
                </a>

                <nav id="navmenu" className="navmenu">
                    <ul>
                        <li><NavLink to="/" className="active">Home</NavLink></li>
                        <li><NavLink to="about">About</NavLink></li>
                        {
                            token.user && (
                                <>
                                    <li><NavLink to="properties">Properties</NavLink></li>
                                    <li><a href="services.html">Services</a></li>
                                    <li><a href="agents.html">Agents</a></li>
                                    <li><a href="blog.html">Blog</a></li>
                                </>
                            )

                        }

                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                    <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
                </nav>

                {!token.user && (
                    <NavLink className="btn-getstarted" to="/login">LogIn</NavLink>
                )}
                {token.user && (
                    <Form action="/logout" method="post">
                        <button className="btn-getstarted">Logout</button>
                    </Form>
                )}

            </div>
        </header>

    );
}
