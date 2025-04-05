"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoadingOverlay from "@/components/LoadingOverlay";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { userSchema, UserType } from "@/schemas/user";


const SignUp = () => {

    const {signUp} = useAuth();

    // ✅ Initialize form
    const form = useForm<UserType>({
        resolver: zodResolver(userSchema),
        defaultValues: { username: "", email: "", password: "" },
    });

    // ✅ Handle sign-up
    // const { mutate: signUp, isPending } = useMutation({
    //     mutationFn: async (values: z.infer<typeof formSchema>) => {
    //         const response = await fetch("/api/auth/sign-up", {
    //             method: "POST",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify(values),
    //         });

    //         if (!response.ok) {
    //             const errorData = await response.json();
    //             throw new Error(errorData.message || "Sign-up failed");
    //         }

    //         return response.json();
    //     },
    //     onSuccess: async (data) => {
    //         if (data.token) {
    //             // ✅ Automatically log in after sign-up
    //             const result = await signIn("credentials", {
    //                 email: form.getValues("email"),
    //                 password: form.getValues("password"),
    //                 redirect: false,
    //             });

    //             if (result?.error) {
    //                 toast.error("Auto-login failed. Please sign in.");
    //             } else {
    //                 router.push("/");
    //             }
    //         }
    //     },
    //     onError: (error: any) => {
    //         toast.error(error.message);
    //     },
    // });


    // ✅ Handle form submission
    async function onSubmit(values: UserType) {
        signUp.mutate(values);
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <LoadingOverlay isLoading={signUp.isPending} />
            <Card className="w-full max-w-md shadow-lg bg-black-3 text-white-1 mx-6">
                <CardHeader>
                    <CardTitle>Sign Up</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            {/* Username Field */}
                            <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                    <FormItem className='flex flex-col gap-2.5'>
                                        <FormLabel className='text-16 font-bold text-white-1'>Username</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Username" {...field} className="input-class focus-visible:ring-orange-1" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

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
                            <Button type="submit" disabled={signUp.isPending} className="w-full bg-orange-1 text-white-1">Sign Up</Button>
                        </form>
                    </Form>

                    <div className="flex gap-2.5 justify-center items-center my-8 mx-6">
                        <Separator className="!w-1/2" />
                        <span>OR</span>
                        <Separator className="!w-1/2" />
                    </div>

                    <div>
                        <p className="text-16">Already have an account. <Link href={"/sign-in"} className="text-orange-1 underline">Login</Link></p>
                    </div>


                </CardContent>
            </Card>
        </div>
    )
}

export default SignUp;
