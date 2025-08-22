import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(3, 'Минимум 3 символа'),
  password: z.string().min(6, 'Минимум 8 символов'),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Минимум 3 символа')
      .max(20, 'Максимум 20 символов')
      .regex(/^[a-zA-Z0-9_]+$/, 'Можно только латинские буквы, цифры и "_"'),

    password: z
      .string()
      .min(8, 'Пароль должен содержать минимум 8 символов')
      .max(32, 'Пароль слишком длинный')
      .regex(/[A-Z]/, 'Пароль должен содержать хотя бы одну заглавную букву')
      .regex(/[a-z]/, 'Пароль должен содержать хотя бы одну строчную букву')
      .regex(/[0-9]/, 'Пароль должен содержать хотя бы одну цифру')
      .regex(
        /[@$!%*?&]/,
        'Пароль должен содержать хотя бы один спецсимвол (@$!%*?&)'
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Пароли не совпадают',
  });

export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
