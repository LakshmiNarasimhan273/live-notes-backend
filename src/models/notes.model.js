import mongoose, { mongo, Schema, Types } from "mongoose";

const notesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    label: {
        type: String,
    },
    status: {
        type: Boolean,
        required: true,
        default: false
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true
    }
}, {timeseries: true});

const Notes = mongoose.model("notes", notesSchema);
export default Notes;