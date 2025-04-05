import { Schema, model, models } from "mongoose";

const CategorySchema = new Schema(
    {
      name: {
        type: String,
        required: [true, "Category name is required"],
        unique: true,
        trim: true,
        maxLength: [50, "Category name must be at most 50 characters long"],
      },
      description: {
        type: String,
        maxLength: [200, "Description must be at most 200 characters long"],
      },
    },
    { timestamps: true }
  );
  
  const Category = models.Category || model("Category", CategorySchema);
  
  export default Category;
  