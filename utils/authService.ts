import { z } from 'zod';
import axiosInstance from './axiosInstance';
import { UserType } from '@/schemas/user';

export const signUp = (values: UserType) =>
  axiosInstance.post('/api/auth/sign-up', values).then(res => res.data);

// export const forgotPassword = (values: z.infer<typeof ForgotPasswordSchema>) =>
//   axiosInstance.post('/api/auth/forgot-password', values).then(res => res.data);

// export const resetPassword = (values: z.infer<typeof ResetPasswordSchema>) =>
//   axiosInstance.post('/api/auth/reset-password', values).then(res => res.data);