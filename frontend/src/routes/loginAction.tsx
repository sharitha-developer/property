import { redirect, type ActionFunctionArgs } from "react-router-dom";
import type { loginAction } from "../types/loginActions";

export default async function loginAction({ request }: ActionFunctionArgs) {
    const form = await request.formData();

    const email = form.get('email') as string;
    const password = form.get('password') as string;
    const rememberme = form.get('rememberMe') === 'on';


    const errors: loginAction = {};

    if (!email || email.trim().length === 0) {
        errors.email = "Email field is required";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email";
    }

    if (!password || password.trim().length === 0) {
        errors.password = "Password field is required";
    }

    if (Object.keys(errors).length > 0) {
        return {
            errors,
            values: { email } as loginAction
        };
    }

    const loginDetails = {
        email,
        password,
        rememberme
    }

    let response: Response;

    try {

        response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            credentials: "include",
            body: JSON.stringify(loginDetails)
        })

        if (response.status === 401 || response.status === 422) {
            const data = await response.json().catch(() => null);

            return {
                errors: {
                    general: data?.message || "Invalid Email or Password",
                },
                values: { email }
            }
        }

        // Other server-side error
        if (!response.ok) {
            return {
                errors: {
                    general: "Could not authenticate user",
                },
                values: { email },
            };
        }
        return redirect('/');

    } catch (err) {
        //Network error /server down
        return {
            errors: {
                general: " Cannot reach server. Please try again later",
                error: err
            },
            values: { email }
        }
    }


    // const resData = await response.json();
    //   const token = resData.token;

    // if (token) {
    //     localStorage.setItem('token', token);
    //     const expiration = new Date();
    //     expiration.setHours(expiration.getHours() + 1);
    //     localStorage.setItem('expiration', expiration.toISOString());
    // }


}