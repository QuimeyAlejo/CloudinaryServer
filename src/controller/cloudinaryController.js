import cloudinary from "../services/cloudinaryService.js";

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "TheFrogGames",
    });

    return res.json({
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error uploading image");
  }
};

export const deleteImage = async (req, res) => {
  try {
    const { public_id } = req.body;

    const result = await cloudinary.uploader.destroy(public_id);

    return res.send(result);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error deleting image");
  }
};
