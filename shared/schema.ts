import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, decimal, jsonb, index, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  usernameIdx: index("users_username_idx").on(table.username),
}));

export const apiKeys = pgTable("api_keys", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  keyHash: text("key_hash").notNull(),
  keyPrefix: varchar("key_prefix", { length: 20 }).notNull(),
  name: text("name").notNull(),
  permissions: jsonb("permissions").notNull().default(sql`'{"fhe": true, "oracle": true, "payments": true, "swaps": true}'`),
  lastUsedAt: timestamp("last_used_at"),
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("api_keys_user_id_idx").on(table.userId),
  keyPrefixIdx: index("api_keys_key_prefix_idx").on(table.keyPrefix),
}));

export const wallets = pgTable("wallets", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  address: text("address").notNull(),
  chain: varchar("chain", { length: 50 }).notNull(),
  label: text("label"),
  isDefault: boolean("is_default").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("wallets_user_id_idx").on(table.userId),
  addressChainUnique: uniqueIndex("wallets_address_chain_unique").on(table.address, table.chain),
}));

export const encryptionKeys = pgTable("encryption_keys", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  keyId: text("key_id").notNull().unique(),
  encryptionType: varchar("encryption_type", { length: 20 }).notNull(),
  publicKey: text("public_key"),
  status: varchar("status", { length: 20 }).default('active').notNull(),
  rotatedAt: timestamp("rotated_at"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("encryption_keys_user_id_idx").on(table.userId),
  keyIdIdx: uniqueIndex("encryption_keys_key_id_idx").on(table.keyId),
  statusIdx: index("encryption_keys_status_idx").on(table.status),
}));

export const ciphertexts = pgTable("ciphertexts", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  keyId: varchar("key_id", { length: 36 }).notNull().references(() => encryptionKeys.id, { onDelete: 'cascade' }),
  ciphertext: text("ciphertext").notNull(),
  iv: text("iv").notNull(),
  authTag: text("auth_tag").notNull(),
  encryptionType: varchar("encryption_type", { length: 20 }).notNull(),
  metadata: jsonb("metadata"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("ciphertexts_user_id_idx").on(table.userId),
  keyIdIdx: index("ciphertexts_key_id_idx").on(table.keyId),
  createdAtIdx: index("ciphertexts_created_at_idx").on(table.createdAt),
}));

export const oracleRequests = pgTable("oracle_requests", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  requestType: varchar("request_type", { length: 50 }).notNull(),
  inputData: jsonb("input_data").notNull(),
  status: varchar("status", { length: 20 }).default('pending').notNull(),
  priority: integer("priority").default(5).notNull(),
  webhookUrl: text("webhook_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("oracle_requests_user_id_idx").on(table.userId),
  statusIdx: index("oracle_requests_status_idx").on(table.status),
  createdAtIdx: index("oracle_requests_created_at_idx").on(table.createdAt),
}));

export const oracleJobs = pgTable("oracle_jobs", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  requestId: varchar("request_id", { length: 36 }).notNull().references(() => oracleRequests.id, { onDelete: 'cascade' }),
  ciphertextId: varchar("ciphertext_id", { length: 36 }).references(() => ciphertexts.id),
  operation: varchar("operation", { length: 50 }).notNull(),
  operands: jsonb("operands").notNull(),
  result: jsonb("result"),
  status: varchar("status", { length: 20 }).default('queued').notNull(),
  errorMessage: text("error_message"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  requestIdIdx: index("oracle_jobs_request_id_idx").on(table.requestId),
  statusIdx: index("oracle_jobs_status_idx").on(table.status),
  createdAtIdx: index("oracle_jobs_created_at_idx").on(table.createdAt),
}));

export const paymentChannels = pgTable("payment_channels", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  channelAddress: text("channel_address").notNull().unique(),
  senderAddress: text("sender_address").notNull(),
  recipientAddress: text("recipient_address").notNull(),
  depositAmount: decimal("deposit_amount", { precision: 36, scale: 18 }).notNull(),
  currentBalance: decimal("current_balance", { precision: 36, scale: 18 }).notNull(),
  chain: varchar("chain", { length: 50 }).default('solana').notNull(),
  status: varchar("status", { length: 20 }).default('open').notNull(),
  openedAt: timestamp("opened_at").defaultNow().notNull(),
  closedAt: timestamp("closed_at"),
  settledAt: timestamp("settled_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("payment_channels_user_id_idx").on(table.userId),
  channelAddressIdx: uniqueIndex("payment_channels_channel_address_idx").on(table.channelAddress),
  statusIdx: index("payment_channels_status_idx").on(table.status),
}));

export const paymentTransactions = pgTable("payment_transactions", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  channelId: varchar("channel_id", { length: 36 }).notNull().references(() => paymentChannels.id, { onDelete: 'cascade' }),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  amount: decimal("amount", { precision: 36, scale: 18 }).notNull(),
  transactionHash: text("transaction_hash"),
  status: varchar("status", { length: 20 }).default('pending').notNull(),
  paymentType: varchar("payment_type", { length: 20 }).notNull(),
  metadata: jsonb("metadata"),
  confirmedAt: timestamp("confirmed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  channelIdIdx: index("payment_transactions_channel_id_idx").on(table.channelId),
  userIdIdx: index("payment_transactions_user_id_idx").on(table.userId),
  txHashIdx: index("payment_transactions_tx_hash_idx").on(table.transactionHash),
  statusIdx: index("payment_transactions_status_idx").on(table.status),
  createdAtIdx: index("payment_transactions_created_at_idx").on(table.createdAt),
}));

