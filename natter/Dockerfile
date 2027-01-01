# Natter as a web app. From this folder: docker build -t natter . && docker run -p 8080:8080 natter
FROM node:22-bookworm-slim AS make
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl bzip2 && rm -rf /var/lib/apt/lists/*
WORKDIR /natter/server
COPY server/models.sh .
RUN sh models.sh /models
COPY server/package.json server/package-lock.json ./
COPY server/welsh ./welsh
RUN npm ci --no-audit --no-fund && cd welsh && npm ci --no-audit --no-fund
COPY . /natter
RUN node ../site/build.mjs /app && npm prune --omit=dev --no-audit --no-fund

FROM node:22-bookworm-slim
ENV NODE_ENV=production MODELS=/models APP=/app PORT=8080
WORKDIR /server
COPY --from=make /models /models
COPY --from=make /natter/server/node_modules ./node_modules
COPY --from=make /natter/server/welsh ./welsh
COPY server/server.mjs server/audio.mjs server/package.json ./
COPY --from=make /app /app
USER node
EXPOSE 8080
CMD ["node", "server.mjs"]
