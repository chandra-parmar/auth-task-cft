const express = require('express')
const router = express()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../model/User')



router.post('/register',async(req,res)=>{
    try{
        const {name, email , password} =req.body

        //validation 
        if(!name || !email || !password)
        {
            throw new Error("all fields required")
        }

        //hashing password
        const hashedPassword = await  bcrypt.hash(password,10)

        const newUser = new User({
            name,
            email,
            password:hashedPassword
        })
        
        await newUser.save()

        return res.status(200).json({
            success:true,
            data:newUser
        })
        

    }catch(err)
    {
        throw new Error(err)
    }
})

//login api
router.post('/login',async(req,res)=>{
    try{
       const {email ,password} = req.body

       //check email exist or not 
       const isUser = await User.findOne({email})

       if(!isUser)
       {
         return res.status(401).json({
            message:"Email not register"
         })
       }

       //compare password
       const isValidPassword = await bcrypt.compare(password,isUser.password)

       if(isValidPassword)
       {
           //payload 
           const payload ={
            email:isUser.email,
            id:isUser._id
           }

           //generate token 
           let  token = jwt.sign(payload,"secretkey",{
            expiresIn:"1min"
           })


           const options ={
            httpOnly:true,
            maxAge:1*24*60*60*1000
           }
           //sending token back inside cookie
           return res.cookie('token',token,options).status(200).json({
            success:true,
            message:"user logged in successfully",
            
           })
       }
    }catch(err)
    {
       throw new Error(err)
    }
})



module.exports = router