# KisanAI - Multilingual Verification Suite
# Tests real dynamic queries in English, Hindi, Punjabi, Dogri,
# follow-up conversations, language switching, and RAG grounding.

import pytest
from fastapi.testclient import TestClient
from main import app
from rag_service import rag_service

rag_service.initialize()
client = TestClient(app)


def test_english_query_dynamic():
    payload = {
        "message": "Why are my potato leaves turning yellow?",
        "language": "en",
        "crop": "Potato",
        "detected_disease": "None"
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["reply"]) > 50
    assert ("nitrogen" in data["reply"].lower() or "potassium" in data["reply"].lower() or "blight" in data["reply"].lower() or "yellow" in data["reply"].lower())
    assert len(data["sources"]) > 0


def test_hindi_query_dynamic():
    payload = {
        "message": "मेरे आलू के पत्ते पीले क्यों हो रहे हैं?",
        "language": "hi",
        "crop": "Potato",
        "detected_disease": "None"
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["reply"]) > 50
    # Must be in Hindi (Devanagari)
    assert ("पीले" in data["reply"] or "नाइट्रोजन" in data["reply"] or "पत्त" in data["reply"] or "पोटाश" in data["reply"])
    assert data["language"] == "hi"


def test_punjabi_query_dynamic():
    payload = {
        "message": "ਮੇਰੇ ਆਲੂ ਦੇ ਪੱਤੇ ਪੀਲੇ ਕਿਉਂ ਹੋ ਰਹੇ ਹਨ?",
        "language": "pa",
        "crop": "Potato",
        "detected_disease": "None"
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["reply"]) > 50
    # Must be in Gurmukhi script
    assert ("ਪੱਤੇ" in data["reply"] or "ਪੀਲੇ" in data["reply"] or "ਆਲੂ" in data["reply"] or "ਨਾਈਟ੍ਰੋਜਨ" in data["reply"])
    assert data["language"] == "pa"


def test_dogri_query_dynamic():
    payload = {
        "message": "मेरे आलू दे पत्ते पीले क्यों होआ दे न?",
        "language": "doi",
        "crop": "Potato",
        "detected_disease": "None"
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["reply"]) > 50
    assert data["language"] == "doi"
    assert ("पत्ते" in data["reply"] or "आलू" in data["reply"] or "पीले" in data["reply"])


def test_hindi_followup_conversation():
    """Test Hindi follow-up question preserving context."""
    history = [
        {"sender": "user", "text": "मेरे आलू के पत्ते पीले क्यों हो रहे हैं?"},
        {"sender": "kisanai", "text": "आलू की पत्तियों में पीलापन नाइट्रोजन या पोटाश की कमी अथवा अगेती झुलसा रोग के कारण हो सकता है।"}
    ]
    payload = {
        "message": "इसकी रोकथाम के लिए कौन सी खाद डालूँ?",
        "language": "hi",
        "conversation_history": history
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert ("यूरिया" in data["reply"] or "पोटाश" in data["reply"] or "खाद" in data["reply"] or "एनपीके" in data["reply"])


def test_punjabi_with_english_terminology():
    """Test Punjabi question containing English agricultural terms like 'Nitrogen deficiency'."""
    payload = {
        "message": "ਕੀ ਮੇਰੇ ਖੇਤ ਵਿੱਚ Nitrogen deficiency ਅਤੇ Early Blight ਦੋਵੇਂ ਇਕੱਠੇ ਹੋ ਸਕਦੇ ਹਨ?",
        "language": "pa"
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert len(data["reply"]) > 40


def test_language_switching_mid_conversation():
    """Test switching from Hindi to Punjabi in the same conversation."""
    history = [
        {"sender": "user", "text": "मेरे आलू में झुलसा रोग लगा है।"},
        {"sender": "kisanai", "text": "झुलसा रोग से बचाव के लिए खेत में उचित जल निकासी रखें।"}
    ]
    payload = {
        "message": "ਪਾਣੀ ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਲਗਾਉਣਾ ਚਾਹੀਦਾ ਹੈ?",
        "language": "pa",
        "conversation_history": history
    }
    res = client.post("/chat", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["language"] == "pa"
    # Response must be in Punjabi Gurmukhi
    assert ("ਪਾਣੀ" in data["reply"] or "ਆਲੂ" in data["reply"] or "ਦਿਨ" in data["reply"] or "ਸਿੰਚਾਈ" in data["reply"])

