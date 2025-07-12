'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering user questions about bus routes, schedules, and amenities.
 *
 * - answerBusQuestion - A function that processes user questions and returns relevant information.
 * - AnswerBusQuestionInput - The input type for the answerBusQuestion function.
 * - AnswerBusQuestionOutput - The return type for the answerBusQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerBusQuestionInputSchema = z.object({
  question: z.string().describe('The user question about bus routes, schedules, or amenities.'),
});
export type AnswerBusQuestionInput = z.infer<typeof AnswerBusQuestionInputSchema>;

const AnswerBusQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type AnswerBusQuestionOutput = z.infer<typeof AnswerBusQuestionOutputSchema>;

export async function answerBusQuestion(input: AnswerBusQuestionInput): Promise<AnswerBusQuestionOutput> {
  return answerBusQuestionFlow(input);
}

const answerBusQuestionPrompt = ai.definePrompt({
  name: 'answerBusQuestionPrompt',
  input: {schema: AnswerBusQuestionInputSchema},
  output: {schema: AnswerBusQuestionOutputSchema},
  prompt: `You are a helpful chatbot for a bus ticket booking website. Answer the following question about bus routes, schedules, and amenities:

Question: {{{question}}}

Answer: `,
});

const answerBusQuestionFlow = ai.defineFlow(
  {
    name: 'answerBusQuestionFlow',
    inputSchema: AnswerBusQuestionInputSchema,
    outputSchema: AnswerBusQuestionOutputSchema,
  },
  async input => {
    const {output} = await answerBusQuestionPrompt(input);
    return output!;
  }
);
