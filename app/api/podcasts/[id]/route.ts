import { connectDB } from "@/database/mongodb";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { errorHandler } from "@/middlewares/error.middleware";
import { Podcast } from "@/models";
import { podcastSchema } from "@/schemas/podcast";
import { NextRequest, NextResponse } from "next/server";

interface PodcastRequest extends NextRequest {
    user?: any;
}

export const GET = async (req: PodcastRequest, { params }: { params: { id: string } }) => {
    await connectDB();

    try {
        
        const { id } = await params;

        const podcast = await Podcast.findById(id)
        .populate("user", "username email")
        .populate("category", "name");

        if (!podcast) {
            return NextResponse.json(
                { success: false, message: "Podcast not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: podcast }, { status: 200 });

    } catch (error) {
        return errorHandler(error);
    }
}

export const PATCH = authMiddleware(async (req: PodcastRequest, { params }: { params: { id: string } }) => {
    await connectDB();

    try {
        const { id } = await params;
        const body = await req.json();
        const userId = req.user._id;

        const podcast = await Podcast.findById(id);
        if (!podcast) {
            return NextResponse.json(
                { success: false, message: "Podcast not found" },
                { status: 404 }
            )
        }

        // Only the owner can update
        if (podcast.user.toString() !== userId.toString()) {
            return NextResponse.json(
                { success: false, message: "Forbidden: You do not have permission" },
                { status: 403 }
            );
        }

        // Validate the request body using Zod
        const parsed = podcastSchema.partial().safeParse(body);
        if (!parsed.success) {
            throw parsed.error;
        }

        const { title, description, audioUrl, imageUrl, category, tags, duration, isPublished } = parsed.data;

        // Updating only provided fields
        if (title) podcast.title = title;
        if (description) podcast.description = description;
        if (audioUrl) podcast.audioUrl = audioUrl;
        if (imageUrl) podcast.imageUrl = imageUrl;
        if (category) podcast.category = category;
        if (tags) podcast.tags = tags;
        if (duration) podcast.duration = duration;
        if (typeof isPublished !== "undefined") podcast.isPublished = isPublished;


        await podcast.save();

        return NextResponse.json(
            { success: true, message: "Podcast updated successfully", data: podcast },
            { status: 200 }
        );

    } catch (error) {
        return errorHandler(error);
    }
})

export const DELETE = authMiddleware(async (req: PodcastRequest, { params }: { params: { id: string } }) => {
    await connectDB();

    try {

        const { id } = await params;
        const userId = req.user._id;
        const userRole = req.user.role;

        const podcast = await Podcast.findById(id);
        if (!podcast) {
            return NextResponse.json(
                { success: false, message: "Podcast not found" },
                { status: 404 }
            );
        }

        // Owner or Admin can delete
        if (podcast.user.toString() !== userId.toString() && userRole !== "admin") {
            return NextResponse.json(
                { success: false, message: "Forbidden: You do not have permission" },
                { status: 403 }
            );
        }

        await podcast.deleteOne();

        return NextResponse.json(
            { success: true, message: "Podcast deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        return errorHandler(error);
    }
})