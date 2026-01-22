
export const postLogout = (req, res, next) => {
    res.clearCookie("jwt", {
        httpOnly: true,
        secure: false, // same as used when setting
        sameSite: "lax",
    });

    return res.status(200).json({ message: "Logged out" });

};