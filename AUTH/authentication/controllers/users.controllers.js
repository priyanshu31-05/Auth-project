const bcrypt = require("bcrypt");
const UserModel = require("../models/users.modals");
const jwt = require('jsonwebtoken');

const userRegisterController = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = await UserModel.create({
      name,
      email,
      mobile,
      password: hashedPass,
    });

    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Registration successful",
    });
  } catch (error) {
    console.log("REGISTER ERROR 👉", error.message);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


const userLoginControllers  = async (req,res) => {
  try {
    
    //1 getting data
    let {email, password} = req.body;
     
    if(!email || !password)
      return res.status(400).json({
        message:"email and password are required"
      });

    //2 find user
    let user = await UserModel.findOne({ email });
  
    if(!user)
      return res.status(404).json({
        message:"user not found"
      });
    
    //3 compare password
    let comparePass = await bcrypt.compare(password, user.password);

    if(!comparePass) 
      return res.status(401).json({
        message:"password not matched"
      });
   
    //4 jwt token 
    let token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    //5 cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    });

    // remove password before sending response
    
    const {password: _, ...userData} = user._doc

    //6 response
    return res.status(200).json({
      message: "user logged in",
      user: userData,
    });
    
  } catch (error) {
    console.log("error of login controller", error);
    res.status(500).json({
      message:"Internal server error"
    });
  }
};

const userLoggoutControllers = async (req,res) => {
try {
  //1 give id
  let {user_id} = req.body;

  if (!user_id)
      return res.status(404).json({
        message: "User not found",
      });

    //2 find id
  let user = await UserModel.findById(user_id)

   if (!user)
      return res.status(401).json({
        message: "User id not found ! Unauthorized",
      });

      
  //3 clear cookie
    res.clearCookie("token");
  
    //4 response
    return res.status(200).json({
      message: "User logged out",
      user: user,
    });
} catch (error) {
  console.log("error of login controller", error);
    res.status(500).json({
      message:"Internal server error"
    });
}
}

const userProfileController = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: {
        name: req.user.name,
        email: req.user.email,
        mobile: req.user.mobile,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user profile",
    });
  }
};


module.exports = {userRegisterController , userLoginControllers, userLoggoutControllers , userProfileController}