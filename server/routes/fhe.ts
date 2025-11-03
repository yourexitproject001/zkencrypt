import { Router, Request, Response } from 'express';
import * as fheService from '../services/fhe';

const router = Router();

/**
 * API key validation middleware
 * In production, implement proper API key management with database
 */
function validateApiKey(req: Request, res: Response, next: Function) {
  const apiKey = req.headers['x-api-key'];
  
  // For demo purposes, accept any API key
  // In production: validate against database, check rate limits, etc.
  if (!apiKey) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'API key required. Please provide X-API-Key header.'
    });
  }

  next();
}

/**
 * POST /api/fhe/encrypt
 * Encrypt data using FHE
 */
router.post('/encrypt', validateApiKey, async (req: Request, res: Response) => {
  try {
    const { data, encryptionType = 'euint32' } = req.body;

    if (!data) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Missing required field: data'
      });
    }

    if (!fheService.isValidEncryptionType(encryptionType)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: `Invalid encryption type. Supported types: euint8, euint16, euint32, euint64, ebool`
      });
    }

    const result = await fheService.encrypt(String(data), encryptionType);

    res.json({
      success: true,
      result,
      note: 'Data encrypted using AES-256-GCM. For production FHE, integrate TFHE-rs or Microsoft SEAL.'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Encryption failed'
    });
  }
});

/**
 * POST /api/fhe/decrypt
 * Decrypt FHE-encrypted data
 */
router.post('/decrypt', validateApiKey, async (req: Request, res: Response) => {
  try {
    const { ciphertext, iv, authTag, keyId } = req.body;

    if (!ciphertext || !iv || !authTag || !keyId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Missing required fields: ciphertext, iv, authTag, keyId'
      });
    }

    const result = await fheService.decrypt(ciphertext, iv, authTag, keyId);

    if (!result.success) {
      return res.status(400).json({
        error: 'Decryption Failed',
        message: 'Invalid ciphertext or authentication tag'
      });
    }

    res.json({
      success: true,
      plaintext: result.plaintext
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Decryption failed'
    });
  }
});

/**
 * POST /api/fhe/compute
 * Perform homomorphic computation on encrypted data
 */
router.post('/compute', validateApiKey, async (req: Request, res: Response) => {
  try {
    const { operand1, operand2, operation } = req.body;

    if (!operand1 || !operand2 || !operation) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Missing required fields: operand1, operand2, operation'
      });
    }

    if (!fheService.isValidOperation(operation)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: `Invalid operation. Supported: add, sub, mul, div, eq, lt, gt, lte, gte, and, or, xor`
      });
    }

    // Validate operand structure
    if (!operand1.ciphertext || !operand1.iv || !operand1.authTag || !operand1.keyId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid operand1 structure'
      });
    }

    if (!operand2.ciphertext || !operand2.iv || !operand2.authTag || !operand2.keyId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid operand2 structure'
      });
    }

    const result = await fheService.compute(
      operand1.ciphertext,
      operand2.ciphertext,
      operation,
      { iv: operand1.iv, authTag: operand1.authTag, keyId: operand1.keyId },
      { iv: operand2.iv, authTag: operand2.authTag, keyId: operand2.keyId }
    );

    res.json({
      success: true,
      result: JSON.parse(result.ciphertext),
      operation: result.operation,
      note: 'This is a mockup. Real FHE computes on encrypted data without decryption.'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Computation failed'
    });
  }
});

/**
 * GET /api/fhe/info
 * Get FHE service information
 */
router.get('/info', (req: Request, res: Response) => {
  res.json({
    service: 'ZKEncrypt FHE Service',
    version: '1.0.0',
    encryption: 'AES-256-GCM (Production mockup)',
    note: 'For production FHE, integrate TFHE-rs, Microsoft SEAL, or Sunscreen FHE',
    endpoints: {
      encrypt: 'POST /api/fhe/encrypt',
      decrypt: 'POST /api/fhe/decrypt',
      compute: 'POST /api/fhe/compute'
    },
    supportedTypes: ['euint8', 'euint16', 'euint32', 'euint64', 'ebool'],
    supportedOperations: ['add', 'sub', 'mul', 'div', 'eq', 'lt', 'gt', 'lte', 'gte', 'and', 'or', 'xor']
  });
});

export default router;
