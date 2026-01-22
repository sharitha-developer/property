// middleware/is-Auth.js
import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
    const token = req.cookies?.jwt; // optional chaining avoids "reading 'jwt' of undefined"   
    if (!token) {
        return res.status(401).json({ message: 'Not authenticated' });
        //return { isAuth: false, user: null };
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // e.g. { userId, email }
        next();
    } catch (err) {
        console.error('JWT verify failed:', err.message);
        return res.status(401).json({ message: 'Token invalid or expired' });
        // return { isAuth: false, user: null };
    }
};
