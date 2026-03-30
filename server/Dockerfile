FROM node:22-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Install tsx for TypeScript execution
RUN npm install -g tsx

# Copy source
COPY . .

# Expose port
EXPOSE 3001

# Start server with tsx
CMD ["npx", "tsx", "src/index.ts"]