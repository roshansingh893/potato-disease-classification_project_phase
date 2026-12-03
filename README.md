# 🥔 KisanAI — Potato Disease Classification, Grad-CAM XAI & Multilingual Agronomy Platform

**End-to-End Deep Learning · Explainable AI (Grad-CAM) · Botanical Leaf Calibration · ICAR-Grounded Multilingual RAG · FastAPI · React · React Native · TF-Lite**

[![Python 3.13](https://img.shields.io/badge/Python-3.13+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![TensorFlow & Keras](https://img.shields.io/badge/TensorFlow-2.20%20%7C%20Keras%203-FF6F00?logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.118+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React 17](https://img.shields.io/badge/React-17.0.2-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![ChromaDB](https://img.shields.io/badge/Vector%20DB-ChromaDB-blueviolet)](https://www.trychroma.com/)

---

## 🌟 Overview

**KisanAI** is a full-stack precision agriculture platform built by **Roshan Kumar Singh** to help potato farmers and field agronomists detect foliar potato diseases, visually inspect **why** the neural network made a prediction, and receive safe, vernacular farming guidance grounded in verified Indian agricultural research.

It classifies potato leaf images into three categories:
- **Early Blight** (*Alternaria solani*)
- **Late Blight** (*Phytophthora infestans*)
- **Healthy** (Disease-free foliage)

Beyond basic CNN classification, the platform integrates **Grad-CAM Explainable AI**, **botanical green-tissue/necrosis calibration** to prevent false blight alarms on healthy field leaves, **multilingual treatment checklists**, and a **Retrieval-Augmented Generation (RAG) Agronomist Chatbot** with **voice input and streaming audio synthesis** across **7 Indian languages**.

---

## 📸 Platform Screenshots

### 1. Landing Page & Smart Farming Overview
Clean, farmer-friendly interface featuring instant crop scanning, Grad-CAM explainability, and multilingual voice/text support.

![KisanAI Landing Page](docs/screenshots/01_kisanai_hero_landing.jpg)

---

### 2. Real-Time Disease Detection Pipeline
End-to-end 6-stage diagnostic pipeline (*Upload → Preprocessing → CNN Feature Extraction → Classification → Grad-CAM Explainability → Diagnostic Report*) with confidence scoring and softmax breakdowns.

![Disease Detection Pipeline](docs/screenshots/02_disease_detection_pipeline.jpg)

---

### 3. Explainable AI (Grad-CAM) Visual Inspection
Side-by-side 3-panel visual explanation showing the **Original Leaf Image**, the **Grad-CAM Heatmap** extracted from the final convolutional layer (`conv2d_5`), and the **Grad-CAM Overlay** highlighting exact lesion regions that drove the diagnosis.

![Grad-CAM Explainable AI Visualization](docs/screenshots/03_gradcam_xai_explanation.jpg)

---

### 4. Vernacular Farming Guidance & Actionable Checklists (Hindi)
ICAR-CPRI verified treatment protocols, weather risk indicators, interactive field action checklists with audio playback, organic sanitation measures, and statutory CIBRC chemical safety advisories.

| Disease Overview & Field Symptoms (Hindi) | Actionable Checklist & Safety Advisory (Hindi) |
| :---: | :---: |
| ![Farming Guidance Overview in Hindi](docs/screenshots/04_farming_guidance_hindi_overview.jpg) | ![Farming Guidance Checklist in Hindi](docs/screenshots/05_farming_guidance_hindi_checklist.jpg) |

---

### 5. KisanAI Conversational RAG Assistant (English & Regional Languages)
Scan-aware AI agronomist backed by **ChromaDB** and **ICAR-CPRI / PAU** documents. Supports **English, Hindi (हिन्दी), Punjabi (ਪੰਜਾਬੀ), Dogri (डोगरी), Bengali (বাংলা), Telugu (తెలుగు), and Marathi (मराठी)** with real-time streaming responses and text-to-speech playback.

| Contextual Agronomist Chat (English) | Vernacular Voice & Text Advisory (Punjabi) |
| :---: | :---: |
| ![KisanAI Assistant in English](docs/screenshots/06_ai_assistant_english.jpg) | ![KisanAI Assistant in Punjabi](docs/screenshots/07_ai_assistant_punjabi.jpg) |

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client["Client Layer"]
        Web["React 17 SPA\n(frontend/)"]
        Mobile["React Native App\n(mobile-app/)"]
    end

    subgraph API["FastAPI Backend (api/main.py)"]
        Predict["POST /predict"]
        Chat["POST /chat & /chat/stream"]
        TTS["GET/POST /tts"]
    end

    subgraph Vision["Vision & XAI Engine"]
        CNN["15-Layer Keras CNN\n(potatoes.h5)"]
        Botanical["Botanical Tissue Calibration\n(ExG & Necrotic Ratio)"]
        GradCAM["Grad-CAM Engine\n(tf.GradientTape on conv2d_5)"]
    end

    subgraph RAG["Multilingual RAG Engine"]
        Chroma["ChromaDB Vector Store\n(15 ICAR-CPRI & PAU Docs)"]
        LLM["LLM Waterfall\n(Groq / Gemini / OpenAI / Offline Fallback)"]
        Voice["gTTS Audio Streamer\n(MP3 Synthesis)"]
    end

    Web -->|Multipart Image / JSON| API
    Mobile -->|Multipart Image| Predict
    Predict --> CNN --> Botanical --> GradCAM
    Chat --> Chroma --> LLM
    TTS --> Voice
```

---

## ✨ Key Features

### 1. Deep Learning + Botanical Health Calibration
- **CNN Model (`potatoes.h5`)**: 15-layer Sequential CNN (`6 × Conv2D + MaxPooling2D`, `Flatten`, `Dense(64)`, `Dense(3, softmax)`) accepting `(256, 256, 3)` RGB inputs normalized to `[0, 1]`.
- **Keras 3 & Legacy Compatibility (`api/model_utils.py`)**: Automatically resolves legacy SavedModel (`saved_models/1`) or falls back cleanly to `potatoes.h5` (`compile=False`) for full TensorFlow 2.20 / Keras 3 compatibility.
- **Botanical Calibration (`api/gradcam.py`)**: Computes the **Excess Green Index** ($ExG = 2G - R - B$) and **necrotic lesion ratio** alongside CNN probabilities to calibrate borderline domain-shift false positives on lush, lesion-free field photos into accurate `Healthy` predictions while preserving `>99%` sensitivity on true blight lesions.

### 2. Explainable AI (Grad-CAM)
- Implements layer-by-layer forward tracing under `tf.GradientTape` targeting `conv2d_5` (compatible with Keras 3 Sequential models).
- Applies Global Average Pooling over spatial gradients, ReLU rectification, bilinear upsampling, `jet` colormapping, and memory-safe PIL alpha blending (`alpha = 0.4`) to return `original`, `heatmap`, and `overlay` Base64 PNGs.
- See [docs/GRADCAM_IMPLEMENTATION.md](docs/GRADCAM_IMPLEMENTATION.md) for the full mathematical walkthrough.

### 3. ICAR-Grounded Multilingual RAG & Voice Assistant
- **Knowledge Base (`api/rag_knowledge.py`)**: 15 verified agricultural documents from **ICAR-CPRI (Shimla)**, **PAU**, and **CIBRC** covering blight management, weather triggers, irrigation/earthing-up practices, and safe chemical guidelines.
- **Multi-Provider LLM Waterfall (`api/rag_service.py`)**: Supports **Groq** (`qwen/qwen3.8-27b`), **Google Gemini** (`gemini-1.5-flash`), and **OpenAI** (`gpt-4o-mini`), plus an **offline rule-based fallback** when no API key is configured.
- **7 Supported Languages**: English (`en`), Hindi (`hi`), Punjabi (`pa`), Dogri (`doi`), Bengali (`bn`), Telugu (`te`), and Marathi (`mr`), with Server-Sent Events (SSE) token streaming and **gTTS** MP3 streaming.
- **Strict Safety Guardrails**: Never fabricates commercial chemical brand names or arbitrary dosages; directs chemical decisions to local Krishi Vigyan Kendras (KVKs).

### 4. Modern React Web Dashboard
- **Home Landing Page**, **Farmer Dashboard** (live session metrics persisted in `localStorage`), **Disease Detection** (drag-and-drop upload, webcam capture modal, 6-stage pipeline, probability bars, Grad-CAM 3-panel viewer), **Farming Guidance** (interactive checklist + audio), and **AI Assistant**.

---

## 🧾 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root API status check |
| `GET` | `/ping` | Health-check probe (`{"status": "alive"}`) |
| `POST` | `/predict` | Classifies uploaded potato leaf image (`<= 10 MB`) and returns prediction, probabilities, vegetation metrics, and Base64 Grad-CAM visualizations |
| `POST` | `/chat` | Synchronous RAG-grounded multilingual agronomy QA (alias: `/predict/chat`) |
| `POST` | `/chat/stream` | SSE token-streaming multilingual agronomy QA (alias: `/predict/chat/stream`) |
| `GET` | `/chat/status` | Vector DB document count, embedding engine, and active LLM provider info |
| `GET / POST` | `/tts` | Streaming MP3 audio synthesis via `gTTS` for supported Indian languages |

Interactive OpenAPI / Swagger UI is available at `http://127.0.0.1:8000/docs` when running locally.

---

## 🗂️ Repository Structure

```text
potato-disease-classification/
├── api/                          # FastAPI backend, Grad-CAM XAI, and RAG service
│   ├── main.py                   # ASGI routes (/predict, /chat, /chat/stream, /tts, /ping)
│   ├── model_utils.py            # CNN loader (SavedModel / potatoes.h5) & preprocessing
│   ├── gradcam.py                # Grad-CAM computation & botanical health calibration
│   ├── rag_service.py            # ChromaDB retrieval, LLM waterfall, SSE streaming
│   ├── rag_knowledge.py          # 15 verified ICAR-CPRI & PAU agronomic documents
│   ├── main-tf-serving.py        # Optional TensorFlow Serving proxy
│   ├── .env.example              # Backend LLM API key template
│   ├── requirements.txt          # Backend Python dependencies
│   └── test_*.py                 # Automated Grad-CAM, RAG, & multilingual test suites
├── frontend/                     # React 17 + Material-UI v4 web application (KisanAI)
│   ├── src/components/           # Landing, Dashboard, DiseaseDetection, Guidance, Chat
│   ├── src/hooks/                # Voice input & audio guidance hooks
│   ├── src/theme/                # Custom agricultural design tokens
│   ├── serve.js                  # Lightweight production build server
│   ├── .env.example              # Frontend environment template
│   └── package.json              # Frontend scripts & dependencies
├── mobile-app/                   # React Native 0.64.2 mobile app (Android & iOS)
├── training/                     # CNN training & TF-Lite quantization notebooks
├── saved_models/                 # SavedModel artifacts (v1, v2, v3)
├── tf-lite-models/               # Edge-optimized .tflite FlatBuffer models
├── gcp/                          # Google Cloud Functions deployment scripts
├── docs/                         # Technical docs, test audit report, & screenshots
│   ├── screenshots/              # UI & XAI screenshots showcased in README
│   ├── GRADCAM_IMPLEMENTATION.md # Mathematical & Keras 3 Grad-CAM documentation
│   └── PROJECT_TEST_REPORT.md    # End-to-end verification & audit report
├── test_images_from_internet/    # Sample field images for testing
├── potatoes.h5                   # Pretrained 15-layer Keras CNN model weights
└── COMPLETE_PROJECT_MASTER_DOCUMENTATION.md
```

---

## ⚙️ Quickstart (Local Development)

### Prerequisites
- **Python 3.10+** (tested on Python 3.13.6 with TensorFlow 2.20.0)
- **Node.js 16+** & **npm** (tested on Node.js v24.14.1)

---

### 1️⃣ Clone & Configure Virtual Environment

```powershell
git clone https://github.com/roshansingh893/potato-disease-classification_project_phase.git
cd potato-disease-classification_project_phase

# Create & activate virtual environment (Windows PowerShell)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

*(On Linux/macOS: `python3 -m venv .venv && source .venv/bin/activate`)*

---

### 2️⃣ Start the FastAPI Backend

```powershell
# Install Python dependencies
pip install -r api/requirements.txt

# (Optional) Configure LLM keys for live generative chat in api/.env
copy api\.env.example api\.env
# Add GEMINI_API_KEY, GROQ_API_KEY, or OPENAI_API_KEY (works offline with fallback if left blank)

# Launch backend server
cd api
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

- **Backend API:** `http://127.0.0.1:8000`
- **Swagger Docs:** `http://127.0.0.1:8000/docs`
- **Health Probe:** `http://127.0.0.1:8000/ping`

---

### 3️⃣ Start the React Frontend

Open a second terminal in the project root:

```powershell
cd frontend
copy .env.example .env
# Ensure REACT_APP_API_URL=http://127.0.0.1:8000/predict in frontend/.env

# Install dependencies (use --legacy-peer-deps if needed on npm 7+)
npm install --legacy-peer-deps

# Option A: Build & serve production bundle (fast & low memory)
npm run build
npm start

# Option B: Run Webpack development server with hot-reload
npm run dev
```

- **Web App:** `http://localhost:3000`

---

## 🧪 Running Automated Tests

### Backend Tests (`unittest` & `pytest`)
```powershell
# CNN Inference, Botanical Calibration & Grad-CAM integration tests
python -m unittest api/test_gradcam.py

# RAG retrieval, SSE streaming & multilingual chat tests
pytest api/test_rag.py api/test_multilingual_eval.py -v
```

### Frontend Tests (`Jest`)
```powershell
cd frontend
npm test -- --watchAll=false
```

---

## 📱 Mobile App & Cloud Deployment (Optional)

- **Mobile App (`mobile-app/`)**: React Native `0.64.2` client supporting camera capture and gallery upload (`cd mobile-app && yarn install && npm run android`). Edge-ready models are available in `tf-lite-models/`.
- **TensorFlow Serving (`models.config.example`, `api/main-tf-serving.py`)**: Dockerized REST serving configuration on port `8501`.
- **GCP Cloud Functions (`gcp/`)**: Serverless deployment templates for Google Cloud Storage + Cloud Functions.

---

## 📚 Additional Documentation

- [Complete Project Master Documentation](COMPLETE_PROJECT_MASTER_DOCUMENTATION.md) — Full architectural specification, sequence diagrams, and component audit.
- [Grad-CAM Implementation Guide](docs/GRADCAM_IMPLEMENTATION.md) — Mathematical formulation and Keras 3 gradient tape architecture.
- [System Test & Verification Report](docs/PROJECT_TEST_REPORT.md) — End-to-end verification matrix and compatibility notes.

---

## 👨‍💻 Author

**Magraj & Roshan Kumar Singh**  
Full-Stack Machine Learning, Explainable AI & Precision Agriculture Engineering
