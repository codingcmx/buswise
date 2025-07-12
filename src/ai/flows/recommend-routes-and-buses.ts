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

const RecommendRoutesAndBusesOutputSchema = z.object({
  recommendation: z.string().describe('A detailed recommendation of bus routes and specific bus options, including departure/arrival times, duration, seat availability, and amenities.'),
});
export type RecommendRoutesAndBusesOutput = z.infer<typeof RecommendRoutesAndBusesOutputSchema>;

export async function recommendRoutesAndBuses(input: RecommendRoutesAndBusesInput): Promise<RecommendRoutesAndBusesOutput> {
  return recommendRoutesAndBusesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendRoutesAndBusesPrompt',
  input: {schema: RecommendRoutesAndBusesInputSchema},
  output: {schema: RecommendRoutesAndBusesOutputSchema},
  prompt: `You are a helpful AI assistant for a bus ticket booking website. A user is looking for bus routes.

  Based on the origin, destination, and travel date provided, recommend optimal bus routes and specific bus options. Provide detailed information about each bus, including departure/arrival times, duration, seat availability, and amenities. Ensure the recommendations are clear and easy to understand, so the user can make informed booking decisions.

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
