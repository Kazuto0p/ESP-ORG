import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IGlobalConfig extends Document {
  orgName: string;
}

const GlobalConfigSchema: Schema = new Schema({
  orgName: { type: String, required: true, default: 'NEXUS ELITE' }
});

const GlobalConfig: Model<IGlobalConfig> = mongoose.models.GlobalConfig || mongoose.model<IGlobalConfig>('GlobalConfig', GlobalConfigSchema);

export default GlobalConfig;
