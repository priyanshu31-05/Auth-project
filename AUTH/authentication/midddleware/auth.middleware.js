const jwt = require("jsonwebtoken");
const UserModel = require("../models/users.modals");

const authMiddleware = async (req,res, next ) => {

    try {
      //1 get token
        let token = req.cookies.token

        if (!token)
      return res.status(401).json({
        message: "Token not found! Unauthorized",
      });

      //2 decode

      let decode = jwt.verify(token,process.env.JWT_SECRET_KEY)

      if (!decode)
      return res.status(401).json({
        message: "Invalid token",
      });

      //3response
      let user = await UserModel.findById(decode.id)

      req.user = user;
      next();
        
    } catch (error) {
        console.log("error of login controller", error);
    res.status(500).json({
      message:"Internal server error"
    });
    }

}

module.exports = {authMiddleware}