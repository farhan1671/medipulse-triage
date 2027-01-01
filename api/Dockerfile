FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install 
COPY . .
EXPOSE 4001 4002 4003
CMD ["npm", "start"]