export const swapOrders = pgTable("swap_orders", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id, { onDelete: 'cascade' }),
  fromChain: varchar("from_chain", { length: 50 }).notNull(),
  toChain: varchar("to_chain", { length: 50 }).notNull(),
  fromToken: text("from_token").notNull(),
  toToken: text("to_token").notNull(),
  fromAmount: decimal("from_amount", { precision: 36, scale: 18 }).notNull(),
  toAmount: decimal("to_amount", { precision: 36, scale: 18 }).notNull(),
  fromAddress: text("from_address").notNull(),
  toAddress: text("to_address").notNull(),
  rate: decimal("rate", { precision: 36, scale: 18 }).notNull(),
  status: varchar("status", { length: 20 }).default('pending').notNull(),
  privacyLevel: varchar("privacy_level", { length: 20 }).default('standard').notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("swap_orders_user_id_idx").on(table.userId),
  statusIdx: index("swap_orders_status_idx").on(table.status),
  createdAtIdx: index("swap_orders_created_at_idx").on(table.createdAt),
}));

export const swapEvents = pgTable("swap_events", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id", { length: 36 }).notNull().references(() => swapOrders.id, { onDelete: 'cascade' }),
  eventType: varchar("event_type", { length: 50 }).notNull(),
  chain: varchar("chain", { length: 50 }).notNull(),
  transactionHash: text("transaction_hash"),
  status: varchar("status", { length: 20 }).notNull(),
  data: jsonb("data"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  orderIdIdx: index("swap_events_order_id_idx").on(table.orderId),
  txHashIdx: index("swap_events_tx_hash_idx").on(table.transactionHash),
  createdAtIdx: index("swap_events_created_at_idx").on(table.createdAt),
}));

export const auditLogs = pgTable("audit_logs", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).references(() => users.id, { onDelete: 'set null' }),
  action: varchar("action", { length: 100 }).notNull(),
  resource: varchar("resource", { length: 100 }).notNull(),
  resourceId: varchar("resource_id", { length: 36 }),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  metadata: jsonb("metadata"),
  status: varchar("status", { length: 20 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("audit_logs_user_id_idx").on(table.userId),
  actionIdx: index("audit_logs_action_idx").on(table.action),
  resourceIdx: index("audit_logs_resource_idx").on(table.resource),
  createdAtIdx: index("audit_logs_created_at_idx").on(table.createdAt),
}));

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertApiKeySchema = createInsertSchema(apiKeys).omit({
  id: true,
  createdAt: true,
});

export const insertWalletSchema = createInsertSchema(wallets).omit({
  id: true,
  createdAt: true,
});

export const insertEncryptionKeySchema = createInsertSchema(encryptionKeys).omit({
  id: true,
  createdAt: true,
});

export const insertCiphertextSchema = createInsertSchema(ciphertexts).omit({
  id: true,
  createdAt: true,
});

export const insertOracleRequestSchema = createInsertSchema(oracleRequests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOracleJobSchema = createInsertSchema(oracleJobs).omit({
  id: true,
  createdAt: true,
});

export const insertPaymentChannelSchema = createInsertSchema(paymentChannels).omit({
  id: true,
  createdAt: true,
  openedAt: true,
});

export const insertPaymentTransactionSchema = createInsertSchema(paymentTransactions).omit({
  id: true,
  createdAt: true,
});

export const insertSwapOrderSchema = createInsertSchema(swapOrders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSwapEventSchema = createInsertSchema(swapEvents).omit({
  id: true,
  createdAt: true,
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertApiKey = z.infer<typeof insertApiKeySchema>;
export type ApiKey = typeof apiKeys.$inferSelect;

export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof wallets.$inferSelect;

export type InsertEncryptionKey = z.infer<typeof insertEncryptionKeySchema>;
export type EncryptionKey = typeof encryptionKeys.$inferSelect;

export type InsertCiphertext = z.infer<typeof insertCiphertextSchema>;
export type Ciphertext = typeof ciphertexts.$inferSelect;

export type InsertOracleRequest = z.infer<typeof insertOracleRequestSchema>;
export type OracleRequest = typeof oracleRequests.$inferSelect;

export type InsertOracleJob = z.infer<typeof insertOracleJobSchema>;
export type OracleJob = typeof oracleJobs.$inferSelect;

export type InsertPaymentChannel = z.infer<typeof insertPaymentChannelSchema>;
export type PaymentChannel = typeof paymentChannels.$inferSelect;

export type InsertPaymentTransaction = z.infer<typeof insertPaymentTransactionSchema>;
export type PaymentTransaction = typeof paymentTransactions.$inferSelect;

export type InsertSwapOrder = z.infer<typeof insertSwapOrderSchema>;
export type SwapOrder = typeof swapOrders.$inferSelect;

export type InsertSwapEvent = z.infer<typeof insertSwapEventSchema>;
export type SwapEvent = typeof swapEvents.$inferSelect;

export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;
