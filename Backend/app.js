require('dotenv').config();
const express=require('express');
const cookieParser=require('cookie-parser');
const app=express();
const cors=require('cors');
const userRoute=require('./routes/user.route');
const captainRoute=require('./routes/captain.route');
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use('/users',userRoute);
app.use('/captain',captainRoute);


module.exports=app;
