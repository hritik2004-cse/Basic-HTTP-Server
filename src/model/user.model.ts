import type { User } from "../types/user.types.js";
import mongoose, { Model, Schema, model } from "mongoose";

const userSchema = new Schema<User>(
  {
    id: {
      type: Number,
      unique: [true, "ID must be unique"],
      required: true,
      min: 1,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
  },
  { timestamps: true },
);

const UserModel = (mongoose.models.User as Model<User>) || model<User>("User", userSchema);
export default UserModel;