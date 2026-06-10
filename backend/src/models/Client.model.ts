import mongoose, { Schema } from 'mongoose';
import type { IClient } from '../types/index';
import { CLIENT_STATUSES } from '../constants/index';

const clientSchema = new Schema<IClient>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    website: {
      type: String,
      trim: true,
    },
    industry: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: CLIENT_STATUSES,
      default: 'lead',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc: any, ret: Record<string, any>) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

clientSchema.index({ user: 1 });
clientSchema.index({ status: 1 });

export const Client = mongoose.model<IClient>('Client', clientSchema);
