import { connectDB } from "@/database/mongodb";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { errorHandler } from "@/middlewares/error.middleware";
import { User } from "@/models";
import { NextRequest, NextResponse } from "next/server";

export const GET = authMiddleware(async (req: NextRequest) => {
    await connectDB();

    try {
        const users = await User.find().select("-password");

        return NextResponse.json(
            { status: true, data: users },
            { status: 200 }
        )

    } catch (error) {
        return errorHandler(error);
    }
}, "admin");