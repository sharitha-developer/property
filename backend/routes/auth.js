import express from 'express';
import { check, body } from 'express-validator'

import { authController } from '../controllers/auth';

const router = express.Router();



// router.post('/register', [
//     check('email')
//     .isEmail()
//     .withMessage('Please Enter a valid Email')
//     .custom((value, ))
// ]);