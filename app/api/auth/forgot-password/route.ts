import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { NextResponse } from "next/server";
import crypto from "crypto";
import { ForgotPasswordType, userSchema } from "@/schemas/user";

export const POST = async (req: Request) => {
    await connectDB();

    try {
        const body: ForgotPasswordType = await req.json();

        const parsed = userSchema.pick({ email: true}).safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { email } = parsed.data;

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ success: false, message: "Please provide correct email address" }, { status: 404 });
        }

        // Generate token and expiry time
        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 3600000; // 1 hour expiry

        await user.save();

        // Send email with reset link (use a real email service)
        const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;
        console.log(`Reset Link: ${resetLink}`); // Replace with actual email sending logic

        return NextResponse.json({ success: true, message: "Password reset link sent!" });

    } catch (error) {
        return errorHandler(error);
    }
};
