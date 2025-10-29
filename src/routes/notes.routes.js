import express from "express";
const router = express.Router();
import { protect } from "../middleware/authMiddleware.js";

import { addNote, deleteNote, getmyNotes, getspecificNote, updateNote } from "../controllers/notes.controller.js";

router.get("/my-notes", protect, getmyNotes);
router.get("/my-notes/:id", protect, getspecificNote);
router.post("/add-note", protect, addNote);
router.put("/:id", protect, updateNote);
router.delete("/:id", protect, deleteNote);

export default router;