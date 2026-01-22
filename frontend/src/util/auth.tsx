//import { redirect } from "react-router-dom";

export default async function authLoader() {
    let user = null;

    try {
        const response = await fetch("http://localhost:3000/me", {
            method: "GET",
            credentials: "include",
        });

        if (response.ok) {
            const data = await response.json();
            user = data || null; // whatever your backend returns
        }
        // if 401 or other non-ok, we just leave user = null
    } catch (err: unknown) {
        // backend down? just treat as no user
        user = null;
    }

    return { user };
}

// export async function ifLogged() {
//     const response = await fetch('httsp://localhost:3000/me', {
//         method: "GET",
//         credentials: "include", // send cookies
//     });

//     if (response.ok) {
//         return redirect("/");
//     }
//     return null;
// }


// export default function getAuthToken() {
//     const token = localStorage.getItem('token');
//     if (!token) {
//         return null;
//     }

//     const tokenDuration = getTokenDuration();

//     console.log(tokenDuration);

//     if (tokenDuration < 0) {
//         return 'EXPIRED';
//     }

//     return token;
// }

// export function getTokenDuration() {
//     const storedExpDate = localStorage.getItem('expiration') as string;
//     const expirationDate = new Date(storedExpDate) as Date;
//     const now = new Date() as Date;
//     const duration = expirationDate.getTime() - now.getTime();
//     return duration;
// }
// export function tokenLoader() {
//     return getAuthToken();
// }