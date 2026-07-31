import { z } from "zod";

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  department: z.string().min(1, "Please select a department"),
  preferredDate: z
    .string()
    .min(1, "Please choose a preferred date")
    .refine((date) => new Date(date) >= new Date(new Date().toDateString()), {
      message: "Please choose today or a future date"
    }),
  message: z.string().max(500, "Message is too long").optional()
});

export type AppointmentSchema = z.infer<typeof appointmentSchema>;
