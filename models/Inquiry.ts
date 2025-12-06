// models/Inquiry.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IInquiry extends Document {
  property: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'pending' | 'contacted' | 'closed' | 'spam';
  source: 'website' | 'phone' | 'whatsapp' | 'email';
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema: Schema = new Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters'],
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'closed', 'spam'],
    default: 'pending',
  },
  source: {
    type: String,
    enum: ['website', 'phone', 'whatsapp', 'email'],
    default: 'website',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update updatedAt on save
InquirySchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Create indexes
InquirySchema.index({ property: 1 });
InquirySchema.index({ user: 1 });
InquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', InquirySchema);