import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { registerRouter } from './routes/register.js';

const app = express();

const MONGODB_URI = `mongodb+srv://${process.MONGO_USER}:${process.MONGO_PW}@node-training-mongoose.bvrcyfc.mongodb.net/${process.MONGO_DB}`;

app.use(bodyParser.json());
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    next();
})



app.use(registerRouter);


mongoose.connect(MONGODB_URI)
    .then(result => {
        app.listen(3000);
    })
    .catch(err => {
        console.log(err);
    })