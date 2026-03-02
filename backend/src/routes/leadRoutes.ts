import { Router } from 'express';
import { createAvailabilityLead, createOwnerRequest, createVisitLead } from '../controllers/leadController';

const router = Router();

router.post('/leads/visit', createVisitLead);
router.post('/leads/availability', createAvailabilityLead);
router.post('/owner-requests', createOwnerRequest);

export default router;
