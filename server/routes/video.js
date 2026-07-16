import express from "express";
import { getallvideo, uploadvideo, getvideobyid, streamVideo } from "../controllers/video.js";
import upload from "../filehelper/filehelper.js";

const routes = express.Router();

routes.post("/upload", upload.single("file"), uploadvideo);
routes.get("/getall", getallvideo);
routes.get("/get/:id", getvideobyid);
routes.get("/stream/:id", streamVideo);
export default routes;