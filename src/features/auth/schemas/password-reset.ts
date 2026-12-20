import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod/mini';

const passwordResetSchema = z.object({
  email: z.email('Enter a valid email'),
});

export type PasswordResetInput = z.infer<typeof passwordResetSchema>;

export const passwordResetResolver = zodResolver(passwordResetSchema);
