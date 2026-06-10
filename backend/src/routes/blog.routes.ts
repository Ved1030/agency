import { Router } from 'express';
import { createBlog, getBlogs, updateBlog, deleteBlog } from '../controllers/index';
import { authenticate, authorizeAdmin, validate } from '../middleware/index';
import { createBlogSchema, updateBlogSchema } from '../validations/index';

const router = Router();

router.post('/', authenticate, authorizeAdmin, validate(createBlogSchema), createBlog);
router.get('/', getBlogs);
router.patch('/:id', authenticate, authorizeAdmin, validate(updateBlogSchema), updateBlog);
router.delete('/:id', authenticate, authorizeAdmin, deleteBlog);

export default router;
