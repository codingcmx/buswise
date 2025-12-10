import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }

  const businesses = await prisma.business.findMany({
    where: { owner_user_id: session.userId },
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
            <Link href="/business/create">
            <Button>+ Add Business</Button>
            </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {businesses.map((business) => (
          <Link href={`/business/${business.id}`} key={business.id}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle>{business.name}</CardTitle>
                <CardDescription>{business.industry}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Phone: {business.phone_number}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
        {businesses.length === 0 && (
          <div className="col-span-full text-center py-10 text-gray-500">
            You don't have any businesses yet. Create one to get started.
          </div>
        )}
      </div>
    </div>
  );
}
