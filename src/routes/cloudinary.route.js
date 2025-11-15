import { Router } from "express";
import upload from "../middlewares/multer.js";
import { deleteImage, uploadImage } from "../controller/cloudinaryController.js";

const router = Router();

router.post("/cloudinary/uploadImage", upload.single("image"), uploadImage);
router.delete("/cloudinary", deleteImage);

export default router;
