# server/Dockerfile
# syntax=docker/dockerfile:1
FROM node:20-alpine AS base

ENV NODE_ENV=production
WORKDIR /app

# Install dependencies
COPY package*.json ./
# If package-lock.json exists, use npm ci; otherwise npm install
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi

# Copy source
COPY index.js ./

EXPOSE 3000
CMD ["node", "index.js"]
