FROM node:latest

WORKDIR /backendSide

COPY package*.json ./

RUN npm install -g nodemon

RUN npm install 

COPY . .

EXPOSE 3001

CMD ["npm", "start"]