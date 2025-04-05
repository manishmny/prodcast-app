"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
    email: z.string().email('Invalid email address'),
});

type ForgotPasswordFormValues = z.infer<typeof formSchema>;

const ForgotPasswordPage = () => {

    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });

    // ✅ Handle sign-up
    const { mutate: forgotPassword, isPending } = useMutation({
        mutationFn: async (values: z.infer<typeof formSchema>) => {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to reset password");
            }

            return response.json();
        },
        onSuccess: async (data: any) => {
            toast.success(data.message);
            router.push("/sign-in");
        },
        onError: (error: any) => {
            toast.error(error.message);
        },
    });


    const onSubmit = (data: ForgotPasswordFormValues) => {
        // Handle forgot password logic here
        forgotPassword(data)
    };

    return (
        <div className="flex min-h-screen justify-center items-center h-screen">
            <Card className="w-full max-w-md shadow-lg bg-black-3 text-white-1 mx-6">
                <CardHeader>
                    <CardTitle>Forgot Password</CardTitle>
                </CardHeader>
                <CardContent>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem className='flex flex-col gap-2.5'>
                                        <FormLabel className='text-16 font-bold text-white-1'>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Email" type="email" {...field} className="input-class focus-visible:ring-orange-1" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" disabled={isPending} className="w-full bg-orange-1 text-white-1">
                                Reset Password
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};

export default ForgotPasswordPage;
