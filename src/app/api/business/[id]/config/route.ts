import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const body = await request.json();

  // Validate ownership
  const business = await prisma.business.findUnique({ where: { id } });
  if (!business) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (business.owner_user_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const config = await prisma.businessConfig.update({
    where: { business_id: id },
    data: {
      greeting_script: body.greeting_script,
      closing_script: body.closing_script,
      booking_aggressiveness_level: body.booking_aggressiveness_level,
      calendar_type: body.calendar_type,
    },
  });

  return NextResponse.json({ config });
}
