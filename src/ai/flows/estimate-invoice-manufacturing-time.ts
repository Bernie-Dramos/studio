// src/ai/flows/estimate-invoice-manufacturing-time.ts
'use server';
/**
 * @fileOverview Estimates invoice details including manufacturing time using AI.
 *
 * - estimateInvoiceManufacturingTime - A function that estimates invoice details.
 * - EstimateInvoiceManufacturingTimeInput - The input type for the estimateInvoiceManufacturingTime function.
 * - EstimateInvoiceManufacturingTimeOutput - The return type for the estimateInvoiceManufacturingTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EstimateInvoiceManufacturingTimeInputSchema = z.object({
  productDescription: z.string().describe('Description of the product to be manufactured.'),
  quantity: z.number().describe('Quantity of the product to be manufactured.'),
  currentManufacturingProcess: z.string().describe('Current manufacturing process being used.'),
  newProcessDescription: z.string().optional().describe('Description of any new manufacturing process being considered.'),
  deadline: z.string().describe('The target deadline for the manufacturing.'),
});
export type EstimateInvoiceManufacturingTimeInput = z.infer<
  typeof EstimateInvoiceManufacturingTimeInputSchema
>;

const EstimateInvoiceManufacturingTimeOutputSchema = z.object({
  estimatedManufacturingTime: z
    .string()
    .describe('Estimated manufacturing time in days.'),
  estimatedCost: z.number().describe('Estimated cost of manufacturing.'),
  estimatedCompletionDate: z.string().describe('Estimated completion date.'),
  reasoning: z
    .string()
    .describe(
      'Reasoning for the estimated manufacturing time, cost, and completion date.'
    ),
});
export type EstimateInvoiceManufacturingTimeOutput = z.infer<
  typeof EstimateInvoiceManufacturingTimeOutputSchema
>;

export async function estimateInvoiceManufacturingTime(
  input: EstimateInvoiceManufacturingTimeInput
): Promise<EstimateInvoiceManufacturingTimeOutput> {
  return estimateInvoiceManufacturingTimeFlow(input);
}

const estimateInvoiceManufacturingTimePrompt = ai.definePrompt({
  name: 'estimateInvoiceManufacturingTimePrompt',
  input: {
    schema: EstimateInvoiceManufacturingTimeInputSchema,
  },
  output: {
    schema: EstimateInvoiceManufacturingTimeOutputSchema,
  },
  prompt: `You are an expert in manufacturing and logistics. You will estimate the manufacturing time, cost, and completion date for a product based on the provided information.

Product Description: {{{productDescription}}}
Quantity: {{{quantity}}}
Current Manufacturing Process: {{{currentManufacturingProcess}}}
New Process Description (if any): {{{newProcessDescription}}}
Deadline: {{{deadline}}}

Consider all factors, including the complexity of the product, the efficiency of the current manufacturing process, the impact of any new processes, and the urgency of the deadline. Provide a well-reasoned estimate.

Ensure that the estimatedCompletionDate is a string representation of a date that follows ISO 8601 format.
`,
});

const estimateInvoiceManufacturingTimeFlow = ai.defineFlow(
  {
    name: 'estimateInvoiceManufacturingTimeFlow',
    inputSchema: EstimateInvoiceManufacturingTimeInputSchema,
    outputSchema: EstimateInvoiceManufacturingTimeOutputSchema,
  },
  async input => {
    const {output} = await estimateInvoiceManufacturingTimePrompt(input);
    return output!;
  }
);
