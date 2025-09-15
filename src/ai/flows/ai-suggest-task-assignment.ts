'use server';

/**
 * @fileOverview AI-powered task assignment suggestions.
 *
 * This flow suggests suitable team members for task assignments by analyzing task descriptions and team member skill sets.
 * - suggestTaskAssignment - A function that suggests team members for a given task.
 * - SuggestTaskAssignmentInput - The input type for the suggestTaskAssignment function.
 * - SuggestTaskAssignmentOutput - The return type for the suggestTaskAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTaskAssignmentInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('The description of the task to be assigned.'),
  teamMemberSkills: z
    .array(z.object({name: z.string(), skills: z.array(z.string())}))
    .describe('An array of team members with their respective skills.'),
});
export type SuggestTaskAssignmentInput = z.infer<
  typeof SuggestTaskAssignmentInputSchema
>;

const SuggestTaskAssignmentOutputSchema = z.object({
  suggestedTeamMembers: z
    .array(z.string())
    .describe(
      'An array of suggested team member names who are suitable for the task.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested team member assignments, based on the task description and skills.'
    ),
});
export type SuggestTaskAssignmentOutput = z.infer<
  typeof SuggestTaskAssignmentOutputSchema
>;

export async function suggestTaskAssignment(
  input: SuggestTaskAssignmentInput
): Promise<SuggestTaskAssignmentOutput> {
  return suggestTaskAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTaskAssignmentPrompt',
  input: {schema: SuggestTaskAssignmentInputSchema},
  output: {schema: SuggestTaskAssignmentOutputSchema},
  prompt: `You are an AI assistant that suggests suitable team members for task assignments.

  Analyze the task description and the skills of the available team members to determine the best candidates for the task.

  Task Description: {{{taskDescription}}}

  Team Members and Skills:
  {{#each teamMemberSkills}}
  - Name: {{this.name}}, Skills: {{this.skills}}
  {{/each}}

  Based on the task description and team member skills, suggest the most suitable team members for the task. Provide a reasoning for your suggestions.

  Format your response as follows:
  Suggested Team Members: [team member names]
  Reasoning: [explanation of why these team members are suitable]`,
});

const suggestTaskAssignmentFlow = ai.defineFlow(
  {
    name: 'suggestTaskAssignmentFlow',
    inputSchema: SuggestTaskAssignmentInputSchema,
    outputSchema: SuggestTaskAssignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
