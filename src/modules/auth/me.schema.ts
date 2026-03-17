import { z } from 'zod'

export const meResponseSchema = z.object({
  user: z
    .object({
      id: z.string(),
      email: z.string().optional(),
      name: z.string().optional(),
    })
    .nullable(),

  sessionId: z.string().nullable(),

  timestamp: z.string(),
})
