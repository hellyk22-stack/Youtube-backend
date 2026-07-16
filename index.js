import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";

// Routes
import userroutes from "./server/routes/auth.js";
import videoroutes from "./server/routes/video.js";
import likeroutes from "./server/routes/like.js";
import watchlaterroutes from "./server/routes/watchlater.js";
import historyrroutes from "./server/routes/history.js";
import commentroutes from "./server/routes/comment.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:3000'
}));
app.use(express.json({ limit: "30mb", extended: true }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));
app.use("/uploads", express.static(path.join("uploads")));

app.get("/", (req, res) => {
  res.send("Youtube backend is working");
});

app.use("/user", userroutes);
app.use("/video", videoroutes);
app.use("/like", likeroutes);
app.use("/watch", watchlaterroutes);
app.use("/history", historyrroutes);
app.use("/comment", commentroutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected ✅'))
    .catch((err) => console.log('MongoDB Error ❌', err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});