import { Router, Request, Response } from 'express';
import { authService } from '../services/auth';
import { storage } from '../storage';
import { authenticateApiKey } from '../middleware/auth';
import bcrypt from 'bcrypt';
import { z } from 'zod';

const router = Router();

const createUserSchema = z.object({
  username: z.string().min(3).max(50),
  password: z.string().min(8),
});

const generateApiKeySchema = z.object({
  name: z.string().min(1).max(100),
  permissions: z.record(z.boolean()).optional(),
  expiresInDays: z.number().min(1).max(365).optional(),
});

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, password } = createUserSchema.parse(req.body);

    const existingUser = await storage.getUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Username already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await storage.createUser({
      username,
      password: hashedPassword,
    });

    const apiKey = await authService.generateApiKey(user.id, 'Default API Key');

    res.status(201).json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
      },
      apiKey: {
        key: apiKey.apiKey,
        id: apiKey.apiKeyRecord.id,
        name: apiKey.apiKeyRecord.name,
        message: 'Store this key securely. It will not be shown again.',
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Validation Error',
        details: error.errors,
      });
    }

    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Registration failed',
    });
  }
});

router.post('/keys/generate', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const { name, permissions, expiresInDays } = generateApiKeySchema.parse(req.body);

    const apiKey = await authService.generateApiKey(
      req.user!.id,
      name,
      permissions,
      expiresInDays
    );

    res.json({
      success: true,
      apiKey: {
        key: apiKey.apiKey,
        id: apiKey.apiKeyRecord.id,
        name: apiKey.apiKeyRecord.name,
        permissions: apiKey.apiKeyRecord.permissions,
        expiresAt: apiKey.apiKeyRecord.expiresAt,
        message: 'Store this key securely. It will not be shown again.',
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Validation Error',
        details: error.errors,
      });
    }

    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Key generation failed',
    });
  }
});

router.get('/keys', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const apiKeys = await storage.getUserApiKeys(req.user!.id);

    res.json({
      success: true,
      apiKeys: apiKeys.map(key => ({
        id: key.id,
        name: key.name,
        keyPrefix: key.keyPrefix,
        permissions: key.permissions,
        isActive: key.isActive,
        lastUsedAt: key.lastUsedAt,
        expiresAt: key.expiresAt,
        createdAt: key.createdAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve API keys',
    });
  }
});

router.delete('/keys/:keyId', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const { keyId } = req.params;

    const success = await authService.revokeApiKey(req.user!.id, keyId);

    if (!success) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'API key not found or unauthorized',
      });
    }

    res.json({
      success: true,
      message: 'API key revoked successfully',
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to revoke API key',
    });
  }
});

router.post('/keys/:keyId/rotate', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const { keyId } = req.params;
    const { name } = req.body;

    const newKey = await authService.rotateApiKey(req.user!.id, keyId, name);

    if (!newKey) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'API key not found or unauthorized',
      });
    }

    res.json({
      success: true,
      message: 'API key rotated successfully',
      apiKey: {
        key: newKey.apiKey,
        id: newKey.apiKeyRecord.id,
        name: newKey.apiKeyRecord.name,
        message: 'Store this new key securely. The old key has been deactivated.',
      },
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to rotate API key',
    });
  }
});

export default router;
