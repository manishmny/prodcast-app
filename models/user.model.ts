import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
   username: {
      type: String,
      required: [true, "username is required"],
      minLength: [3, "username must be at least 3 characters long"],
      maxLength: [20, "username must be at most 20 characters long"],
   },
   email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      metch: [/\S+@\S+\.\S+/, "Please fill a valid email address"],
   },
   password: {
      type: String,
      required: [true, "password is required"],
      minLength: [6, "password must be at least 6 characters long"],
   },
   resetPasswordToken: String,
   resetPasswordExpires: Date,
   refreshToken: { type: String, default: null },
   refreshTokenExpires: { type: Date, default: null },
   role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
   }
}, { timestamps: true });

const User = models.User || model("User", UserSchema);

export default User;
