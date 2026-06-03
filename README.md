# Lead Management CRM Module - MERN Stack

A production-style Lead Management CRM module built for the MERN Stack role assignment. It includes authentication, protected routes, CRUD leads, pagination, sorting, search, advanced filters, column visibility, activity timeline, notes, uploads, dashboard charts, and an AI lead summary feature.

## Tech Stack

### Frontend
- React.js + TypeScript + Vite
- Material UI
- React Query for server state, caching, loading states, and automatic refetching
- Recharts for dashboard charts
- Axios for API calls

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- multer file uploads
- OpenAI optional integration, with fallback summary when no API key is provided

## Folder Structure

```txt
lead-management-crm/
  backend/
    src/
      config/          MongoDB connection
      controllers/     API business logic
      middleware/      auth and error middleware
      models/          User, Lead, Activity, Note, File schemas
      routes/          REST API routes
      utils/           JWT and seed script
  frontend/
    src/
      api/             Axios client
      components/      Layout and reusable forms
      context/         Auth context
      hooks/           Debounce hook
      pages/           Dashboard, Leads, Lead Detail, Login
      types/           TypeScript types
```

## Database Design

- **Users**: name, email, hashed password, role
- **Leads**: leadName, companyName, email, phone, industry, country, leadSource, status, owner, expectedRevenue, createdBy
- **Activities**: lead, user, type, message, metadata
- **Notes**: lead, author, content
- **LeadFiles**: lead, fileName, originalName, mimeType, size, path, uploadedBy

Indexes are added for search, filters, status, industry, owner, country, source, and created date.

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Default seeded login:

```txt
Email: demo@example.com
Password: password123
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL, usually `http://localhost:5173`.

## API Overview

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Leads
- `GET /api/leads?page=1&limit=10&search=&status=&industry=&leadSource=&owner=&country=&startDate=&endDate=`
- `POST /api/leads`
- `GET /api/leads/:id`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`

### Activities / Notes / Files / AI
- `GET /api/leads/:leadId/activities`
- `GET /api/leads/:leadId/notes`
- `POST /api/leads/:leadId/notes`
- `PUT /api/leads/:leadId/notes/:noteId`
- `DELETE /api/leads/:leadId/notes/:noteId`
- `GET /api/leads/:leadId/files`
- `POST /api/leads/:leadId/files`
- `POST /api/leads/:leadId/ai-summary`

### Dashboard
- `GET /api/dashboard`

## Performance Optimizations

- Server-side pagination, sorting, filtering, and search.
- MongoDB indexes for common queries.
- React Query caching and request state management.
- Debounced search input to reduce API calls.
- Lean Mongoose queries for listing data.
- Vite build pipeline for fast bundling.

## Assumptions

- File uploads are stored locally in the backend `uploads/` folder for assignment/demo purposes.
- AI summary works without an API key using a fallback template. Add `OPENAI_API_KEY` for real LLM output.
- Role-based permissions can be extended later; this version protects all CRM routes with JWT.

## Submission Notes

This repository is organized as separate frontend and backend apps so it can be uploaded to GitHub easily. Commit both folders and include environment examples, but do not commit real `.env` secrets.
