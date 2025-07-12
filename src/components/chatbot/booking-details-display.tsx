"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type BookingDetailsDisplayProps = {
  details: string;
};

export function BookingDetailsDisplay({ details }: BookingDetailsDisplayProps) {
  const { toast } = useToast();

  const handleAction = (action: string) => {
    toast({
      title: "Feature not implemented",
      description: `The "${action}" functionality is for demonstration purposes only.`,
    });
  };

  return (
    <div className="space-y-3">
        <p className="font-medium">I found your booking details:</p>
        <Card className="bg-background">
            <CardContent className="p-4">
                <p className="whitespace-pre-wrap text-sm">{details}</p>
            </CardContent>
        </Card>
        <div className="flex gap-2">
            <Button size="sm" onClick={() => handleAction('Download Ticket')}>
                <Download className="mr-2 h-4 w-4" />
                Download Ticket
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleAction('Cancel Booking')}>
                <XCircle className="mr-2 h-4 w-4" />
                Cancel Booking
            </Button>
        </div>
    </div>
  );
}
