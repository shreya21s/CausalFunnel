# MERN User Analytics Application

A lightweight, robust, and interview-ready **User Analytics Application** designed to track user interactions (`page_view` and `click` events) in real-time on any webpage and visualize them through a React-based administrative dashboard.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Setup & Running Instructions](#setup--running-instructions)
6. [API Documentation](#api-documentation)
7. [Architecture & Assumptions](#architecture--assumptions)
8. [Trade-offs & Future Enhancements](#trade-offs--future-enhancements)

---

## Project Overview

This application acts as a self-contained analytics system consisting of:
1. **JavaScript Tracking SDK (`tracker.js`)**: A lightweight script embedded into target client webpages that automatically detects page views and mouse clicks (with coordinate mapping) and submits telemetry data.
2. **REST API Backend (Node.js + Express + MongoDB)**: Receives incoming event payloads, writes them to MongoDB with proper validations and indices, and compiles aggregation reports.
3. **Analytics Dashboard (React + React Router)**: A visual panel providing insight into user activity tables, sequential navigation timelines (User Journeys), and coordinates heatmap overlays.

---

## Key Features

- **Session Tracking**: Automatic creation and persistence of unique session keys in `localStorage`.
- **Event Telemetry**: Captures `page_view` on load and `click` events with exact page coordinates `(x, y)` adjusted for scroll dimensions.
- **User Journey Timeline**: Renders ordered interactions per session detailing timestamp, type, page URL, and action details.
- **Click Heatmap Visualization**: Overlays cumulative mouse clicks on a scaled page preview using plain CSS radial glow highlights.

---

## Tech Stack

- **Frontend**: React (built using Vite), React Router DOM (v6), Axios, Vanilla CSS.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB, Mongoose (indexing and strict object schemes).
- **Tracker**: Pure Vanilla JavaScript.

---

## Project Structure

```
user-analytics-app/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Event.js
│   ├── controllers/
│   │   ├── eventController.js
│   │   ├── sessionController.js
│   │   └── heatmapController.js
│   └── routes/
│       ├── eventRoutes.js
│       ├── sessionRoutes.js
│       └── heatmapRoutes.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── pages/
│       │   ├── SessionsPage.jsx
│       │   ├── SessionDetailsPage.jsx
│       │   └── HeatmapPage.jsx
│       ├── components/
│       │   ├── SessionTable.jsx
│       │   ├── EventTimeline.jsx
│       │   └── HeatmapCanvas.jsx
│       └── services/
│           └── api.js
├── tracker/
│   └── tracker.js
├── demo-page/
│   ├── index.html
│   └── style.css
└── README.md
```

---

## Setup & Running Instructions

### 1. MongoDB Setup
Ensure MongoDB is installed and running on your local machine.
- **Default Connection String**: `mongodb://127.0.0.1:27017/user-analytics`
- If you use a custom connection URI (e.g. MongoDB Atlas), create a `.env` file in the `/backend` folder and add:
  ```env
  MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/myDatabase
  PORT=5000
  ```

---

### 2. Run Backend API
Navigate to the `/backend` folder, install dependencies, and start the development server:
```bash
cd backend
npm install
npm run dev
```
The server will boot on `http://localhost:5000`.

---

### 3. Run Demo Webpage
Open the demo site in your browser to start generating events:
- Simply double-click/open `/user-analytics-app/demo-page/index.html` directly, or serve it using a local server:
```bash
# Example if using Python
cd demo-page
python -m http.server 8000
```
Then go to `http://localhost:8000`. Clicks and navigation events will print in the browser console as they are dispatched.

---

### 4. Run React Dashboard
Navigate to the `/frontend` folder, install dependencies, and start Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` to browse your user statistics.

---

## API Documentation

### 1. POST `/api/events`
Receives tracking events from `tracker.js`. Supports both `snake_case` (SDK client variables) and `camelCase` (Mongoose schema) properties.

*   **Headers**: `Content-Type: application/json`
*   **Request JSON (Page View)**:
    ```json
    {
      "sessionId": "sess_fgnm82z3la_k93ksjdl",
      "eventType": "page_view",
      "pageUrl": "http://localhost:8000/index.html",
      "timestamp": "2026-06-20T10:00:00.000Z"
    }
    ```
*   **Request JSON (Click)**:
    ```json
    {
      "sessionId": "sess_fgnm82z3la_k93ksjdl",
      "eventType": "click",
      "pageUrl": "http://localhost:8000/index.html",
      "timestamp": "2026-06-20T10:01:30.000Z",
      "x": 420,
      "y": 180
    }
    ```
*   **Response JSON (Success - 201 Created)**:
    ```json
    {
      "success": true,
      "message": "Event recorded successfully",
      "data": {
        "sessionId": "sess_fgnm82z3la_k93ksjdl",
        "eventType": "click",
        "pageUrl": "http://localhost:8000/index.html",
        "timestamp": "2026-06-20T10:01:30.000Z",
        "x": 420,
        "y": 180,
        "_id": "648c6ab912e5c83f982a71d1"
      }
    }
    ```

---

### 2. GET `/api/sessions`
Compiles all tracking sessions with aggregation metrics (event volumes, start time, exit time) ordered by the latest activity.

*   **Response JSON (200 OK)**:
    ```json
    {
      "success": true,
      "count": 1,
      "data": [
        {
          "sessionId": "sess_fgnm82z3la_k93ksjdl",
          "totalEvents": 4,
          "firstActivity": "2026-06-20T10:00:00.000Z",
          "lastActivity": "2026-06-20T10:05:12.000Z"
        }
      ]
    }
    ```

---

### 3. GET `/api/sessions/:sessionId`
Returns the chronological list of user interactions for the requested session ID.

*   **Response JSON (200 OK)**:
    ```json
    {
      "success": true,
      "sessionId": "sess_fgnm82z3la_k93ksjdl",
      "count": 3,
      "data": [
        {
          "_id": "648c6ab912e5c83f982a71d0",
          "sessionId": "sess_fgnm82z3la_k93ksjdl",
          "eventType": "page_view",
          "pageUrl": "http://localhost:8000/index.html",
          "timestamp": "2026-06-20T10:00:00.000Z"
        },
        {
          "_id": "648c6ab912e5c83f982a71d1",
          "sessionId": "sess_fgnm82z3la_k93ksjdl",
          "eventType": "click",
          "pageUrl": "http://localhost:8000/index.html",
          "timestamp": "2026-06-20T10:01:30.000Z",
          "x": 420,
          "y": 180
        }
      ]
    }
    ```

---

### 4. GET `/api/heatmap`
Returns coordinates for all clicks that occurred on the specified page URL.

*   **Query Parameters**: `?url=http://localhost:8000/index.html`
*   **Response JSON (200 OK)**:
    ```json
    [
      { "x": 120, "y": 340 },
      { "x": 420, "y": 180 }
    ]
    ```

---

### 5. GET `/api/heatmap/urls`
Returns a unique list of all tracked page URLs in the database to populate selection dropdown menus.

*   **Response JSON (200 OK)**:
    ```json
    {
      "success": true,
      "data": [
        "http://localhost:8000/index.html",
        "http://localhost:8000/index.html?page=products",
        "http://localhost:8000/index.html?page=contact"
      ]
    }
    ```

---

## Architecture & Assumptions

1.  **Coordinate Mapping**: We track click coordinates utilizing `pageX`/`pageY` adjusted relative to the whole document layer instead of viewport coordinates. This ensures clicked elements maintain correct heatmap offsets if the user scrolls, regardless of viewport size adjustments.
2.  **CORS Isolation**: The Node.js server configures cross-origin resource sharing (`cors()`) to allow tracking payloads from various client domains and ports.
3.  **Local Storage Persistence**: A visitor's `session_id` persists inside their browser `localStorage`. Unless cleared, a subsequent visit belongs to the same session trace.

---

## Trade-offs & Future Enhancements

- **Polling vs. WebSockets**: Telemetry events use simple asynchronous REST HTTP calls instead of persistent WebSockets. For low-impact scaling, HTTP fits this interview MVP optimally.
- **Scroll Heatmap**: The current version overlays static coordinates on standard layout boundaries. A comprehensive production suite would require viewport size tracking (`window.innerWidth`) and normalization to center targets dynamically.
- **Data Retention**: For performance, Mongo aggregation utilizes indices, but database collections growing to millions of nodes would require database partitioning or scheduled aggregations into hourly dashboards.
