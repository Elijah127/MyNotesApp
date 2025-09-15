import Note from "../model/note.js";

export const getNotes = async (req, res) => {
    try {
        console.log(req.user._id);
        console.log("Testing");
        // const getAllNotes = await Note.find();
        const getAllNotes = await Note.find({user : req.user._id});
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
        const { title, content } = req.body;
        console.log("Starting creating");
        const note = await Note.create({
            title,
            content,
            user : req.user._id
        });
        console.log("Ended creating");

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
        const {title,content} = req.body;

        const updatenote = await Note.findByIdAndUpdate(id, {title,content}, { new: true });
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
        const getAllNotes = await Note.find({user : req.user._id});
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