import { Router, Request, Response } from 'express';
import { swapService } from '../services/swap';
import { authenticateApiKey, requirePermission, rateLimit } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

router.use(authenticateApiKey);
router.use(requirePermission('swaps'));
router.use(rateLimit(50, 60000));

const createSwapOrderSchema = z.object({
  fromChain: z.string().min(1),
  toChain: z.string().min(1),
  fromToken: z.string().min(1),
  toToken: z.string().min(1),
  fromAmount: z.string().regex(/^\d+\.?\d*$/),
  fromAddress: z.string().min(32),
  toAddress: z.string().min(32),
  privacyLevel: z.enum(['standard', 'high', 'maximum']).optional(),
  expiresInMinutes: z.number().min(5).max(1440).optional(),
});

router.post('/orders', async (req: Request, res: Response) => {
  try {
    const params = createSwapOrderSchema.parse(req.body);

    const order = await swapService.createSwapOrder({
      userId: req.user!.id,
      ...params,
    });

    res.status(201).json({
      success: true,
      order: {
        id: order.id,
        fromChain: order.fromChain,
        toChain: order.toChain,
        fromToken: order.fromToken,
        toToken: order.toToken,
        fromAmount: order.fromAmount,
        toAmount: order.toAmount,
        rate: order.rate,
        status: order.status,
        privacyLevel: order.privacyLevel,
        expiresAt: order.expiresAt,
        createdAt: order.createdAt,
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
      message: error instanceof Error ? error.message : 'Order creation failed',
    });
  }
});

router.get('/orders', async (req: Request, res: Response) => {
  try {
    const { status } = req.query;

    const orders = await swapService.getUserSwapOrders(
      req.user!.id,
      status as string | undefined
    );

    res.json({
      success: true,
      orders: orders.map(o => ({
        id: o.id,
        fromChain: o.fromChain,
        toChain: o.toChain,
        fromToken: o.fromToken,
        toToken: o.toToken,
        fromAmount: o.fromAmount,
        toAmount: o.toAmount,
        rate: o.rate,
        status: o.status,
        privacyLevel: o.privacyLevel,
        createdAt: o.createdAt,
        expiresAt: o.expiresAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve orders',
    });
  }
});

router.get('/orders/:orderId', async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;

    const order = await swapService.getSwapOrder(orderId);

    if (!order || order.userId !== req.user!.id) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Swap order not found',
      });
    }

    const events = await swapService.getOrderEvents(orderId);

    res.json({
      success: true,
      order: {
        id: order.id,
        fromChain: order.fromChain,
        toChain: order.toChain,
        fromToken: order.fromToken,
        toToken: order.toToken,
        fromAmount: order.fromAmount,
        toAmount: order.toAmount,
        fromAddress: order.fromAddress,
        toAddress: order.toAddress,
        rate: order.rate,
        status: order.status,
        privacyLevel: order.privacyLevel,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        expiresAt: order.expiresAt,
        events: events.map(e => ({
          id: e.id,
          eventType: e.eventType,
          chain: e.chain,
          transactionHash: e.transactionHash,
          status: e.status,
          data: e.data,
          createdAt: e.createdAt,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve order',
    });
  }
});

router.post('/orders/:orderId/execute', async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;

    const order = await swapService.executeSwap({
      orderId,
      userId: req.user!.id,
    });

    res.json({
      success: true,
      message: 'Swap executed successfully',
      order: {
        id: order.id,
        status: order.status,
        fromAmount: order.fromAmount,
        toAmount: order.toAmount,
      },
    });
  } catch (error) {
    res.status(400).json({
      error: 'Swap Error',
      message: error instanceof Error ? error.message : 'Swap execution failed',
    });
  }
});

router.delete('/orders/:orderId', async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;

    const success = await swapService.cancelSwapOrder(orderId, req.user!.id);

    if (!success) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Order not found or cannot be cancelled',
      });
    }

    res.json({
      success: true,
      message: 'Swap order cancelled successfully',
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to cancel order',
    });
  }
});

router.get('/rate/:fromToken/:toToken', async (req: Request, res: Response) => {
  try {
    const { fromToken, toToken } = req.params;

    const rate = await swapService.getExchangeRate(fromToken, toToken);

    res.json({
      success: true,
      rate: {
        fromToken,
        toToken,
        rate: rate.toString(),
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve exchange rate',
    });
  }
});

export default router;
