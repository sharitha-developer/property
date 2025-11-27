import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import Header from "../layouts/Header";
import { Link } from "react-router-dom";
import './Error.module.css';


function ErrorPage() {
    const error = useRouteError();

    let message: string = 'Something went wrong!';

    if (isRouteErrorResponse(error)) {
        if (error.status === 500) {
            message = error.data?.message || "Internal error";
        }

        if (error.status === 404) {

            message = "Could not find resource or page.";
        }
    }

    // Case 2: a plain JS error (`throw new Error()`)
    else if (error instanceof Error) {
        message = error.message;
    }

    // Case 3: anything else (rare)
    else {
        message = "Unknown error occurred.";
    }

    return (
        <>
            <Header />
            <main>

                <div className="custom-bg text-dark">
                    <div className="d-flex align-items-center justify-content-center min-vh-100 px-2">
                        <div className="text-center">
                            <h1 className="display-1 fw-bold">404</h1>
                            <p className="fs-2 fw-medium mt-4">Oops! Page not found</p>
                            <p className="mt-4 mb-5">{message}</p>
                            <Link to="/" className="btn btn-light fw-semibold rounded-pill px-4 py-2 custom-btn">
                                Go Home
                            </Link>
                        </div>
                    </div>
                </div>


            </main>
        </>
    );
}

export default ErrorPage;