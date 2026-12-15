const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const {requireAuth ,authorize} = require('../middleWare/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'dark-kite' ;
const JWT_EXPIRE = Math.floor(Date.now() / 1000) + (10 * 60);

router.get('/',requireAuth,authorize('admin'),async (req,res)=>{
    const user = await User.find({});
    console.log(user)
    return res.json(user);
});


router.post('/register' , async (req,res)=>{
try{
    const {username, password} = req.body;
    console.log(req.body)
    const existing = await User.findOne({username});
  
    if(existing){
        return res.status(409).json({message:'User Exists'});
    }
    const newUser = await User.create({username , password});
  

    const token = jwt.sign(
        {userId: newUser._id},
        JWT_SECRET,
        {expiresIn: JWT_EXPIRE}
    );

    return res.status(201).json({
        message: 'Registered Successfully',
        token,

        user:{id :newUser._id , user: newUser.username}
    });

} catch(err){
    console.log(err);
    return res.status(500).json({message:'server error'});
}
});

router.post('/login',async(req,res)=>{
    try{    
        const {username, password } = req.body;
        const foundUser = await User.findOne({username});
        if(!foundUser){
            return res.status(401).json({message:'User not found!'});

        }
        const isMatch = await bcrypt.compare(password,foundUser.password);

        if(!isMatch){
            return res.status(401).json({message:'invalid credentials'});
        }
        //sign jwt
        const token = jwt.sign(
            {userId :foundUser._id},
            JWT_SECRET,
            {expiresIn: JWT_EXPIRE}
        );

        return res.json({
            message:'Logged in successfully',
            token,
            user:{id:foundUser._id, username :foundUser.username}
        });


    } catch(err){
        console.log(err);
        return res.status(500).json({message:'server Error'})

    }
});
module.exports= router;