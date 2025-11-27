
import { compare } from "bcrypt";
import { User } from "../models/user.js";
import tokenPakage from "jsonwebtoken";
const { sign, verify } = tokenPakage;

// to get a key - node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
const KEY = process.env.JWT_SECRET;

export function isValidPassword(PW, storedPW) {
    return compare(PW, storedPW);
}

export function checkEmail(email) {
    return User.findOne({ email })
}

export function createJSONToken(email) {
    return sign({ email }, KEY, { expiresIn: '1h' })
}