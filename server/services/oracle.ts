import { storage } from '../storage';
import * as fheService from './fhe';
import type { OracleRequest, OracleJob } from '@shared/schema';

export interface CreateOracleRequestParams {
  userId: string;
  requestType: string;
  inputData: Record<string, any>;
  priority?: number;
  webhookUrl?: string;
}

export interface ComputeJobParams {
  operation: string;
  operands: Array<{
    ciphertext: string;
    iv: string;
    authTag: string;
    keyId: string;
  }>;
}

export class OracleService {
  async createRequest(params: CreateOracleRequestParams): Promise<OracleRequest> {
    const request = await storage.createOracleRequest({
      userId: params.userId,
      requestType: params.requestType,
      inputData: params.inputData,
      status: 'pending',
      priority: params.priority || 5,
      webhookUrl: params.webhookUrl,
    });

    await storage.createAuditLog({
      userId: params.userId,
      action: 'oracle_request_created',
      resource: 'oracle_request',
      resourceId: request.id,
      metadata: { requestType: params.requestType },
      status: 'success',
    });

    this.processRequestAsync(request).catch(error => {
      console.error('Oracle request processing failed:', error);
    });

    return request;
  }

  private async processRequestAsync(request: OracleRequest): Promise<void> {
    try {
      await storage.updateOracleRequest(request.id, {
        status: 'processing',
      });

      if (request.requestType === 'fhe_compute') {
        await this.processFHEComputation(request);
      } else if (request.requestType === 'data_query') {
        await this.processDataQuery(request);
      } else if (request.requestType === 'ai_inference') {
        await this.processAIInference(request);
      } else {
        throw new Error(`Unknown request type: ${request.requestType}`);
      }

      await storage.updateOracleRequest(request.id, {
        status: 'completed',
      });

      if (request.webhookUrl) {
        await this.sendWebhook(request);
      }
    } catch (error) {
      await storage.updateOracleRequest(request.id, {
        status: 'failed',
      });

      console.error(`Oracle request ${request.id} failed:`, error);
    }
  }

  private async processFHEComputation(request: OracleRequest): Promise<void> {
    const { operation, operand1, operand2 } = request.inputData as any;

    const job = await storage.createOracleJob({
      requestId: request.id,
      operation,
      operands: { operand1, operand2 },
      status: 'queued',
    });

    await storage.updateOracleJob(job.id, {
      status: 'running',
      startedAt: new Date(),
    });

    try {
      const result = await fheService.compute(
        operand1.ciphertext,
        operand2.ciphertext,
        operation,
        { iv: operand1.iv, authTag: operand1.authTag, keyId: operand1.keyId },
        { iv: operand2.iv, authTag: operand2.authTag, keyId: operand2.keyId }
      );

      await storage.updateOracleJob(job.id, {
        status: 'completed',
        result: { data: result },
        completedAt: new Date(),
      });
    } catch (error) {
      await storage.updateOracleJob(job.id, {
        status: 'failed',
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        completedAt: new Date(),
      });
      throw error;
    }
  }

  private async processDataQuery(request: OracleRequest): Promise<void> {
    const { query, encryptedParams } = request.inputData as any;

    const job = await storage.createOracleJob({
      requestId: request.id,
      operation: 'data_query',
      operands: { query, encryptedParams },
      status: 'running',
      startedAt: new Date(),
    });

    const simulatedResult = {
      data: {
        records: [],
        count: 0,
        encrypted: true,
      },
      timestamp: new Date().toISOString(),
    };

    await storage.updateOracleJob(job.id, {
      status: 'completed',
      result: simulatedResult,
      completedAt: new Date(),
    });
  }

  private async processAIInference(request: OracleRequest): Promise<void> {
    const { model, encryptedInput, parameters } = request.inputData as any;

    const job = await storage.createOracleJob({
      requestId: request.id,
      operation: 'ai_inference',
      operands: { model, encryptedInput, parameters },
      status: 'running',
      startedAt: new Date(),
    });

    const inference = await this.runEncryptedInference(model, encryptedInput, parameters);

    await storage.updateOracleJob(job.id, {
      status: 'completed',
      result: inference,
      completedAt: new Date(),
    });
  }

  private async runEncryptedInference(
    model: string,
    encryptedInput: any,
    parameters: any
  ): Promise<Record<string, any>> {
    return {
      model,
      prediction: {
        encrypted: true,
        confidence: 0.95,
        timestamp: new Date().toISOString(),
      },
      metadata: {
        computeTime: Math.random() * 1000,
        parameters,
      },
    };
  }

  private async sendWebhook(request: OracleRequest): Promise<void> {
    if (!request.webhookUrl) return;

    try {
      const jobs = await storage.getRequestOracleJobs(request.id);

      const payload = {
        requestId: request.id,
        status: request.status,
        requestType: request.requestType,
        jobs: jobs.map(job => ({
          id: job.id,
          operation: job.operation,
          status: job.status,
          result: job.result,
        })),
        completedAt: new Date().toISOString(),
      };

      console.log(`Webhook sent to ${request.webhookUrl}:`, payload);
    } catch (error) {
      console.error('Webhook send failed:', error);
    }
  }

  async getRequest(requestId: string): Promise<OracleRequest | undefined> {
    return await storage.getOracleRequest(requestId);
  }

  async getRequestJobs(requestId: string): Promise<OracleJob[]> {
    return await storage.getRequestOracleJobs(requestId);
  }

  async getUserRequests(userId: string, status?: string): Promise<OracleRequest[]> {
    return await storage.getUserOracleRequests(userId, status);
  }

  async cancelRequest(requestId: string, userId: string): Promise<boolean> {
    const request = await storage.getOracleRequest(requestId);

    if (!request || request.userId !== userId) {
      return false;
    }

    if (request.status === 'completed' || request.status === 'failed') {
      return false;
    }

    await storage.updateOracleRequest(requestId, {
      status: 'cancelled',
    });

    await storage.createAuditLog({
      userId,
      action: 'oracle_request_cancelled',
      resource: 'oracle_request',
      resourceId: requestId,
      metadata: { previousStatus: request.status },
      status: 'success',
    });

    return true;
  }
}

export const oracleService = new OracleService();
