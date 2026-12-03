import { z } from 'zod';

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number (starts with 6–9).');

export const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Enter the 6-digit OTP sent to your phone.');

export const phoneAuthSchema = z.object({
  phone: phoneSchema,
});

export const emailLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Enter the email linked to your RouteBuddy account.'),
});

export const onboardingSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  homeZoneId: z.string().optional(),
  companyName: z.string().optional(),
  vehicleNumber: z.string().optional(),
});

export type PhoneAuthForm = z.infer<typeof phoneAuthSchema>;
export type EmailLoginForm = z.infer<typeof emailLoginSchema>;
export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;
export type OnboardingForm = z.infer<typeof onboardingSchema>;
