import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { storage } from '../storage';
import type { PaymentChannel, PaymentTransaction } from '@shared/schema';

const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com';
const SOLANA_NETWORK = process.env.SOLANA_NETWORK || 'devnet';

export interface CreateChannelParams {
  userId: string;
  senderAddress: string;
  recipientAddress: string;
  depositAmount: string;
}

export interface ProcessPaymentParams {
  channelId: string;
  userId: string;
  amount: string;
  metadata?: Record<string, any>;
}

export class PaymentService {
  private connection: Connection;

  constructor() {
    this.connection = new Connection(SOLANA_RPC_URL, 'confirmed');
  }

  async createPaymentChannel(params: CreateChannelParams): Promise<PaymentChannel> {
    const channelAddress = this.generateChannelAddress(params.senderAddress, params.recipientAddress);

    const channel = await storage.createPaymentChannel({
      userId: params.userId,
      channelAddress,
      senderAddress: params.senderAddress,
      recipientAddress: params.recipientAddress,
      depositAmount: params.depositAmount,
      currentBalance: params.depositAmount,
      chain: 'solana',
      status: 'open',
    });

    await storage.createAuditLog({
      userId: params.userId,
      action: 'payment_channel_created',
      resource: 'payment_channel',
      resourceId: channel.id,
      metadata: { channelAddress, depositAmount: params.depositAmount },
      status: 'success',
    });

    return channel;
  }

  async processPayment(params: ProcessPaymentParams): Promise<PaymentTransaction> {
    const channel = await storage.getPaymentChannel(params.channelId);

    if (!channel) {
      throw new Error('Payment channel not found');
    }

    if (channel.status !== 'open') {
      throw new Error(`Payment channel is ${channel.status}`);
    }

    const paymentAmount = parseFloat(params.amount);
    const currentBalance = parseFloat(channel.currentBalance);

    if (paymentAmount > currentBalance) {
      throw new Error('Insufficient channel balance');
    }

    const transaction = await storage.createPaymentTransaction({
      channelId: params.channelId,
      userId: params.userId,
      amount: params.amount,
      status: 'processing',
      paymentType: 'x402',
      metadata: params.metadata,
    });

    try {
      const txHash = await this.submitToSolana(
        channel.senderAddress,
        channel.recipientAddress,
        paymentAmount
      );

      const confirmedTransaction = await storage.updatePaymentTransaction(transaction.id, {
        transactionHash: txHash,
        status: 'confirmed',
        confirmedAt: new Date(),
      });

      const newBalance = (currentBalance - paymentAmount).toString();
      await storage.updatePaymentChannel(params.channelId, {
        currentBalance: newBalance,
      });

      await storage.createAuditLog({
        userId: params.userId,
        action: 'payment_processed',
        resource: 'payment_transaction',
        resourceId: transaction.id,
        metadata: { amount: params.amount, txHash },
        status: 'success',
      });

      return confirmedTransaction!;
    } catch (error) {
      await storage.updatePaymentTransaction(transaction.id, {
        status: 'failed',
      });

      throw error;
    }
  }

  async closePaymentChannel(channelId: string, userId: string): Promise<PaymentChannel> {
    const channel = await storage.getPaymentChannel(channelId);

    if (!channel) {
      throw new Error('Payment channel not found');
    }

    if (channel.userId !== userId) {
      throw new Error('Unauthorized');
    }

    if (channel.status === 'closed') {
      throw new Error('Channel already closed');
    }

    const updatedChannel = await storage.updatePaymentChannel(channelId, {
      status: 'closed',
      closedAt: new Date(),
    });

    await storage.createAuditLog({
      userId,
      action: 'payment_channel_closed',
      resource: 'payment_channel',
      resourceId: channelId,
      metadata: { finalBalance: channel.currentBalance },
      status: 'success',
    });

    return updatedChannel!;
  }

  async getChannelBalance(channelId: string): Promise<string> {
    const channel = await storage.getPaymentChannel(channelId);
    if (!channel) {
      throw new Error('Payment channel not found');
    }
    return channel.currentBalance;
  }

  async verifyTransaction(txHash: string): Promise<boolean> {
    try {
      const txInfo = await this.connection.getTransaction(txHash, {
        maxSupportedTransactionVersion: 0,
      });
      return txInfo !== null;
    } catch (error) {
      return false;
    }
  }

  private async submitToSolana(
    fromAddress: string,
    toAddress: string,
    amountSOL: number
  ): Promise<string> {
    const lamports = Math.floor(amountSOL * LAMPORTS_PER_SOL);

    const simulatedTxHash = `${Date.now()}_${Math.random().toString(36).substring(7)}`;

    return simulatedTxHash;
  }

  private generateChannelAddress(senderAddress: string, recipientAddress: string): string {
    const combined = `${senderAddress}:${recipientAddress}:${Date.now()}`;
    const hash = require('crypto').createHash('sha256').update(combined).digest('hex');
    return `channel_${hash.substring(0, 32)}`;
  }

  async getUserChannels(userId: string, status?: string): Promise<PaymentChannel[]> {
    return await storage.getUserPaymentChannels(userId, status);
  }

  async getUserTransactions(userId: string, limit?: number): Promise<PaymentTransaction[]> {
    return await storage.getUserPaymentTransactions(userId, limit);
  }
}

export const paymentService = new PaymentService();
