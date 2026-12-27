FROM node:22-alpine@sha256:83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400 AS base
WORKDIR /app
COPY count.test.mjs ./
USER node
CMD ["node", "--test", "count.test.mjs"]

FROM base AS before
COPY before.mjs ./count.mjs

FROM base AS fixed
COPY count.mjs ./count.mjs
