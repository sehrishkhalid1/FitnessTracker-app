import { NextFunction, Request, Response } from "express";
import { IExercise } from "../interfaces";
import Exercise from "../models/exercise";
import userController from "../controllers/user";
import ExerciseComment from "../models/exercise_comment";
import { ApiError } from "../utils/apiError";
import { OK } from "../utils/response";
import logger from "../utils/logger";

const exerciseController = {
  create: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { userId, title, exercise, exerciseDate } = req.body;

      if (!userId || !title || !exercise || !exerciseDate) {
        throw new ApiError(400, "Missing All fields");
      }

      let user = await userController.getUserById(userId);
      if (!user) {
        user = await userController.createUser({
          userId,
          email: `${userId}@yopmail.com`,
        });
      }

      if (!user) {
        throw new ApiError(500, "User creation failed");
      }

      const exerciseObj: IExercise = {
        userId: user.userId,
        title,
        exercise,
        exerciseDate: new Date(exerciseDate),
      };

      const savedExercise = await Exercise.create(exerciseObj);

      logger.info("Exercise Created Succesfully");
      OK(res, 200, "Exercise Created Succesfully", savedExercise);
    } catch (error) {
      next(error);
    }
  },

  getAll: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { date } = req.params;
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

      if (!date || !dateRegex.test(date)) {
        throw new ApiError(400, "Invalid date format. Please use yyyy-mm-dd.");
      }

      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      const limit = parseInt(req.query.limit as string) || 50;

      const exercises = await Exercise.find({
        exerciseDate: { $gte: startDate, $lte: endDate },
      })
        .select("_id title exercise")
        .limit(limit)
        .lean();

      if (!exercises.length)
        throw new ApiError(404, "No exercise found at this date");

      const filteredExercises = exercises.map((exercise) => ({
        _id: exercise._id,
        title: exercise.title,
        exercise: exercise.exercise.map(({ weight, reps }) => ({
          weight,
          reps,
        })),
      }));

      logger.info("Fetched Exercise Succesfully");
      OK(res, 200, "Fetched Exercise Succesfully", filteredExercises);
    } catch (error) {
      next(error);
    }
  },

  getAllById: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { date } = req.params;
      const userId = req.params.userId;

      if (!userId) {
        throw new ApiError(400, "Device ID is required");
      }

      if (!date) {
        throw new ApiError(400, "Date parameter is required");
      }

      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      const limit = parseInt(req.query.limit as string) || 50;

      const exercises = await Exercise.find({
        userId,
        exerciseDate: { $gte: startDate, $lte: endDate },
      })
        .select("_id title exercise")
        .limit(limit)
        .lean();

      const filteredExercises = exercises.map((exercise) => ({
        title: exercise.title,
        exercise: exercise.exercise.map(({ weight, reps }) => ({
          weight,
          reps,
        })),
      }));

      logger.info("Fetched Exercise By Id");
      OK(res, 200, "Fetched Exercise By Id", filteredExercises);
    } catch (error) {
      next(error);
    }
  },

  update: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { weight, reps } = req.body;
      const { exerciseId } = req.params;

      if (!exerciseId) {
        throw new ApiError(400, "Exercise ID is required");
      }

      if (typeof weight !== "number" || typeof reps !== "number") {
        throw new ApiError(400, "Weight and reps must be numbers");
      }

      const updatedExercise = await Exercise.findByIdAndUpdate(
        { _id: exerciseId },
        { $push: { exercise: { weight, reps, createdAt: new Date() } } },
        { new: true }
      );

      if (!updatedExercise) {
        throw new ApiError(404, "Exercise not found");
      }

      logger.info("Exercise updated");
      OK(res, 200, "Exercise updated", updatedExercise);
    } catch (error) {
      next(error);
    }
  },

  delete: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { exerciseId } = req.params;

      if (!exerciseId) {
        throw new ApiError(400, "Exercise ID is required");
      }

      const deletedExercise = await Exercise.findByIdAndDelete(exerciseId);

      if (!deletedExercise) {
        throw new ApiError(404, "Exercise not found");
      }
      await ExerciseComment.deleteMany({ exerciseId });

      logger.info("Exercise and associated comments deleted successfully");
      OK(res, 200, "Exercise and associated comments deleted successfully");
    } catch (error) {
      next(error);
    }
  },

  getAllComments: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { exerciseId } = req.query;

      if (!exerciseId) {
        throw new ApiError(400, "Exercise ID is required");
      }

      const comments = await ExerciseComment.find({ exerciseId })
        .select("title comment")
        .sort({ createdAt: -1 });

      if (comments.length === 0) {
        throw new ApiError(404, "No comments found for this exercise");
      }

      logger.info("Fetched All Comments");
      OK(res, 200, "Fetched All Comments", comments);
    } catch (error) {
      next(error);
    }
  },

  createComment: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { userId, exerciseId } = req.params;
      const { title, comment } = req.body;

      if (!exerciseId || !userId || !title || !comment) {
        throw new ApiError(400, "Missing Required Fields");
      }

      const newComment = new ExerciseComment({
        userId,
        exerciseId,
        title,
        comment,
      });

      await newComment.save();

      logger.info("Comment created successfully");
      OK(res, 201, "Comment created successfully", newComment);
    } catch (error) {
      next(error);
    }
  },

  calendar: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const currentDate = new Date();
      const {userId} = req.query; 
  
      if (!userId) {
        throw new ApiError(400, "User ID is required");
      }
  
      const year = req.query.year
        ? parseInt(req.query.year as string)
        : currentDate.getFullYear();
  
      let month = req.query.month
        ? parseInt(req.query.month as string) - 1
        : null;
  
      let startDate: Date;
      let endDate: Date;
  
      if (month !== null) {
        startDate = new Date(year, month, 1);
        endDate = new Date(year, month + 1, 0);
      } else {
        startDate = new Date(Date.UTC(year, 0, 1)); 
        endDate = new Date(Date.UTC(year, 11, 31));
      }
  
      startDate.setUTCHours(0, 0, 0, 0);
      endDate.setUTCHours(23, 59, 59, 999);
  
      const searchQuery = req.query.search
        ? String(req.query.search).trim()
        : null;
  
      const query: any = {
        userId, 
        exerciseDate: { $gte: startDate, $lte: endDate },
      };
  
      if (searchQuery) {
        query.title = { $regex: searchQuery, $options: "i" };
      }
  
      const exercises = await Exercise.find(query).sort({ exerciseDate: 1 });
  
      if (!Array.isArray(exercises) || exercises.length === 0) {
        throw new ApiError(404, "No exercises found");
      }
  
      const groupedExercises = exercises.reduce((acc, exercise) => {
        const date = exercise.exerciseDate.toISOString().split("T")[0];
        const id = exercise._id.toString();
  
        if (!acc[exercise.title]) {
          acc[exercise.title] = { ids: [], dates: [] };
        }
  
        acc[exercise.title].ids.push(id);
        acc[exercise.title].dates.push(date);
        return acc;
      }, {} as Record<string, { ids: string[]; dates: string[] }>);
  
      const scheduledExercises = Object.entries(groupedExercises).map(
        ([title, { ids, dates }]) => ({
          title,
          ids,
          dates,
        })
      );
  
      res.json({
        year,
        month: month !== null ? month + 1 : null,
        startDate: startDate.toISOString().split("T")[0],
        endDate: endDate.toISOString().split("T")[0],
        scheduledExercises,
      });
  
      return;
    } catch (error) {
      next(error);
    }
  }
  
  

};

export default exerciseController;
