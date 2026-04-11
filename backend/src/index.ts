import express from "express";
import dotenv from "dotenv";
import { createProxyMiddleware } from "http-proxy-middleware";
import authRouter from "./routes/authRouter";

dotenv.config();

const app = express();

if (process.env.IS_DEV) {
    app.use("/", createProxyMiddleware({ target: "http://localhost:5173", changeOrigin: true }));
} else {
    // Findout where the files for the frontend will be
    // Need to figure out Docker deployment first
}

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})