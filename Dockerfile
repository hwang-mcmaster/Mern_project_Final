# Simple dev container (node only); DB via compose
FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || yarn || pnpm i
COPY . .
EXPOSE 3000
CMD ["npm","run","dev"]
