const userModel=require('../models/user.model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const blackListModel=require('../models/blacklist.model');
const captainModel = require('../models/captain.model');

async function authUser(req,res,next){
    const token = req.cookies.token || req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    const isBlackListToken=await blackListModel.findOne({token:token});
    if(isBlackListToken){
        return res.status(401).json({message:"Unauthorized"});
    }

    try{
        const decode= jwt.verify(token,process.env.JWT_KEY);
        const user= await userModel.findById(decode._id);
        req.user=user;
        return next();
    }catch(err){
        return res.status(401).json({message:"Unauthorized"});
    }

}

async function authCaptain(req,res,next){
    const token = req.cookies.token || req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    const isBlackListToken=await blackListModel.findOne({token:token});
    if(isBlackListToken){
        return res.status(401).json({message:"Unauthorized"});
    }
    try{
        const decode= jwt.verify(token,process.env.JWT_KEY);
        const captain= await captainModel.findById(decode._id);
        req.captain=captain;
        return next();
    }catch(err){
        return res.status(401).json({message:"Unauthorized"});
    }


}


module.exports={
    authUser,
    authCaptain
}