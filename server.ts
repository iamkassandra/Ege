
import express from "express";
import { createServer as createViteServer } from "vite";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Admin Secret - In production, this would be in .env
  const ADMIN_SECRET = process.env.VITE_ADMIN_SECRET || 'architech_nexus_2025';

  // API Routes
  app.post("/api/admin/login", (req, res) => {
    const { key } = req.body;
    if (key === ADMIN_SECRET) {
      // Secure cookie for iframe context
      res.cookie("admin_session", "authenticated", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });
      return res.json({ success: true });
    }
    res.status(401).json({ success: false, message: "Invalid access protocol" });
  });

  app.get("/api/admin/verify", (req, res) => {
    if (req.cookies.admin_session === "authenticated") {
      return res.json({ authenticated: true });
    }
    res.status(401).json({ authenticated: false });
  });

  app.post("/api/admin/logout", (req, res) => {
    res.clearCookie("admin_session", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
