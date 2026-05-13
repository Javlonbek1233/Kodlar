import express from "express";
import path from "path";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import fs from "fs";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Mock real-time threat simulation
  setInterval(() => {
    const threats = [
      { id: Date.now(), type: "DDoS", severity: "High", target: "Main Gateway", timestamp: new Date() },
      { id: Date.now() + 1, type: "SQL Injection", severity: "Medium", target: "User DB", timestamp: new Date() },
      { id: Date.now() + 2, type: "Phishing", severity: "Low", target: "Employee Email", timestamp: new Date() },
    ];
    const randomThreat = threats[Math.floor(Math.random() * threats.length)];
    io.emit("new-threat", randomThreat);
  }, 5000);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
