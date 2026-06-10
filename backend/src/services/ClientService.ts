import { ClientRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { logger } from '../config/logger';

export class ClientService {
  private clientRepository: ClientRepository;

  constructor() {
    this.clientRepository = new ClientRepository();
  }

  async create(data: { user: string; company: string; website?: string; industry?: string; phone?: string; notes?: string }) {
    const existing = await this.clientRepository.findByUser(data.user);
    if (existing) {
      throw new ApiError(HTTP_STATUS.CONFLICT, 'User is already a client');
    }

    const client = await this.clientRepository.create(data as any);
    logger.info('Client created', { clientId: client._id, company: data.company });
    return client;
  }

  async getAll(page?: number, limit?: number) {
    return this.clientRepository.findAll({}, { page, limit, sortBy: 'createdAt', sortOrder: 'desc' });
  }

  async update(id: string, data: { company?: string; website?: string; industry?: string; phone?: string; notes?: string; status?: string }) {
    const client = await this.clientRepository.update(id, data as any);
    if (!client) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Client not found');
    }
    logger.info('Client updated', { clientId: id });
    return client;
  }

  async delete(id: string) {
    const client = await this.clientRepository.delete(id);
    if (!client) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Client not found');
    }
    logger.info('Client deleted', { clientId: id });
    return client;
  }
}
