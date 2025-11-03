import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth';
import { storage } from '../storage';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        username: string;
      };
      apiKey?: {
        id: string;
        userId: string;
        permissions: Record<string, boolean>;
      };
    }
  }
}

export async function authenticateApiKey(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Missing or invalid API key. Include "Authorization: Bearer YOUR_API_KEY" header.',
      });
      return;
    }

    const apiKey = authHeader.substring(7);
    const apiKeyRecord = await authService.verifyApiKey(apiKey);

    if (!apiKeyRecord) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid or expired API key',
      });
      return;
    }

    const user = await storage.getUser(apiKeyRecord.userId);
    if (!user) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'User not found',
      });
      return;
    }

    req.user = {
      id: user.id,
      username: user.username,
    };

    req.apiKey = {
      id: apiKeyRecord.id,
      userId: apiKeyRecord.userId,
      permissions: apiKeyRecord.permissions as Record<string, boolean>,
    };

    next();
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Authentication failed',
    });
  }
}

export function requirePermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.apiKey) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'API key required',
      });
      return;
    }

    if (!req.apiKey.permissions[permission]) {
      res.status(403).json({
        error: 'Forbidden',
        message: `This API key does not have "${permission}" permission`,
      });
      return;
    }

    next();
  };
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const userId = req.apiKey?.userId || req.ip || 'anonymous';
    const now = Date.now();

    let record = rateLimitStore.get(userId);

    if (!record || now > record.resetAt) {
      record = {
        count: 0,
        resetAt: now + windowMs,
      };
      rateLimitStore.set(userId, record);
    }

    record.count++;

    if (record.count > maxRequests) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      res.status(429).json({
        error: 'Too Many Requests',
        message: `Rate limit exceeded. Retry after ${retryAfter} seconds.`,
        retryAfter,
      });
      return;
    }

    res.setHeader('X-RateLimit-Limit', maxRequests.toString());
    res.setHeader('X-RateLimit-Remaining', (maxRequests - record.count).toString());
    res.setHeader('X-RateLimit-Reset', record.resetAt.toString());

    next();
  };
}
