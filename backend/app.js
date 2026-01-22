import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { registerRouter } from './routes/register.js';
import { loginRouter } from './routes/auth.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

const MONGODB_URI = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PW}@node-training-mongoose.bvrcyfc.mongodb.net/${process.env.MONGO_DB}`;

app.use(bodyParser.json());
app.use(cookieParser());

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true,
    })
)

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    next();
})



app.use(registerRouter);
app.use(loginRouter);


mongoose.connect(MONGODB_URI)
    .then(result => {
        app.listen(3000);
    })
    .catch(err => {
        console.log(err);
    })