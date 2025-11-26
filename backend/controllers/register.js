import { User } from '../models/user.js';
import bcrypt from 'bcrypt';

import { validationResult } from 'express-validator';

export const getSignup = (req, res, next) => {

    res.json({
        message: "all good"
    })

}
export const postSignup = (req, res, next) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({
            message: "validation failed",
            errors: errors,
            oldInput: req.body
        });
    }
    bcrypt
        .hash(password, 12)
        .then(hashedPassword => {
            const user = new User({
                name,
                password: hashedPassword,
                email,
            });
            return user.save();
        })
        .then(result => {
            return res.status(201).json({ message: 'User created' });
        })
        .catch(err => {
            const error = new Error(err);
            error.httpStatusCode = 522;
            return next(error);
        });

}




