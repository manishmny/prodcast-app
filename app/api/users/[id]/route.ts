import { connectDB } from "@/database/mongodb";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { errorHandler } from "@/middlewares/error.middleware";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

interface UserRequest extends NextRequest {
  user?: any;
}

// export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
export const GET = authMiddleware(async (req: UserRequest, { params }: { params: { id: string } }) => {

  await connectDB();

  try {

    const { id } = await params;

    const userId = req.user._id;
    const userRole = req.user.role;

    const user = await User.findById(id).select("-password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    if (user._id.toString() !== userId.toString() && userRole !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden: You do not have permission" },
        { status: 403 }
      );
    }

    return NextResponse.json({ success: true, data: user }, { status: 200 });

  } catch (error) {
    return errorHandler(error);
  }
});
