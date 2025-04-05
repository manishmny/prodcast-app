import { useMutation, useQueryClient } from '@tanstack/react-query';
import { signIn as nextAuthSignIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AuthApiClient } from '@/utils';
import { SignInType, UserType } from '@/schemas/user';

export function useAuth() {
    const router = useRouter();
    const queryClient = useQueryClient();

    return {
    signUp: useMutation({
        mutationFn: async (values: UserType) => {
            const response = await AuthApiClient.signUp(values);
            return response;
        },
        onSuccess: async (data, values) => {
            if (data.token) {
                // ✅ Automatically log in after sign-up
                const result = await nextAuthSignIn("credentials", {
                    email: values.email,
                    password: values.password,
                    redirect: false,
                });

                if (result?.error) {
                    toast.error("Auto-login failed. Please sign in.");
                } else {
                    router.push("/");
                }
            }
        },
        onError: (error: any) => {
            toast.error(error.message || 'Sign-up failed');
        },
    }),

    signIn: useMutation({
        mutationFn: async (values: SignInType) => {
            const result = await nextAuthSignIn('credentials', { ...values, redirect: false });
            return result;
        },
        onSuccess: () => {
            toast.success('Login successful');
            router.push('/');
        },
        onError: (error: any) => {
            toast.error(error.message);
        },
    }),
}

// const signIn = useMutation(
//     async (values: { email: string; password: string }) => {
//         const result = await nextAuthSignIn('credentials', { ...values, redirect: false });
//         if (result?.error) throw new Error(result.error);
//         return result;
//     },
//     {
//         onSuccess: () => {
//             toast.success('Login successful');
//             router.push('/');
//         },
//         onError: (error: any) => {
//             toast.error(error.message);
//         },
//     }
// );

// const forgotPassword = useMutation(forgotPasswordRequest, {
//     onSuccess: (data: any) => {
//         toast.success(data.message);
//         router.push('/sign-in');
//     },
//     onError: (error: any) => {
//         toast.error(error.message || 'Request failed');
//     },
// });

// const resetPassword = useMutation(resetPasswordRequest, {
//     onSuccess: (data: any) => {
//         toast.success(data.message);
//         router.push('/sign-in');
//     },
//     onError: (error: any) => {
//         toast.error(error.message || 'Request failed');
//     },
// });

// return {
    // signUp: signUp,
    // signIn: signIn,
    // forgotPassword: forgotPassword,
    // resetPassword: resetPassword,
// };
}
