import { Router } from 'express';
import { getAmenities } from '../controllers/amenityController';

const router = Router();

router.get('/amenities', getAmenities);

export default router;
