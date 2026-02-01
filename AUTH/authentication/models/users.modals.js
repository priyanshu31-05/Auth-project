const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
   name:{
    type:String,
    require:true
   } ,
   email:{
    type:String,
    require:true,
    unique:true
   } ,
   mobile:{
    type:String,
    unique: true,
    minlength: 10,
    maxlength: 10,
   } ,
   password:{
    type:String,
    require:true,
    minlength: 6,
   } ,
},
{
    timestamps: true,
  })

  const UserModel = mongoose.model("newUser", userSchema);
  module.exports = UserModel;
