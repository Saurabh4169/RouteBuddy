import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_NAME: z.string().default('RouteBuddy'),
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  VITE_USE_MOCK_API: z
    .string()
    .default('true')
    .transform((val) => val === 'true'),
  VITE_SUPABASE_URL: z.string().url().default('https://placeholder.supabase.co'),
  VITE_SUPABASE_ANON_KEY: z.string().min(1).default('placeholder-anon-key'),
  VITE_DEFAULT_CITY: z.string().default('Noida'),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors);
  throw new Error('Environment validation failed. Check .env configuration.');
}

export const env = parsed.data;
