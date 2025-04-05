import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken"
import { connectDB } from '@/database/mongodb';
import { errorHandler } from '@/middlewares/error.middleware';
import mongoose from 'mongoose';
import { userSchema, UserType } from '@/schemas/user';
import { User } from '@/models';

export async function POST(req: NextRequest) {

    await connectDB();

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        // Extract body correctly in App Router
        const body: UserType = await req.json();

        // Validate request using Zod
        const parsed = userSchema.safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { username, email, password } = parsed.data;

        const existingUser = await User.findOne({ email }).session(session);
        if (existingUser) {
            // throw new Error("User already exists");
            return NextResponse.json(
                { success: false, message: "User already exists" },
                { status: 409 }
            )
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create([{ username, email, password: hashedPassword }], { session });

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: newUsers[0]._id
            },
            process.env.JWT_SECRET!,
            { expiresIn: "7d" });

        await session.commitTransaction();
        session.endSession();

        return NextResponse.json(
            {
                status: true,
                message: 'User created successfully',
                token,
                user: newUsers[0]
            },
            { status: 201 });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        return errorHandler(error);
    }
}
