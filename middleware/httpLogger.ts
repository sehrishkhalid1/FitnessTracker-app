import morgan, { StreamOptions } from "morgan";
import logger from "../utils/logger";

const stream: StreamOptions = {
  write: (message) => logger.http(message.trim()),
};

const httpLogger = morgan("combined", { stream });

export default httpLogger;
