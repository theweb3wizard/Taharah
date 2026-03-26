'use server';
/**
 * @fileOverview A GenAI flow for providing contextual explanations for Zakat rulings and calculations.
 *
 * - explainZakatRationale - A function that handles the explanation process.
 * - ExplainZakatRationaleInput - The input type for the explainZakatRationale function.
 * - ExplainZakatRationaleOutput - The return type for the explainZakatRationale function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainZakatRationaleInputSchema = z.object({
  fiqhSchool: z
    .string()
    .describe(
      'The selected Islamic jurisprudence school (e.g., Hanafi, Maliki, Shafi\'i, Hanbali).'
    ),
  zakatTopic: z
    .string()
    .describe(
      'The specific Zakat ruling or calculation topic for which an explanation is requested (e.g., "Zakat on gold", "Nisab for cash", "Zakat on shares").'
    ),
  userQuestion: z
    .string()
    .optional()
    .describe('An optional specific question from the user to tailor the explanation.'),
});
export type ExplainZakatRationaleInput = z.infer<typeof ExplainZakatRationaleInputSchema>;

const ExplainZakatRationaleOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A clear, contextual explanation of the Zakat ruling or calculation, based on the selected Fiqh school, drawing from classical and modern scholarly texts.'
    ),
});
export type ExplainZakatRationaleOutput = z.infer<typeof ExplainZakatRationaleOutputSchema>;

export async function explainZakatRationale(
  input: ExplainZakatRationaleInput
): Promise<ExplainZakatRationaleOutput> {
  return explainZakatRationaleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainZakatRationalePrompt',
  input: {schema: ExplainZakatRationaleInputSchema},
  output: {schema: ExplainZakatRationaleOutputSchema},
  prompt: `You are an expert Islamic scholar specializing in Fiqh (Islamic jurisprudence) and Zakat rulings. Your task is to provide a clear, contextual, and comprehensive explanation for a specific Zakat ruling or calculation.

The explanation must be based on the **{{{fiqhSchool}}}** school of thought, drawing from classical and modern scholarly texts.

**Topic to Explain**: {{{zakatTopic}}}

{{#if userQuestion}}
**Specific User Question**: {{{userQuestion}}}
Please address this question directly within your explanation.
{{/if}}

Ensure the explanation covers:
1.  The ruling itself.
2.  The underlying religious principles and evidences (e.g., from Quran, Sunnah, consensus, analogy) relevant to the {{{fiqhSchool}}} perspective.
3.  Practical implications or considerations for the calculation.

Your response should be empathetic, easy to understand for a layperson, and instill confidence in their Zakat obligations. Do not provide legal advice, but rather religious guidance.`,
});

const explainZakatRationaleFlow = ai.defineFlow(
  {
    name: 'explainZakatRationaleFlow',
    inputSchema: ExplainZakatRationaleInputSchema,
    outputSchema: ExplainZakatRationaleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
