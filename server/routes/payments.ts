import { Router, Request, Response } from 'express';
import { paymentService } from '../services/payment';
import { authenticateApiKey, requirePermission, rateLimit } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

router.use(authenticateApiKey);
router.use(requirePermission('payments'));
router.use(rateLimit(100, 60000));

const createChannelSchema = z.object({
  senderAddress: z.string().min(32),
  recipientAddress: z.string().min(32),
  depositAmount: z.string().regex(/^\d+\.?\d*$/),
});

const processPaymentSchema = z.object({
  amount: z.string().regex(/^\d+\.?\d*$/),
  metadata: z.record(z.any()).optional(),
});

router.post('/channels', async (req: Request, res: Response) => {
  try {
    const params = createChannelSchema.parse(req.body);

    const channel = await paymentService.createPaymentChannel({
      userId: req.user!.id,
      ...params,
    });

    res.status(201).json({
      success: true,
      channel: {
        id: channel.id,
        channelAddress: channel.channelAddress,
        senderAddress: channel.senderAddress,
        recipientAddress: channel.recipientAddress,
        depositAmount: channel.depositAmount,
        currentBalance: channel.currentBalance,
        status: channel.status,
        chain: channel.chain,
        openedAt: channel.openedAt,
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
      message: error instanceof Error ? error.message : 'Channel creation failed',
    });
  }
});

router.get('/channels', async (req: Request, res: Response) => {
  try {
    const { status } = req.query;

    const channels = await paymentService.getUserChannels(
      req.user!.id,
      status as string | undefined
    );

    res.json({
      success: true,
      channels: channels.map(c => ({
        id: c.id,
        channelAddress: c.channelAddress,
        senderAddress: c.senderAddress,
        recipientAddress: c.recipientAddress,
        depositAmount: c.depositAmount,
        currentBalance: c.currentBalance,
        status: c.status,
        chain: c.chain,
        openedAt: c.openedAt,
        closedAt: c.closedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve channels',
    });
  }
});

router.get('/channels/:channelId', async (req: Request, res: Response) => {
  try {
    const { channelId } = req.params;
    const channel = await paymentService.getUserChannels(req.user!.id);

    const foundChannel = channel.find(c => c.id === channelId);

    if (!foundChannel) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Payment channel not found',
      });
    }

    res.json({
      success: true,
      channel: foundChannel,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve channel',
    });
  }
});

router.post('/channels/:channelId/pay', async (req: Request, res: Response) => {
  try {
    const { channelId } = req.params;
    const params = processPaymentSchema.parse(req.body);

    const transaction = await paymentService.processPayment({
      channelId,
      userId: req.user!.id,
      ...params,
    });

    res.json({
      success: true,
      transaction: {
        id: transaction.id,
        channelId: transaction.channelId,
        amount: transaction.amount,
        status: transaction.status,
        transactionHash: transaction.transactionHash,
        paymentType: transaction.paymentType,
        createdAt: transaction.createdAt,
        confirmedAt: transaction.confirmedAt,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Validation Error',
        details: error.errors,
      });
    }

    res.status(400).json({
      error: 'Payment Error',
      message: error instanceof Error ? error.message : 'Payment failed',
    });
  }
});

router.post('/channels/:channelId/close', async (req: Request, res: Response) => {
  try {
    const { channelId } = req.params;

    const channel = await paymentService.closePaymentChannel(channelId, req.user!.id);

    res.json({
      success: true,
      message: 'Payment channel closed successfully',
      channel: {
        id: channel.id,
        status: channel.status,
        currentBalance: channel.currentBalance,
        closedAt: channel.closedAt,
      },
    });
  } catch (error) {
    res.status(400).json({
      error: 'Error',
      message: error instanceof Error ? error.message : 'Channel closure failed',
    });
  }
});

router.get('/transactions', async (req: Request, res: Response) => {
  try {
    const { limit } = req.query;

    const transactions = await paymentService.getUserTransactions(
      req.user!.id,
      limit ? parseInt(limit as string) : undefined
    );

    res.json({
      success: true,
      transactions: transactions.map(t => ({
        id: t.id,
        channelId: t.channelId,
        amount: t.amount,
        status: t.status,
        transactionHash: t.transactionHash,
        paymentType: t.paymentType,
        metadata: t.metadata,
        createdAt: t.createdAt,
        confirmedAt: t.confirmedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve transactions',
    });
  }
});

export default router;
