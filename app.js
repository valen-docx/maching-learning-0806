import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { test } from "./backend/controllers/prediccion.controllers.js";

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log("Funciona la bd"))
.catch((error) => console.log("No funciona la bd"))

const app = express();
app.use(cors());
app.listen(4000, () => console.log("Funciona el servidor"))

test();
