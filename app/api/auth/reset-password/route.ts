import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { genSalt, hash } from "bcryptjs";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
    await connectDB();

    try {
        const { token, newPassword } = await req.json();

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() },
        });

        if (!user) {
            return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 400 });
        }

        // Generate salt and hash new password
        const salt = await genSalt(10);
        user.password = await hash(newPassword, salt);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return NextResponse.json({ success: true, message: "Password reset successfully" });

    } catch (error) {
        return errorHandler(error);
    }
};
