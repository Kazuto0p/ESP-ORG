import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPlayer extends Document {
  alias: string;
  realName: string;
  role: string;
  game: string;
  silhouetteImage: string;
  realImage: string;
}

const PlayerSchema: Schema = new Schema({
  alias: { type: String, required: true },
  realName: { type: String, required: true },
  role: { type: String, required: true },
  game: { type: String, required: true },
  silhouetteImage: { type: String, required: true },
  realImage: { type: String, required: true },
});

const Player: Model<IPlayer> = mongoose.models.Player || mongoose.model<IPlayer>('Player', PlayerSchema);

export default Player;
