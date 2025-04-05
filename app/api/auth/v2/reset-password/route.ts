import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { hash } from "bcryptjs";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
    await connectDB();

    try {
        const { email, otp, newPassword } = await req.json();

        const user = await User.findOne({
            email,
            otp,
            otpExpires: { $gt: Date.now() },
        });

        if (!user) {
            return NextResponse.json({ success: false, message: "Invalid or expired OTP" }, { status: 400 });
        }

        // Hash new password
        user.password = await hash(newPassword, 10);
        user.otp = undefined;
        user.otpExpires = undefined;

        await user.save();

        return NextResponse.json({ success: true, message: "Password reset successfully" });

    } catch (error) {
        return errorHandler(error);
    }
};
