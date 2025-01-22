import express, { Router } from "express";
import cors from "cors";
import foodRouter from "./routers/food.router.js"

const app=express();

app.use(
    cors({
        credentials:true,
    origin:['http://localhost:3000'],
}))

app.use('/api/foods',foodRouter)
app.use('/user',Router)

const PORT=5000;

app.listen(PORT,()=>{
    console.log('running on '+PORT+'port')
})