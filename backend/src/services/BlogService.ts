import { BlogRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { logger } from '../config/logger';

export class BlogService {
  private blogRepository: BlogRepository;

  constructor() {
    this.blogRepository = new BlogRepository();
  }

  async create(data: { title: string; slug: string; content: string; author: string; excerpt?: string; tags?: string[]; coverImage?: string; status?: string }) {
    const existingSlug = await this.blogRepository.findBySlug(data.slug);
    if (existingSlug) {
      throw new ApiError(HTTP_STATUS.CONFLICT, 'Slug already exists');
    }

    const blogData: any = { ...data };
    if (data.status === 'published') {
      blogData.publishedAt = new Date();
    }

    const blog = await this.blogRepository.create(blogData);
    logger.info('Blog created', { blogId: blog._id, title: data.title });
    return blog;
  }

  async getAll(page?: number, limit?: number) {
    return this.blogRepository.findAll({}, { page, limit, sortBy: 'createdAt', sortOrder: 'desc' });
  }

  async getPublished(page?: number, limit?: number) {
    return this.blogRepository.findPublished({ page, limit });
  }

  async update(id: string, data: { title?: string; slug?: string; content?: string; excerpt?: string; tags?: string[]; coverImage?: string; status?: string }) {
    if (data.slug) {
      const existing = await this.blogRepository.findBySlug(data.slug);
      if (existing && existing._id.toString() !== id) {
        throw new ApiError(HTTP_STATUS.CONFLICT, 'Slug already exists');
      }
    }

    const updateData: any = { ...data };
    if (data.status === 'published') {
      updateData.publishedAt = new Date();
    }

    const blog = await this.blogRepository.update(id, updateData);
    if (!blog) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Blog not found');
    }
    logger.info('Blog updated', { blogId: id });
    return blog;
  }

  async delete(id: string) {
    const blog = await this.blogRepository.delete(id);
    if (!blog) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Blog not found');
    }
    logger.info('Blog deleted', { blogId: id });
    return blog;
  }
}
