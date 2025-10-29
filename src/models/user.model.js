import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        uniqu: true
    },
    password: {
        type: String,
        required: true
    }
}, {timeseries: true});

const User = mongoose.model("users", userSchema);
export default User;