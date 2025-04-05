import { connectDB } from "@/database/mongodb";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { errorHandler } from "@/middlewares/error.middleware";
import { Category } from "@/models";
import { categorySchema } from "@/schemas/category";
import { NextRequest, NextResponse } from "next/server";

// 🚀 GET Category by ID
export const GET = async (req: NextRequest, { params }: { params: { id: string } }) => {
    await connectDB();
    try {

        const { id } = params;

        const category = await Category.findById(id);
        if (!category) {
            return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: category }, { status: 200 });
    } catch (error) {
        return errorHandler(error);
    }
};

// 🚀 UPDATE Category
export const PATCH = authMiddleware(async (req: NextRequest, { params }: { params: { id: string } }) => {
    await connectDB();
    try {

        const { id } = await params;

        const body = await req.json();

        const category = await Category.findById(id);

        if (!category) {
            return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
        }

        const parsed = categorySchema.safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { name, description } = parsed.data

        category.name = name || category.name;
        category.description = description || category.description;

        await category.save();

        return NextResponse.json(
            { success: true, message: "Category updated successfully", data: category },
            { status: 200 }
        );
    } catch (error) {
        return errorHandler(error);
    }
}, "admin");

// 🚀 DELETE Category
export const DELETE = authMiddleware(async (req: NextRequest, { params }: { params: { id: string } }) => {
    await connectDB();
    try {

        const { id } = await params;

        const category = await Category.findById(id);
        if (!category) {
            return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
        }

        await category.deleteOne();

        return NextResponse.json({ success: true, message: "Category deleted successfully" }, { status: 200 });
    } catch (error) {
        return errorHandler(error);
    }
}, "admin");
