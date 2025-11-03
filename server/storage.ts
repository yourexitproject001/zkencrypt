import { drizzle } from 'drizzle-orm/neon-serverless';
import { neonConfig, Pool } from '@neondatabase/serverless';
import { eq, and, desc, sql } from 'drizzle-orm';
import * as schema from '@shared/schema';
import type {
  User, InsertUser,
  ApiKey, InsertApiKey,
  Wallet, InsertWallet,
  EncryptionKey, InsertEncryptionKey,
  Ciphertext, InsertCiphertext,
  OracleRequest, InsertOracleRequest,
  OracleJob, InsertOracleJob,
  PaymentChannel, InsertPaymentChannel,
  PaymentTransaction, InsertPaymentTransaction,
  SwapOrder, InsertSwapOrder,
  SwapEvent, InsertSwapEvent,
  AuditLog, InsertAuditLog,
} from '@shared/schema';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('ERROR: DATABASE_URL environment variable is not set.');
  console.error('Please ensure PostgreSQL database is provisioned.');
  throw new Error('DATABASE_URL environment variable is required for database connection. Run database provisioning first.');
}

const pool = new Pool({ connectionString: DATABASE_URL });
const db = drizzle(pool, { schema });

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  getApiKey(id: string): Promise<ApiKey | undefined>;
  getApiKeyByPrefix(keyPrefix: string): Promise<ApiKey | undefined>;
  getUserApiKeys(userId: string): Promise<ApiKey[]>;
  createApiKey(apiKey: InsertApiKey): Promise<ApiKey>;
  updateApiKey(id: string, updates: Partial<InsertApiKey>): Promise<ApiKey | undefined>;
  deactivateApiKey(id: string): Promise<void>;

  getWallet(id: string): Promise<Wallet | undefined>;
  getWalletByAddress(address: string, chain: string): Promise<Wallet | undefined>;
  getUserWallets(userId: string): Promise<Wallet[]>;
  createWallet(wallet: InsertWallet): Promise<Wallet>;
  updateWallet(id: string, updates: Partial<InsertWallet>): Promise<Wallet | undefined>;

  getEncryptionKey(id: string): Promise<EncryptionKey | undefined>;
  getEncryptionKeyByKeyId(keyId: string): Promise<EncryptionKey | undefined>;
  getUserEncryptionKeys(userId: string): Promise<EncryptionKey[]>;
  createEncryptionKey(key: InsertEncryptionKey): Promise<EncryptionKey>;
  updateEncryptionKey(id: string, updates: Partial<InsertEncryptionKey>): Promise<EncryptionKey | undefined>;
  
  getCiphertext(id: string): Promise<Ciphertext | undefined>;
  getUserCiphertexts(userId: string, limit?: number): Promise<Ciphertext[]>;
  createCiphertext(ciphertext: InsertCiphertext): Promise<Ciphertext>;

  getOracleRequest(id: string): Promise<OracleRequest | undefined>;
  getUserOracleRequests(userId: string, status?: string): Promise<OracleRequest[]>;
  createOracleRequest(request: InsertOracleRequest): Promise<OracleRequest>;
  updateOracleRequest(id: string, updates: Partial<InsertOracleRequest>): Promise<OracleRequest | undefined>;

  getOracleJob(id: string): Promise<OracleJob | undefined>;
  getRequestOracleJobs(requestId: string): Promise<OracleJob[]>;
  createOracleJob(job: InsertOracleJob): Promise<OracleJob>;
  updateOracleJob(id: string, updates: Partial<InsertOracleJob>): Promise<OracleJob | undefined>;

  getPaymentChannel(id: string): Promise<PaymentChannel | undefined>;
  getPaymentChannelByAddress(channelAddress: string): Promise<PaymentChannel | undefined>;
  getUserPaymentChannels(userId: string, status?: string): Promise<PaymentChannel[]>;
  createPaymentChannel(channel: InsertPaymentChannel): Promise<PaymentChannel>;
  updatePaymentChannel(id: string, updates: Partial<InsertPaymentChannel>): Promise<PaymentChannel | undefined>;

  getPaymentTransaction(id: string): Promise<PaymentTransaction | undefined>;
  getChannelTransactions(channelId: string): Promise<PaymentTransaction[]>;
  getUserPaymentTransactions(userId: string, limit?: number): Promise<PaymentTransaction[]>;
  createPaymentTransaction(transaction: InsertPaymentTransaction): Promise<PaymentTransaction>;
  updatePaymentTransaction(id: string, updates: Partial<InsertPaymentTransaction>): Promise<PaymentTransaction | undefined>;

  getSwapOrder(id: string): Promise<SwapOrder | undefined>;
  getUserSwapOrders(userId: string, status?: string): Promise<SwapOrder[]>;
  createSwapOrder(order: InsertSwapOrder): Promise<SwapOrder>;
  updateSwapOrder(id: string, updates: Partial<InsertSwapOrder>): Promise<SwapOrder | undefined>;

  getSwapEvent(id: string): Promise<SwapEvent | undefined>;
  getOrderSwapEvents(orderId: string): Promise<SwapEvent[]>;
  createSwapEvent(event: InsertSwapEvent): Promise<SwapEvent>;

  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
  getUserAuditLogs(userId: string, limit?: number): Promise<AuditLog[]>;
}

