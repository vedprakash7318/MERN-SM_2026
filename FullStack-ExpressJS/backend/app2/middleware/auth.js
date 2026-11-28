const jwt = require('jsonwebtoken')
const auth = async(req,res,next)=>{
    const token = req.headers.authorization

    if(!token){
        res.status(401).json({message:'No token provided'})
    }
    try{
        const verify = jwt.verify(token,process.env.JWT_KEY)
        req.user=verify

        next()
    }
    catch(err){
        res.status(500).json("JWT Token Error",err)
    }
}
module.exports = auth