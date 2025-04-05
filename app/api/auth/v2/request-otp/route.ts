import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { NextResponse } from "next/server";
import crypto from "crypto";

export const POST = async (req: Request) => {
    await connectDB();

    try {
        const { email } = await req.json();

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
        }

        // Generate a 6-digit OTP
        const otp = crypto.randomInt(100000, 999999).toString();
        user.resetPasswordToken = otp;
        user.resetPasswordExpires = Date.now() + 5 * 60 * 1000; // Expires in 5 minutes

        await user.save();

        // Send OTP via email (Replace with actual email sending)
        console.log(`Your OTP is: ${otp}`); // Replace with Nodemailer or other email service

        return NextResponse.json({ success: true, message: "OTP sent to your email!" });

    } catch (error) {
        return errorHandler(error);
    }
};
