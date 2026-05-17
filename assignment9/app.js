import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";
import noteRoutes from "./routes/note.routes.js";

const app = express();

dotenv.config();

app.use(express.json());

mongoose.connect(process.env.DB_URL)
.then(()=> console.log("DB Connected"))
.catch((err)=> console.log(err));

app.use("/users", userRoutes);
app.use("/notes", noteRoutes);

app.listen(process.env.PORT, ()=>{
    console.log("Server Running");
});
