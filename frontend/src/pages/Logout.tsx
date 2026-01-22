import { redirect } from "react-router-dom";

export async function logoutAction() {
    await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include", // send cookie so server knows what to clear
    });

    return redirect("/login");
}