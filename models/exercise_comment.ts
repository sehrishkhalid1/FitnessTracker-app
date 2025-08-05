import mongoose, { Document, Schema } from "mongoose";
import { IExerciseComment } from "../interfaces";

const ExerciseCommentSchema: Schema<IExerciseComment & Document> = new Schema(
  {
    userId: {
      type: String,
      required: true,
      ref: "User",
    },
    exerciseId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Exercise",
    },
    title: { type: String, required: true},
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

// Middleware to automatically update `updatedAt` field on update operations
ExerciseCommentSchema.pre("findOneAndUpdate", function (next) {
  this.set({ updatedAt: new Date() });
  next();
});

const ExerciseComment = mongoose.model<IExerciseComment & Document>(
  "ExerciseComment",
  ExerciseCommentSchema
);

export default ExerciseComment;
