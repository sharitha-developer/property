import { validationResult } from "express-validator";
import { isValidPassword, checkEmail, createJSONToken } from "../util/auth.js";


export const getLogin = (req, res, next) => {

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
        const { email, password } = req.body;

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

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token: authToken
        })

    } catch (err) {
        next(err);
    }
}