import type { ActionFunctionArgs } from "react-router-dom";
import { redirect } from "react-router-dom";
import type { RegisterErrors } from '../types/registerAction';



export default async function registerAction({ request }: ActionFunctionArgs) {
    const errors: RegisterErrors = {};
    const form = await request.formData();

    const name = form.get("name") as string;
    const email = form.get("email") as string;
    const password = form.get("password") as string;
    const confirmPassword = form.get("confirmPassword") as string;

    if (!name || name.trim().length === 0) {
        errors.name = "Name field is required";
    } else if (name.length < 3) {
        errors.name = "Name should be minimum of 3 characters"
    }

    if (!email || email.trim().length === 0) {
        errors.email = "Email field is required";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email";
    }

    if (!password || password.trim().length === 0) {
        errors.password = "Password field is required";
    } else if (password.length < 3) {
        errors.password = "password should be minimum of 3 characters"
    }

    if (!confirmPassword || confirmPassword.trim().length === 0) {
        errors.confirmPassword = "Confirm Password field is required";
    } else if (confirmPassword !== password) {
        errors.confirmPassword = "Passwords needs to be match"
    }


    if (Object.keys(errors).length > 0) {
        return {
            errors: errors,
            values: { name, email } as RegisterErrors
        }
    }

    const userData = { name, email, password, confirmPassword }

    const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(userData),
    });

    if (response.status === 422) {
        const data = await response.json();

        return {
            errorsNode: data.errors[0].msg
        }
    }

    if (!response.ok) {
        return { error: "Registration failed" }
    }

    return redirect('/login');

}