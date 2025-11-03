import { Router, Request, Response } from 'express';
import { oracleService } from '../services/oracle';
import { authenticateApiKey, requirePermission, rateLimit } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

router.use(authenticateApiKey);
router.use(requirePermission('oracle'));
router.use(rateLimit(50, 60000));

const createRequestSchema = z.object({
  requestType: z.enum(['fhe_compute', 'data_query', 'ai_inference']),
  inputData: z.record(z.any()),
  priority: z.number().min(1).max(10).optional(),
  webhookUrl: z.string().url().optional(),
});

router.post('/requests', async (req: Request, res: Response) => {
  try {
    const params = createRequestSchema.parse(req.body);

    const request = await oracleService.createRequest({
      userId: req.user!.id,
      ...params,
    });

    res.status(201).json({
      success: true,
      request: {
        id: request.id,
        requestType: request.requestType,
        status: request.status,
        priority: request.priority,
        createdAt: request.createdAt,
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
      message: error instanceof Error ? error.message : 'Request creation failed',
    });
  }
});

router.get('/requests', async (req: Request, res: Response) => {
  try {
    const { status } = req.query;

    const requests = await oracleService.getUserRequests(
      req.user!.id,
      status as string | undefined
    );

    res.json({
      success: true,
      requests: requests.map(r => ({
        id: r.id,
        requestType: r.requestType,
        status: r.status,
        priority: r.priority,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve requests',
    });
  }
});

router.get('/requests/:requestId', async (req: Request, res: Response) => {
  try {
    const { requestId } = req.params;

    const request = await oracleService.getRequest(requestId);

    if (!request || request.userId !== req.user!.id) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Oracle request not found',
      });
    }

    const jobs = await oracleService.getRequestJobs(requestId);

    res.json({
      success: true,
      request: {
        id: request.id,
        requestType: request.requestType,
        inputData: request.inputData,
        status: request.status,
        priority: request.priority,
        webhookUrl: request.webhookUrl,
        createdAt: request.createdAt,
        updatedAt: request.updatedAt,
        jobs: jobs.map(j => ({
          id: j.id,
          operation: j.operation,
          status: j.status,
          result: j.result,
          errorMessage: j.errorMessage,
          startedAt: j.startedAt,
          completedAt: j.completedAt,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve request',
    });
  }
});

router.delete('/requests/:requestId', async (req: Request, res: Response) => {
  try {
    const { requestId } = req.params;

    const success = await oracleService.cancelRequest(requestId, req.user!.id);

    if (!success) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Request not found or cannot be cancelled',
      });
    }

    res.json({
      success: true,
      message: 'Oracle request cancelled successfully',
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to cancel request',
    });
  }
});

router.get('/requests/:requestId/jobs', async (req: Request, res: Response) => {
  try {
    const { requestId } = req.params;

    const request = await oracleService.getRequest(requestId);

    if (!request || request.userId !== req.user!.id) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Oracle request not found',
      });
    }

    const jobs = await oracleService.getRequestJobs(requestId);

    res.json({
      success: true,
      jobs: jobs.map(j => ({
        id: j.id,
        operation: j.operation,
        operands: j.operands,
        result: j.result,
        status: j.status,
        errorMessage: j.errorMessage,
        startedAt: j.startedAt,
        completedAt: j.completedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve jobs',
    });
  }
});

export default router;
