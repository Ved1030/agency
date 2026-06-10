import { Router } from 'express';
import { createLead, getLeads, updateLead, deleteLead } from '../controllers/index';
import { authenticate, authorizeAdmin, validate } from '../middleware/index';
import { createLeadSchema, updateLeadSchema } from '../validations/index';

const router = Router();

router.post('/', authenticate, authorizeAdmin, validate(createLeadSchema), createLead);
router.get('/', authenticate, authorizeAdmin, getLeads);
router.patch('/:id', authenticate, authorizeAdmin, validate(updateLeadSchema), updateLead);
router.delete('/:id', authenticate, authorizeAdmin, deleteLead);

export default router;
