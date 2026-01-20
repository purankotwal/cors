# CORS Test Project

This project demonstrates Cross-Origin Resource Sharing (CORS) between a frontend UI and a backend API running on different ports during local development.

## Frontend (UI)
Runs on: http://localhost:5173

## Backend (API)
Runs on: http://localhost:3000

## Test API Endpoint
GET http://localhost:3000/data1


## Why CORS Is Needed

Browsers enforce the Same-Origin Policy, which blocks requests from: http://localhost:5173

unless the backend explicitly allows it using CORS headers, which this project demonstrates.