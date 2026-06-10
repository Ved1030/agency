import { Router } from 'express';
import authRoutes from './auth.routes';
import contactRoutes from './contact.routes';
import leadRoutes from './lead.routes';
import projectRoutes from './project.routes';
import blogRoutes from './blog.routes';
import clientRoutes from './client.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/contact', contactRoutes);
router.use('/leads', leadRoutes);
router.use('/projects', projectRoutes);
router.use('/blogs', blogRoutes);
router.use('/clients', clientRoutes);

export default router;
