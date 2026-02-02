import { z } from "zod";
import { ERROR_MESSAGES } from "@/lib/constants";

export const searchSchema = z.object({
  pokemonName: z
    .string()
    .min(1, { message: ERROR_MESSAGES.SEARCH_REQUIRED })
    .trim()
    .toLowerCase(),
});

export type SearchFormValues = z.infer<typeof searchSchema>;
