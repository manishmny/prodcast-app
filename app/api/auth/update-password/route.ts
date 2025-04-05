import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { hash, compare, genSalt } from "bcryptjs";
import { NextResponse } from "next/server";
import { authMiddleware } from "@/middlewares/auth.middleware";

interface AuthRequest extends Request {
    user?: any;
}

export const POST = authMiddleware(async (req: AuthRequest) => {
    await connectDB();

    try {
        const { currentPassword, newPassword, confirmPassword } = await req.json();
        const userId = req.user?._id;

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }

        const user = await User.findById(userId);
        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
        }

        // Verify current password
        const isMatch = await compare(currentPassword, user.password);
        if (!isMatch) {
            return NextResponse.json({ success: false, message: "Incorrect current password" }, { status: 400 });
        }

        // Ensure new password and confirm password match
        if (newPassword !== confirmPassword) {
            return NextResponse.json({ success: false, message: "New password and confirm password do not match" }, { status: 400 });
        }

        // Generate salt and hash new password
        const salt = await genSalt(10);
        user.password = await hash(newPassword, salt);
        await user.save();

        return NextResponse.json({ success: true, message: "Password updated successfully" });

    } catch (error) {
        return errorHandler(error);
    }
});
