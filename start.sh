#!/bin/bash
# FastAPI restarts on its own if it stops, so a junior problem never takes the main site down
(while true; do
  /venv/bin/uvicorn main:app --app-dir junior-api --host 127.0.0.1 --port 8000
  sleep 5
done) &
exec node server.js
