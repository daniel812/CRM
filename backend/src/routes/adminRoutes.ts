import { Router } from 'express';
import { requireAdminAuth } from '../middlewares/auth';

const router = Router();

router.use(requireAdminAuth);
router.get('/admin/health', (_req, res) => res.json({ status: 'ok' }));

export default router;
