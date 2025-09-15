import multer from "multer";

// Store file in memory (not in uploads folder)
const storage = multer.memoryStorage();

export const upload = multer({ storage });
