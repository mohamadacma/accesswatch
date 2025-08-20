import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

// Health check
app.get("/", (_req, res) => res.json({ status: "AccessWatch API up ✅" }));

// TODO: add routes: /auth/login, /users, /policies, /audit

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
