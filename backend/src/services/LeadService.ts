import { LeadRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { logger } from '../config/logger';

export class LeadService {
  private leadRepository: LeadRepository;

  constructor() {
    this.leadRepository = new LeadRepository();
  }

  async create(data: { name: string; email: string; phone?: string; company?: string; message?: string; source?: string }) {
    const lead = await this.leadRepository.create(data as any);
    logger.info('New lead captured', { leadId: lead._id, email: data.email });
    return lead;
  }

  async getAll(page?: number, limit?: number) {
    return this.leadRepository.findAll({}, { page, limit, sortBy: 'createdAt', sortOrder: 'desc' });
  }

  async update(id: string, data: { name?: string; email?: string; phone?: string; company?: string; message?: string; source?: string; status?: string }) {
    const lead = await this.leadRepository.update(id, data as any);
    if (!lead) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Lead not found');
    }
    logger.info('Lead updated', { leadId: id, status: data.status });
    return lead;
  }

  async delete(id: string) {
    const lead = await this.leadRepository.delete(id);
    if (!lead) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Lead not found');
    }
    logger.info('Lead deleted', { leadId: id });
    return lead;
  }
}
