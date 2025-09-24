# Dockerfile
FROM node:18-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# Copiar archivos de configuración
RUN cp ormconfig.example.ts ormconfig.ts && \
    cp src/ormConfig.example.ts src/ormConfig.ts && \
    cp .env.example .env

RUN npm run build

# Ejecutar seed antes de iniciar
RUN npm run seed

EXPOSE 3000

CMD ["node", "dist/main.js"]