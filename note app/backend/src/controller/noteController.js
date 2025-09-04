import Note from "../model/note.js";

export const getNotes = async (req, res) => {
    try {
        const getAllNotes = await Note.find();
        if (!getAllNotes) {
            return res.status(400).json({ message: 'could not find Notes' });
        }
        res.status(200).json(getAllNotes);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'internal server error' });
    }

}

export const getnote = async (req, res) => {
    try {
        const id = req.params.id;
        const GetNote = await Note.findById(id);
        if (!GetNote) {
            res.status(404).json({ message: ' could not find note' });

        }
        res.status(200).json(GetNote);
    }
    catch (err) {
        res.status(500).json({ message: 'internal server error' });
        console.error(err)
    }

}

export const createNote = async (req, res) => {
    try {
        const note = await Note.create(req.body);
        if (!note) {
            return res.status(400).json({ message: 'could not create Note' });
        }
        res.status(200).json(note);
    }
    catch (err) {
        console.error(err);
        res.status(500).json('internal server error');
    }

}


export const UpdateNote = async (req, res) => {
    try {
        const id = req.params.id;
        const updatenote = await Note.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatenote) {
            return res.status(400).json({ message: 'could not update note' });
        }
        res.status(200).json(updatenote);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'internal server error' });
    }


}

export const deleteNote = async (req, res) => {

    try {
        const id = req.params.id;
        const deletenote = await Note.findByIdAndDelete(id);
        const getAllNotes = await Note.find();
        if (!deletenote) {
            return res.status(404).json({ message: 'could not find note' })
        }
        res.status(200).json(getAllNotes);
    }
    catch (err) {
        res.status(500).json({ message: 'internal server error' });
        console.error(err)

    }

}