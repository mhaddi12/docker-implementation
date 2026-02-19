# Step 1: Use official Node.js image as base
FROM node:24

# Step 2: Set working directory inside container
WORKDIR /app

# Step 3: Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy the rest of the app
COPY . .

# Step 5: Expose port your app runs on
EXPOSE 3000

# Step 6: Command to start app
CMD ["node", "index.js"]
