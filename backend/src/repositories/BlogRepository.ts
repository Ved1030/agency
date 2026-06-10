import { Blog } from '../models/index';
import { BaseRepository } from './BaseRepository';
import type { IBlog } from '../types/index';

export class BlogRepository extends BaseRepository<IBlog> {
  constructor() {
    super(Blog);
  }

  async findBySlug(slug: string): Promise<IBlog | null> {
    return this.findOne({ slug });
  }

  async findByAuthor(authorId: string): Promise<IBlog[]> {
    const result = await this.findAll({ author: authorId as any });
    return result.data;
  }

  async findPublished(options?: {
    page?: number;
    limit?: number;
  }): Promise<{ data: IBlog[]; total: number; page: number; limit: number; totalPages: number }> {
    return this.findAll(
      { status: 'published' },
      { ...options, sortBy: 'publishedAt', sortOrder: 'desc' }
    );
  }
}
