import { Schema, model, models } from "mongoose";

const PodcastSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxLength: [100, "Title must be at most 100 characters long"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxLength: [1000, "Description must be at most 1000 characters long"],
    },
    audioUrl: {
      type: String,
      required: [true, "Audio file URL is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "Thumbnail image URL is required"],
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    duration: {
      type: Number,
      required: [true, "Duration is required"],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    likes: {
      type: Number,
      default: 0,
    },
    comments: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    downloads: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Podcast = models.Podcast || model("Podcast", PodcastSchema);

export default Podcast;