
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import healthRoutes from "./routes/healthRoutes.js";
import repositoryRoutes from "./routes/repositoryRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("AI Codebase Visualizer Backend is Running!");
});

app.use("/api/health", healthRoutes);
app.use("/api/repositories", repositoryRoutes);

const server = app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

server.on("close", ()=>{
    console.log("Express server has closed!");
});
