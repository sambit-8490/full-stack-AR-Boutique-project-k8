cat client/Dockerfile 
# ---------- Stage 1: Build ----------
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies (cached separately from source for faster rebuilds)
COPY package*.json ./
RUN npm install

# Copy source and build production assets
COPY . .
RUN npm run build

# ---------- Stage 2: Serve ----------
FROM node:20-alpine AS production

WORKDIR /app

# Lightweight static file server (no dev deps, no full node_modules)
RUN npm install -g serve

# Copy only the built output from the build stage
COPY --from=build /app/dist ./dist

EXPOSE 5173

# -s enables SPA fallback (so React Router routes like /product/123 work on refresh)
CMD ["serve", "-s", "dist", "-l", "5173"]
