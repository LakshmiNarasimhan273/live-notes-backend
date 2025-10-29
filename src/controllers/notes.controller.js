// NOTES CRUD API
import Notes from "../models/notes.model.js";
import response from "../../shared/messages.js";
import codes from "../../shared/statusCodes.js";


/**
 * @routes - /api/notes/my-notes
 * @access - protected route
 * @description - GET ALL NOTES FOR SPECIFIC AUTHENTICATED USER
 */

export async function getmyNotes(req, res) {
    try {
        const notes = await Notes.find({ user: req.userId }).sort({ createdAt: -1 });

        if (!notes || notes.length === 0) {
            return res.status(codes.SUCCESS).json({ message: response.NOTESEMPTY });
        }
        res.status(codes.SUCCESS).json({ count: notes.length, notes: notes });
    } catch (err) {
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
        console.log(err.message);
    }
};

/**
 * @routes - /api/notes/my-notes/:id
 * @access - protected route
 * @description - GET A SPECIFIC NOTE
 */


export async function getspecificNote(req, res) {
    try {
        const note = await Notes.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!note) {
            return res.status(codes.NOTFOUND).json({ message: response.NOTFOUND });
        }
        res.status(codes.SUCCESS).json(note);
    } catch (err) {
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
        console.log(err.message);
    }
}

/**
 * @routes - /api/notes/add-note
 * @access - protected route
 * @description - Create note api
 */

export async function addNote(req, res) {
    const { title, description, label, status, author } = req.body;

    try {
        if (!title || !description) {
            return res.status(codes.BADREQUEST).json({ message: response.REQUIREDFIELDS });
        }
        const newNote = Notes({ title, description, label, status, author: req.user._id });
        await newNote.save();
        res.status(codes.CREATED).json({ message: response.NOTECREATED });
    } catch (err) {
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
        console.log(err.message);
    }
}

/**
 * @routes - /api/notes/:id
 * @access - protected route
 * @description - Update api
 */

export async function updateNote(req, res) {

    try {
        const note = await Notes.findOne({ _id: req.params.id, author: req.user._id });

        if (!note) {
            return res.status(codes.NOTFOUND).json({ message: response.NOTFOUND });
        }

        note.title = req.body.title || note.title;
        note.description = req.body.description || note.description;
        note.label = req.body.label || note.label;
        note.status = req.body.status || note.status;

        const updatedNote = await note.save();
        res.status(codes.SUCCESS).json({ message: response.NOTEUPDATED, updatedNote });

    } catch (err) {
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
        console.log(err.message);
    }
}

/**
 * @routes - /api/notes/:id
 * @access - protected route
 * @description - Delete note api
 */

export async function deleteNote(req, res) {

    try {
        const note = await Notes.findByIdAndDelete({ _id: req.params.id, author: req.user._id });

        if (!note) {
            return res.status(codes.NOTFOUND).json({ message: response.NOTFOUND });
        }
        res.status(codes.SUCCESS).json({ message: response.NOTEDELETED });
    } catch (err) {
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
        console.log(err.message);
    }
}
