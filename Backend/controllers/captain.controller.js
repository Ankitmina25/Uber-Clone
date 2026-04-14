const captainModel=require('../models/captain.model');
const{validationResult}=require('express-validator');
const blackListTokenModel=require('../models/blacklist.model');
const bcrypt=require('bcrypt');
async function captainRegister(req,res){
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const{fullname,email,password,vehicle}=req.body;

    const isCaptainAlready= await captainModel.findOne({email});
    if(isCaptainAlready){
        return res.status(400).json({message:"Captain Already Exist"});
    }

    const hashPassword=await bcrypt.hash(password,10);
    const captain=await captainModel.create({
        fullname:{
            firstname:fullname.firstname,
            lastname:fullname.lastname
        },
        email,
        password:hashPassword,
        vehicle:{
            color:vehicle.color,
            plate:vehicle.plate,
            capacity:vehicle.capacity,
            vehicleType:vehicle.vehicleType
        }
    })
    const token=captain.generateToken();
    res.status(200).json({token,captain});

}
async function captainLogin(req,res){
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array});
    }
    const {email,password}=req.body;
    const captain= await captainModel.findOne({email}).select('+password');
    if(!captain){
        return res.status(401).json({message:"Unauthorized"});
    }
    const isMatch= await captain.comparePassword(password);
        if(!isMatch){
            return res.status(401).json({message:"Unauthorized"});
        }
        const token= captain.generateToken();
        res.cookie('token',token,{
            httpOnly:true
        })
        res.status(200).json({token,captain});
}
async function getCaptainProfile(req,res) {
    return res.status(200).json({captain: req.captain});
}
async function logoutCaptain(req,res){
    const token= req.cookies.token || req.headers.authorization.split(' ')[1];
    await blackListTokenModel.create({token});
     res.clearCookie('token');
    res.status(200).json({message:"Logged Out"});
}
module.exports={
    captainRegister,
    captainLogin,
    getCaptainProfile,
    logoutCaptain
}