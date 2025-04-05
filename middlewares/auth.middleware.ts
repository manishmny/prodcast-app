import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { User } from "@/models";

interface AuthenticatedRequest extends NextRequest {
    user?: any;
}

// export const authMiddleware = (handler: any) => {
export const authMiddleware = (handler: (req: AuthenticatedRequest, ...args: any) => Promise<NextResponse>, role?: string) => {
    return async (req: NextRequest, ...args: any) => {
        try {
            const authHeader = req.headers.get("authorization");

            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return NextResponse.json(
                    { success: false, message: "Unauthorized: No token provided" },
                    { status: 401 }
                );
            }

            const token = authHeader.split(" ")[1];
            const secret = process.env.JWT_SECRET;

            if (!secret) {
                return NextResponse.json(
                    { success: false, message: "Server error: JWT_SECRET not found" },
                    { status: 500 }
                );
            }

            const decoded = jwt.verify(token, secret) as jwt.JwtPayload;
            const user = await User.findById(decoded.userId).select("-password");

            if (!user) {
                return NextResponse.json(
                    { success: false, message: "Unauthorized: User not found" },
                    { status: 401 }
                );
            }

            (req as AuthenticatedRequest).user = user;

            // Check for role if required
            if (role && user.role !== role) {
                return NextResponse.json(
                    { success: false, message: "Forbidden: You do not have permission" },
                    { status: 403 }
                );
            }

            return handler(req, ...args);
        } catch (error) {
            return NextResponse.json(
                { success: false, message: "Unauthorized: Invalid token" },
                { status: 401 }
            );
        }
    };
};
