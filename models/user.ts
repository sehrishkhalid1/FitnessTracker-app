import mongoose, { Document, Schema } from "mongoose";
import { IUser } from "../interfaces";

const UserSchema: Schema<IUser & Document> = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, unique: true, required: true },
    weightPreferenceUnit: { type: String, enum: ["lbs", "kg"], default: "lbs" }, // lbs | kg
    password: { type: String },
    lastTimeUsed: { type: Date },
    steps: { type: Number },
  },
  { timestamps: true }
);

// Optional: Automatically update `updatedAt` on document update.
UserSchema.pre("findOneAndUpdate", function (next) {
  this.set({ updatedAt: new Date() });
  next();
});

const User = mongoose.model<IUser & Document>("User", UserSchema);

export default User;
