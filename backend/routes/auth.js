import express from 'express';
import { check, body } from 'express-validator';
import { getLogin, postLogin, getSession } from '../controllers/login.js';
import { postLogout } from '../controllers/logout.js';
import { requireAuth } from '../middleware/is-Auth.js';

const router = express.Router();

router.get('/login', getLogin);

router.post('/login', [
    body('email')
        .isEmail()
        .trim(),

    body('password')
        .trim()

], postLogin);

router.post('/logout', postLogout);

router.get('/me', requireAuth, getSession);

export const loginRouter = router;

