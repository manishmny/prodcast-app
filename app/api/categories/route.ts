import { connectDB } from "@/database/mongodb";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { errorHandler } from "@/middlewares/error.middleware";
import { Category } from "@/models";
import { categorySchema } from "@/schemas/category";
import { NextRequest, NextResponse } from "next/server";

// 🚀 GET All Categories
export const GET = async () => {
    await connectDB();
    try {
        const categories = await Category.find();
        return NextResponse.json({ success: true, data: categories }, { status: 200 });
    } catch (error) {
        return errorHandler(error);
    }
};

// 🚀 CREATE a New Category
export const POST = authMiddleware(async (req: NextRequest) => {
    await connectDB();
    try {
        const body = await req.json();

        const parsed = categorySchema.safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { name, description } = parsed.data

        const category = await Category.create({ name, description });

        return NextResponse.json(
            { success: true, message: "Category created successfully", data: category },
            { status: 201 }
        );
    } catch (error) {
        return errorHandler(error);
    }
}, "admin");
