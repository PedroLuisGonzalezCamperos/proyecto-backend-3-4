import express from "express";
import adoptionRouter from "./routes/adoption.router.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Proyecto Backend 3 funcionando 🚀"
    });
});

app.use("/api/adoptions", adoptionRouter);

export default app;