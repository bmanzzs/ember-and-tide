@echo off
title Ember ^& Tide - Local Launcher
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies first...
  call npm install
)

echo Starting Ember ^& Tide on http://localhost:5173 ...
start "" "http://localhost:5173"
call npm run dev
