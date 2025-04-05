import { connectDB } from "@/database/mongodb";
import { errorHandler } from "@/middlewares/error.middleware";
import { Category, Podcast } from "@/models";
import { podcastSchema, PodcastType } from "@/schemas/podcast";
import { NextRequest, NextResponse } from "next/server";

interface PodcastRequest extends NextRequest {
    user?: any;
}

export const POST = async (req: PodcastRequest) => {
    await connectDB();

    try {
        const body: PodcastType = await req.json();

        // Validate request using Zod
        const parsed = podcastSchema.safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { title, description, audioUrl, imageUrl, category, tags, duration } = parsed.data;

        const userId = req.user._id;

        const existingCategory = await Category.findById(category);
        if (!existingCategory) {
            return NextResponse.json(
                { success: false, message: "Category not found" },
                { status: 404 }
            );
        }

        const isPublished = req.user.role === "admin";

        const podcast = await Podcast.create({
            title,
            description,
            audioUrl,
            imageUrl,
            category,
            tags,
            duration,
            user: userId,
            isPublished: isPublished ?? false,
        });

        return NextResponse.json(
            { success: true, message: "Podcast created successfully", data: podcast as PodcastType },
            { status: 201 }
        );

    } catch (error) {
        return errorHandler(error);
    }
}

export const GET = async (req: PodcastRequest) => {
    await connectDB();

    try {

        const podcasts = await Podcast.find({ isPublished: true })
            .populate("user", "username email")
            .populate("category", "name description");

        return NextResponse.json(
            { success: true, data: podcasts as PodcastType[] },
            { status: 200 }
        )

    } catch (error) {
        return errorHandler(error);
    }
}