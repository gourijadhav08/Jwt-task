const express = require("express")
const model = require("../model/user.model");
const usermodel = require("../model/user.model");
const authRouter = express.Router()
const jwt = require("jsonwebtoken")

authRouter.post("/register",async(req,res)=>{
    const{email,name,password} = req.body

   const isUserAlreadyExit = await usermodel.findOne({email})
 

    if  (isUserAlreadyExit){
        return res.status(400).json({
            message:"this email already exit plzz use another email!"
        })
    }

   
    const user = await usermodel.create({
        email,password,name
    })

    const token = jwt.sign(
        {
            id:user._id,
            email:user.email
    },
          process.env.JWT_SECRET
)

      res.cookie("jwt_token",token)

    res.status(201).json({
        message:"user registerd",
        user,
        token
    })
})


module.exports = authRouter