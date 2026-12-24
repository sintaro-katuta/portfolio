FROM node:24-bookworm-slim

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

RUN yarn playwright install-deps

RUN yarn playwright install

COPY . .
