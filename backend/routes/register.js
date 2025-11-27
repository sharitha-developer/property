import express from 'express';
import { check, body } from 'express-validator';

import { getSignup, postSignup } from '../controllers/register.js';

import { User } from '../models/user.js';

const router = express.Router();
router.get('/register', getSignup);

router.post('/register', [
    body('name')
        .isLength({ min: 2 })
        .trim()
        .isAlphanumeric(),

    body('email')
        .isEmail()
        .trim()
        .custom((value, { req }) => {

            return User.findOne({ email: value }).then(userEmail => {
                if (userEmail) {
                    return Promise.reject(' Email Already exsist, Please enter a different Email')
                }
                return true;
            })
        }),

    body('password')
        .trim()
        .isLength({ min: 3 }),

    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("passwords have to match!")
            }
            return true;
        })
        .trim(),

    postSignup
]

);

export const registerRouter = router;