import { validationResult } from "express-validator";
import { isValidPassword, checkEmail, createJSONToken } from "../util/auth.js";
import jwt from "jsonwebtoken";


export const getLogin = (req, res, next) => {

}


export const getSession = (req, res, next) => {

    return res.json({
        userId: req.user.userId,
        email: req.user.email,
    });


}


export const postLogin = async (req, res, next) => {

    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(422).json(
                {
                    message: "Authentication failed!",
                    errors: errors.array()
                });
        }
        const { email, password, rememberme } = req.body;

        const user = await checkEmail(email);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const isMatch = await isValidPassword(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const authToken = createJSONToken(email);

        // console.log(authToken);
        let maxAge = 60 * 60 * 1000;
        if (rememberme) {
            maxAge = 30 * 60 * 60 * 1000 // 30 days
        }

        res.cookie("jwt", authToken, {
            httpOnly: true,
            secure: false,      // ⚠️ set to true in production with HTTPS
            sameSite: "lax",
            maxAge: maxAge, // 1h in ms
        });

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            // token: authToken
        })

    } catch (err) {
        next(err);
    }
}