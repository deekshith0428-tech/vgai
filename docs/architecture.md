# VisionGuard AI — System Architecture & Design Document

## 1. Overview
VisionGuard AI is an enterprise visual intelligence platform designed to automate Personal Protective Equipment (PPE) inspection, safety hazard identification, and OSHA compliance tracking across high-risk work environments (factories, warehouses, construction sites).

---

## 2. Monorepo Architecture

```
VISION GUARD AI/
├── client/                 # React.js + Vite (JavaScript SPA)
│   ├── src/
│   │   ├── components/     # UI Primitives & Sentinel Motion Library
│   │   ├── context/        # Auth & Theme state providers
│   │   ├── layouts/        # Public, Auth, and Sentinel Dashboard Shells
│   │   ├── pages/          # Landing, Dashboard, Inspection, Results, History, Admin
│   │   ├── routes/         # AppRoutes, ProtectedRoute, AdminRoute
│   │   └── services/       # Fetch API service layer with JWT interceptor
├── server/                 # Node.js + Express.js API Engine
│   ├── config/             # DB & Gemini AI configuration
│   ├── controllers/        # Auth, User, Inspection, Dashboard, Admin controllers
│   ├── middleware/         # Auth JWT, Multer Memory Storage, Rate Limiting, Error Handler
│   ├── models/             # Mongoose Schemas (User, Inspection, Alert)
│   ├── routes/             # RESTful API endpoints
│   ├── services/           # Gemini 1.5 Vision AI Service & Prompt Engineering
│   └── validators/         # Zod schemas (Auth, Gemini JSON Validation)
```

---

## 3. Gemini Vision AI Pipeline
1. **Client-side Preprocessing**: The uploaded image is downscaled via HTML5 Canvas to max 1600px width/height and compressed to JPEG 0.8 quality before transmission.
2. **Server Ingestion**: Express receives multipart payload via Multer memory storage and converts image buffer into a base64 Data URI.
3. **Prompt Execution**: Google Gemini 1.5 Flash (`@google/generative-ai`) executes an engineered prompt demanding strict OSHA JSON schema formatting.
4. **Defensive Parsing & Validation**: Server strips markdown code fences, executes `JSON.parse`, and validates against server Zod schema. If parsing fails, automatic single retry triggers before graceful fallback.
5. **DB Persistence & Alert Triggers**: The structured inspection report is stored in MongoDB Atlas, and if `riskLevel` is `High` or `Critical`, an automated `Alert` document is generated.
