import { Router } from 'express';
import { createContact, getContacts, deleteContact } from '../controllers/index';
import { authenticate, authorizeAdmin, validate, contactLimiter } from '../middleware/index';
import { createContactSchema } from '../validations/index';

const router = Router();

router.post('/', contactLimiter, validate(createContactSchema), createContact);
router.get('/', authenticate, authorizeAdmin, getContacts);
router.delete('/:id', authenticate, authorizeAdmin, deleteContact);

export default router;
