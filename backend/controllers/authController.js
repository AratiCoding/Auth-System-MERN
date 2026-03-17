const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { generateAccessToken, generateRefreshToken} = require("../utils/generateTokens");
const {sendEmail} = require("../utils/sendEmail");


// Register

exports.register = async (req,res)=>{
const {name,email,password} = req.body;
const hashed = await bcrypt.hash(password,10);
const user = await User.create({
    name,
    email,
    password : hashed
});
res.json({message:"User.registered"});
};

// Login

exports.login = async (req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({msg:"Invalid Credentials"});
    }

    const match = await bcrypt.compare(password,user.password);
    if(!match){
      return res.status(400).json({msg:"Invalid Creadentials"});
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshTokens.push(refreshToken);
    await user.save();

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        sameSite:"strict"
    });
    res.json({
  accessToken,
  user: {
    id: user._id,
    name: user.name,
    email: user.email
  }
});
}

// Refresh Token

exports.refresh = async(req,res)=>{
    const token = req.cookies.refreshToken;
    if(!token){
        return res.status(401);
    }

    const user = await User.findOne({refreshTokens:token});
    if(!user){
        return res.status(403);
    }

    const accessToken = generatedAccessToken(user);
    res.json({accessToken});
}

// Logout

exports.logout = async (req,res)=>{
    const token = req.cookies.refreshToken;
    await User.updateOne(
        {refreshToken :token},
        {$pull: {refreshToken:token}}
    );

    res.clearCookie("refreshToken");
    res.json({msg:"Logged out"});
}


// Forget Password
exports.forgetPassword = async (req,res)=>{
    const user = await User.findOne({email:req.body.email});    
    if(!user){
        return res.status(404).json({msg:"User not found"});
    }
    const refreshToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = resetToken;
    user.setPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    const link = `http://localhost:5173/reset/${refreshToken}`;

    await SendEmail(user.email, " Reset Password",link);
    res.json({msg:"Reset link sent"})
};


// Reset password
exports.resetPassword = async (req,res)=>{
    const user = await User.findOne({
        resetPasswordToken : req.params.token,
        resetPasswordExpire : {$gt : Date.now()}
    });

    if(!user){
        return res.status(400).json({msg :"Invalid token"});
    }

    user.password = await bcrypt.hash(req.body.password,10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.json({msg:"Password reset successfull"});
};
