import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod/mini';

export const loginSchema = z.object({
  email: z.email('Enter a valid email').check(z.trim()),
  password: z
    .string()
    .check(z.minLength(8, 'Password must be at least 8 characters')),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const loginResolver = zodResolver(loginSchema);
