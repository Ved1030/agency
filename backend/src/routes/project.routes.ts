import { Router } from 'express';
import { createProject, getProjects, getProject, updateProject, deleteProject } from '../controllers/index';
import { authenticate, authorizeRoles, validate } from '../middleware/index';
import { createProjectSchema, updateProjectSchema } from '../validations/index';
import { UserRole } from '../types/index';

const router = Router();

router.post('/', authenticate, authorizeRoles(UserRole.ADMIN, UserRole.DEVELOPER), validate(createProjectSchema), createProject);
router.get('/', authenticate, getProjects);
router.get('/:id', authenticate, getProject);
router.patch('/:id', authenticate, authorizeRoles(UserRole.ADMIN, UserRole.DEVELOPER), validate(updateProjectSchema), updateProject);
router.delete('/:id', authenticate, authorizeRoles(UserRole.ADMIN), deleteProject);

export default router;
