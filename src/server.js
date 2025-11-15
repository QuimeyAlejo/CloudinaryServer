import express from "express";
import cloudinaryRoute from "./routes/cloudinary.route.js"

const PORT = 3001;

const app = express()
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
  });


app.use("/api", cloudinaryRoute)

app.listen(PORT, () => console.log(`Cloudinary Service listening on port http://localhost:${PORT}`));
