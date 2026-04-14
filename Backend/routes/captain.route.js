const express= require('express');
const captainRoute=express.Router();
const{body}=require('express-validator');
const{captainRegister,captainLogin,getCaptainProfile,logoutCaptain}=require('../controllers/captain.controller');
const { authCaptain } = require('../middlewares/auth.middleware');

captainRoute.post('/register',[
    body('email').isEmail().withMessage("Invalid Email"),
    body('fullname.firstname').isLength({min:3}).withMessage("Firstname must be atleast 3 character"),
    body('fullname.lastname').isLength({min:3}).withMessage("Lastname must be atleast 3 character"),
    body('password').isLength({min:5}).withMessage("Password must be 5 character long"),
    body('vehicle.color').isLength({min:3}).withMessage("Color should be atleast 3 char long"),
    body('vehicle.plate').isLength({min:3}).withMessage("plate should be atleast 3 char long"),
    body('vehicle.capacity').isInt({min:1}).withMessage("Capacity should be at least 1"),
    body('vehicle.vehicleType').isIn(['car','motorcycle','auto']).withMessage("Invalid Vehicle Type"),
],captainRegister);

captainRoute.post('/login',[
     body('email').isEmail().withMessage("Invalid Email"),
      body('password').isLength({min:5}).withMessage("Password must be 5 character long")
],captainLogin);

captainRoute.get('/profile',authCaptain,getCaptainProfile);

captainRoute.get('/logout',authCaptain,logoutCaptain);


module.exports=captainRoute;