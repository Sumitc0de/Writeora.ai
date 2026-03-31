# 🚀 Deployment Guide - Writeora.ai

Follow these steps to deploy your full-stack application.

## 1. Prerequisites
Ensure you have accounts on:
- **MongoDB Atlas** (Database)
- **Cloudinary** (Image Hosting)
- **Render** (Backend Hosting)
- **Vercel** (Frontend Hosting)
- **Groq Console** (AI Engine)

---

## 2. Database Setup (MongoDB Atlas)
1. Create a Cluster.
2. Under "Network Access", allow access from anywhere (`0.0.0.0/0`) or find your Render service IP once deployed.
3. Get your **Connection String**. Replace `<password>` with your database user password.

---

## 3. Backend Deployment (Render)
1. Push your code to GitHub.
2. Go to [Render](https://dashboard.render.com).
3. Click **New +** > **Blueprint**.
4. Select your repository. Render will automatically detect `render.yaml`.
5. Enter the following Environment Variables in the UI if not prompted:
    - `MONGO_URI`: Your MongoDB Atlas string.
    - `JWT_SECRET`: A random strong string.
    - `CLOUDINARY_CLOUD_NAME`: From Cloudinary dashboard.
    - `CLOUDINARY_API_KEY`: From Cloudinary dashboard.
    - `CLOUDINARY_API_SECRET`: From Cloudinary dashboard.
    - `GROQ_API_KEY`: From Groq console.

---

## 4. Frontend Deployment (Vercel)
1. Go to [Vercel](https://vercel.com).
2. Click **New Project** and import your repository.
3. In the **Build & Development Settings**:
    - Build Command: `npm run build`
    - Root Directory: `frontend`
4. Add **Environment Variables**:
    - `VITE_USE_LOCAL`: `false`
    - `VITE_PROD_API_URL`: Your Render backend URL (e.g., `https://writeora-backend.onrender.com`).
5. Click **Deploy**.

---

## 5. Troubleshooting
- **CORS Issues**: Ensure your Vercel URL (e.g., `https://writeora.vercel.app`) is added to the `allowedOrigins` in `backend/index.js`.
- **404 on Refresh**: The `frontend/vercel.json` already handles this with rewrites.
- **Image Uploads**: Ensure Cloudinary credentials are correct; otherwise, post creation will fail.

---

### ✅ Deployment Checklist
- [ ] MongoDB Atlas connected.
- [ ] Backend status is "Live" on Render.
- [ ] Frontend status is "Ready" on Vercel.
- [ ] API URL in Vercel matches Render URL.
