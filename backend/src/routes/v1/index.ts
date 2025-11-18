import { Router } from 'express';
import externalRoutes from './externalRoutes';
import internalRoutes from './internalRoutes';

const router = Router();

// External (public) routes - /api/v1/external/...
router.use('/external', externalRoutes);

// Internal (authenticated) routes - /api/v1/internal/...
// CRITICAL: Authentication middleware should be applied here in a real scenario
router.use('/internal', internalRoutes);

export default router;
