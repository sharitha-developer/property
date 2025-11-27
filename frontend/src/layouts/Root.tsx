import { Outlet, useLoaderData, useSubmit } from "react-router-dom";
import Header from "./Header";
import { useEffect } from "react";
import { getTokenDuration } from "../util/auth";

export default function Root() {
    const token = useLoaderData();
    const submit = useSubmit();
    useEffect(() => {
        if (!token) {
            return;
        }
        if (token === 'EXPIRED') {
            submit(null, { action: '/logout', method: 'POST' });
            return
        }
        const duration = getTokenDuration();

        setTimeout(() => {
            submit(null, { action: '/logout', method: 'POST' })
        }, duration)

    }, [token, submit]);
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
        </>
    );
}