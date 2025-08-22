FROM node:22-alpine

WORKDIR /app

# Install deps first
COPY package*.json ./
COPY prisma ./prisma/ 
RUN npm install

COPY . .

EXPOSE 8000
CMD ["npm", "run", "start:dev"]
