#!/bin/bash
# Run both servers; if either one stops, exit so Render restarts the service
/venv/bin/uvicorn main:app --app-dir junior-api --host 127.0.0.1 --port 8000 &
node server.js &
wait -n
exit 1
