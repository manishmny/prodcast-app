import { z } from "zod";

// 🎯 Schema for creating a category
export const createCategorySchema = z.object({
    name: z
        .string()
        .min(3, "Category name must be at least 3 characters long")
        .max(50, "Category name must be at most 50 characters long"),
    description: z
        .string()
        .max(200, "Description must be at most 200 characters long")
        .optional(),
});

// 🎯 Schema for updating a category (name is optional)
export const updateCategorySchema = z.object({
    name: z
        .string()
        .min(3, "Category name must be at least 3 characters long")
        .max(50, "Category name must be at most 50 characters long")
        .optional(),
    description: z
        .string()
        .max(200, "Description must be at most 200 characters long")
        .optional(),
});

// 🎯 Schema for validating category responses
export const categorySchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string().optional(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

// 🎯 Types
export type CreateCategoryType = z.infer<typeof createCategorySchema>;
export type UpdateCategoryType = z.infer<typeof updateCategorySchema>;
export type CategoryType = z.infer<typeof categorySchema>;
