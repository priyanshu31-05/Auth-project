const express = require("express");
const { authMiddleware } = require("../midddleware/auth.middleware");

const router = express.Router();

router.post("/",authMiddleware, (req, res) => {
    res.send("this is the home ")
})

module.exports = router;