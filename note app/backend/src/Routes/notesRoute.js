import express from "express";
import { getNotes, getnote, createNote, UpdateNote, deleteNote } from "../controller/noteController.js";

const router = express.Router()

router.get('/', getNotes);
router.get('/:id', getnote)
router.post('/', createNote);
router.put('/:id', UpdateNote);
router.delete('/:id', deleteNote);



export default router;