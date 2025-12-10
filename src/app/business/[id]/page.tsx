import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import BusinessDashboard from "@/components/business/BusinessDashboard";

export default async function BusinessPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }
  const { id } = await params;

  const business = await prisma.business.findUnique({
    where: { id },
    include: { config: true },
  });

  if (!business || business.owner_user_id !== session.userId) {
    redirect("/dashboard");
  }

  const faqs = await prisma.fAQ.findMany({ where: { business_id: id } });
  const callLogs = await prisma.callLog.findMany({ 
    where: { business_id: id },
    orderBy: { created_at: 'desc' }
  });

  return (
    <div className="container mx-auto py-10">
      <BusinessDashboard business={business} faqs={faqs} callLogs={callLogs} />
    </div>
  );
}
