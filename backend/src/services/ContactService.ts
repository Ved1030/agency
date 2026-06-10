import { ContactRepository } from '../repositories/index';
import { ApiError } from '../utils/ApiError';
import { HTTP_STATUS } from '../constants/index';
import { logger } from '../config/logger';

export class ContactService {
  private contactRepository: ContactRepository;

  constructor() {
    this.contactRepository = new ContactRepository();
  }

  async create(data: { name: string; email: string; message: string; phone?: string; company?: string }) {
    const contact = await this.contactRepository.create(data as any);
    logger.info('New contact submission', { contactId: contact._id, email: data.email });
    return contact;
  }

  async getAll(page?: number, limit?: number) {
    return this.contactRepository.findAll({}, { page, limit, sortBy: 'createdAt', sortOrder: 'desc' });
  }

  async getById(id: string) {
    const contact = await this.contactRepository.findById(id);
    if (!contact) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Contact not found');
    }
    return contact;
  }

  async delete(id: string) {
    const contact = await this.contactRepository.delete(id);
    if (!contact) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Contact not found');
    }
    logger.info('Contact deleted', { contactId: id });
    return contact;
  }

  async getUnreadCount() {
    return this.contactRepository.getUnreadCount();
  }
}
