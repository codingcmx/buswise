"use client";

import type { RecommendRoutesAndBusesOutput } from "@/ai/flows/recommend-routes-and-buses";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Gauge, Sofa, Sparkles, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type BusRecommendationDisplayProps = {
  recommendations: RecommendRoutesAndBusesOutput;
};

export function BusRecommendationDisplay({ recommendations }: BusRecommendationDisplayProps) {
  const { toast } = useToast();

  const handleBookNow = (operator: string) => {
    toast({
      title: "Feature not implemented",
      description: `Booking for ${operator} is for demonstration purposes only.`,
    });
  };

  return (
    <div className="space-y-4">
      <p className="font-medium">Okay! Based on your travel plan, here are a few bus options. 🚌🗓️</p>
      <div className="space-y-3">
        {recommendations.buses.map((bus, index) => (
          <Card key={index} className="bg-background">
            <CardHeader>
              <CardTitle className="flex justify-between items-center text-lg">
                <span>{bus.operator}</span>
                <Badge variant="secondary" className="text-base">${bus.price.toFixed(2)}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{bus.departureTime} &rarr; {bus.arrivalTime}</span>
                </div>
                 <div className="flex items-center gap-2 text-muted-foreground">
                    <Gauge className="h-4 w-4" />
                    <span>{bus.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Sofa className="h-4 w-4" />
                    <span>{bus.seatsAvailable} seats left</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                    <Sparkles className="h-4 w-4" />
                    <span>{bus.amenities.join(', ')}</span>
                </div>
            </CardContent>
            <CardFooter className="pt-4">
                 <Button size="sm" className="w-full" onClick={() => handleBookNow(bus.operator)}>
                    <Tag className="mr-2 h-4 w-4" />
                    Book Now
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
