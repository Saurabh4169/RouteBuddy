import { z } from 'zod';

export const addEmployeeSchema = z.object({
  name: z.string().trim().min(2, 'Enter employee full name.'),
  department: z.string().trim().min(2, 'Enter department.'),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit mobile number.'),
  pickupZoneId: z.string().min(1),
  shiftTime: z.string().min(1),
});

export const createShiftSchema = z.object({
  title: z.string().trim().min(4, 'Enter route corridor title.'),
  officeHub: z.string().trim().min(3, 'Enter office hub.'),
  shiftTime: z.string().min(1),
  workingDays: z.string().min(1),
  totalSeats: z.coerce.number().min(4).max(32),
});

export type AddEmployeeForm = z.infer<typeof addEmployeeSchema>;
export type CreateShiftForm = z.infer<typeof createShiftSchema>;
