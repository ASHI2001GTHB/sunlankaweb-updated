# Sun Lanka Frontend with Integrated Backend

This project now combines both the React frontend and Express backend into a single server.

## Project Structure

```
frontend/
├── src/                 # React frontend source code
├── backend/            # Backend files (moved from root Backend folder)
│   ├── uploads/        # Uploaded images
│   ├── data.json       # Section data
│   ├── server.js       # Original backend server (kept for reference)
│   └── package.json    # Backend dependencies
├── server.js           # New combined server (frontend + backend)
└── package.json        # Frontend dependencies + backend scripts
```

## Available Scripts

- `npm start` - Run React development server (frontend only)
- `npm run build` - Build React app for production
- `npm run server` - Run the combined server (serves both frontend and backend)
- `npm run dev` - Build frontend and start combined server

## How to Run

### Development Mode (Frontend Only)
```bash
npm start
```
This runs the React development server on port 3000.

### Production Mode (Combined Frontend + Backend)
```bash
npm run dev
```
This builds the React app and starts the combined server on port 3000.

### Backend Only
```bash
npm run server
```
This runs just the combined server (requires frontend to be built first).

## API Endpoints

The backend API is now available at the same port as the frontend:

- `POST /admin/upload` - Upload section images and data
- `GET /newsfeed` - Get newsfeed data
- `POST /feedback` - Submit interview feedback
- `GET /uploads/*` - Serve uploaded images

## Important Notes

1. **Port**: The combined server runs on port 3000 by default (configurable via PORT environment variable)
2. **API Calls**: All API calls in the frontend now use relative URLs (e.g., `/admin/upload` instead of `http://localhost:5000/admin/upload`)
3. **File Uploads**: Uploaded files are stored in `backend/uploads/` and served from `/uploads/`
4. **Data Storage**: JSON data files are stored in the `backend/` folder

## Migration from Separate Backend

- Backend folder has been moved to `frontend/backend/`
- All API endpoints now run on the same server as the frontend
- No more CORS issues since everything runs on the same origin
- Simplified deployment - only one server to run

## Cloudflare Pages Deployment

For Cloudflare Pages deployment:

1. **Build Command**: `npm run build`
2. **Publish Directory**: `build`
3. **Node Version**: 18 (specified in `.nvmrc`)

**Important Notes for Cloudflare:**
- The backend API endpoints (`/admin/upload`, `/newsfeed`, `/feedback`) will not work on Cloudflare Pages as they require a Node.js server
- Cloudflare Pages only serves static files, not dynamic server-side code
- For full functionality including backend APIs, you'll need to deploy to a platform that supports Node.js (Vercel, Netlify Functions, or a traditional VPS)

**Alternative Deployment Options:**
- **Vercel**: Supports both frontend and backend functions
- **Netlify**: Supports frontend + serverless functions
- **Traditional VPS**: Run the combined server with `npm run server`
