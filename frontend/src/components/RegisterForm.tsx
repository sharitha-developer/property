
import { Form, useActionData, useNavigation } from "react-router-dom";
import type { RegisterActionData } from '../types/registerAction';

function RegisterForm() {
    const data = useActionData() as RegisterActionData | undefined;
    const navigation = useNavigation();
    const isRegistering = navigation.state === 'submitting';
    const errors = data?.errors || {};
    const oldValues = data?.values || {};
    const nodeErrors = data?.errorsNode;

    return (
        <section className="vh-100" style={{ backgroundColor: "#eee" }}>
            <div className="container h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col-lg-12 col-xl-11">
                        <div className="card text-black" style={{ borderRadius: "25px" }} >
                            <div className="card-body p-md-5">
                                <div className="row justify-content-center">
                                    <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                                        <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>

                                        {data && errors && (
                                            <p style={{ color: 'red' }}>Form has some errors!!</p>
                                        )}
                                        {
                                            nodeErrors && errors && (
                                                <p style={{ color: 'red' }}>{nodeErrors}</p>

                                            )
                                        }

                                        <Form className="mx-1 mx-md-4" method="POST">

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-user fa-lg me-3 fa-fw"></i>
                                                <div data-mdb-input-init className="form-outline flex-fill mb-0">
                                                    <input type="text" id="form3Example1c" name="name" className="form-control" defaultValue={oldValues.name || ""} />
                                                    <label className="form-label" htmlFor="form3Example1c">Your Name</label>
                                                    {errors.name && (
                                                        <p style={{ color: 'red' }}>{errors.name}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>
                                                <div data-mdb-input-init className="form-outline flex-fill mb-0">
                                                    <input type="email" id="form3Example3c" name="email" className="form-control" defaultValue={oldValues.email || ""} />
                                                    <label className="form-label" htmlFor="form3Example3c">Your Email</label>
                                                    {errors.email && (
                                                        <p style={{ color: 'red' }}>{errors.email}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-lock fa-lg me-3 fa-fw"></i>
                                                <div data-mdb-input-init className="form-outline flex-fill mb-0">
                                                    <input type="password" id="form3Example4c" name="password" className="form-control" />
                                                    <label className="form-label" htmlFor="form3Example4c">Password</label>
                                                    {errors.password && (
                                                        <p style={{ color: 'red' }}>{errors.password}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-key fa-lg me-3 fa-fw"></i>
                                                <div data-mdb-input-init className="form-outline flex-fill mb-0">
                                                    <input type="password" id="form3Example4cd" name="confirmPassword" className="form-control" />
                                                    <label className="form-label" htmlFor="form3Example4cd">Repeat your password</label>
                                                    {errors.confirmPassword && (
                                                        <p style={{ color: 'red' }}>{errors.confirmPassword}</p>
                                                    )}
                                                </div>
                                            </div>


                                            <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                                                <button
                                                    disabled={isRegistering}
                                                    data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg">
                                                    {isRegistering ? ' Registering ' : 'Register'}

                                                </button>
                                            </div>

                                        </Form>

                                    </div>
                                    <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">

                                        <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp"
                                            className="img-fluid" alt="Sample image" />

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RegisterForm;


