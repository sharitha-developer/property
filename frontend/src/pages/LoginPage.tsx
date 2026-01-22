import LoginForm from "../components/LoginForm";
import { Navigate, useRouteLoaderData } from "react-router-dom";

export default function LoginPage() {
    const data = useRouteLoaderData('root');
    const userLog = data?.user
    if (userLog) {
        return <Navigate to="/" replace />
    }
    return (
        <LoginForm />
    );
}