import { NextFunction, Request, Response } from "express";
import User from "../models/user";
import { IUser } from "../interfaces";
import { ApiError } from "../utils/apiError";
import logger from "../utils/logger";
import { OK } from "../utils/response";

type MessageData = {
  userId: string;
  steps: number;
};

const userController = {
  handleMessage: async (messageValue: any): Promise<void> => {
    const messageStr = messageValue.toString();
    console.log("Handling message:", messageStr);

    let data: MessageData | undefined;

    try {
      data = JSON.parse(messageStr);
    } catch (error) {
      console.error("Invalid JSON format:", error);
      return;
    }

    if (!data?.userId || typeof data?.steps !== "number") {
      console.error("Invalid data: userId and steps are required.");
      return;
    }

    const { userId, steps } = data;

    try {
      const updatedUser = await User.findOneAndUpdate(
        { userId },
        { steps, updatedAt: new Date() },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      console.log("Data saved to MongoDB:", updatedUser);

      // Uncomment below to send to Kafka if needed
      // await sendMessage('test-topic', messageStr);
      console.log("Message sent to Kafka");
    } catch (err) {
      console.error("Error processing message:", err);
    }
  },

  getDataByUserId: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId } = req.params;
      const data = await User.findOne({ userId });

      if (!data) throw new ApiError(404, "User not Found");
      
      logger.info(`User fetched by id: ${userId}`);
      OK(res, 200, `User fetched by id: ${userId}`, data);
    } catch (error) {
      next(error);
    }
  },

  getUserById: async (userId: string): Promise<IUser | null> => {
    try {
      return await User.findOne({ userId });
    } catch (error) {
      console.error("Error fetching user by ID:", error);
      throw new Error(`Error fetching user by ID: ${error}`);
    }
  },

  createUser: async (userData: any): Promise<IUser> => {
    try {
      if(!userData) throw new ApiError(404, "No User Data");

      const newUser = new User(userData);
      await newUser.save();

      logger.info("User created successfully")
      return newUser;
    } catch (error) {
      logger.error("Error creating user:", error);
      if (error instanceof ApiError) {
        throw error;
      } else {
        throw new ApiError(500, "Error creating user. Please try again later.");
      }
    }
  },

  getAllUsers: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await User.find().limit(20);

      if (!users.length) throw new ApiError(404, "No Users Found");

      logger.info("Fetched users successfully");
      OK(res, 200, "Users fetched successfully", users);
      
    } catch (error) {
      next(error);
    }
  },
};

export default userController;
