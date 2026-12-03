# Tests for KisanAI RAG Service, Chat Endpoints & Streaming Engine
import json
import pytest
from fastapi.testclient import TestClient
from main import app
from rag_service import rag_service

# Ensure RAG service is initialized before tests
rag_service.initialize()
client = TestClient(app)


def test_chat_status_endpoint():
    response = client.get("/chat/status")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ready"
    assert data["documents_indexed"] >= 15
    assert "kisanai_potato_knowledge" in data["collection_name"]
    assert "all-MiniLM-L6-v2" in data["embedding_model"]
    assert data["streaming_supported"] is True


def test_greeting_intent_returns_conversational_reply():
    """Verify that casual greetings receive warm conversational replies, not Alternaria manuals."""
    result = rag_service.answer_question(
        query="hii",
        language="en",
        detected_disease="Late Blight"
    )
    reply_lower = result["reply"].lower()
    assert ("hello" in reply_lower or "namaste" in reply_lower or "kisanai" in reply_lower)
    assert "alternaria" not in reply_lower
    assert len(result["sources"]) == 0  # No forced citation for greetings


def test_greeting_hindi_returns_hindi_welcome():
    result = rag_service.answer_question(
        query="नमस्ते",
        language="hi"
    )
    assert "नमस्ते" in result["reply"]
    assert ("kisanai" in result["reply"].lower() or "खेती" in result["reply"] or "किसान" in result["reply"])


def test_out_of_scope_query_handling():
    """Verify that non-agricultural queries politely redirect to farming topics."""
    result = rag_service.answer_question(
        query="write python code for crypto bitcoin trading",
        language="en"
    )
    assert "agricultural" in result["reply"].lower() or "crop" in result["reply"].lower()
    assert len(result["sources"]) == 0


def test_rag_knowledge_retrieval_early_blight():
    results = rag_service.query_context(
        query="early blight concentric rings target spots on lower leaves",
        detected_disease="Early Blight",
        language="en"
    )
    assert len(results) > 0
    top_meta = results[0]["metadata"]
    assert "Early Blight" in top_meta["disease"]
    assert "CPRI" in top_meta["source_name"]


def test_rag_knowledge_retrieval_late_blight():
    results = rag_service.query_context(
        query="late blight water soaked lesions cool fog Phytophthora",
        detected_disease="Late Blight",
        language="en"
    )
    assert len(results) > 0
    top_meta = results[0]["metadata"]
    assert "Late Blight" in top_meta["disease"]
    assert "CPRI" in top_meta["source_name"]


def test_followup_query_reformulation():
    """Verify that follow-up questions leverage conversation history."""
    history = [
        {"sender": "user", "text": "I think my potatoes have Late Blight."},
        {"sender": "kisanai", "text": "Late Blight is caused by Phytophthora infestans."}
    ]
    search_q = rag_service.reformulate_query(
        query="Why does this happen?",
        detected_disease=None,
        conversation_history=history
    )
    assert "Late Blight" in search_q


def test_crop_rotation_query():
    result = rag_service.answer_question(
        query="Explain crop rotation to me like I am a beginner.",
        language="en"
    )
    assert "reply" in result
    assert "rotation" in result["reply"].lower() or "solanaceous" in result["reply"].lower()


def test_yellow_leaves_query():
    result = rag_service.answer_question(
        query="Why are my potato leaves turning yellow?",
        language="en"
    )
    assert "reply" in result
    assert len(result["sources"]) > 0


def test_overwatering_query():
    result = rag_service.answer_question(
        query="What happens if I water potato plants too frequently?",
        language="en"
    )
    assert "reply" in result
    assert "water" in result["reply"].lower() or "irrigation" in result["reply"].lower() or "rot" in result["reply"].lower()


def test_punjabi_advisory_query():
    result = rag_service.answer_question(
        query="ਮੇਰੇ ਆਲੂ ਦੇ ਪੱਤੇ ਪੀਲੇ ਹੋ ਰਹੇ ਹਨ, ਕੀ ਕਰਾਂ?",
        language="pa"
    )
    assert "reply" in result
    assert len(result["reply"]) > 20


def test_chat_stream_endpoint():
    """Verify Server-Sent Events (SSE) streaming endpoint."""
    payload = {
        "message": "What weather conditions trigger a late blight outbreak?",
        "language": "en",
        "crop": "Potato",
        "detected_disease": "Late Blight"
    }
    with client.stream("POST", "/chat/stream", json=payload) as response:
        assert response.status_code == 200
        assert "text/event-stream" in response.headers["content-type"]
        chunks = [chunk.decode() for chunk in response.iter_raw() if chunk]
        combined = "".join(chunks)
        assert "data:" in combined
        assert '"done": true' in combined or '"token":' in combined


def test_chat_endpoint_empty_message():
    payload = {
        "message": "   ",
        "language": "en"
    }
    response = client.post("/chat", json=payload)
    assert response.status_code == 200
    assert "reply" in response.json()
