# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production && \
    npm install express compression

# Copy built assets and server file
COPY --from=build /app/dist ./dist
COPY server.js ./

# Expose port 3000
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]
