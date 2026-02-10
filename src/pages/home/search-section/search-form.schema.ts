import { z } from 'zod';

export const searchFormData = z.object({
  capacity: z.number().optional(),
  price: z.number().optional(),

  newOrUsed: z
    .string()
    .transform((v) => (v === '' ? undefined : v))
    .optional(),

  sortingBy: z
    .string()
    .transform((v) => (v === '' ? undefined : v))
    .optional(),
});

export type SearchFormData = z.infer<typeof searchFormData>;
