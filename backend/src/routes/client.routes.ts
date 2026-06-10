import { Router } from 'express';
import { createClient, getClients, updateClient, deleteClient } from '../controllers/index';
import { authenticate, authorizeAdmin, validate } from '../middleware/index';
import { createClientSchema, updateClientSchema } from '../validations/index';

const router = Router();

router.post('/', authenticate, authorizeAdmin, validate(createClientSchema), createClient);
router.get('/', authenticate, authorizeAdmin, getClients);
router.patch('/:id', authenticate, authorizeAdmin, validate(updateClientSchema), updateClient);
router.delete('/:id', authenticate, authorizeAdmin, deleteClient);

export default router;
