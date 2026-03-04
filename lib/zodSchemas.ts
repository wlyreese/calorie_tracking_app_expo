import * as z from 'zod';

export const createAccountStepSchema = z.object({
    firstName: z.string().min(1, "First name must be atleast one character long"),
    lastName: z.string().min(1, "Last name must be atleast one character long"),
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be atleast 8 characters"),
    confirmPassword: z.string().min(8, "Password must be atleast 8 characters")
})
.refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
})

export const genderStepSchema = z.object({
  gender: z.enum(["male", "female"], {
    errorMap: () => ({ message: "You must select an option" })
  }).nullable()
});

export const workoutFrequencyStep = z.object({
  activityLevel: z.enum(["very_active", "active", "light", "sedentary"], {
    errorMap: () => ({ message: "You must select an option" })
  })
});

export const unitsStep = z.object({
  units: z.enum(["imperial", "metric"], {
    errorMap: () => ({ message: "You must select an option" })
  })
});