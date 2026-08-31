# ScriptAI — AI Video Script Generator

A clean, minimalist, ChatGPT-inspired single-page web application for generating structured YouTube video scripts using n8n webhook workflows.

Built with **React**, **Vite**, **Tailwind CSS**, and **Axios**.

---

## 🚀 Features

- **Stage 1 — Title Input**: Minimal prompt interface with instant submission and topic suggestions.
- **Stage 2 — Outline Review**: Structured module cards displaying module number, title, purpose, and bulleted key points.
- **Stage 3 — Script Generation**: Complete multi-module production script formatted with paragraph linebreaks and quick copy options.
- **Word Document (.doc) Export**: One-click download of the complete script in `.doc` format directly from n8n.
- **Zero Backend Overhead**: No database, no user accounts, no complex state libraries — fast, pure React in-memory state.
- **CORS-Free Development**: Vite development proxy forwards `/n8n` requests directly to your local n8n instance.

---

## 🛠️ Project Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (or use the included `.env`):
```env
# Option 1: Use Vite development proxy (Default - prevents CORS issues)
VITE_N8N_BASE_URL=/n8n/webhook

# Option 2: Direct n8n URL (if CORS is enabled on your n8n instance)
# VITE_N8N_BASE_URL=http://localhost:5678/webhook

# Target n8n local instance for the proxy
VITE_N8N_PROXY_TARGET=http://localhost:5678
```

### 3. Start Development Server
```bash
npm run dev
```

The application will run at: `http://localhost:5173`

---

## 📡 n8n Webhook Endpoints Contract

The application integrates with the following 3 n8n webhook endpoints:

### 1. Generate Outline
- **Endpoint**: `POST /generate-outline`
- **Request Body**:
  ```json
  {
    "title": "5 Signs You're Financially Ready to Retire"
  }
  ```
- **Response Format**:
  ```json
  {
    "outline": {
      "video_title": "5 Signs You're Financially Ready to Retire",
      "modules": [
        {
          "module_number": 1,
          "title": "Hook",
          "purpose": "Introduce the topic and create curiosity.",
          "key_points": [
            "Introduce the main question",
            "Explain what the viewer will learn"
          ]
        }
      ]
    }
  }
  ```

---

### 2. Generate Script
- **Endpoint**: `POST /generate-script`
- **Request Body**:
  ```json
  {
    "title": "5 Signs You're Financially Ready to Retire",
    "approved_outline": { ... }
  }
  ```
- **Response Format**:
  ```json
  {
    "script": {
      "video_title": "5 Signs You're Financially Ready to Retire",
      "modules": [
        {
          "module_number": 1,
          "title": "Hook",
          "script": "Full formatted script text..."
        }
      ]
    }
  }
  ```

---

### 3. Export DOC
- **Endpoint**: `POST /export-script`
- **Request Body**:
  ```json
  {
    "title": "5 Signs You're Financially Ready to Retire",
    "script": { ... }
  }
  ```
- **Response**: Binary blob (`application/msword` / `.doc`).
- The frontend automatically triggers a download with the filename generated from the video title.

---

## 📁 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── ErrorMessage.jsx   # Dismissible error alert
│   │   ├── Header.jsx         # Minimal navigation & reset button
│   │   ├── LoadingState.jsx   # Animated loading indicator
│   │   ├── OutlineView.jsx    # Stage 2: Outline review & approval
│   │   ├── ScriptView.jsx     # Stage 3: Full script & DOC export
│   │   └── TitleInput.jsx     # Stage 1: Centered title input
│   ├── services/
│   │   └── api.js             # Axios API client functions
│   ├── App.jsx                # Application state & stage coordination
│   ├── index.css              # Tailwind CSS directives
│   └── main.jsx               # React DOM entry point
├── .env                       # Local environment variables
├── .env.example               # Environment variables template
├── index.html                 # HTML template with Google Fonts
├── package.json               # Dependencies & scripts
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Tailwind configuration
└── vite.config.js             # Vite configuration with n8n proxy
```
