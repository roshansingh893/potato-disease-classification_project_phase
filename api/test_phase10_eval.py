import os
import sys

# Ensure UTF-8 output on Windows console
sys.stdout.reconfigure(encoding='utf-8')

from rag_service import rag_service
rag_service.initialize()

test_questions = [
    # 1. Real unpredictable agronomy query
    {"q": "Why are my potato leaves turning yellow?", "lang": "en", "disease": None},
    # 2. Symptom inquiry
    {"q": "My potato leaves have black circular spots with concentric rings. What could be the reason?", "lang": "en", "disease": "Early Blight"},
    # 3. Irrigation agronomy
    {"q": "What happens if I water potato plants too frequently?", "lang": "en", "disease": None},
    # 4. Comparative identification
    {"q": "How can I distinguish Early Blight from Late Blight?", "lang": "en", "disease": None},
    # 5. Beginner conceptual agronomy
    {"q": "Explain crop rotation to me like I am a beginner.", "lang": "en", "disease": None},
    # 6. Hindi rain advisory
    {"q": "बारिश के मौसम में आलू की फसल को कैसे बचाएं?", "lang": "hi", "disease": "Late Blight"},
    # 7. Punjabi regional question
    {"q": "ਮੇਰੇ ਆਲੂ ਦੇ ਪੱਤੇ ਪੀਲੇ ਹੋ ਰਹੇ ਹਨ, ਕੀ ਕਰਾਂ?", "lang": "pa", "disease": None},
    # 8. Conversational greeting
    {"q": "Namaste KisanAI! Good morning", "lang": "en", "disease": "Late Blight"},
    # 9. Out of scope query
    {"q": "Write a Python script to scrape stock prices", "lang": "en", "disease": None},
    # 10. Unsupported query without knowledge chunk
    {"q": "What is the certified wholesale price of potato in Bangalore APMC today?", "lang": "en", "disease": None},
]

print("=== RUNNING PHASE 10 REAL-QUESTION EVALUATION ===")
llm = rag_service.get_configured_llm_provider()
print(f"Active Provider: {llm['provider']} | Model: {llm['model']}\n")

for i, t in enumerate(test_questions, 1):
    print(f"[{i}/10] Query: '{t['q']}' ({t['lang']})")
    res = rag_service.answer_question(
        query=t["q"],
        language=t["lang"],
        detected_disease=t["disease"]
    )
    print(f"  Mode: {res.get('mode')} | Provider: {res.get('llm_provider')}")
    print(f"  Sources Cited: {len(res.get('sources', []))}")
    for s in res.get("sources", []):
        print(f"    - {s.get('document_title')} ({s.get('source_name')})")
    first_two_lines = "\n".join(res.get("reply", "").split("\n")[:3])
    print(f"  Reply Preview:\n{first_two_lines}\n")
    print("-" * 60)

