import { z } from "zod";

// Common fields for podcasts
const podcastBaseSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long").max(100, "Title must be at most 100 characters long"),
    description: z.string().min(10, "Description must be at least 10 characters long").max(500, "Description must be at most 500 characters long"),
    audioUrl: z.string().url("Please enter a valid audio URL"),
    imageUrl: z.string().url("Please enter a valid image URL"),
    category: z.string().min(1, "Category is required"), // Referencing the Category model
    tags: z.array(z.string().min(1)).optional(), // Optional array of tags
    duration: z.number().positive("Duration must be a positive number").optional(), // Duration in seconds
    isPublished: z.boolean().default(false), // By default, podcasts are unpublished
});

// Schema for creating a podcast (does not include _id, for new submissions)
export const createPodcastSchema = podcastBaseSchema;

// Schema for podcast retrieval (includes _id)
export const podcastSchema = podcastBaseSchema.extend({
    _id: z.string(),
    user: z.string(), // Reference to the User model
    createdAt: z.date(),
    updatedAt: z.date(),
});

// Schema for uploading a podcast (used when submitting audio files)
export const uploadPodcastSchema = podcastBaseSchema;

// Types for TypeScript
export type PodcastType = z.infer<typeof podcastSchema>;
export type CreatePodcastType = z.infer<typeof createPodcastSchema>;
export type UploadPodcastType = z.infer<typeof uploadPodcastSchema>;
