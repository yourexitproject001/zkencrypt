import { Connection, PublicKey } from '@solana/web3.js';
import { storage } from '../storage';
import type { SwapOrder, SwapEvent } from '@shared/schema';

export interface CreateSwapOrderParams {
  userId: string;
  fromChain: string;
  toChain: string;
  fromToken: string;
  toToken: string;
  fromAmount: string;
  fromAddress: string;
  toAddress: string;
  privacyLevel?: 'standard' | 'high' | 'maximum';
  expiresInMinutes?: number;
}

export interface ExecuteSwapParams {
  orderId: string;
  userId: string;
}

export class SwapService {
  private solanaConnection: Connection;

  constructor() {
    this.solanaConnection = new Connection(
      process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com',
      'confirmed'
    );
  }

  async createSwapOrder(params: CreateSwapOrderParams): Promise<SwapOrder> {
    const rate = await this.getExchangeRate(params.fromToken, params.toToken);
    const fromAmount = parseFloat(params.fromAmount);
    const toAmount = fromAmount * rate;

    const expiresAt = new Date(
      Date.now() + (params.expiresInMinutes || 30) * 60 * 1000
    );

    const order = await storage.createSwapOrder({
      userId: params.userId,
      fromChain: params.fromChain,
      toChain: params.toChain,
      fromToken: params.fromToken,
      toToken: params.toToken,
      fromAmount: params.fromAmount,
      toAmount: toAmount.toString(),
      fromAddress: params.fromAddress,
      toAddress: params.toAddress,
      rate: rate.toString(),
      status: 'pending',
      privacyLevel: params.privacyLevel || 'standard',
      expiresAt,
    });

    await this.createSwapEvent(order.id, 'order_created', params.fromChain, {
      fromAmount: params.fromAmount,
      toAmount: toAmount.toString(),
      rate,
    });

    await storage.createAuditLog({
      userId: params.userId,
      action: 'swap_order_created',
      resource: 'swap_order',
      resourceId: order.id,
      metadata: {
        fromChain: params.fromChain,
        toChain: params.toChain,
        fromToken: params.fromToken,
        toToken: params.toToken,
        amount: params.fromAmount,
      },
      status: 'success',
    });

    return order;
  }

