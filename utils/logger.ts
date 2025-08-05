// import winston, { Logger } from 'winston';

// const logger: Logger = winston.createLogger({
//   level: 'info',
//   format: winston.format.json(),
//   defaultMeta: { service: 'my-node-app' },
//   transports: [
//     new winston.transports.Console(),
//     // Add more transports (e.g., files) as needed
//   ],
// });

// export default logger;


import winston, { createLogger, format, transports } from "winston";

const { combine, timestamp, printf, colorize } = format;

const customFormat = printf(({ level, message, timestamp }) => {
  return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
});

const logger = createLogger({
  level: "info",
  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    colorize(), 
    customFormat
  ),
  transports: [
    // new transports.Console(),
    new winston.transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

export default logger;
