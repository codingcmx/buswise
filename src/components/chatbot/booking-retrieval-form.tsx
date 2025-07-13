"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { RetrieveBookingDetailsInput } from "@/ai/flows/retrieve-booking-details";

const formSchema = z.object({
  bookingReference: z.string().min(5, { message: "Booking reference must be at least 5 characters." }),
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
});

type BookingRetrievalFormProps = {
  onSubmit: (data: RetrieveBookingDetailsInput) => void;
  onCancel: () => void;
};

export function BookingRetrievalForm({ onSubmit, onCancel }: BookingRetrievalFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bookingReference: "",
      phoneNumber: "",
    },
  });

  const { formState: { isSubmitting } } = form;

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="bookingReference"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Booking Reference (e.g., BW12345)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Phone Number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
                <Search className="mr-2 h-4 w-4" />
                {isSubmitting ? "Finding..." : "Find Booking"}
            </Button>
        </div>
      </form>
    </Form>
  );
}
