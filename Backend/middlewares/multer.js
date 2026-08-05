import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage });

export const singleUpload = upload.single("file"); // Company Logo
export const profilePhotoUpload = upload.single("profilePhoto"); // Signup
export const resumeUpload = upload.single("resume"); // Resume