'use server';

import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import Player from '@/models/Player';
import GlobalConfig from '@/models/GlobalConfig';

export interface DBSummary {
  usersCount: number;
  playersCount: number;
  configCount: number;
}

export async function getDBSummary(): Promise<DBSummary> {
  try {
    await connectToDatabase();
    
    const usersCount = await User.countDocuments();
    const playersCount = await Player.countDocuments();
    const configCount = await GlobalConfig.countDocuments();
    
    return {
      usersCount,
      playersCount,
      configCount
    };
  } catch (error) {
    console.error('Failed to get DB summary:', error);
    return { usersCount: 0, playersCount: 0, configCount: 0 };
  }
}

export async function clearCollection(collectionName: 'users' | 'players' | 'config') {
  try {
    await connectToDatabase();
    
    if (collectionName === 'users') {
      // Clear users except maybe admins or let them clear all?
      // Let's clear all users, but warning: they will have to sign up again!
      await User.deleteMany({});
    } else if (collectionName === 'players') {
      await Player.deleteMany({});
    } else if (collectionName === 'config') {
      await GlobalConfig.deleteMany({});
    }
    
    revalidatePath('/teams');
    revalidatePath('/rosters');
    revalidatePath('/admin');
    revalidatePath('/', 'layout');
    
    return { success: true };
  } catch (error: any) {
    console.error(`Failed to clear collection ${collectionName}:`, error);
    return { success: false, error: error.message || 'Deletion failed' };
  }
}

export async function resetDatabase() {
  try {
    await connectToDatabase();
    
    // 1. Delete all players
    await Player.deleteMany({});
    
    // 2. Reset global config to 'NEXUS ELITE'
    await GlobalConfig.deleteMany({});
    await GlobalConfig.create({ orgName: 'NEXUS ELITE' });
    
    revalidatePath('/teams');
    revalidatePath('/rosters');
    revalidatePath('/admin');
    revalidatePath('/', 'layout');
    
    return { success: true };
  } catch (error: any) {
    console.error('Failed to reset database:', error);
    return { success: false, error: error.message || 'Database reset failed' };
  }
}
