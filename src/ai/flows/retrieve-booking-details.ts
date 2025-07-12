'use server';

/**
 * @fileOverview Retrieves bus booking details based on booking reference or identifying information.
 *
 * - retrieveBookingDetails - A function that retrieves bus booking details.
 * - RetrieveBookingDetailsInput - The input type for the retrieveBookingDetails function.
 * - RetrieveBookingDetailsOutput - The return type for the retrieveBookingDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RetrieveBookingDetailsInputSchema = z.object({
  bookingReference: z
    .string()
    .describe('The booking reference number.'),
  email: z.string().email().optional().describe('The email used for booking.'),
  phoneNumber: z
    .string()
    .optional()
    .describe('The phone number used for booking.'),
});

export type RetrieveBookingDetailsInput = z.infer<
  typeof RetrieveBookingDetailsInputSchema
>;

const RetrieveBookingDetailsOutputSchema = z.object({
  bookingDetails: z
    .string()
    .describe('The details of the bus booking.'),
});

export type RetrieveBookingDetailsOutput = z.infer<
  typeof RetrieveBookingDetailsOutputSchema
>;

export async function retrieveBookingDetails(
  input: RetrieveBookingDetailsInput
): Promise<RetrieveBookingDetailsOutput> {
  return retrieveBookingDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'retrieveBookingDetailsPrompt',
  input: {schema: RetrieveBookingDetailsInputSchema},
  output: {schema: RetrieveBookingDetailsOutputSchema},
  prompt: `You are a helpful and friendly chatbot for the Redbus ticket booking website.

  Based on the provided information, retrieve the user's booking details. If insufficient information is provided, request additional information.

  Booking Reference: {{{bookingReference}}}
  Email: {{{email}}}
  Phone Number: {{{phoneNumber}}}

  Provide a summary of the booking details to the user. Use a friendly tone, emojis where appropriate (like a ticket emoji 🎫), and format the key details using bullet points for clarity.
  `,
});

const retrieveBookingDetailsFlow = ai.defineFlow(
  {
    name: 'retrieveBookingDetailsFlow',
    inputSchema: RetrieveBookingDetailsInputSchema,
    outputSchema: RetrieveBookingDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
