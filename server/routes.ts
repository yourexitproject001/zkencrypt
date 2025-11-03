import type { Express } from "express";
import { createServer, type Server } from "http";
import fheRouter from "./routes/fhe";
import authRouter from "./routes/auth";
import paymentsRouter from "./routes/payments";
import oracleRouter from "./routes/oracle";
import swapsRouter from "./routes/swaps";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use("/api/auth", authRouter);
  app.use("/api/fhe", fheRouter);
  app.use("/api/payments", paymentsRouter);
  app.use("/api/oracle", oracleRouter);
  app.use("/api/swaps", swapsRouter);

  const httpServer = createServer(app);

  return httpServer;
}
