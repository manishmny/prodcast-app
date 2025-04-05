import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export const POST = async (req: NextRequest) => {
  try {
    const { refreshToken } = await req.json();

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, message: "No refresh token provided" },
        { status: 401 }
      );
    }

    // Verify the refresh token using the refresh token secret
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!);
    const userId = (decoded as any).userId;

    // Generate a new access token
    const newAccessToken = jwt.sign(
      { userId },
      process.env.JWT_SECRET!,
      { expiresIn: "10m" } // e.g., "15m"
    );

    return NextResponse.json({ success: true, accessToken: newAccessToken });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid or expired refresh token" },
      { status: 403 }
    );
  }
};
