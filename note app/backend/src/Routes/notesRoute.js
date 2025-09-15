import express from "express";
import { getNotes, getnote, createNote, UpdateNote, deleteNote } from "../controller/noteController.js";
import protect from '../middleware/auth.js';
const router = express.Router()

router.get('/', protect, getNotes);
router.get('/:id', protect, getnote)
router.post('/', protect, createNote);
router.put('/:id', protect, UpdateNote);
router.delete('/:id', protect, deleteNote);



export default router;