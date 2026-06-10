import { Project } from '../models/index';
import { BaseRepository } from './BaseRepository';
import type { IProject } from '../types/index';

export class ProjectRepository extends BaseRepository<IProject> {
  constructor() {
    super(Project);
  }

  async findByClient(clientId: string): Promise<IProject[]> {
    const result = await this.findAll({ client: clientId as any });
    return result.data;
  }

  async findByStatus(status: IProject['status']): Promise<IProject[]> {
    const result = await this.findAll({ status });
    return result.data;
  }
}
