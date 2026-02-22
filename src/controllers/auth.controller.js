const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const bcrypt = require('bcryptjs')

async function userRegister(req, res){
    const { fullname:{firstname, lastname}, email, password} = req.body

    const isUserExist = await userModel.findOne({email})

    if(isUserExist){
        return res.status(400).json({
            message:"username already exist!"
        })
    }
    
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        fullname:{firstname, lastname},
        email,
        password:hashPassword
    })

    const token =  jwt.sign({id:user._id}, process.env.JWT_SECRET)

    res.cookie('token', token) 

    res.status(201).json({
        message:"user register successfully!",
        user:{
            email:user.email,
            _id:user._id,
            fullname:user.fullname,
        }
    })

}

async function userLogin(req, res){
    const {email, password} = req.body;

    const isUserExist = await userModel.findOne({email});

    if(!isUserExist){
        return res.status(400).json({
            message:"Invalid User!"
        })
    }

    const isPassword = await bcrypt.compare(password, isUserExist.password)

    if(!isPassword){
        return res.status(400).json({
            messsage:"invalid password!"
        })
    }

    const token = await jwt.sign({id:isUserExist._id}, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message:"user login successfully!",
        isUserExist:{
            email:isUserExist.email,
            _id:isUserExist._id,
            fullname:isUserExist.fullname            
        }
    })
}

module.exports = {userRegister, userLogin}