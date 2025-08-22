FROM node:22-alpine

WORKDIR /app

# Install deps first (so they are cached until package.json changes)
COPY package*.json ./
RUN npm install

# Copy source (but actual code comes from volume mount)
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev"]
