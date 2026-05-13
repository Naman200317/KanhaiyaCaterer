import mongoose, { Schema, model, models } from 'mongoose';

export type DealStatus = 'pending' | 'booked' | 'not_booked';

export interface IInquiry {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  guestCount: number;
  eventDate: Date;
  eventLocation: string;
  message?: string;
  dealStatus: DealStatus;
  createdAt: Date;
}

const InquirySchema = new Schema<IInquiry>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  eventType: { type: String, required: true },
  guestCount: { type: Number, required: true },
  eventDate: { type: Date, required: true },
  eventLocation: { type: String, required: true },
  message: { type: String },
  dealStatus: { type: String, enum: ['pending', 'booked', 'not_booked'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export const Inquiry = models.Inquiry || model<IInquiry>('Inquiry', InquirySchema);
