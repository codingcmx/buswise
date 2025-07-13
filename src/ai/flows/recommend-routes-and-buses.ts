'use server';
/**
 * @fileOverview Recommends optimal bus routes and specific bus options based on user's origin, destination, and travel dates.
 *
 * - recommendRoutesAndBuses - A function that handles the recommendation process.
 * - RecommendRoutesAndBusesInput - The input type for the recommendRoutesAndBuses function.
 * - RecommendRoutesAndBusesOutput - The return type for the recommendRoutesAndBuses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendRoutesAndBusesInputSchema = z.object({
  origin: z.string().describe('The origin city for the bus route.'),
  destination: z.string().describe('The destination city for the bus route.'),
  travelDate: z.string().describe('The travel date for the bus route (YYYY-MM-DD).'),
});
export type RecommendRoutesAndBusesInput = z.infer<typeof RecommendRoutesAndBusesInputSchema>;

const BusOptionSchema = z.object({
    operator: z.string().describe("The name of the bus operator."),
    departureTime: z.string().describe("The departure time from the origin."),
    arrivalTime: z.string().describe("The arrival time at the destination."),
    duration: z.string().describe("The total duration of the journey."),
    seatsAvailable: z.number().describe("The number of seats currently available."),
    amenities: z.array(z.string()).describe("A list of amenities available on the bus (e.g., AC, Wi-Fi, Water Bottle)."),
    price: z.number().describe("The price of a single ticket in USD."),
});

const RecommendRoutesAndBusesOutputSchema = z.object({
  buses: z.array(BusOptionSchema).describe("A list of recommended bus options."),
});
export type RecommendRoutesAndBusesOutput = z.infer<typeof RecommendRoutesAndBusesOutputSchema>;

export async function recommendRoutesAndBuses(input: RecommendRoutesAndBusesInput): Promise<RecommendRoutesAndBusesOutput> {
  return recommendRoutesAndBusesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendRoutesAndBusesPrompt',
  input: {schema: RecommendRoutesAndBusesInputSchema},
  output: {schema: RecommendRoutesAndBusesOutputSchema},
  prompt: `You are a helpful and friendly AI assistant for the Redbus ticket booking website. A user is looking for bus routes.

  Based on the origin, destination, and travel date provided, recommend 3-5 optimal bus routes and specific bus options. Provide detailed information about each bus, including departure/arrival times, duration, seat availability, price, and amenities.

  Your tone should be conversational and helpful. Generate realistic but fictional bus data.

  Origin: {{{origin}}}
  Destination: {{{destination}}}
  Travel Date: {{{travelDate}}}
  `,
});

const recommendRoutesAndBusesFlow = ai.defineFlow(
  {
    name: 'recommendRoutesAndBusesFlow',
    inputSchema: RecommendRoutesAndBusesInputSchema,
    outputSchema: RecommendRoutesAndBusesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
