import { connectDB } from "@/database/mongodb";
import { errorHandler } from "@/middlewares/error.middleware";
import { SignInType, userSchema } from "@/schemas/user";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "@/models";

export async function POST(req: NextRequest) {
    await connectDB();

    try {

        const body: SignInType = await req.json();

        const parsed = userSchema.pick({ email: true, password: true }).safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { email, password } = parsed.data;

        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            )
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json(
                { success: false, message: "Invalid credentials" },
                { status: 401 }
            );
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
            expiresIn: "10m",
        });

        const refreshToken = jwt.sign(
            { userId: user._id },
            process.env.REFRESH_TOKEN_SECRET!,
            { expiresIn: "7d" } // or process.env.REFRESH_TOKEN_EXPIRES_IN if you set it
          );

        return NextResponse.json({
            success: true,
            message: "Login successful",
            data: {
                token,
                refreshToken,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                },
            },
        })

    } catch (error) {
        return errorHandler(error);
    }

}