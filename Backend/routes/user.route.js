const express=require('express');
const userRoute=express.Router();
const{body}=require('express-validator')
const {userRegister,userLogin,getUserProfile,userLogout}=require('../controllers/user.controller');
const {authUser}=require('../middlewares/auth.middleware');

userRoute.post('/register',[
    body('email').isEmail().withMessage("Invalid Email"),
    body('fullname.firstname').isLength({min:3}).withMessage("Firstname must be atleast 3 character"),
    body('fullname.lastname').isLength({min:3}).withMessage("Lastname must be atleast 3 character"),
    body('password').isLength({min:5}).withMessage("Password must be 5 character long")
],userRegister)
userRoute.post('/login',[
    body('email').isEmail().withMessage("Invalid Email"),
     body('password').isLength({min:5}).withMessage("Password must be 5 character long")
],userLogin);
userRoute.get('/profile',authUser,getUserProfile)
userRoute.get('/logout',userLogout);






 module.exports=userRoute;