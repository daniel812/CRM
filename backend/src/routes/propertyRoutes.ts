import { Router } from 'express';
import { getProperties, getPropertyBySlug, getProjectBySlug, getProjects } from '../controllers/propertyController';

const router = Router();

router.get('/properties', getProperties);
router.get('/properties/:slug', getPropertyBySlug);
router.get('/projects', getProjects);
router.get('/projects/:slug', getProjectBySlug);

export default router;
