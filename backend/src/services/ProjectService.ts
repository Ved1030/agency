import { ProjectRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { logger } from '../config/logger';

export class ProjectService {
  private projectRepository: ProjectRepository;

  constructor() {
    this.projectRepository = new ProjectRepository();
  }

  async create(data: { title: string; description: string; client: string; status?: string; priority?: string; startDate?: string; endDate?: string; budget?: number; technologies?: string[] }) {
    const project = await this.projectRepository.create(data as any);
    logger.info('Project created', { projectId: project._id, title: data.title });
    return project;
  }

  async getAll(page?: number, limit?: number) {
    return this.projectRepository.findAll({}, { page, limit, sortBy: 'createdAt', sortOrder: 'desc' });
  }

  async getById(id: string) {
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Project not found');
    }
    return project;
  }

  async update(id: string, data: { title?: string; description?: string; status?: string; priority?: string; startDate?: string; endDate?: string; budget?: number; technologies?: string[] }) {
    const project = await this.projectRepository.update(id, data as any);
    if (!project) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Project not found');
    }
    logger.info('Project updated', { projectId: id, status: data.status });
    return project;
  }

  async delete(id: string) {
    const project = await this.projectRepository.delete(id);
    if (!project) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Project not found');
    }
    logger.info('Project deleted', { projectId: id });
    return project;
  }
}
