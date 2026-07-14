FROM node:lts
# Set the working directory
WORKDIR /app
# Copy package.json and package-lock.json
COPY package*.json ./
# Install dependencies
RUN npm install
# Copy the rest of the application code (BEFORE calling scripts)
COPY . .
# Expose the port the app runs on
EXPOSE 5000
# Run create-root script and start the app
CMD ["bash", "-c", "npm run create-root && npm start"]
