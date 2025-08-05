// import { Producer } from 'kafkajs';
// import  kafka  from '../config/kafka';

// const producer: Producer = kafka.producer({
//   allowAutoTopicCreation: true, 
// });

// // Function to connect the Kafka producer
// const connectProducer = async (): Promise<void> => {
//   try {
//     await producer.connect();
//     console.log('Kafka Producer connected');
//   } catch (error) {
//     console.error('Error connecting to Kafka Producer:', error);
//   }
// };

// interface MessageData {
//   [key: string]: any;
//   isProcessed: boolean;
// }

// // Function to send a message to Kafka topic
// const sendMessage = async (topic: string, message: string): Promise<void> => {
//   try {
//     const messageWithMetadata: MessageData = {
//       ...JSON.parse(message),
//       isProcessed: true,      // Flag to indicate the message is processed
//     };

//     // Send the message to the Kafka topic
//     await producer.send({
//       topic,
//       messages: [{ value: JSON.stringify(messageWithMetadata) }],
//     });
//     console.log(`Message sent to topic "${topic}": ${JSON.stringify(messageWithMetadata)}`);
//   } catch (error) {
//     console.error('Error sending message to Kafka:', error);
//   }
// };

// export { connectProducer, sendMessage };
