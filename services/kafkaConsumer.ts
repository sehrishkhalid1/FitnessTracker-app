// // services/kafkaConsumer.js
// import { Consumer, EachMessagePayload } from 'kafkajs';
// import kafka  from '../config/kafka';
// import userController from '../controllers/user';
// import { MessageData } from '../interfaces';


// const consumer: Consumer = kafka.consumer({ groupId: 'node-app-group' });

// // Function to connect the Kafka consumer
// const connectConsumer = async (): Promise<void> => {
//   try {
//     await consumer.connect();
//     console.log('Kafka Consumer connected');
//   } catch (error) {
//     console.error('Error connecting to Kafka Consumer:', error);
//   }
// };


// // Function to consume messages from a Kafka topic
// const consumeMessages = async (topic: string): Promise<void> => {
//   try {
//     await consumer.subscribe({ topic, fromBeginning: true });
//     console.log(`Subscribed to topic "${topic}"`);

//     await consumer.run({
//       eachMessage: async ({ topic, partition, message }: EachMessagePayload) => {
//         const messageValue = message.value?.toString();
//         if (messageValue) {
//           console.log(`Received message: ${messageValue}`);

//           const parsedMessage: MessageData = JSON.parse(messageValue);

//           // Only process the message if it hasn't been processed yet
//           if (!parsedMessage.isProcessed) {
//             await userController.handleMessage(Buffer.from(messageValue));

//             // Optionally send it to another topic after processing
//             // await sendMessage('another-topic', JSON.stringify(parsedMessage));
//           } else {
//             console.log('Message already processed, skipping...');
//           }
//         }
//       },
//     });
//   } catch (error) {
//     console.error('Error consuming messages from Kafka:', error);
//   }
// };

// export { connectConsumer, consumeMessages };
