require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectdb = require("./config/db.js");
const userRouter = require("./routes/users.routes.js");
const homeRouter = require("./routes/home.routes.js")
const cors = require("cors")

const app = express();
app.use(express.json());
app.use(cookieParser())
connectdb();

app.use(cors({
  origin: "http://localhost:5174",
  credentials: true
}));

app.use("/api/users",userRouter);
app.use("/api/home",homeRouter)


app.listen(3000, () => {
  console.log("server is running on port 3000");
});