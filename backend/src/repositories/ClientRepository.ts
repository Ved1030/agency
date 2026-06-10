import { Client } from '../models/index';
import { BaseRepository } from './BaseRepository';
import type { IClient } from '../types/index';

export class ClientRepository extends BaseRepository<IClient> {
  constructor() {
    super(Client);
  }

  async findByUser(userId: string): Promise<IClient | null> {
    return this.findOne({ user: userId as any });
  }

  async findByStatus(status: IClient['status']): Promise<IClient[]> {
    const result = await this.findAll({ status });
    return result.data;
  }
}
