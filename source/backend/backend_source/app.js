import express from "express";
import { errorHandler } from "./errors.js";
import authRoutes from "./routes/auth.js";
import clubRoutes from "./routes/club.js";
import postsRoutes from "./routes/posts.js";
import galleryRoutes from "./routes/gallery.js";
import sponsorsRoutes from "./routes/sponsors.js";
import applicationsRoutes from "./routes/applications.js";
import inquiriesRoutes from "./routes/inquiries.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/club", clubRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/sponsors", sponsorsRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/inquiries", inquiriesRoutes);

app.use(errorHandler);

export default app;
