import mongoose from "mongoose";

export type IExercise = {
  userId: string;
  title: string;
  exercise: {
    weight: number;
    reps: number;
  }[];
  exerciseDate: Date;
};

export type IExerciseComment = {
  userId: string; 
  exerciseId: mongoose.Types.ObjectId;
  title: string;
  comment: string;
}
