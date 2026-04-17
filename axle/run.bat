@echo off
title AXLE ENGINE BUN SERVER
echo [AUTO-CONFIG] Locating index.html...
echo [SUCCESS] Ignition Sequence Starting...

:: Open the browser first so it's ready
start "" http://localhost:3000

:: Start Bun's built-in high-speed static server
bun x http-server . -p 3000
pause