'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { addUser, findUserByEmail } from '@/lib/users';

// --- Registration ---
const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export type RegisterState = {
  message?: string;
  errors?: z.ZodIssue[];
  success?: boolean;
};

export async function registerAction(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
  const validatedFields = registerSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  const { email, password, name, phone } = validatedFields.data;

  try {
    addUser({ email, password, name, phone });
    return { success: true, message: 'Registration successful! You can now log in.' };
  } catch (e: any) {
    return { message: e.message, success: false };
  }
}

// --- Login ---
const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export type LoginState = {
  message?: string;
  errors?: z.ZodIssue[];
};

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const validatedFields = loginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed.',
    };
  }

  const { email, password } = validatedFields.data;

  const existingUser = findUserByEmail(email);

  if (!existingUser) {
    return { message: 'No account found with this email. Please register.' };
  }

  // NOTE: In a real app, you would hash the password and compare the hash.
  // For this prototype, we are comparing plain text passwords.
  if (existingUser.password !== password) {
    return { message: 'Incorrect password. Please try again.' };
  }
  
  // On successful login, redirect to the HR dashboard.
  redirect('/dashboard/hr');
}