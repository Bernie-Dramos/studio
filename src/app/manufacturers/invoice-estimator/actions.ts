'use server';

import {
  estimateInvoiceManufacturingTime,
  type EstimateInvoiceManufacturingTimeInput,
  type EstimateInvoiceManufacturingTimeOutput,
} from '@/ai/flows/estimate-invoice-manufacturing-time';
import { z } from 'zod';

const EstimateInvoiceSchema = z.object({
  productDescription: z.string().min(10),
  quantity: z.coerce.number().min(1),
  currentManufacturingProcess: z.string().min(10),
  newProcessDescription: z.string().optional(),
  deadline: z.string().min(1),
});

type State = {
  data: EstimateInvoiceManufacturingTimeOutput | null;
  error: string | null;
};

export async function getInvoiceEstimation(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = EstimateInvoiceSchema.safeParse({
    productDescription: formData.get('productDescription'),
    quantity: formData.get('quantity'),
    currentManufacturingProcess: formData.get('currentManufacturingProcess'),
    newProcessDescription: formData.get('newProcessDescription'),
    deadline: formData.get('deadline'),
  });

  if (!validatedFields.success) {
    return { data: null, error: 'Invalid form data. Please check your inputs.' };
  }

  try {
    const result = await estimateInvoiceManufacturingTime(validatedFields.data as EstimateInvoiceManufacturingTimeInput);
    return { data: result, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: 'Failed to get estimation from AI. Please try again later.' };
  }
}
