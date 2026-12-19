
import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "agent", "user"],
        default: "user"
    },
    isActive:{
        type:Boolean,
        default:true
    }

}, {
    timestamps: true
});

const User = mongoose.model("Users", UserSchema);

export default User;
