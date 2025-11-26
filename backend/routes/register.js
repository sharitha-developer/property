import express from 'express';
import { check, body } from 'express-validator'

import { getSignup, postSignup } from '../controllers/register.js';

const router = express.Router();
router.get('/register', getSignup);

router.post('/register', [
    body('name')
        .isLength({ min: 2 })
        .trim()
        .isAlphanumeric()
        .withMessage("Name must be atleast 2 characters long"),

    body('email')
        .isEmail()
        .trim()
        .withMessage('Please enter a valid email.')
        .normalizeEmail(),

    body('password')
        .trim()
        .isLength({ min: 3 })
        .isAlphanumeric()
        .withMessage('Please enter a password with only numbers and text and at least 5 characters.'),

    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("passwords have to match!")
            }
            return true;
        })
        .trim()
        .withMessage('Please enter a password with only numbers and text and at least 5 characters.')
],

    postSignup


);

export const registerRouter = router;