FROM node:24-bookworm-slim AS frontend
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci
COPY vite.config.js ./
COPY frontend ./frontend
COPY static/js/cart-live.js ./static/js/cart-live.js
RUN npm run build

FROM python:3.12
RUN apt-get update && apt-get install -y gettext \
    && rm -rf /var/lib/apt/lists/
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /code

COPY requirements.txt /code/
RUN pip install -r requirements.txt

COPY . /code/
COPY --from=frontend /build/static/landing /code/static/landing
