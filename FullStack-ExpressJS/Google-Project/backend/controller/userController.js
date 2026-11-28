const Users = require('../model/userModel')
const {OAuth2Client} = require('google-auth-library')
const jwt = require('jsonwebtoken')
const client = new OAuth2Client(process.env.client_ID)

const registerUser = async(req,res)=>{
    try {
        const {name,email,password} = req.body
        const user = await Users.create({
            name,
            email,
            password
        })
        res.status(201).json({message:"user register successfully",user})
    } catch (error) {
        res.status(500).json({message:"Server Error",error})
    }
}

const googleLogin=async(req,res)=>{
    try {
        const {token} = req.body

        const t = await client.verifyIdToken({
            idToken:token,
            audience:process.env.client_ID
        })
        
        const payload = t.getPayload()
        const {name,sub,email,picture,email_verified} = payload
        if(!email_verified){
            return res.status(400).json({message:"Email not verified"})
        }
        let user = await Users.findOne({email})
        if(user){
            const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})
            res.status(200).json({message:"SignIn successful",user,token})
        }else{
            user = await Users.create({
                name,
                email,
                googleId:sub,
                image:picture
            })
            const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})
            res.status(201).json({message:"SignUp successful",user,token})
        }
        
    } catch (error) {
        console.log(error);
        
    }

}



module.exports = {registerUser,googleLogin}