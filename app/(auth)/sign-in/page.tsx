"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoadingOverlay from "@/components/LoadingOverlay";
import { toast } from "sonner";
import Link from "next/link";
import { Separator } from "@/components/ui/separator"
import { signInSchema, SignInType } from "@/schemas/user";
import { useAuth } from "@/hooks/useAuth";


const SignIn = () => {
    const { signIn } = useAuth();

    // ✅ Initialize form
    const form = useForm<SignInType>({
        resolver: zodResolver(signInSchema),
        defaultValues: { email: "", password: "" },
    });

    // ✅ Handle form submission
    async function onSubmit(values: SignInType) {
        signIn.mutate(values)
        // setIsLoading(true);
        // // setError("");

        // const result = await signIn("credentials", {
        //     email: values.email,
        //     password: values.password,
        //     redirect: false,
        // });

        // setIsLoading(false);

        // if (result?.error) {
        //     toast.error(result.error)
        // } else {
        //     toast.success("Login successful");
        //     router.push("/");
        // }
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <LoadingOverlay isLoading={signIn.isPending} />
            <Card className="w-full max-w-md shadow-lg bg-black-3 text-white-1 mx-6">
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            {/* Email Field */}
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

                            {/* Password Field */}
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col gap-2.5">
                                        <FormLabel className="text-16 font-bold text-white-1">Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Password" type="password" {...field} className="input-class focus-visible:ring-orange-1" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="text-end">
                                <Link href={"/forgot-password"} className="text-white-1 text-xs">Forgot passwod?</Link>
                            </div>
                            <Button type="submit" disabled={signIn.isPending} className="w-full bg-orange-1 text-white-1">Login</Button>
                        </form>
                    </Form>

                    <div className="flex gap-2.5 justify-center items-center my-8 mx-6">
                        <Separator className="!w-1/2" />
                        <span>OR</span>
                        <Separator className="!w-1/2" />
                    </div>

                    <div>
                        <p className="text-16">Don&apos;t have an account? <Link href={"/sign-up"} className="text-orange-1 underline">Create account</Link></p>
                    </div>

                </CardContent>
            </Card>
        </div>
    )
}

export default SignIn;
