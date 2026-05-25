'use server'

import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/mongodb';
import GlobalConfig from '@/models/GlobalConfig';
import User from '@/models/User';
import { hashPassword } from '@/actions/auth';

export async function getOrgName(): Promise<string> {
  try {
    await connectToDatabase();
    
    // Auto-seed default admin user if none exists in DB
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const hashed = await hashPassword('admin123');
      await User.create({
        username: 'admin',
        email: 'admin@esp.gg',
        passwordHash: hashed,
        role: 'admin'
      });
      console.log('Seeded default administrator successfully.');
    }

    let config = await GlobalConfig.findOne();
    if (!config) {
      config = await GlobalConfig.create({ orgName: 'NEXUS ELITE' });
    }
    return config.orgName;
  } catch (error) {
    console.error('Failed to get orgName:', error);
    return 'NEXUS ELITE'; // Fallback
  }
}

export async function updateOrgName(newName: string) {
  if (!newName || newName.trim() === '') {
    return { success: false, error: 'Name cannot be empty' };
  }

  try {
    await connectToDatabase();
    
    const config = await GlobalConfig.findOne();
    if (config) {
      config.orgName = newName;
      await config.save();
    } else {
      await GlobalConfig.create({ orgName: newName });
    }

    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error) {
    console.error('Failed to update orgName:', error);
    return { success: false, error: 'Failed to update organization name' };
  }
}
