import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    firstname:String,
    lastname:String,
    email:{
        type:String,
        unique: true
    },
    password:String

})

const UserModel = mongoose.models.User || mongoose.model("User",userSchema)

export default UserModel;