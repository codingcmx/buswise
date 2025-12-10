import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;

  // Validate ownership
  const business = await prisma.business.findUnique({ where: { id } });
  if (!business) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (business.owner_user_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const faqs = await prisma.fAQ.findMany({
    where: { business_id: id },
  });

  return NextResponse.json({ faqs });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const { question, answer } = await request.json();

  // Validate ownership
  const business = await prisma.business.findUnique({ where: { id } });
  if (!business) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (business.owner_user_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const faq = await prisma.fAQ.create({
    data: {
      business_id: id,
      question,
      answer,
    },
  });

  return NextResponse.json({ faq });
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
  ) {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { id } = await params;
    const url = new URL(request.url);
    const faqId = url.searchParams.get('faqId');

    if (!faqId) {
        return NextResponse.json({ error: 'Missing faqId' }, { status: 400 });
    }

    // Validate ownership
    const business = await prisma.business.findUnique({ where: { id } });
    if (!business) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    if (business.owner_user_id !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    // Verify FAQ belongs to business
    const faq = await prisma.fAQ.findUnique({ where: { id: faqId } });
    if (!faq || faq.business_id !== id) {
        return NextResponse.json({ error: 'FAQ not found' }, { status: 404 });
    }

    await prisma.fAQ.delete({ where: { id: faqId } });
    return NextResponse.json({ success: true });
}
