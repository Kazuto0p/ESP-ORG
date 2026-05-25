'use server'

import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/mongodb';
import Transmission from '@/models/Transmission';

export type TransmissionData = {
  title: string;
  category: string;
  date: string;
  content: string;
  image: string;
  readMoreUrl?: string;
};

export async function getTransmissions() {
  try {
    await connectToDatabase();
    const transmissions = await Transmission.find({}).sort({ createdAt: -1 }).lean();
    
    return transmissions.map((t: any) => ({
      _id: t._id.toString(),
      title: t.title,
      category: t.category,
      date: t.date,
      content: t.content,
      image: t.image,
      readMoreUrl: t.readMoreUrl,
    }));
  } catch (error) {
    console.error('Failed to fetch transmissions:', error);
    return [];
  }
}

export async function createTransmission(data: TransmissionData) {
  try {
    await connectToDatabase();
    const newTransmission = await Transmission.create(data);
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath('/admin/transmissions');
    return { success: true, transmission: newTransmission._id.toString() };
  } catch (error: any) {
    console.error('Failed to create transmission:', error);
    return { success: false, error: error.message };
  }
}

export async function updateTransmission(id: string, data: Partial<TransmissionData>) {
  try {
    await connectToDatabase();
    await Transmission.findByIdAndUpdate(id, data);
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath('/admin/transmissions');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to update transmission:', error);
    return { success: false, error: error.message };
  }
}

export async function deleteTransmission(id: string) {
  try {
    await connectToDatabase();
    await Transmission.findByIdAndDelete(id);
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath('/admin/transmissions');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to delete transmission:', error);
    return { success: false, error: error.message };
  }
}
