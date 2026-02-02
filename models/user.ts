import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  Name: string;
  Email: string;
  Pass: string;
  Description?: string;
  role: "user" | "admin";
  isActive: boolean;
}

const UserSchema = new Schema<IUser>(
  {
    Name: {
      type: String,
      required: true,
      trim: true,
    },
    Email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    Pass: {
      type: String,
      required: true,
    },
    Description: {
      type: String,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
