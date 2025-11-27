import express from 'express';
import { check, body } from 'express-validator';
import { getLogin, postLogin } from '../controllers/login.js';

const router = express.Router();

router.get('/login', getLogin);

router.post('/login', [
    body('email')
        .isEmail()
        .trim(),

    body('password')
        .trim()

], postLogin);


export const loginRouter = router;

