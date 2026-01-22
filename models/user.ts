import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  Name: string;
  Email: string;
  Pass: string;
  Description: string;
}

const UserSchema = new Schema<IUser>({
  Name: { type: String, required: true },
  Email: { type: String, required: true, unique: true },
  Pass: { type: String, required: true },
  Description: { type: String }
});

export default mongoose.model<IUser>("User", UserSchema);
