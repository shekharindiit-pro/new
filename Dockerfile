
FROM node:16-bullseye

WORKDIR /app

RUN npm install -g @ionic/cli@6

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

EXPOSE 8100

CMD ["ionic", "serve", "--host=0.0.0.0", "--port=8100"]

