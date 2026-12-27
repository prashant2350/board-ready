FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends python3 python3-venv && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY junior-api/requirements.txt junior-api/
RUN python3 -m venv /venv && /venv/bin/pip install --no-cache-dir -r junior-api/requirements.txt
COPY . .
CMD ["bash", "start.sh"]
