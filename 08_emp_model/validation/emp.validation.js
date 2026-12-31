

import { z } from "zod";

export const employeeSchema = z.object({
  empName: z.string().min(2),
  email: z.string().email(),
  salary: z.coerce.number().min(0),
  designation: z.enum([
    "HR",
    "Manager",
    "Developer",
    "Designer",
    "Employee",
  ]),
  phoneNumber: z.string().regex(/^[0-9]{10}$/),
});

export const updateEmployeeSchema = employeeSchema.partial();
