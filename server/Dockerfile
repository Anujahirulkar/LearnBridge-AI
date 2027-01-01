
FROM node:22-bookworm

RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    python-is-python3 \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY requirements.txt ./
RUN pip3 install --break-system-packages --no-cache-dir \
    -r requirements.txt \
    yt-dlp \
    yt-dlp-ejs

COPY . .

ENV PYTHON=python3
ENV NODE_ENV=production

EXPOSE 5000

CMD ["npm", "start"]
