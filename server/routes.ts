import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import crypto from "crypto";

interface EncryptRequest {
  plaintext: string;
  batch_size?: number;
  seed?: string;
}

interface EncryptResponse {
  ciphertext: string;
  ciphertext_hash: string;
  execution_time_ms: number;
  batch_size: number;
  algorithm: string;
  timestamp: string;
  seed: string;
}

interface VerifyRequest {
  ciphertext: string;
  expected_hash: string;
}

function hkdfDeriveKey(seed: string, info: string, keyLength: number = 32): Buffer {
  const salt = crypto.createHash('sha256').update('zkencrypt-salt-v1').digest();
  const prk = crypto.createHmac('sha256', salt).update(seed).digest();
  
  const okm = crypto.createHmac('sha256', prk).update(info + String.fromCharCode(1)).digest();
  
  return okm.slice(0, keyLength);
}

function deterministicEncrypt(plaintext: string, seed: string, batchIndex: number = 0): { 
  ciphertext: string; 
  authTag: string;
  nonce: string;
} {
  const key = hkdfDeriveKey(seed, 'zkencrypt-encryption-key', 32);
  
  const nonceHmac = crypto.createHmac('sha256', key);
  nonceHmac.update(`${seed}-nonce-${batchIndex}`);
  const nonce = nonceHmac.digest().slice(0, 12);
  
  const cipher = crypto.createCipheriv('aes-256-gcm', key, nonce);
  
  const aad = Buffer.from(`zkencrypt-v1-batch-${batchIndex}`);
  cipher.setAAD(aad);
  
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return {
    ciphertext: encrypted,
    authTag: authTag.toString('hex'),
    nonce: nonce.toString('hex')
  };
}

function batchEncrypt(plaintext: string, batchSize: number, seed: string): string[] {
  const batches: string[] = [];
  for (let i = 0; i < batchSize; i++) {
    const { ciphertext, authTag, nonce } = deterministicEncrypt(plaintext, seed, i);
    const combined = `${ciphertext}:${authTag}:${nonce}`;
    batches.push(combined);
  }
  return batches;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/v1/encrypt", (req, res) => {
    try {
      const startTime = Date.now();
      const { plaintext, batch_size = 1, seed = crypto.randomBytes(16).toString('hex') }: EncryptRequest = req.body;

      if (!plaintext) {
        return res.status(400).json({ error: "plaintext is required" });
      }

      if (batch_size < 1 || batch_size > 256) {
        return res.status(400).json({ error: "batch_size must be between 1 and 256" });
      }

      const batches = batchEncrypt(plaintext, batch_size, seed);
      
      const combinedCiphertext = batches.join('|');
      const ciphertextHash = crypto.createHash('sha256').update(combinedCiphertext).digest('hex');
      
      const executionTime = Date.now() - startTime;

      const response: EncryptResponse = {
        ciphertext: combinedCiphertext,
        ciphertext_hash: ciphertextHash,
        execution_time_ms: executionTime,
        batch_size: batch_size,
        algorithm: "aes-256-gcm-hkdf-batched",
        timestamp: new Date().toISOString(),
        seed: seed
      };

      res.json(response);
    } catch (error) {
      console.error("Encryption error:", error);
      res.status(500).json({ error: "Encryption failed" });
    }
  });

  app.post("/api/v1/verify", (req, res) => {
    try {
      const { ciphertext, expected_hash }: VerifyRequest = req.body;

      if (!ciphertext || !expected_hash) {
        return res.status(400).json({ error: "ciphertext and expected_hash are required" });
      }

      const actualHash = crypto.createHash('sha256').update(ciphertext).digest('hex');
      const isValid = actualHash === expected_hash;

      res.json({
        valid: isValid,
        actual_hash: actualHash,
        expected_hash: expected_hash,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Verification error:", error);
      res.status(500).json({ error: "Verification failed" });
    }
  });

  app.get("/api/v1/test-vectors", (req, res) => {
    const testVectors = [
      {
        id: 1,
        plaintext: "Hello, ZKEncrypt!",
        seed: "test-seed-001",
        batch_size: 1,
        expected_hash: crypto.createHash('sha256')
          .update(batchEncrypt("Hello, ZKEncrypt!", 1, "test-seed-001").join('|'))
          .digest('hex')
      },
      {
        id: 2,
        plaintext: "42",
        seed: "test-seed-002",
        batch_size: 256,
        expected_hash: crypto.createHash('sha256')
          .update(batchEncrypt("42", 256, "test-seed-002").join('|'))
          .digest('hex')
      },
      {
        id: 3,
        plaintext: "Production FHE on Solana",
        seed: "test-seed-003",
        batch_size: 128,
        expected_hash: crypto.createHash('sha256')
          .update(batchEncrypt("Production FHE on Solana", 128, "test-seed-003").join('|'))
          .digest('hex')
      }
    ];

    res.json({
      test_vectors: testVectors,
      note: "Use these deterministic test vectors to verify the encryption endpoint. Same input + seed will always produce the same output hash.",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/v1/health", (req, res) => {
    res.json({
      status: "operational",
      service: "ZKEncrypt AI Encryption API",
      version: "1.0.0",
      timestamp: new Date().toISOString()
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
