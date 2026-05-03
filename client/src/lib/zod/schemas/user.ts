import { z } from "zod"

const UpdateUserValidation = z.object({
  id: z.string(),
  username: z.string().min(3).trim(),
  email: z.email().min(5).trim().toLowerCase(),
  about_me: z.string().min(5).max(500).trim(),
})

export { UpdateUserValidation }
