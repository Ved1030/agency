import { Lead } from '../models/index';
import { BaseRepository } from './BaseRepository';
import type { ILead } from '../types/index';

export class LeadRepository extends BaseRepository<ILead> {
  constructor() {
    super(Lead);
  }

  async findByEmail(email: string): Promise<ILead | null> {
    return this.findOne({ email: email.toLowerCase() });
  }

  async findByStatus(status: ILead['status']): Promise<ILead[]> {
    const result = await this.findAll({ status });
    return result.data;
  }
}
