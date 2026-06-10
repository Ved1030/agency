import { Contact } from '../models/index';
import { BaseRepository } from './BaseRepository';
import type { IContact } from '../types/index';

export class ContactRepository extends BaseRepository<IContact> {
  constructor() {
    super(Contact);
  }

  async markAsRead(id: string): Promise<IContact | null> {
    return this.update(id, { isRead: true } as Partial<IContact>);
  }

  async getUnreadCount(): Promise<number> {
    return this.count({ isRead: false });
  }
}
