import mongoose, { Schema } from 'mongoose';
import type { IProject } from '../types/index';
import { PROJECT_STATUSES, PRIORITY_LEVELS } from '../constants/index';

const projectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    client: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Client is required'],
    },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: 'planning',
    },
    priority: {
      type: String,
      enum: PRIORITY_LEVELS,
      default: 'medium',
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    budget: {
      type: Number,
      min: [0, 'Budget cannot be negative'],
    },
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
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

projectSchema.index({ client: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ createdAt: -1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
