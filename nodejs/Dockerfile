FROM node:22-alpine

WORKDIR /nodeTestApp

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD [ "node","index.js" ]