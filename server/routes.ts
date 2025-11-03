import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fheRouter from "./routes/fhe";

export async function registerRoutes(app: Express): Promise<Server> {
  // FHE Encryption endpoints
  app.use("/api/fhe", fheRouter);

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
