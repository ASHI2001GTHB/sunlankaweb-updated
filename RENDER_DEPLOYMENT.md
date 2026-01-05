# Render Deployment Guide for Sun Lanka Project

This guide will help you deploy the frontend-only application to Render. The app includes an admin panel and newsfeed that work entirely in the browser using localStorage.

## Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Node.js**: Ensure your project uses Node.js 18+

## Deployment Steps

### Step 1: Connect GitHub Repository

1. Go to [render.com](https://render.com) and sign in
2. Click "New +" and select "Static Site"
3. Connect your GitHub account and select your repository

### Step 2: Configure Frontend Service

1. **Service Name**: `sunlanka-frontend`
2. **Environment**: `Static Site`
3. **Build Command**: `npm run build`
4. **Publish Directory**: `build`

### Step 3: Deploy

1. Click "Create Static Site"
2. Render will automatically build and deploy your frontend
3. Wait for the build to complete (usually 2-5 minutes)

## Service URL

After deployment, you'll get a URL like:
- **Frontend**: `https://sunlanka-frontend.onrender.com`

## Features

Your frontend-only app includes:
- **Admin Panel**: Upload images and content at `/admin-login`
- **Newsfeed**: Dynamic content that updates when admin uploads
- **Local Storage**: All data stored in browser localStorage
- **No Backend Required**: Everything works client-side

## Troubleshooting

### Build Failures
- Check the build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Data Persistence Issues
- Check if localStorage is enabled in browser
- Verify data is being saved correctly
- Check browser console for errors

### Frontend Routing Issues
- Ensure all routes are properly configured
- Check if `_redirects` file is included in build

## Environment Variables

No environment variables needed for frontend-only deployment. The app works entirely in the browser.

## Auto-Deploy

The frontend service is configured for auto-deploy:
- Push to `main` branch triggers automatic deployment
- Build logs are available in real-time
- Rollback to previous versions is possible

## Monitoring

- **Build Logs**: View real-time build logs in Render dashboard
- **Performance**: Monitor site performance and usage
- **Analytics**: Track user interactions and engagement

## Cost

- **Static Site**: Free tier available
- **Custom Domain**: Additional cost (optional)
- **No Backend Costs**: Everything runs in the browser

## Support

- Render Documentation: [docs.render.com](https://docs.render.com)
- Community: [community.render.com](https://community.render.com)