  async executeSwap(params: ExecuteSwapParams): Promise<SwapOrder> {
    const order = await storage.getSwapOrder(params.orderId);

    if (!order) {
      throw new Error('Swap order not found');
    }

    if (order.userId !== params.userId) {
      throw new Error('Unauthorized');
    }

    if (order.status !== 'pending') {
      throw new Error(`Swap order is ${order.status}`);
    }

    if (new Date(order.expiresAt) < new Date()) {
      await storage.updateSwapOrder(params.orderId, { status: 'expired' });
      throw new Error('Swap order has expired');
    }

    await storage.updateSwapOrder(params.orderId, { status: 'processing' });
    await this.createSwapEvent(params.orderId, 'processing_started', order.fromChain, {});

    try {
      const lockTxHash = await this.lockSourceFunds(order);
      await this.createSwapEvent(params.orderId, 'funds_locked', order.fromChain, {
        transactionHash: lockTxHash,
      });

      const privacyProof = await this.generatePrivacyProof(order);
      await this.createSwapEvent(params.orderId, 'privacy_proof_generated', 'zk-mixer', {
        proofHash: privacyProof,
      });

      const releaseTxHash = await this.releaseTargetFunds(order, privacyProof);
      await this.createSwapEvent(params.orderId, 'funds_released', order.toChain, {
        transactionHash: releaseTxHash,
      });

      const completedOrder = await storage.updateSwapOrder(params.orderId, {
        status: 'completed',
      });

      await storage.createAuditLog({
        userId: params.userId,
        action: 'swap_completed',
        resource: 'swap_order',
        resourceId: params.orderId,
        metadata: {
          lockTxHash,
          releaseTxHash,
          privacyLevel: order.privacyLevel,
        },
        status: 'success',
      });

      return completedOrder!;
    } catch (error) {
      await storage.updateSwapOrder(params.orderId, { status: 'failed' });
      await this.createSwapEvent(params.orderId, 'swap_failed', 'system', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });

      throw error;
    }
  }

  private async lockSourceFunds(order: SwapOrder): Promise<string> {
    const txHash = `lock_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    await new Promise(resolve => setTimeout(resolve, 500));

    return txHash;
  }

  private async generatePrivacyProof(order: SwapOrder): Promise<string> {
    const proofData = {
      orderId: order.id,
      fromAmount: order.fromAmount,
      toAmount: order.toAmount,
      privacyLevel: order.privacyLevel,
      timestamp: Date.now(),
    };

    const proofHash = require('crypto')
      .createHash('sha256')
      .update(JSON.stringify(proofData))
      .digest('hex');

    await new Promise(resolve => setTimeout(resolve, 1000));

    return `zkproof_${proofHash.substring(0, 32)}`;
  }

  private async releaseTargetFunds(order: SwapOrder, privacyProof: string): Promise<string> {
    const txHash = `release_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    await new Promise(resolve => setTimeout(resolve, 500));

    return txHash;
  }

  private async createSwapEvent(
    orderId: string,
    eventType: string,
    chain: string,
    data: Record<string, any>
  ): Promise<SwapEvent> {
    return await storage.createSwapEvent({
      orderId,
      eventType,
      chain,
      status: 'completed',
      data,
      transactionHash: data.transactionHash,
    });
  }

  async getExchangeRate(fromToken: string, toToken: string): Promise<number> {
    if (fromToken === toToken) {
      return 1.0;
    }

    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${this.getTokenId(fromToken)},${this.getTokenId(toToken)}&vs_currencies=usd`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (!response.ok) {
        console.error(`Failed to fetch exchange rate: ${response.statusText}`);
        return this.getFallbackRate(fromToken, toToken);
      }

      const data = await response.json();
      const fromTokenId = this.getTokenId(fromToken);
      const toTokenId = this.getTokenId(toToken);

      const fromPrice = data[fromTokenId]?.usd;
      const toPrice = data[toTokenId]?.usd;

      if (!fromPrice || !toPrice) {
        return this.getFallbackRate(fromToken, toToken);
      }

      return fromPrice / toPrice;
    } catch (error) {
      console.error('Error fetching exchange rate:', error);
      return this.getFallbackRate(fromToken, toToken);
    }
  }

  private getTokenId(token: string): string {
    const tokenMap: Record<string, string> = {
      'SOL': 'solana',
      'ETH': 'ethereum',
      'USDC': 'usd-coin',
      'USDT': 'tether',
      'BTC': 'bitcoin',
      'MATIC': 'matic-network',
    };

    return tokenMap[token.toUpperCase()] || token.toLowerCase();
  }

  private getFallbackRate(fromToken: string, toToken: string): number {
    console.warn(`Using fallback rate for ${fromToken}/${toToken}`);
    return 1.0;
  }

  async getSwapOrder(orderId: string): Promise<SwapOrder | undefined> {
    return await storage.getSwapOrder(orderId);
  }

  async getOrderEvents(orderId: string): Promise<SwapEvent[]> {
    return await storage.getOrderSwapEvents(orderId);
  }

  async getUserSwapOrders(userId: string, status?: string): Promise<SwapOrder[]> {
    return await storage.getUserSwapOrders(userId, status);
  }

  async cancelSwapOrder(orderId: string, userId: string): Promise<boolean> {
    const order = await storage.getSwapOrder(orderId);

    if (!order || order.userId !== userId) {
      return false;
    }

    if (order.status !== 'pending') {
      return false;
    }

    await storage.updateSwapOrder(orderId, { status: 'cancelled' });
    await this.createSwapEvent(orderId, 'order_cancelled', 'system', {});

    await storage.createAuditLog({
      userId,
      action: 'swap_order_cancelled',
      resource: 'swap_order',
      resourceId: orderId,
      metadata: {},
      status: 'success',
    });

    return true;
  }
}

export const swapService = new SwapService();
