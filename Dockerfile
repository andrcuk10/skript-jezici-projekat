# ---------- 1) Build the Vue client ----------
FROM node:22-alpine AS client-build
WORKDIR /client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# ---------- 2) Build the Express server ----------
FROM node:22-alpine AS server-build
WORKDIR /server
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
RUN npm run build

# ---------- 3) Runtime image ----------
FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY --from=server-build /server/dist ./dist
# The Express server serves the built client as static files
COPY --from=client-build /client/dist ./public
EXPOSE 3000
CMD ["node", "dist/app.js"]
