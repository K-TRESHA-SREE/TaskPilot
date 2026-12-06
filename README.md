# 🚀 TaskPilot

### Your study life, ready for takeoff 🧑‍🚀

TaskPilot is a student-focused workspace for organizing tasks, exploring AI study tools, and keeping research resources close at hand.

## ✨ What you can do

- 📊 Get an overview from the dashboard
- ✅ Add and manage tasks and deadlines
- 🤖 Explore the AI Assistant and Study Planner
- 🔎 Work with research tools and PDFs
- 📁 Keep track of your files

## 🧰 Built with

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **AI:** LangChain with an NVIDIA-hosted model

## 📋 Before you launch

Install **Node.js 20.9 or newer** and npm. The backend also needs a reachable MongoDB database (for example, a MongoDB Atlas cluster).

> There is no `package.json` in the repository root. Install and start the frontend and backend from their own folders.

## 🛠️ Setup

### 1. Configure the backend

Open a terminal in the project folder and run:

```powershell
cd .\backend
npm install
```

Create `backend\.env` and add your MongoDB connection string:

```env
MONGO_URI=mongodb+srv://<db_username>:<url_encoded_password>@<cluster-host>/<database>?retryWrites=true&w=majority
PORT=5000
```

Replace the placeholders with your Atlas cluster details. In Atlas, make sure the cluster is active, the database user exists, and your current IP address is allowed under **Security → Network Access**.

For AI-powered features, also configure the NVIDIA values used by the backend:

```env
NVIDIA_API_KEY=your_nvidia_api_key
NVIDIA_MODEL=your_model_id
NVIDIA_BASE_URL=your_nvidia_api_base_url
```

Keep `.env` private—never commit or share its secrets.

Start the backend:

```powershell
npm run dev
```

Wait for the MongoDB connection and `Server running on port 5000` messages.

### 2. Launch the frontend

Open a **second terminal** in the project folder:

```powershell
cd .\frontend
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. The frontend connects to the API at `http://localhost:5000` by default.

## 🧭 Quick check

With the backend running, visit **http://localhost:5000/api/health**. A healthy API responds with a success message. The frontend and backend need to keep running in their separate terminals while you use the app.

## 🗂️ Project map

```text
TaskPilot/
├── backend/   # Express API, MongoDB, and AI integrations
├── frontend/  # Next.js web application
└── ai-engine/ # AI-related project resources
```

## 🧯 Troubleshooting

- **`ENOENT` for `package.json`:** You are likely in the repository root. Run `npm` commands inside `frontend` or `backend`.
- **MongoDB connection fails:** Check `MONGO_URI`, Atlas cluster status, database credentials, network access settings, and your internet connection.
- **Frontend cannot reach the API:** Confirm the backend started successfully and is listening on port `5000`.
- **AI tools do not respond:** Check that the NVIDIA API key, model, and base URL are set correctly in `backend\.env`, then restart the backend.

## 🪄 Happy planning!

One task at a time—let TaskPilot help you find your next move. 🌟
