const Users = require('../model/userModel')
const transporter = require('../Config/mail')
const os = require('os');
const jwt = require('jsonwebtoken')

const createUser = async (req, res) => {
    try {
        const user = await Users.create(req.body)
        await transporter.sendMail({
            from: process.env.Email,
            to: req.body.email,
            subject: "Welcome to our platform",
            text: `Hello ${req.body.name},\n\nThank you for registering with us! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out.\n\nBest regards,\nThe Team`,
        })
        res.json({ message: "User Register Successfully", user, success: true })
    } catch (error) {
        res.json({ message: "error in creating user", error, success: false })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email && !password) {
            return res.status(400).json({ message: "All fields are required", success: false })
        }
        const user = await Users.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found", success: false })
        }
        if (user.password == password) {
            const token = jwt.sign(
                { id: user._id },
                process.env.JWT_KEY,
                { expiresIn: "1d" },
            )
            // await transporter.sendMail({
            //     from:process.env.Email,
            //     to:email,
            //     subject:"You have logined Successfully",
            //     text:`Dear ${user.name},\n\n\nYou have login successfully on your ${os.platform()} device`
            // })
            return res.status(200).json({ message: "Login Successfully", user, success: true, token })
        }

    } catch (error) {
        return res.status(500).json({ message: "Server Error", error, success: false })
    }
}


const getSingleUser = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id)
        console.log(user);
        res.status(200).json({ message: "User found", user })

    } catch (error) {
        res.status(500).json({ message: "Server error", error })
    }
}


const updateUser = async(req,res)=>{
    try {
        const id = req.user.id
        if(!id){
            res.status(404).json({message:"User Not Found",success:false})
        }
        const updatedUser = await Users.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        )
        if(!updatedUser){
            res.status(400).json({message:"Error during update the user",success:false})
        }
        res.status(200).json({message:"user updated successfully",success:true,updatedUser})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server Error",success:false,error})
        
    }
}

module.exports = { createUser, loginUser, getSingleUser,updateUser }