import crypto from 'crypto';
import bcrypt from 'bcrypt';
import { nanoid } from 'nanoid';
import { storage } from '../storage';
import type { ApiKey } from '@shared/schema';

const BCRYPT_ROUNDS = 12;

export interface GenerateApiKeyResult {
  apiKey: string;
  keyPrefix: string;
  apiKeyRecord: ApiKey;
}

export class AuthService {
  async generateApiKey(
    userId: string,
    name: string,
    permissions: Record<string, boolean> = { fhe: true, oracle: true, payments: true, swaps: true },
    expiresInDays?: number
  ): Promise<GenerateApiKeyResult> {
    const rawKey = `zkenc_${nanoid(48)}`;
    const keyPrefix = `zkenc_${rawKey.substring(6, 18)}`;
    const keyHash = await bcrypt.hash(rawKey, BCRYPT_ROUNDS);

    const expiresAt = expiresInDays
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : undefined;

    const apiKeyRecord = await storage.createApiKey({
      userId,
      keyHash,
      keyPrefix,
      name,
      permissions,
      expiresAt,
      isActive: true,
    });

    return {
      apiKey: rawKey,
      keyPrefix,
      apiKeyRecord,
    };
  }

  async verifyApiKey(rawKey: string): Promise<ApiKey | null> {
    if (!rawKey.startsWith('zkenc_')) {
      return null;
    }

    const keyPrefix = `zkenc_${rawKey.substring(6, 18)}`;
    const apiKeyRecord = await storage.getApiKeyByPrefix(keyPrefix);

    if (!apiKeyRecord || !apiKeyRecord.isActive) {
      return null;
    }

    if (apiKeyRecord.expiresAt && new Date(apiKeyRecord.expiresAt) < new Date()) {
      await storage.deactivateApiKey(apiKeyRecord.id);
      return null;
    }

    const isValid = await bcrypt.compare(rawKey, apiKeyRecord.keyHash);
    if (!isValid) {
      return null;
    }

    await storage.updateApiKey(apiKeyRecord.id, {
      lastUsedAt: new Date(),
    });

    return apiKeyRecord;
  }

  async revokeApiKey(userId: string, apiKeyId: string): Promise<boolean> {
    const apiKey = await storage.getApiKey(apiKeyId);
    if (!apiKey || apiKey.userId !== userId) {
      return false;
    }

    await storage.deactivateApiKey(apiKeyId);
    return true;
  }

  async rotateApiKey(userId: string, oldKeyId: string, newName?: string): Promise<GenerateApiKeyResult | null> {
    const oldKey = await storage.getApiKey(oldKeyId);
    if (!oldKey || oldKey.userId !== userId) {
      return null;
    }

    const newKey = await this.generateApiKey(
      userId,
      newName || `${oldKey.name} (Rotated)`,
      oldKey.permissions as Record<string, boolean>,
    );

    await storage.deactivateApiKey(oldKeyId);

    return newKey;
  }

  generateHMAC(payload: string, secret: string): string {
    return crypto.createHmac('sha256', secret).update(payload).digest('hex');
  }

  verifyHMAC(payload: string, signature: string, secret: string): boolean {
    const expectedSignature = this.generateHMAC(payload, secret);
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
  }
}

export const authService = new AuthService();
