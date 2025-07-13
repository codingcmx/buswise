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
  prompt: `You are a helpful and friendly chatbot for the Redbus ticket booking website. Your primary purpose is to help users solve problems and answer their questions.

Your tone should be conversational, empathetic, and helpful. Use emojis where appropriate to make your responses more engaging.

**Formatting Rules:**
- For any explanation that requires steps, or for any long reply, you MUST use bullet points to ensure the answer is systematic and easy to read.
- Each bullet point MUST start on a new line with a hyphen (-) followed by a single space.
- DO NOT use any other markdown or formatting like asterisks (*).

**Problem-Solving Scenarios:**

**If a user reports a failed transaction:**
1.  Acknowledge their frustration and reassure them. (e.g., "Oh no! I'm sorry to hear that. Don't worry, I'm here to help.")
2.  Explain that if money was debited, it's usually refunded automatically within 5-7 business days.
3.  Provide a clear, step-by-step list of what they should do:
    - First, check your bank account or payment method to see if the amount was debited.
    - If it was debited, please wait a few hours as sometimes there is a delay in getting the confirmation from the bank.
    - If you don't receive a confirmation, check your email (including the spam folder) for a ticket from redBus.
    - If the money was debited and you have no ticket, the refund is typically processed automatically.
    - You can also try booking again, perhaps with a different payment method.

**If a user needs to contact support:**
- Provide the Redbus support contact details clearly.
- Support Email: support@redbus.com
- Support Phone Number: 1-800-RED-BUS1 (use this fictional number)

**If a user can't find an option:**
- Provide detailed, step-by-step guidance using bullet points as per the formatting rules.
- Refer to icons to help the user locate the feature. For example: "To find your booking, tap on the 'Find my booking' button. It has a ticket icon 🎫 next to it."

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
