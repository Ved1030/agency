import mongoose, { Schema } from 'mongoose';
import type { ITestimonial } from '../types/index';

const testimonialSchema = new Schema<ITestimonial>(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    clientCompany: {
      type: String,
      trim: true,
    },
    clientRole: {
      type: String,
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Testimonial content is required'],
      trim: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    isActive: {
      type: Boolean,
      default: true,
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

testimonialSchema.index({ isActive: 1 });

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', testimonialSchema);
