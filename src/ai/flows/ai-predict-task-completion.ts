'use server';
/**
 * @fileOverview An AI agent that predicts task completion times based on task descriptions,
 * historical data, and team member availability.
 *
 * - predictTaskCompletion - A function that predicts the task completion time.
 * - PredictTaskCompletionInput - The input type for the predictTaskCompletion function.
 * - PredictTaskCompletionOutput - The return type for the predictTaskCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictTaskCompletionInputSchema = z.object({
  taskDescription: z.string().describe('Detailed description of the task.'),
  historicalData: z
    .string()
    .describe(
      'Historical data related to similar tasks, including past completion times and any relevant notes.'
    ),
  teamAvailability: z
    .string()
    .describe('Information on the availability of team members who could be assigned to the task.'),
});
export type PredictTaskCompletionInput = z.infer<typeof PredictTaskCompletionInputSchema>;

const PredictTaskCompletionOutputSchema = z.object({
  estimatedCompletionTime: z
    .string()
    .describe('Estimated time for task completion (e.g., "3 days", "1 week", "2-3 weeks").'),
  confidenceLevel: z
    .string()
    .describe(
      'Confidence level in the estimate (e.g., "High", "Medium", "Low"), based on the available data.'
    ),
  rationale: z
    .string()
    .describe(
      'Brief explanation of the factors influencing the estimated completion time, such as task complexity or team member expertise.'
    ),
});
export type PredictTaskCompletionOutput = z.infer<typeof PredictTaskCompletionOutputSchema>;

export async function predictTaskCompletion(
  input: PredictTaskCompletionInput
): Promise<PredictTaskCompletionOutput> {
  return predictTaskCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictTaskCompletionPrompt',
  input: {schema: PredictTaskCompletionInputSchema},
  output: {schema: PredictTaskCompletionOutputSchema},
  prompt: `You are an AI assistant that predicts task completion times for project management.

  Based on the task description, historical data of similar tasks, and the team's availability, provide an estimated completion time, a confidence level for that estimate, and a rationale for your prediction.

  Task Description: {{{taskDescription}}}
  Historical Data: {{{historicalData}}}
  Team Availability: {{{teamAvailability}}}

  Provide your response as a JSON object matching the following schema:
  { 
    "estimatedCompletionTime": "estimated completion time",
    "confidenceLevel": "confidence level",
    "rationale": "rationale"
  }`,
});

const predictTaskCompletionFlow = ai.defineFlow(
  {
    name: 'predictTaskCompletionFlow',
    inputSchema: PredictTaskCompletionInputSchema,
    outputSchema: PredictTaskCompletionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
