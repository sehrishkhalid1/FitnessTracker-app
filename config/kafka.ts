// import { Kafka, logLevel } from 'kafkajs';
// import fs from 'fs';
// import dotenv from 'dotenv';

// dotenv.config();

// // Load SSL certificates from file paths
// const kafkaCACert = fs.readFileSync(process.env.KAFKA_CA_CERT as string, 'utf-8');
// const kafkaClientCert = fs.readFileSync(process.env.KAFKA_CLIENT_CERT as string, 'utf-8');
// const kafkaClientKey = fs.readFileSync(process.env.KAFKA_CLIENT_KEY as string, 'utf-8');

// // Kafka configuration
// const kafka = new Kafka({
//   clientId: 'my-node-app',
//   brokers: [process.env.KAFKA_BOOTSTRAP_SERVERS as string],
//   logLevel: logLevel.INFO,
//   ssl: {
//     rejectUnauthorized: true,
//     ca: [kafkaCACert],
//     cert: kafkaClientCert, // Client certificate
//     key: kafkaClientKey,   // Client private key
//   },
//   connectionTimeout: 10000,
//   requestTimeout: 30000,
// });

// export default kafka;
