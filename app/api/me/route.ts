import { connectDB } from "@/database/mongodb";
import { User } from "@/models";
import { errorHandler } from "@/middlewares/error.middleware";
import { NextResponse } from "next/server";
import { authMiddleware } from "@/middlewares/auth.middleware";

interface AuthRequest extends Request {
    user?: any;
}

export const GET = authMiddleware(async (req: AuthRequest) => {
    await connectDB();

    try {
        const userId = req.user?._id; // Provided by auth middleware

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }

        const user = await User.findById(userId).select("-password"); // Exclude password for security
        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: user });

    } catch (error) {
        return errorHandler(error);
    }
});
