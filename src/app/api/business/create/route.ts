import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { name, industry, timezone, phone_number } = await request.json();

    if (!name || !industry || !timezone || !phone_number) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const business = await prisma.business.create({
      data: {
        owner_user_id: session.userId,
        name,
        industry,
        timezone,
        phone_number,
        config: {
          create: {
            greeting_script: `Hi, thanks for calling ${name}. How can I help you today?`,
            closing_script: "Thank you, have a great day!",
            booking_aggressiveness_level: "medium",
          }
        }
      },
    });

    return NextResponse.json({ success: true, business });
  } catch (error) {
    console.error('Create business error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
