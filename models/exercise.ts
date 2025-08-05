import mongoose, { Schema } from 'mongoose';
import { IExercise } from '../interfaces';

const ExerciseSchema: Schema<IExercise & Document> = new Schema(
  {
    userId: {
      type: String,
      required: true,
      ref: "User",
    },
    title: { type: String, required: true },
    exercise: [
      {
        weight: {
          type: Number,
          required: true,
          validate: {
            validator: (v: number) => v > 0,
            message: "Weight must be a positive number.",
          },
        },
        reps: {
          type: Number,
          required: true,
          validate: {
            validator: (v: number) => v > 0,
            message: "Reps must be a positive number.",
          },
        },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    exerciseDate: {
      type: Date,
      required: true,
      index: true
    },
  },
  { timestamps: true }
);


// Middleware to automatically update `updatedAt` field on update operations
ExerciseSchema.pre('findOneAndUpdate', function (next) {
  this.set({ updatedAt: new Date() });
  next();
});

const Exercise = mongoose.model<IExercise & Document>('Exercise', ExerciseSchema);

export default Exercise;
