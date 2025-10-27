import mongoose from "mongoose";


const userSchima = new mongoose.Schema({
    restaurantName:{
        type: String,
        required: true
    },

    email:{
        type: String,
        required:true
    },

    password:{
        type:String,
        required:true
    },

    phone:{
        type:String
    },
    
}, {timestamps: true})

export default mongoose.models.User || mongoose.model("User", userSchima)