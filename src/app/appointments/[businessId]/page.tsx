import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function AppointmentsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }
  const { businessId } = await params;

  // Verify ownership
  const business = await prisma.business.findUnique({ where: { id: businessId } });
  if (!business || business.owner_user_id !== session.userId) {
    redirect("/dashboard");
  }

  const appointments = await prisma.appointment.findMany({
    where: { business_id: businessId },
    orderBy: { start_time: 'desc' }
  });

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Appointments for {business.name}</CardTitle>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {appointments.map((appt) => (
                        <TableRow key={appt.id}>
                            <TableCell>{appt.customer_name}</TableCell>
                            <TableCell>{appt.customer_phone}</TableCell>
                            <TableCell>{appt.service_name}</TableCell>
                            <TableCell>{new Date(appt.start_time).toLocaleDateString()}</TableCell>
                            <TableCell>{new Date(appt.start_time).toLocaleTimeString()}</TableCell>
                            <TableCell>{appt.status}</TableCell>
                        </TableRow>
                    ))}
                    {appointments.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center">No appointments found.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
              </Table>
        </CardContent>
      </Card>
    </div>
  );
}
