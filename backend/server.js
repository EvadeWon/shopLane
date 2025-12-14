import express from 'express'
import dotenv from 'dotenv';
import connectDb from './config/db.js';
dotenv.config();
const app=express();

const port=process.env.PORT;

connectDb();
app.get("/",(req,res)=>{
    res.send("backend is running")
})
app.listen(port,()=>{
    console.log(`server is running on port : ${port}`);
})