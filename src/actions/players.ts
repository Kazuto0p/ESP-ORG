'use server'

import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/mongodb';
import Player from '@/models/Player';

export type PlayerData = {
  alias: string;
  realName: string;
  role: string;
  game: string;
  silhouetteImage: string;
  realImage: string;
};

export async function getPlayers() {
  try {
    await connectToDatabase();
    const players = await Player.find({}).lean();
    
    return players.map((player: any) => ({
      _id: player._id.toString(),
      alias: player.alias,
      realName: player.realName,
      role: player.role,
      game: player.game,
      silhouetteImage: player.silhouetteImage,
      realImage: player.realImage,
    }));
  } catch (error) {
    console.error('Failed to fetch players:', error);
    return [];
  }
}

export async function createPlayer(data: PlayerData) {
  try {
    await connectToDatabase();
    const newPlayer = await Player.create(data);
    revalidatePath('/teams');
    revalidatePath('/rosters');
    revalidatePath('/admin/players');
    return { success: true, player: newPlayer._id.toString() };
  } catch (error: any) {
    console.error('Failed to create player:', error);
    return { success: false, error: error.message };
  }
}

export async function updatePlayer(id: string, data: Partial<PlayerData>) {
  try {
    await connectToDatabase();
    await Player.findByIdAndUpdate(id, data);
    revalidatePath('/teams');
    revalidatePath('/rosters');
    revalidatePath('/admin/players');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to update player:', error);
    return { success: false, error: error.message };
  }
}

export async function deletePlayer(id: string) {
  try {
    await connectToDatabase();
    await Player.findByIdAndDelete(id);
    revalidatePath('/teams');
    revalidatePath('/rosters');
    revalidatePath('/admin/players');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to delete player:', error);
    return { success: false, error: error.message };
  }
}
