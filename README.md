# VisionGuard AI

> **AI-Powered Workplace Safety & Visual Intelligence Platform**

VisionGuard AI is a production-grade enterprise SaaS platform that automates workplace safety inspections, Personal Protective Equipment (PPE) compliance verification, and hazard risk assessments using **Google Gemini 1.5 Vision AI**.

---

## 🌟 Key Features

- **Automated Visual PPE Inspection**: Upload site photos to instantly audit hard hats, safety vests, gloves, protective eyewear, and footwear.
- **Structured OSHA Risk Reports**: Assigns dynamic 0-100 safety scores and risk levels (`Low`, `Medium`, `High`, `Critical`).
- **Bounding Box Overlay Visualizer**: Semi-transparent cyber reticle overlays highlighting flagged non-compliance regions directly over images.
- **Interactive Control Dashboard**: Recharts visual telemetry, sparkline statistics, and real-time hazard alerts.
- **Searchable Inspection History**: Filterable, paginated audit history with risk category chips, search queries, and PDF report export.
- **EHS Admin Operations Panel**: Org-wide analytics, user management, and violation frequency metrics.
- **"Sentinel Interface" Design System**: Night-vision control room aesthetic with glassmorphic cards, neon cyan accents, Space Grotesk typography, and signature micro-animations.

---

## 🏗️ System Architecture Diagram

```
                             +-----------------------+
                             |  Client (React + Vite)|
                             |  Sentinel HUD UI      |
                             +-----------+-----------+
                                         |
                                         | REST API (Fetch + JWT)
                                         v
                             +-----------------------+
                             |  Server (Express.js)  |
                             |  Node.js API Engine   |
                             +-----+-----------+-----+
                                   |           |
             Multer Memory Storage |           | Google Gemini SDK
            Base64 Data URI Ingest |           v
                                   |   +---------------+
                                   |   |  Gemini 1.5   |
                                   |   |  Vision AI    |
                                   |   +---------------+
                                   v
                         +-------------------+
                         |   MongoDB Atlas   |
                         | (User, Inspection,|
                         |    Alert Schemas) |
                         +-------------------+
```

---

## 📁 Repository Structure

```
visionguard-ai/
├── client/                     # React.js + Vite frontend application
│   ├── src/
│   │   ├── components/         # UI Primitives & Sentinel Motion Library
│   │   ├── context/            # AuthContext & ThemeContext
│   │   ├── layouts/            # Public, Auth, and Dashboard Shells
│   │   ├── pages/              # Landing, Login, Signup, Dashboard, Inspection, Results, History, Profile, Settings, Admin
│   │   ├── routes/             # AppRoutes, ProtectedRoute, AdminRoute
│   │   ├── services/           # Fetch API service layer
│   │   ├── styles/             # index.css (Tailwind layers + keyframes)
│   │   └── utils/              # Image compressor, risk colors, date formatters
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── vercel.json
│
├── server/                     # Express.js REST API server
│   ├── config/                 # db.js, env.js, gemini.config.js
│   ├── controllers/            # authController, userController, inspectionController, dashboardController, adminController
│   ├── middleware/             # authMiddleware, errorHandler, rateLimiter, uploadMiddleware
│   ├── models/                 # User.js, Inspection.js, Alert.js
│   ├── routes/                 # authRoutes, userRoutes, inspectionRoutes, dashboardRoutes, adminRoutes
│   ├── services/               # geminiService.js (OSHA prompt & JSON parsing)
│   ├── utils/                  # apiResponse, asyncHandler, logger, imageUtils
│   ├── validators/             # authValidator, inspectionValidator (Zod schemas)
│   ├── server.js
│   └── render.yaml
│
├── docs/                       # Architecture & design documentation
├── README.md
└── .gitignore
```

---

## 🚀 Environment Variables

### Server (`server/.env`)
| Variable | Description | Example Value |
|---|---|---|
| `PORT` | Server listening port | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `CLIENT_URL` | Frontend client origin URL | `http://localhost:5173` |
| `MONGODB_URI` | MongoDB Atlas cluster connection string | `mongodb+srv://user:pass@cluster.mongodb.net/visionguard` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_secret_key_here` |
| `JWT_EXPIRES_IN` | Token validity duration | `7d` |
| `GEMINI_API_KEY` | Google Gemini AI Studio API Key | `AIzaSy...` |

### Client (`client/.env`)
| Variable | Description | Example Value |
|---|---|---|
| `VITE_API_BASE_URL` | Backend Express API base URL | `http://localhost:5000/api` |

---

## 💻 Local Installation & Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas account
- **Google Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)

### Step 1: Clone and Configure Server
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MONGODB_URI and GEMINI_API_KEY
npm run dev
```
*The Express server will start on `http://localhost:5000`.*

### Step 2: Configure Client
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
*The Vite React application will start on `http://localhost:5173`.*

---

## 🌐 API Documentation Table

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Public | Register new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user & issue JWT token |
| `GET` | `/api/users/profile` | Private | Get authenticated user profile |
| `PUT` | `/api/users/profile` | Private | Update user profile details |
| `PUT` | `/api/users/change-password` | Private | Update user password |
| `POST` | `/api/inspections` | Private | Upload image & run Gemini Vision AI analysis |
| `GET` | `/api/inspections` | Private | List inspections (Search, Filter, Sort, Paginate) |
| `GET` | `/api/inspections/:id` | Private | Retrieve detailed inspection report by ID |
| `DELETE` | `/api/inspections/:id`| Private | Delete inspection audit record |
| `GET` | `/api/dashboard/summary`| Private | Fetch KPI cards, sparklines, and recent activity |
| `GET` | `/api/admin/stats` | Admin | Fetch system-wide platform statistics |
| `GET` | `/api/admin/users` | Admin | Fetch user management list |
| `GET` | `/api/admin/analytics` | Admin | Fetch analytics charts data (Recharts) |

---

## ☁️ Deployment Instructions

### Frontend (Vercel)
1. Import `client` directory to Vercel.
2. Set Build Command: `npm run build` and Output Directory: `dist`.
3. Add Environment Variable: `VITE_API_BASE_URL` pointing to your deployed backend URL.

### Backend (Render)
1. Deploy `server` directory as a Web Service using `server/render.yaml` or manual configuration.
2. Build Command: `npm install`, Start Command: `npm start`.
3. Add Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `CLIENT_URL`.

---

## 🔮 Future Scope & Production Scale Roadmap

- **Object Storage Migration**: Transition base64 image field in `Inspection` schema to Amazon S3 or Cloudinary bucket storage for petabyte-scale production image archival.
- **Real-Time Video Stream Inspection**: Connect RTSP CCTV camera feeds for continuous live workplace safety monitoring.
- **Multi-Tenant Organization Workspaces**: Support enterprise multi-facility organization boundaries and team roles (EHS Director, Site Supervisor, Field Auditor).
- **Automated Webhook & Slack/Email Alerts**: Dispatch automated high-risk alert webhooks directly to site safety team Slack channels.

---

## Live Demo

Try VisionGuard AI live: https://vgai-mu.vercel.app

## Hackathon Project

VisionGuard AI was built as a hackathon project - an AI-powered workplace safety and visual intelligence platform that uses Google Gemini Vision to audit PPE compliance from site photos and generate structured OSHA-style risk reports.

## Team

Built by the hackathon team:

- Deekshith (deekshith0428-tech)
- Rishi Tej (ellururishitej-cpu)
