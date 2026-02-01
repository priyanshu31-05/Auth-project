const express = require("express");
const { userRegisterController, userLoginControllers, userLoggoutControllers, userProfileController , } = require("../controllers/users.controllers");
const profileMiddleware = require("../midddleware/profile.middleware");

const router = express.Router();

router.post("/register", userRegisterController) 
router.post("/login", userLoginControllers)
router.post("/loggout", userLoggoutControllers)
router.get("/profile", profileMiddleware,userProfileController );

module.exports = router;