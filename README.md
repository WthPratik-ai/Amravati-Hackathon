# 🏥 MyHealthChain

**Secure, AI-Powered Health Records Platform**

Your health data, encrypted and owned by you. Grant consent-based access to doctors, chat with AI health assistant in multiple languages, and ensure data integrity with IPFS.

---

## 🚀 Features

- ✅ **Smart Health Card** - QR-based patient identity with PIN-protected encryption
- ✅ **IPFS Storage** - Decentralized, encrypted medical records
- ✅ **Consent Management** - Grant/revoke doctor access with expiry
- ✅ **AI Health Assistant** - Multilingual chatbot powered by Gemini
- ✅ **Voice Mode** - Speak your health questions (STT/TTS via ElevenLabs)
- ✅ **Multilingual UI** - English, Hindi (हिंदी), Marathi (मराठी)
- ✅ **Audit Logs** - Immutable access tracking
- ✅ **Premium UI** - Glassmorphism, animations, dark mode

---

## 🛠️ Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion  
**Backend:** FastAPI (Python 3.11), Supabase (PostgreSQL + Auth + Edge Functions)  
**Storage:** IPFS (Pinata)  
**AI:** Google Gemini API, ElevenLabs (Voice), XGBoost (Triage)  
**Security:** AES-256-GCM, PBKDF2, SHA-256, RLS

---

## 🏃 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Supabase account
- Pinata account
- Gemini API key
- ElevenLabs API key

### Installation

```bash
# Clone repository
git clone https://github.com/WthPratik-ai/Amravati-Hackathon
cd Amravati-Hackathon

# Setup environment
cp backend/.env.example .env
# Edit .env with your keys

# Install & run backend
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# In a new terminal, install & run frontend
cd frontend
npm install
npm run dev
```

---

## 🚀 Deploy Backend on Render

The repository includes a [`render.yaml`](./render.yaml) Blueprint for one-click deployment on [Render](https://render.com/).

### Option 1: Render Blueprint (Recommended)
1. Push your repository to GitHub (keep `.env` local — it is gitignored).
2. In the Render Dashboard, click **New +** → **Blueprint** and select this repository.
3. Fill in the environment variables prompted by `render.yaml` and click **Apply**.

### Option 2: Manual Web Service
- **Root Directory:** `backend`
- **Runtime:** `Python 3`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path:** `/health`

### Required Backend Environment Variables
- `PYTHON_VERSION`: `3.11.9`
- `GEMINI_API_KEY`
- `VITE_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ALLOWED_ORIGINS` (comma-separated frontend URLs, e.g. `https://your-app.vercel.app,http://localhost:3000`)

### Optional Environment Variables
- `ELEVENLABS_API_KEY`, `ELEVENLABS_AGENT_ID`, `ELEVENLABS_PHONE_ID` (voice & outbound calling)
- `STRIPE_SECRET_KEY`, `FRONTEND_URL` (Stripe checkout & redirects)
- `LANGFUSE_SECRET_KEY`, `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_BASE_URL` (observability)

