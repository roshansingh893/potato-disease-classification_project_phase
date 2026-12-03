import os
import logging
from typing import Optional, List, Dict, Any
from pydantic import BaseModel
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool
import uvicorn

from model_utils import get_model, read_image_file, CLASS_NAMES
from gradcam import generate_gradcam_explanation
from rag_service import rag_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("potato_disease.api")

app = FastAPI(
    title="Potato Disease Classification & Explainable AI API",
    description="Deep Learning API for potato leaf classification with Grad-CAM visual explanations.",
    version="2.0.0",
)

origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://127.0.0.1",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Preload model and RAG service on server startup."""
    logger.info("Initializing trained model...")
    try:
        model = get_model()
        logger.info(f"Model successfully initialized with {len(model.layers)} layers.")
    except Exception as e:
        logger.error(f"Error during model initialization: {e}")

    logger.info("Initializing RAG service...")
    try:
        rag_service.initialize()
        logger.info("RAG service initialized successfully.")
    except Exception as e:
        logger.error(f"Error during RAG initialization: {e}")


@app.get("/")
async def root():
    return {"message": "Potato Disease Classification & Grad-CAM API is online"}


@app.get("/ping")
async def ping():
    return {"status": "alive", "service": "potato-disease-classification"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Accepts an uploaded potato leaf image and returns:
    1. Predicted disease category and confidence.
    2. Grad-CAM visual explanations (activation heatmap and explainability overlay).
    """
    # 1. Validate file presence
    if not file or not file.filename:
        raise HTTPException(status_code=400, detail="No image file provided.")

    # Validate MIME type if provided
    if file.content_type and not (
        file.content_type.startswith("image/") or
        file.content_type in ["application/octet-stream"]
    ):
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{file.content_type}'. Please upload an image file (JPEG or PNG)."
        )

    # 2. Read and decode image safely
    try:
        file_bytes = await file.read()
        if len(file_bytes) == 0:
            raise HTTPException(status_code=400, detail="Uploaded file is empty.")
        if len(file_bytes) > 10 * 1024 * 1024:  # 10 MB limit
            raise HTTPException(
                status_code=413,
                detail="Uploaded file exceeds maximum allowed size of 10 MB."
            )
        pil_image = read_image_file(file_bytes)
    except HTTPException:
        raise
    except ValueError as val_err:
        raise HTTPException(status_code=400, detail=str(val_err))
    except Exception as err:
        logger.error(f"Failed to read image '{file.filename}': {err}")
        raise HTTPException(
            status_code=400,
            detail="Could not process uploaded file as an image. Please upload a valid JPEG or PNG file."
        )

    # 3. Retrieve model and execute inference in threadpool (non-blocking for async event loop)
    try:
        model = get_model()
        result = await run_in_threadpool(
            generate_gradcam_explanation,
            model,
            pil_image,
        )
    except Exception as inf_err:
        logger.error(f"Inference/Grad-CAM failed for '{file.filename}': {inf_err}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail="An error occurred while generating prediction and explanation. Please try again."
        )

    return result


from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


class ChatRequest(BaseModel):
    message: Optional[str] = None
    query: Optional[str] = None
    prompt: Optional[str] = None
    text: Optional[str] = None
    language: Optional[Any] = "en"
    crop: Optional[str] = "Potato"
    detected_disease: Optional[Any] = None
    confidence: Optional[Any] = None
    conversation_history: Optional[Any] = None

    class Config:
        extra = "allow"


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request, exc):
    logger.error(f"Validation error on {request.method} {request.url.path}: {exc.errors()} | body={exc.body}")
    return JSONResponse(status_code=422, content={"detail": exc.errors()})


def _parse_language(lang: Any) -> str:
    """Robustly extracts ISO language code from string, dict, or edge-case payloads."""
    if not lang:
        return "en"
    if isinstance(lang, dict):
        code = lang.get("code") or lang.get("name") or "en"
        return str(code).lower().strip()
    lang_str = str(lang).strip()
    if lang_str in ("[object Object]", ""):
        return "en"
    name_map = {
        "hindi": "hi",
        "punjabi": "pa",
        "dogri": "doi",
        "english": "en",
        "bengali": "bn",
        "telugu": "te",
        "marathi": "mr",
    }
    return name_map.get(lang_str.lower(), lang_str.lower())


def _sanitize_history(history: Optional[Any]) -> List[Dict[str, str]]:
    if not history or not isinstance(history, list):
        return []
    clean = []
    for item in history:
        if isinstance(item, dict):
            sender = str(item.get("sender") or "user")
            text = str(item.get("text") or "").strip()
            if text:
                clean.append({"sender": sender, "text": text})
        elif isinstance(item, str) and item.strip():
            clean.append({"sender": "user", "text": item.strip()})
    return clean


def _parse_confidence(conf: Any) -> Optional[float]:
    if conf is None:
        return None
    try:
        if isinstance(conf, (int, float)):
            return float(conf)
        cleaned = str(conf).replace("%", "").strip()
        val = float(cleaned)
        return val / 100.0 if val > 1.0 else val
    except Exception:
        return None


@app.post("/chat")
@app.post("/predict/chat")
async def chat_endpoint(request: ChatRequest):
    """
    RAG-grounded conversational endpoint for Indian potato farmers.
    Retrieves verified agricultural context from ICAR-CPRI ChromaDB collection
    and generates safe, grounded guidance without hallucinating chemicals or dosages.
    """
    user_query = (
        request.message or
        request.query or
        request.prompt or
        request.text or
        ""
    ).strip()

    clean_lang = _parse_language(request.language)
    clean_history = _sanitize_history(request.conversation_history)
    parsed_conf = _parse_confidence(request.confidence)
    detected_dis = str(request.detected_disease) if request.detected_disease and request.detected_disease != "None" else None

    if not user_query:
        return {
            "reply": "Namaste! I am KisanAI. How can I help you with your potato crop today? You can ask about blights, irrigation timing, or fertilizer schedules.",
            "sources": [],
            "mode": "conversational",
            "llm_provider": "groq",
            "language": clean_lang,
            "context_used": {"crop": "Potato", "detected_disease": None, "confidence": None}
        }

    try:
        response = await run_in_threadpool(
            rag_service.answer_question,
            query=user_query,
            language=clean_lang,
            crop=request.crop or "Potato",
            detected_disease=detected_dis,
            confidence=parsed_conf,
            conversation_history=clean_history,
        )
        return response
    except Exception as e:
        logger.error(f"Chat processing failed: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to process question. Please try again.")


@app.post("/chat/stream")
@app.post("/predict/chat/stream")
async def chat_stream_endpoint(request: ChatRequest):
    """
    Server-Sent Events (SSE) streaming endpoint for real-time generative chat.
    Yields data: {"token": "..."} events followed by final metadata {"done": true, ...}.
    """
    user_query = (
        request.message or
        request.query or
        request.prompt or
        request.text or
        ""
    ).strip()

    clean_lang = _parse_language(request.language)
    clean_history = _sanitize_history(request.conversation_history)
    parsed_conf = _parse_confidence(request.confidence)
    detected_dis = str(request.detected_disease) if request.detected_disease and request.detected_disease != "None" else None

    if not user_query:
        async def empty_stream():
            yield 'data: {"token": "Namaste! How can I help you with your potato crop today?"}\n\n'
            yield 'data: {"done": true, "sources": [], "mode": "conversational"}\n\n'
        return StreamingResponse(empty_stream(), media_type="text/event-stream")

    return StreamingResponse(
        rag_service.stream_answer_question(
            query=user_query,
            language=clean_lang,
            crop=request.crop or "Potato",
            detected_disease=detected_dis,
            confidence=parsed_conf,
            conversation_history=clean_history,
        ),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        }
    )


@app.get("/chat/status")
@app.get("/predict/chat/status")
async def chat_status():
    """Returns RAG knowledge base status, document count, and active LLM configuration."""
    provider_info = rag_service.get_configured_llm_provider()
    return {
        "status": "ready" if rag_service.initialized else "initializing",
        "collection_name": "kisanai_potato_knowledge",
        "documents_indexed": rag_service.collection.count() if rag_service.collection else 0,
        "embedding_model": "all-MiniLM-L6-v2 (ChromaDB ONNX)",
        "llm_provider": provider_info["provider"],
        "llm_model": provider_info["model"],
        "streaming_supported": True,
        "supported_languages": ["en", "hi", "pa", "doi", "bn", "te", "mr"],
    }


class TTSPayload(BaseModel):
    text: Optional[str] = None
    language: Optional[str] = "en"


@app.api_route("/tts", methods=["GET", "POST"])
@app.api_route("/predict/tts", methods=["GET", "POST"])
async def generate_speech(
    text: Optional[str] = None,
    language: Optional[str] = "en",
    payload: Optional[TTSPayload] = None,
):
    """
    Multilingual Text-to-Speech (TTS) endpoint supporting Indian languages:
    Punjabi (pa), Hindi (hi), English (en), Dogri (doi), Bengali (bn), Telugu (te), Marathi (mr).
    Streams natural MP3 audio so browsers without native voices (e.g. Punjabi on Windows/Chrome)
    can speak fluently.
    """
    input_text = text or (payload.text if payload and payload.text else "") or ""
    clean_text = input_text.strip()
    if not clean_text:
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    raw_lang = (language or (payload.language if payload and payload.language else "en") or "en")
    target_lang = _parse_language(raw_lang)
    lang_map = {
        "pa": "pa",
        "punjabi": "pa",
        "hi": "hi",
        "hindi": "hi",
        "en": "en",
        "english": "en",
        "doi": "hi",  # Dogri is written in Devanagari; pronounced via Hindi phonetic synthesizer
        "dogri": "hi",
        "bn": "bn",
        "te": "te",
        "mr": "mr",
    }
    tts_lang = lang_map.get(target_lang, "en")

    try:
        from gtts import gTTS
        import io

        truncated_text = clean_text[:800]
        fp = io.BytesIO()

        def _synthesize():
            tts = gTTS(text=truncated_text, lang=tts_lang, slow=False)
            tts.write_to_fp(fp)

        await run_in_threadpool(_synthesize)
        fp.seek(0)
        return StreamingResponse(fp, media_type="audio/mpeg")
    except Exception as e:
        logger.error(f"TTS audio generation failed for language '{tts_lang}': {e}")
        raise HTTPException(status_code=500, detail=f"TTS synthesis failed: {str(e)}")


if __name__ == "__main__":
    uvicorn.run("main:app", host="localhost", port=8000, reload=True)
