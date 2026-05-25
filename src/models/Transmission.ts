import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITransmission extends Document {
  title: string;
  category: string;
  date: string;
  content: string;
  image: string;
  readMoreUrl?: string;
  createdAt: Date;
}

const TransmissionSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  date: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String, required: true },
  readMoreUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

const Transmission: Model<ITransmission> = mongoose.models.Transmission || mongoose.model<ITransmission>('Transmission', TransmissionSchema);

export default Transmission;