export class PostgresStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(schema.users).where(eq(schema.users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(schema.users).where(eq(schema.users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(schema.users).values(insertUser).returning();
    return result[0];
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const result = await db.update(schema.users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.users.id, id))
      .returning();
    return result[0];
  }

  async getApiKey(id: string): Promise<ApiKey | undefined> {
    const result = await db.select().from(schema.apiKeys).where(eq(schema.apiKeys.id, id)).limit(1);
    return result[0];
  }

  async getApiKeyByPrefix(keyPrefix: string): Promise<ApiKey | undefined> {
    const result = await db.select().from(schema.apiKeys)
      .where(and(eq(schema.apiKeys.keyPrefix, keyPrefix), eq(schema.apiKeys.isActive, true)))
      .limit(1);
    return result[0];
  }

  async getUserApiKeys(userId: string): Promise<ApiKey[]> {
    return await db.select().from(schema.apiKeys).where(eq(schema.apiKeys.userId, userId));
  }

  async createApiKey(insertApiKey: InsertApiKey): Promise<ApiKey> {
    const result = await db.insert(schema.apiKeys).values(insertApiKey).returning();
    return result[0];
  }

  async updateApiKey(id: string, updates: Partial<InsertApiKey>): Promise<ApiKey | undefined> {
    const result = await db.update(schema.apiKeys)
      .set(updates)
      .where(eq(schema.apiKeys.id, id))
      .returning();
    return result[0];
  }

  async deactivateApiKey(id: string): Promise<void> {
    await db.update(schema.apiKeys)
      .set({ isActive: false })
      .where(eq(schema.apiKeys.id, id));
  }

  async getWallet(id: string): Promise<Wallet | undefined> {
    const result = await db.select().from(schema.wallets).where(eq(schema.wallets.id, id)).limit(1);
    return result[0];
  }

  async getWalletByAddress(address: string, chain: string): Promise<Wallet | undefined> {
    const result = await db.select().from(schema.wallets)
      .where(and(eq(schema.wallets.address, address), eq(schema.wallets.chain, chain)))
      .limit(1);
    return result[0];
  }

  async getUserWallets(userId: string): Promise<Wallet[]> {
    return await db.select().from(schema.wallets).where(eq(schema.wallets.userId, userId));
  }

  async createWallet(insertWallet: InsertWallet): Promise<Wallet> {
    const result = await db.insert(schema.wallets).values(insertWallet).returning();
    return result[0];
  }

  async updateWallet(id: string, updates: Partial<InsertWallet>): Promise<Wallet | undefined> {
    const result = await db.update(schema.wallets)
      .set(updates)
      .where(eq(schema.wallets.id, id))
      .returning();
    return result[0];
  }

  async getEncryptionKey(id: string): Promise<EncryptionKey | undefined> {
    const result = await db.select().from(schema.encryptionKeys).where(eq(schema.encryptionKeys.id, id)).limit(1);
    return result[0];
  }

  async getEncryptionKeyByKeyId(keyId: string): Promise<EncryptionKey | undefined> {
    const result = await db.select().from(schema.encryptionKeys).where(eq(schema.encryptionKeys.keyId, keyId)).limit(1);
    return result[0];
  }

  async getUserEncryptionKeys(userId: string): Promise<EncryptionKey[]> {
    return await db.select().from(schema.encryptionKeys).where(eq(schema.encryptionKeys.userId, userId));
  }

  async createEncryptionKey(insertKey: InsertEncryptionKey): Promise<EncryptionKey> {
    const result = await db.insert(schema.encryptionKeys).values(insertKey).returning();
    return result[0];
  }

  async updateEncryptionKey(id: string, updates: Partial<InsertEncryptionKey>): Promise<EncryptionKey | undefined> {
    const result = await db.update(schema.encryptionKeys)
      .set(updates)
      .where(eq(schema.encryptionKeys.id, id))
      .returning();
    return result[0];
  }

  async getCiphertext(id: string): Promise<Ciphertext | undefined> {
    const result = await db.select().from(schema.ciphertexts).where(eq(schema.ciphertexts.id, id)).limit(1);
    return result[0];
  }

  async getUserCiphertexts(userId: string, limit = 100): Promise<Ciphertext[]> {
    return await db.select().from(schema.ciphertexts)
      .where(eq(schema.ciphertexts.userId, userId))
      .orderBy(desc(schema.ciphertexts.createdAt))
      .limit(limit);
  }

  async createCiphertext(insertCiphertext: InsertCiphertext): Promise<Ciphertext> {
    const result = await db.insert(schema.ciphertexts).values(insertCiphertext).returning();
    return result[0];
  }

  async getOracleRequest(id: string): Promise<OracleRequest | undefined> {
    const result = await db.select().from(schema.oracleRequests).where(eq(schema.oracleRequests.id, id)).limit(1);
    return result[0];
  }

  async getUserOracleRequests(userId: string, status?: string): Promise<OracleRequest[]> {
    if (status) {
      return await db.select().from(schema.oracleRequests)
        .where(and(eq(schema.oracleRequests.userId, userId), eq(schema.oracleRequests.status, status)))
        .orderBy(desc(schema.oracleRequests.createdAt));
    }
    return await db.select().from(schema.oracleRequests)
      .where(eq(schema.oracleRequests.userId, userId))
      .orderBy(desc(schema.oracleRequests.createdAt));
  }

  async createOracleRequest(insertRequest: InsertOracleRequest): Promise<OracleRequest> {
    const result = await db.insert(schema.oracleRequests).values(insertRequest).returning();
    return result[0];
  }

  async updateOracleRequest(id: string, updates: Partial<InsertOracleRequest>): Promise<OracleRequest | undefined> {
    const result = await db.update(schema.oracleRequests)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.oracleRequests.id, id))
      .returning();
    return result[0];
  }

  async getOracleJob(id: string): Promise<OracleJob | undefined> {
    const result = await db.select().from(schema.oracleJobs).where(eq(schema.oracleJobs.id, id)).limit(1);
    return result[0];
  }

  async getRequestOracleJobs(requestId: string): Promise<OracleJob[]> {
    return await db.select().from(schema.oracleJobs)
      .where(eq(schema.oracleJobs.requestId, requestId))
      .orderBy(desc(schema.oracleJobs.createdAt));
  }

  async createOracleJob(insertJob: InsertOracleJob): Promise<OracleJob> {
    const result = await db.insert(schema.oracleJobs).values(insertJob).returning();
    return result[0];
  }

  async updateOracleJob(id: string, updates: Partial<InsertOracleJob>): Promise<OracleJob | undefined> {
    const result = await db.update(schema.oracleJobs)
      .set(updates)
      .where(eq(schema.oracleJobs.id, id))
      .returning();
    return result[0];
  }

  async getPaymentChannel(id: string): Promise<PaymentChannel | undefined> {
    const result = await db.select().from(schema.paymentChannels).where(eq(schema.paymentChannels.id, id)).limit(1);
    return result[0];
  }

  async getPaymentChannelByAddress(channelAddress: string): Promise<PaymentChannel | undefined> {
    const result = await db.select().from(schema.paymentChannels)
      .where(eq(schema.paymentChannels.channelAddress, channelAddress))
      .limit(1);
    return result[0];
  }

  async getUserPaymentChannels(userId: string, status?: string): Promise<PaymentChannel[]> {
    if (status) {
      return await db.select().from(schema.paymentChannels)
        .where(and(eq(schema.paymentChannels.userId, userId), eq(schema.paymentChannels.status, status)))
        .orderBy(desc(schema.paymentChannels.createdAt));
    }
    return await db.select().from(schema.paymentChannels)
      .where(eq(schema.paymentChannels.userId, userId))
      .orderBy(desc(schema.paymentChannels.createdAt));
  }

  async createPaymentChannel(insertChannel: InsertPaymentChannel): Promise<PaymentChannel> {
    const result = await db.insert(schema.paymentChannels).values(insertChannel).returning();
    return result[0];
  }

  async updatePaymentChannel(id: string, updates: Partial<InsertPaymentChannel>): Promise<PaymentChannel | undefined> {
    const result = await db.update(schema.paymentChannels)
      .set(updates)
      .where(eq(schema.paymentChannels.id, id))
      .returning();
    return result[0];
  }

  async getPaymentTransaction(id: string): Promise<PaymentTransaction | undefined> {
    const result = await db.select().from(schema.paymentTransactions).where(eq(schema.paymentTransactions.id, id)).limit(1);
    return result[0];
  }

  async getChannelTransactions(channelId: string): Promise<PaymentTransaction[]> {
    return await db.select().from(schema.paymentTransactions)
      .where(eq(schema.paymentTransactions.channelId, channelId))
      .orderBy(desc(schema.paymentTransactions.createdAt));
  }

  async getUserPaymentTransactions(userId: string, limit = 100): Promise<PaymentTransaction[]> {
    return await db.select().from(schema.paymentTransactions)
      .where(eq(schema.paymentTransactions.userId, userId))
      .orderBy(desc(schema.paymentTransactions.createdAt))
      .limit(limit);
  }

  async createPaymentTransaction(insertTransaction: InsertPaymentTransaction): Promise<PaymentTransaction> {
    const result = await db.insert(schema.paymentTransactions).values(insertTransaction).returning();
    return result[0];
  }

  async updatePaymentTransaction(id: string, updates: Partial<InsertPaymentTransaction>): Promise<PaymentTransaction | undefined> {
    const result = await db.update(schema.paymentTransactions)
      .set(updates)
      .where(eq(schema.paymentTransactions.id, id))
      .returning();
    return result[0];
  }

  async getSwapOrder(id: string): Promise<SwapOrder | undefined> {
    const result = await db.select().from(schema.swapOrders).where(eq(schema.swapOrders.id, id)).limit(1);
    return result[0];
  }

  async getUserSwapOrders(userId: string, status?: string): Promise<SwapOrder[]> {
    if (status) {
      return await db.select().from(schema.swapOrders)
        .where(and(eq(schema.swapOrders.userId, userId), eq(schema.swapOrders.status, status)))
        .orderBy(desc(schema.swapOrders.createdAt));
    }
    return await db.select().from(schema.swapOrders)
      .where(eq(schema.swapOrders.userId, userId))
      .orderBy(desc(schema.swapOrders.createdAt));
  }

  async createSwapOrder(insertOrder: InsertSwapOrder): Promise<SwapOrder> {
    const result = await db.insert(schema.swapOrders).values(insertOrder).returning();
    return result[0];
  }

  async updateSwapOrder(id: string, updates: Partial<InsertSwapOrder>): Promise<SwapOrder | undefined> {
    const result = await db.update(schema.swapOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.swapOrders.id, id))
      .returning();
    return result[0];
  }

  async getSwapEvent(id: string): Promise<SwapEvent | undefined> {
    const result = await db.select().from(schema.swapEvents).where(eq(schema.swapEvents.id, id)).limit(1);
    return result[0];
  }

  async getOrderSwapEvents(orderId: string): Promise<SwapEvent[]> {
    return await db.select().from(schema.swapEvents)
      .where(eq(schema.swapEvents.orderId, orderId))
      .orderBy(desc(schema.swapEvents.createdAt));
  }

  async createSwapEvent(insertEvent: InsertSwapEvent): Promise<SwapEvent> {
    const result = await db.insert(schema.swapEvents).values(insertEvent).returning();
    return result[0];
  }

  async createAuditLog(insertLog: InsertAuditLog): Promise<AuditLog> {
    const result = await db.insert(schema.auditLogs).values(insertLog).returning();
    return result[0];
  }

  async getUserAuditLogs(userId: string, limit = 100): Promise<AuditLog[]> {
    return await db.select().from(schema.auditLogs)
      .where(eq(schema.auditLogs.userId, userId))
      .orderBy(desc(schema.auditLogs.createdAt))
      .limit(limit);
  }
}

export const storage = new PostgresStorage();
