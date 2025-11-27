import classes from "./LoginForm.module.css";

import type { userActionData } from "../types/loginActions";

import { Form, useActionData, useNavigation, Link } from "react-router-dom";


export default function LoginForm() {
    const data = useActionData() as userActionData | undefined;
    const navigation = useNavigation();
    const isLogin = navigation.state === 'submitting';

    return (
        <section className="vh-100">
            <div className={`container-fluid ${classes.hCustom}`}>
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col-md-9 col-lg-6 col-xl-5">
                        <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                            className="img-fluid" alt="Sample image" />
                    </div>
                    <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                        <Form method="POST">

                            <div className="d-flex flex-row align-items-center justify-content-center justify-content-lg-start">
                                <p className="lead fw-normal mb-0 me-3">Sign in with</p>
                                <a href="https://www.facebook.com/" target="_blank" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-floating mx-1">
                                    <i className="fab fa-facebook-f"></i>
                                </a>

                                <a href="https://x.com/" target="_blank" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-floating mx-1">
                                    <i className="fab fa-twitter"></i>
                                </a>

                                <a href="https://linkedin.com/" target="_blank" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-floating mx-1">
                                    <i className="fab fa-linkedin-in"></i>
                                </a>
                            </div>

                            <div className={`d-flex align-items-center my-4 ${classes.divider}`}>
                                <p className="text-center fw-bold mx-3 mb-0">Or</p>
                            </div>
                            {data?.errors?.general && (
                                <p>{data.errors.general}</p>
                            )}

                            <div data-mdb-input-init className="form-outline mb-4">
                                <input type="email" id="form3Example3" className="form-control form-control-lg"
                                    placeholder="Enter a valid email address" name="email" defaultValue={data?.values?.email} />
                                <label className="form-label" htmlFor="form3Example3">Email address</label>
                                {
                                    data?.errors?.email && (
                                        <p style={{ color: 'red' }}>{data.errors.email}</p>
                                    )
                                }
                            </div>


                            <div data-mdb-input-init className="form-outline mb-3">
                                <input type="password" id="form3Example4" className="form-control form-control-lg"
                                    placeholder="Enter password" name="password" />
                                <label className="form-label" htmlFor="form3Example4">Password</label>
                                {
                                    data?.errors?.password && (
                                        <p style={{ color: 'red' }}>{data.errors.password}</p>
                                    )
                                }
                            </div>

                            <div className="d-flex justify-content-between align-items-center">

                                <div className="form-check mb-0">
                                    <input className="form-check-input me-2" type="checkbox" value="" id="form2Example3" />
                                    <label className="form-check-label" htmlFor="form2Example3">
                                        Remember me
                                    </label>
                                </div>
                                <a href="#!" className="text-body">Forgot password?</a>
                            </div>

                            <div className="text-center text-lg-start mt-4 pt-2">
                                <button
                                    disabled={isLogin}
                                    data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg"
                                    style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}>
                                    {
                                        isLogin ? '...' : 'Login'
                                    }
                                </button>

                                <p className="small fw-bold mt-2 pt-1 mb-0">Don't have an account? <Link to='/register'
                                    className="link-danger">Register</Link></p>
                            </div>

                        </Form>
                    </div>
                </div>
            </div>
            <div
                className="d-flex flex-column flex-md-row text-center text-md-start justify-content-between py-4 px-4 px-xl-5 bg-primary">

                <div className="text-white mb-3 mb-md-0">
                    Copyright © 2025. All rights reserved.
                </div>

                <div>
                    <a href="#!" className="text-white me-4">
                        <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#!" className="text-white me-4">
                        <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#!" className="text-white me-4">
                        <i className="fab fa-google"></i>
                    </a>
                    <a href="#!" className="text-white">
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                </div>

            </div>
        </section>
    );
}