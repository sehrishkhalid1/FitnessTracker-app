# Use an official Node.js runtime as a parent image
FROM node:18

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./

RUN npm install

# Bundle app source
COPY . .

# Expose ports
EXPOSE 8080
EXPOSE 3000

# Define environment variables (if any)
# ENV NODE_ENV=production

# Start the application
CMD [ "npm", "run", "start" ]
