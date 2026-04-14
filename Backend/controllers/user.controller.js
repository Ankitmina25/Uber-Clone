const userModel=require('../models/user.model');
const userService=require('../services/user.service');
const{validationResult}=require('express-validator');
const bcrypt=require('bcrypt');
const blackListTokenModel=require('../models/blacklist.model');

async function userRegister(req,res){
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {fullname,email,password}=req.body;

    const isUserAlready=await userModel.findOne({email});
    if(isUserAlready){
        return res.status(400).json({message:"User is Already Exist"});
    }
        const hashPass=await bcrypt.hash(password,10);
        const user= await userService.createUser({
            firstname:fullname.firstname,
            lastname:fullname.lastname,
            email,
            password:hashPass
        })
            const token=user.generateAuthToken();

            return res.status(201).json({
                    token,
                    user
            })




}

async function userLogin(req,res){

    const errors= validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    const{email,password}=req.body;

    const user= await userModel.findOne({email}).select('+password');
    if(!user){
        return res.status(401).json({
            message:"Email OR Password is incorrect"
        })
    }
    const isMatch=await user.comparePassword(password);
    if(!isMatch){
        return res.status(401).json({
            message:"Invalid Email or Password"
        });
    }
    const token= user.generateAuthToken();
    res.cookie('token',token,{
        httpOnly:true,
    })
    res.status(200).json({token,user});

}

async function getUserProfile(req,res){
    return res.status(200).json({user: req.user});
}

async function userLogout(req,res){
   
    const token= req.cookies.token || req.headers.authorization.split(' ')[1];
    await blackListTokenModel.create({token});
     res.clearCookie('token');
    res.status(200).json({message:"Logged Out"});
}



module.exports={
    userRegister,
    userLogin,
    getUserProfile,
    userLogout
}