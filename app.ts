import express, { Request, Response, Application } from "express";
import connectDB from "./config/mongodb";
// import { connectProducer } from "./services/kafkaProducer";
// import { connectConsumer, consumeMessages } from "./services/kafkaConsumer";
import startWebSocketServer from "./services/websocketServer";
import userRoute from "./routes/user";
import exerciseRoute from "./routes/exercise";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerOptions from "./swagger";
import swaggerUi from 'swagger-ui-express';
import errorHandler  from "./middleware/errorHandler";
import httpLogger from "./middleware/httpLogger";


const app: Application = express();
const PORT: number = parseInt(process.env.PORT as string, 10) || 3000;
const swaggerDocs = swaggerJSDoc(swaggerOptions);


connectDB();

// Connect to Kafka Producer and Consumer
// (async () => {
//   await connectProducer();
//   await connectConsumer();
//   await consumeMessages('test-topic');
// })();

// Start WebSocket Server
// startWebSocketServer(process.env.WEB_SOCKET_PORT ? parseInt(process.env.WEB_SOCKET_PORT, 10) : 8080);
app.use(httpLogger);
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


app.use("/api/user", userRoute);
app.use("/api/exercise", exerciseRoute);

app.use(errorHandler);

app.get("/", (req: Request, res: Response) => {
  res.status(200).end();
});

app.listen(PORT, () => console.log(`Express server running on port ${PORT}`));
