import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Anyone can post here, so cut overlong input instead of storing it whole.
const text = (value: unknown, max: number) => String(value).trim().slice(0, max);

// Write only: entries hold names and phone numbers, so reading them must never be public.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, projectType, city, notes } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    await db.inquiry.create({
      data: {
        name: text(name, 120),
        phone: text(phone, 40),
        projectType: text(projectType || 'Residential', 60),
        city: text(city || '', 120),
        notes: notes ? text(notes, 2000) : null,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('Failed to create inquiry:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
