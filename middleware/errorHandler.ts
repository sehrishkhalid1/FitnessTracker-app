import { ErrorRequestHandler } from "express";
import logger from "../utils/logger";
import { ApiError } from "../utils/apiError";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const statusCode = (err as ApiError).statusCode || 500;
  const message = (err as ApiError).message || "Internal Server Error";

  // logger.error(`Status: ${statusCode}, Message: ${message}, Stack: ${err.stack}`);
  logger.error(`Status: ${statusCode}, Message: ${message}`);

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
