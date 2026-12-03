# KisanAI - Retrieval-Augmented Generation (RAG) Service
# Real-Time Conversational AI & Multilingual Agricultural Assistant
# Grounded in ICAR (Central Potato Research Institute, CPRI Shimla) & PAU verified knowledge.
# Strictly prohibits invented chemicals, dosages, or unverified tank mixes.

import os
import re
import json
import logging
import asyncio
from typing import List, Dict, Any, Optional, AsyncGenerator

from dotenv import load_dotenv
import chromadb
from chromadb.config import Settings

# Ensure local api/.env is loaded immediately
DOTENV_PATH = os.path.join(os.path.dirname(__file__), ".env")
load_dotenv(dotenv_path=DOTENV_PATH, override=True)

from rag_knowledge import AGRICULTURAL_KNOWLEDGE_DOCUMENTS

logger = logging.getLogger("potato_disease.rag")

COLLECTION_NAME = "kisanai_potato_knowledge"

# Common greetings across English, Hindi, Punjabi, Dogri, Bengali, Telugu, and Marathi
GREETINGS_PATTERN = re.compile(
    r"^\s*(hi+|hey+|hello+|namaste+|namaskar+|pranam+|sat\s*sri\s*akal+|jai\s*kisan+|salam+|ram\s*ram+|good\s*(morning|afternoon|evening)|kaise\s*ho|kya\s*haal|hall?o|nomoshkar+|kemon\s*achen|namaskaram+|ela\s*unnaru|kase\s*aahat|নমস্কার|কেমন\s*আছেন|నమస్కారం|ఎలా\s*ఉన్నారు|नमस्कार|कसे\s*आहात)\b",
    re.IGNORECASE
)

OUT_OF_SCOPE_PATTERN = re.compile(
    r"\b(write\s*python|javascript|bitcoin|crypto|cricket\s*score|ipl|movie|song|stock\s*market|politics|election)\b",
    re.IGNORECASE
)


def normalize_language(lang: Any) -> str:
    """Robustly extracts ISO language code from string, dict, or edge-case payloads."""
    if not lang:
        return "en"
    if isinstance(lang, dict):
        code = lang.get("code") or lang.get("name") or "en"
        return str(code).lower().strip()
    s = str(lang).strip().lower()
    if s in ("[object object]", ""):
        return "en"
    mapping = {
        "hindi": "hi",
        "punjabi": "pa",
        "dogri": "doi",
        "english": "en",
        "bengali": "bn",
        "telugu": "te",
        "marathi": "mr",
    }
    return mapping.get(s, s)


class RAGService:
    def __init__(self):
        self.client = None
        self.collection = None
        self.initialized = False

    def initialize(self):
        if self.initialized and self.collection and self.collection.count() >= len(AGRICULTURAL_KNOWLEDGE_DOCUMENTS):
            return
        self._init_db()

    def _init_db(self):
        try:
            logger.info("Initializing ChromaDB vector store...")
            self.client = chromadb.Client()
            self.collection = self.client.get_or_create_collection(
                name=COLLECTION_NAME,
                metadata={"description": "ICAR-CPRI Verified Potato Disease & Agronomy Knowledge"}
            )
            self._ingest_documents()
            self.initialized = True
            logger.info(f"ChromaDB ready with {self.collection.count()} knowledge documents.")
        except Exception as e:
            logger.error(f"Failed to initialize ChromaDB: {e}", exc_info=True)
            self.initialized = False

    def _ingest_documents(self):
        """Index verified ICAR/CPRI documents with structured metadata."""
        existing_count = self.collection.count()
        if existing_count >= len(AGRICULTURAL_KNOWLEDGE_DOCUMENTS):
            logger.info(f"ChromaDB collection already populated ({existing_count} documents).")
            return

        logger.info(f"Ingesting {len(AGRICULTURAL_KNOWLEDGE_DOCUMENTS)} verified agricultural documents...")
        ids = []
        documents = []
        metadatas = []

        for doc in AGRICULTURAL_KNOWLEDGE_DOCUMENTS:
            ids.append(doc["id"])
            documents.append(doc["content"])
            metadatas.append({
                "source_name": doc["source_name"],
                "document_title": doc["document_title"],
                "crop": doc["crop"],
                "disease": doc["disease"],
                "region": doc["region"],
                "language": doc["language"],
                "verification_date": doc["verification_date"],
                "section": doc["section"],
            })

        self.collection.upsert(ids=ids, documents=documents, metadatas=metadatas)
        logger.info(f"Ingestion complete. Total documents: {self.collection.count()}")

    def detect_intent(self, query: str) -> str:
        """Classifies incoming query intent to avoid forcing agricultural manuals onto greetings."""
        q = query.strip()
        if GREETINGS_PATTERN.search(q) and len(q.split()) <= 4:
            return "greeting"
        if OUT_OF_SCOPE_PATTERN.search(q):
            return "out_of_scope"
        return "agricultural"

    def reformulate_query(
        self,
        query: str,
        detected_disease: Optional[str] = None,
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> str:
        """
        Enriches true follow-up questions with previous conversation context
        without polluting independent agricultural topics with unrelated diseases.
        """
        search_query = query.strip()
        q_lower = search_query.lower()

        # Specific independent agronomic topics - NEVER prepend an unrelated disease to these!
        INDEPENDENT_TOPICS = [
            "fertiliz", "urea", "npk", "dap", "potash", "mop", "khad", "khat",
            "water", "irrigat", "drip", "furrow", "sinchai", "paani",
            "rotat", "crop cycle", "fasal chakr",
            "yellow", "chlorosis", "peele", "pili",
            "cull", "dump pile", "kachra",
            "seed", "variety", "kufri", "beej", "pukhraj", "jyoti",
            "spacing", "doori", "ridg", "earthing", "mitti chadhana",
            "weather", "fog", "rain", "temperature", "humidity", "mausam", "kuhasa",
            "early blight", "ageti", "alternaria",
            "late blight", "pacheti", "phytophthora",
            "soft rot", "sadan", "black scurf",
            "dehaulm", "harvest", "katayi", "storage", "bhandaran",
        ]

        # If user is asking about an independent topic, search directly for it in potato context
        for topic in INDEPENDENT_TOPICS:
            if topic in q_lower:
                if "potato" not in q_lower and "आलू" not in q_lower and "ਆਲੂ" not in q_lower:
                    return f"potato {search_query}"
                return search_query

        # Check for true pronoun/dependent follow-up phrases (e.g. "why does this happen?", "what to do next?")
        is_dependent_followup = bool(re.search(
            r"\b(this|it|that|these|next|happen|stop\s+it|cure\s+it|prevent\s+it|yeh|iska|isko|isda|kyun|kya\s+karein)\b",
            search_query,
            re.IGNORECASE
        ))

        if is_dependent_followup:
            # Look backwards in conversation history for the subject being discussed
            last_subject = None
            if conversation_history:
                for msg in reversed(conversation_history):
                    text = msg.get("text", "").lower()
                    if "late blight" in text or "पछेती" in text:
                        last_subject = "Late Blight"
                        break
                    elif "early blight" in text or "अगेती" in text:
                        last_subject = "Early Blight"
                        break
                    elif "fertiliz" in text or "npk" in text or "खाद" in text:
                        last_subject = "potato fertilizer NPK"
                        break
                    elif "irrigation" in text or "water" in text or "सिंचाई" in text:
                        last_subject = "potato irrigation water management"
                        break
                    elif "rotat" in text:
                        last_subject = "potato crop rotation"
                        break

            resolved_subject = last_subject or (detected_disease if detected_disease not in [None, "Healthy", "None"] else None)
            if resolved_subject and resolved_subject.lower() not in q_lower:
                return f"{resolved_subject} in potato: {search_query}"

        # Otherwise if query doesn't mention potato, add potato to ground retrieval
        if "potato" not in q_lower and "आलू" not in q_lower and "ਆਲੂ" not in q_lower:
            return f"potato {search_query}"

        return search_query

    def query_context(
        self,
        query: str,
        detected_disease: Optional[str] = None,
        language: str = "en",
        n_results: int = 3,
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> List[Dict[str, Any]]:
        """Perform semantic retrieval from ChromaDB with distance thresholding."""
        if not self.initialized:
            self.initialize()
        if not self.collection:
            return []

        search_query = self.reformulate_query(query, detected_disease, conversation_history)

        try:
            results = self.collection.query(
                query_texts=[search_query],
                n_results=min(n_results, self.collection.count())
            )

            retrieved = []
            if results and results.get("documents") and len(results["documents"]) > 0:
                docs = results["documents"][0]
                metas = results["metadatas"][0] if results.get("metadatas") else []
                distances = results["distances"][0] if results.get("distances") else []

                for i, doc_text in enumerate(docs):
                    meta = metas[i] if i < len(metas) else {}
                    dist = distances[i] if i < len(distances) else 1.0

                    # Semantic relevance filtering: exclude completely unrelated documents
                    # all-MiniLM-L6-v2 distances > 1.35 signify weak or negligible semantic relevance
                    if dist <= 1.35:
                        retrieved.append({
                            "content": doc_text,
                            "metadata": meta,
                            "distance": dist,
                        })

            return retrieved
        except Exception as e:
            logger.error(f"ChromaDB retrieval error: {e}", exc_info=True)
            return []

    def get_configured_llm_provider(self) -> Dict[str, Optional[str]]:
        """Detects available active LLM API credentials from backend environment."""
        groq_key = os.getenv("GROQ_API_KEY")
        gemini_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
        openai_key = os.getenv("OPENAI_API_KEY")

        if groq_key and groq_key.strip():
            return {"provider": "groq", "key": groq_key.strip(), "model": "qwen/qwen3.8-27b"}
        if gemini_key and gemini_key.strip():
            return {"provider": "gemini", "key": gemini_key.strip(), "model": "gemini-1.5-flash"}
        if openai_key and openai_key.strip():
            return {"provider": "openai", "key": openai_key.strip(), "model": "gpt-4o-mini"}

        return {"provider": "direct_grounded_retrieval", "key": None, "model": None}

    def _build_system_prompt(
        self,
        detected_disease: Optional[str],
        language: str,
        context_text: str,
        intent: str
    ) -> str:
        lang_names = {
            "en": "English",
            "hi": "Hindi (हिंदी, Devanagari script)",
            "pa": "Punjabi (ਪੰਜਾਬੀ, Gurmukhi script)",
            "doi": "Dogri (डोगरी, Devanagari script)",
            "bn": "Bengali (বাংলা, Bengali script)",
            "te": "Telugu (తెలుగు, Telugu script)",
            "mr": "Marathi (मराठी, Devanagari script)",
        }
        target_lang = lang_names.get(language, "English")

        base_rules = (
            "You are KisanAI, an empathetic, conversational, and highly knowledgeable AI Farming Assistant for Indian potato farmers.\n"
            f"Active Crop: Potato. Diagnosed Condition Context: {detected_disease or 'None'}.\n"
            f"Farmer's Preferred Language: {target_lang}. You MUST generate your response entirely in {target_lang}.\n"
            "LANGUAGE & SCRIPT MANDATES:\n"
            "- If Bengali (bn): Write fluently in authentic Bengali script (বাংলা লিপি). Do not use English or Hindi words unnecessarily.\n"
            "- If Telugu (te): Write fluently in authentic Telugu script (తెలుగు లిపి). Do not use English or Hindi words unnecessarily.\n"
            "- If Marathi (mr): Write fluently in authentic Marathi (मराठी) using Devanagari script.\n"
            "- If Punjabi (pa): Write in Gurmukhi script (ਗੁਰਮੁਖੀ ਲਿਪੀ).\n"
            "- If Hindi (hi) or Dogri (doi): Write in Devanagari script (देवनागरी).\n\n"
            "CRITICAL CONVERSATIONAL & CADENCE RULES:\n"
            "1. NEVER repeat robotic self-introductions like 'Hello! I am KisanAI, your farming assistant' on every message in an ongoing conversation!\n"
            "2. If the user asks a specific question (e.g. about fertilizers, weather, blight, irrigation, seeds, yellow leaves), DIVE DIRECTLY into the helpful, practical answer.\n"
            "3. Answer the SPECIFIC question asked with rich, accurate, and tailored detail. Never give the same generic answer or boilerplate across different questions.\n"
            "4. Only if the user says an initial greeting (e.g. 'hi', 'namaste', 'hello', 'নমস্কার', 'నమస్కారం') should you warmly greet them and introduce yourself as KisanAI.\n"
            "5. If the user asks about fertilizers, give balanced NPK recommendations (Urea, DAP, MOP/Potash) and application stages.\n"
            "6. If the user asks about irrigation, explain furrow/drip intervals and avoiding waterlogging.\n"
            "7. If the user asks about weather, explain humidity/temperature triggers for Late Blight (12-20°C, >90% humidity).\n"
            "8. If the user asks about cull piles, explain how rotten leftover piles harbor live Phytophthora sporangia that blow into fields.\n"
            "9. If the user asks about leaf yellowing, explain differences between nitrogen deficiency (lower leaves), potassium deficiency, and fungal halos.\n"
            "10. Strictly follow agricultural safety: NEVER invent registered chemical brand names or unverified spraying dosages. For any chemical spray, mention registered active ingredients (e.g. Mancozeb 75% WP, Metalaxyl 8% + Mancozeb 64% WP) only when verified, emphasize PPE, and recommend confirming with the local Krishi Vigyan Kendra (KVK).\n"
            "11. Use clear formatting with bolding (**key terms**) and bullet points to make the advice easy to read.\n"
        )

        if context_text.strip():
            return f"{base_rules}\nVERIFIED ICAR/CPRI AGRICULTURAL CONTEXT:\n{context_text}"
        else:
            return f"{base_rules}\n(Note: Ground your response in verified potato agronomic principles, or state limitations clearly.)"

    def answer_question(
        self,
        query: str,
        language: str = "en",
        crop: str = "Potato",
        detected_disease: Optional[str] = None,
        confidence: Optional[float] = None,
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> Dict[str, Any]:
        """
        Orchestrates full conversational RAG flow:
        - Intent detection (Greeting / Agricultural / Out of Scope)
        - Semantic ChromaDB retrieval
        - Dynamic LLM generation with conversation history (Gemini, Groq, OpenAI)
        - Intelligent fallback if no external LLM key is configured
        """
        language = normalize_language(language)
        intent = self.detect_intent(query)
        llm_info = self.get_configured_llm_provider()

        # Retrieve documents only for agricultural queries
        retrieved_items = []
        if intent == "agricultural":
            retrieved_items = self.query_context(
                query=query,
                detected_disease=detected_disease,
                language=language,
                n_results=3,
                conversation_history=conversation_history,
            )

        sources = []
        for item in retrieved_items:
            m = item["metadata"]
            source_entry = {
                "source_name": m.get("source_name", "ICAR - Central Potato Research Institute (CPRI)"),
                "document_title": m.get("document_title", "Official Potato Advisory"),
                "section": m.get("section", "Field Agronomy"),
                "verification_date": m.get("verification_date", "2024-08-15"),
                "disease": m.get("disease", "Potato"),
            }
            if source_entry not in sources:
                sources.append(source_entry)

        # Context compilation
        context_text = "\n\n".join([
            f"[{item['metadata'].get('document_title', 'Advisory')} - {item['metadata'].get('source_name', 'ICAR')}]:\n{item['content']}"
            for item in retrieved_items
        ])

        system_prompt = self._build_system_prompt(detected_disease, language, context_text, intent)

        # Generate via configured LLM or intelligent fallback
        if llm_info["provider"] == "gemini":
            reply = self._generate_gemini(query, system_prompt, conversation_history, llm_info["key"], language=language)
            mode = "llm_grounded"
        elif llm_info["provider"] == "groq":
            reply = self._generate_groq(query, system_prompt, conversation_history, llm_info["key"], language=language)
            mode = "llm_grounded"
        elif llm_info["provider"] == "openai":
            reply = self._generate_openai(query, system_prompt, conversation_history, llm_info["key"], language=language)
            mode = "llm_grounded"
        else:
            reply = self._generate_intelligent_fallback(
                query=query,
                intent=intent,
                retrieved_items=retrieved_items,
                detected_disease=detected_disease,
                language=language,
            )
            mode = "grounded_retrieval"

        return {
            "reply": reply,
            "sources": sources,
            "mode": mode,
            "llm_provider": llm_info["provider"],
            "language": language,
            "context_used": {
                "crop": crop,
                "detected_disease": detected_disease,
                "confidence": confidence,
            },
        }

    async def stream_answer_question(
        self,
        query: str,
        language: str = "en",
        crop: str = "Potato",
        detected_disease: Optional[str] = None,
        confidence: Optional[float] = None,
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> AsyncGenerator[str, None]:
        """
        Server-Sent Events (SSE) streaming generator.
        Yields JSON event chunks:
        - {"token": "..."}
        - {"done": true, "sources": [...], "mode": "...", "llm_provider": "..."}
        """
        language = normalize_language(language)
        intent = self.detect_intent(query)
        llm_info = self.get_configured_llm_provider()

        retrieved_items = []
        if intent == "agricultural":
            retrieved_items = self.query_context(
                query=query,
                detected_disease=detected_disease,
                language=language,
                n_results=3,
                conversation_history=conversation_history,
            )

        sources = []
        for item in retrieved_items:
            m = item["metadata"]
            source_entry = {
                "source_name": m.get("source_name", "ICAR - Central Potato Research Institute (CPRI)"),
                "document_title": m.get("document_title", "Official Potato Advisory"),
                "section": m.get("section", "Field Agronomy"),
                "verification_date": m.get("verification_date", "2024-08-15"),
                "disease": m.get("disease", "Potato"),
            }
            if source_entry not in sources:
                sources.append(source_entry)

        context_text = "\n\n".join([
            f"[{item['metadata'].get('document_title', 'Advisory')} - {item['metadata'].get('source_name', 'ICAR')}]:\n{item['content']}"
            for item in retrieved_items
        ])

        system_prompt = self._build_system_prompt(detected_disease, language, context_text, intent)

        # Stream from LLM if available, otherwise stream fallback tokens
        if llm_info["provider"] == "gemini":
            try:
                import google.generativeai as genai
                genai.configure(api_key=llm_info["key"])
                model = genai.GenerativeModel("gemini-1.5-flash", system_instruction=system_prompt)
                
                chat_history = []
                if conversation_history:
                    for m in conversation_history[-4:]:
                        role = "user" if m.get("sender") == "user" else "model"
                        chat_history.append({"role": role, "parts": [m.get("text", "")]})

                chat = model.start_chat(history=chat_history)
                response = chat.send_message(query, stream=True)
                for chunk in response:
                    if chunk.text:
                        yield f"data: {json.dumps({'token': chunk.text})}\n\n"
                        await asyncio.sleep(0.01)
            except Exception as e:
                logger.error(f"Gemini streaming failed: {e}", exc_info=True)
                fallback_reply = self._generate_intelligent_fallback(query, intent, retrieved_items, detected_disease, language)
                for word in fallback_reply.split(" "):
                    yield f"data: {json.dumps({'token': word + ' '})}\n\n"
                    await asyncio.sleep(0.02)
        elif llm_info["provider"] == "groq":
            try:
                from groq import Groq
                client = Groq(api_key=llm_info["key"])
                messages = [{"role": "system", "content": system_prompt}]
                if conversation_history:
                    for m in conversation_history[-4:]:
                        role = "user" if m.get("sender") == "user" else "assistant"
                        messages.append({"role": role, "content": m.get("text", "")})
                messages.append({"role": "user", "content": query})

                stream = client.chat.completions.create(
                    model="qwen/qwen3.8-27b",
                    messages=messages,
                    stream=True,
                    temperature=0.4,
                    max_tokens=600,
                )
                for chunk in stream:
                    delta = chunk.choices[0].delta.content or ""
                    if delta:
                        yield f"data: {json.dumps({'token': delta})}\n\n"
                        await asyncio.sleep(0.01)
            except Exception as e:
                logger.error(f"Groq streaming failed: {e}", exc_info=True)
                fallback_reply = self._generate_intelligent_fallback(query, intent, retrieved_items, detected_disease, language)
                for word in fallback_reply.split(" "):
                    yield f"data: {json.dumps({'token': word + ' '})}\n\n"
                    await asyncio.sleep(0.02)
        elif llm_info["provider"] == "openai":
            try:
                from openai import OpenAI
                client = OpenAI(api_key=llm_info["key"])
                messages = [{"role": "system", "content": system_prompt}]
                if conversation_history:
                    for m in conversation_history[-4:]:
                        role = "user" if m.get("sender") == "user" else "assistant"
                        messages.append({"role": role, "content": m.get("text", "")})
                messages.append({"role": "user", "content": query})

                stream = client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=messages,
                    stream=True,
                    temperature=0.2,
                )
                for chunk in stream:
                    delta = chunk.choices[0].delta.content or ""
                    if delta:
                        yield f"data: {json.dumps({'token': delta})}\n\n"
                        await asyncio.sleep(0.01)
            except Exception as e:
                logger.error(f"OpenAI streaming failed: {e}", exc_info=True)
                fallback_reply = self._generate_intelligent_fallback(query, intent, retrieved_items, detected_disease, language)
                for word in fallback_reply.split(" "):
                    yield f"data: {json.dumps({'token': word + ' '})}\n\n"
                    await asyncio.sleep(0.02)
        else:
            # High-speed responsive stream for grounded engine
            fallback_reply = self._generate_intelligent_fallback(query, intent, retrieved_items, detected_disease, language)
            for word in fallback_reply.split(" "):
                yield f"data: {json.dumps({'token': word + ' '})}\n\n"
                await asyncio.sleep(0.015)

        # Final message metadata
        final_meta = {
            "done": True,
            "sources": sources,
            "mode": "llm_grounded" if llm_info["key"] else "grounded_retrieval",
            "llm_provider": llm_info["provider"],
            "language": language,
            "context_used": {
                "crop": crop,
                "detected_disease": detected_disease,
                "confidence": confidence,
            }
        }
        yield f"data: {json.dumps(final_meta)}\n\n"

    def _generate_gemini(self, query: str, system_prompt: str, conversation_history: Optional[List[Dict[str, str]]], api_key: str, language: str = "en") -> str:
        try:
            import google.generativeai as genai
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel("gemini-1.5-flash", system_instruction=system_prompt)
            chat_history = []
            if conversation_history:
                for m in conversation_history[-4:]:
                    role = "user" if m.get("sender") == "user" else "model"
                    chat_history.append({"role": role, "parts": [m.get("text", "")]})

            chat = model.start_chat(history=chat_history)
            response = chat.send_message(query)
            return response.text
        except Exception as e:
            logger.warn(f"Gemini invocation failed, falling back: {e}", exc_info=True)
            return self._generate_intelligent_fallback(query, "agricultural", [], None, language)

    def _generate_groq(self, query: str, system_prompt: str, conversation_history: Optional[List[Dict[str, str]]], api_key: str, language: str = "en") -> str:
        try:
            from groq import Groq
            client = Groq(api_key=api_key)
            messages = [{"role": "system", "content": system_prompt}]
            if conversation_history:
                for m in conversation_history[-4:]:
                    role = "user" if m.get("sender") == "user" else "assistant"
                    messages.append({"role": role, "content": m.get("text", "")})
            messages.append({"role": "user", "content": query})

            response = client.chat.completions.create(
                model="qwen/qwen3.8-27b",
                messages=messages,
                temperature=0.4,
                max_tokens=600,
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.warn(f"Groq invocation failed, falling back: {e}", exc_info=True)
            return self._generate_intelligent_fallback(query, "agricultural", [], None, language)

    def _generate_openai(self, query: str, system_prompt: str, conversation_history: Optional[List[Dict[str, str]]], api_key: str, language: str = "en") -> str:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=api_key)
            messages = [{"role": "system", "content": system_prompt}]
            if conversation_history:
                for m in conversation_history[-4:]:
                    role = "user" if m.get("sender") == "user" else "assistant"
                    messages.append({"role": role, "content": m.get("text", "")})
            messages.append({"role": "user", "content": query})

            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.2,
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.warn(f"OpenAI invocation failed, falling back: {e}", exc_info=True)
            return self._generate_intelligent_fallback(query, "agricultural", [], None, language)

    def _generate_intelligent_fallback(
        self,
        query: str,
        intent: str,
        retrieved_items: List[Dict[str, Any]],
        detected_disease: Optional[str],
        language: str,
    ) -> str:
        """
        Intelligent conversational synthesis engine when external LLM API key is not configured.
        Understands intent, answers greetings conversationally, grounds on ICAR literature,
        and cleanly explains limitations for out-of-scope or unsupported queries.
        """
        # 1. Greetings
        if intent == "greeting":
            if language == "hi":
                diag_msg = f" मैं देख रहा हूँ कि आपके खेत में **{detected_disease}** की संभावना है।" if detected_disease else ""
                return (
                    f"नमस्ते किसान भाई! मैं आपका किसानएआई (KisanAI) खेती सहायक हूँ।{diag_msg} "
                    "आप मुझसे आलू की फसल, झुलसा रोग (अगेती/पछेती), पानी प्रबंधन या खाद के बारे में कोई भी सवाल पूछ सकते हैं। आप क्या जानना चाहते हैं?"
                )
            elif language == "pa":
                diag_msg = f" ਮੈਂ ਵੇਖ ਰਿਹਾ ਹਾਂ ਕਿ ਤੁਹਾਡੇ ਖੇਤ ਵਿੱਚ **{detected_disease}** ਦਾ ਸ਼ੱਕ ਹੈ।" if detected_disease else ""
                return (
                    f"ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਿਸਾਨ ਵੀਰੋ! ਮੈਂ ਤੁਹਾਡਾ ਕਿਸਾਨਏਆਈ (KisanAI) ਖੇਤੀ ਸਹਾਇਕ ਹਾਂ।{diag_msg} "
                    "ਤੁਸੀਂ ਮੇਰੇ ਕੋਲੋਂ ਆਲੂਆਂ ਦੀ ਫ਼ਸਲ, ਝੁਲਸ ਰੋਗਾਂ ਜਾਂ ਪਾਣੀ ਲਗਾਉਣ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛ ਸਕਦੇ ਹੋ। ਦੱਸੋ ਜੀ ਮੈਂ ਕੀ ਮਦਦ ਕਰਾਂ?"
                )
            elif language == "doi":
                diag_msg = f" मिगी दिक्खा करदा ऐ जे तुंदे खेत च **{detected_disease}** दा शक ऐ।" if detected_disease else ""
                return (
                    f"नमस्ते किसान भराओ! मैं तुंदा किसानएआई (KisanAI) खेती मददगार हां।{diag_msg} "
                    "तुस मेरे शा आलू दी फसल, झुलसा रोग जां पानी-खाद बारै कोई बी सवाल पुच्छी सकदे ओ। दस्सियो जी केह् पुच्छना चांह्दे ओ?"
                )
            elif language == "bn":
                diag_msg = f" আমি দেখতে পাচ্ছি আপনার আলু ফসলে **{detected_disease}** শনাক্ত হয়েছে।" if detected_disease else ""
                return (
                    f"নমস্কার কৃষক বন্ধু! আমি আপনার কিষাণ এআই (KisanAI) কৃষি সহকারী।{diag_msg} "
                    "আপনি আলু চাষ, ব্লাইট রোগ, সেচ বা সারের সময়সূচী সম্পর্কে যেকোনো প্রশ্ন জিজ্ঞাসা করতে পারেন। আজ কীভাবে সাহায্য করতে পারি?"
                )
            elif language == "te":
                diag_msg = f" మీ బంగాళాదుంప పంటలో **{detected_disease}** ఉన్నట్లు గమనించాను." if detected_disease else ""
                return (
                    f"నమస్కారం రైతు సోదరులారా! నేను మీ కిసాన్ ఏఐ (KisanAI) వ్యవసాయ సహాయకుడిని.{diag_msg} "
                    "మీరు బంగాళాదుంప సాగు, తెగుళ్లు, నీటి యాజమాన్యం లేదా ఎరువుల షెడ్యూల్ గురించి ఏవైనా ప్రశ్నలు అడగవచ్చు. ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?"
                )
            elif language == "mr":
                diag_msg = f" मी पाहत आहे की तुमच्या बटाटा पिकामध्ये **{detected_disease}** चा प्रादुर्भाव आढळला आहे." if detected_disease else ""
                return (
                    f"नमस्कार शेतकरी मित्र! मी तुमचा किसान एआय (KisanAI) कृषी सहाय्यक आहे.{diag_msg} "
                    "तुम्ही मला बटाटा पीक, करपा रोग, खत व्यवस्थापन किंवा सिंचनाविषयी कोणतेही प्रश्न विचारू शकता. आज मी तुम्हाला कशी मदत करू?"
                )
            else:
                diag_msg = f" I see you recently diagnosed **{detected_disease}** on your crop." if detected_disease else ""
                return (
                    f"Namaste! I am your KisanAI Farming Assistant.{diag_msg} "
                    "You can ask me questions about potato diseases, Early/Late Blight prevention, irrigation timing, or fertilizer schedules. How can I help your farm today?"
                )

        # 2. Out of Scope Non-Agricultural Queries
        if intent == "out_of_scope":
            if language == "hi":
                return (
                    "मैं केवल कृषि और फसल स्वास्थ्य (विशेष रूप से आलू की खेती) से जुड़े प्रश्नों में आपकी सहायता कर सकता हूँ। "
                    "कृपया अपनी फसल, खाद, बीमारी या खेत प्रबंधन से संबंधित कोई सवाल पूछें।"
                )
            elif language == "pa":
                return (
                    "ਮੈਂ ਸਿਰਫ਼ ਖੇਤੀਬਾੜੀ ਅਤੇ ਆਲੂ ਦੀ ਫ਼ਸਲ ਸੰਬੰਧੀ ਸਵਾਲਾਂ ਵਿੱਚ ਹੀ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। "
                    "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਫ਼ਸਲ, ਖਾਦ ਜਾਂ ਬਿਮਾਰੀਆਂ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛੋ।"
                )
            elif language == "doi":
                return (
                    "मैं सिर्फ खेतीबाड़ी ते आलू दी फसल कन्नै जुड़े दे सवालां च तुंदी मदद करी सकदा हां। "
                    "मेहरबानी करियै फसल जां रोग बारै कोई सवाल पुच्छो।"
                )
            elif language == "bn":
                return (
                    "আমি শুধুমাত্র কৃষি এবং আলু চাষ সংক্রান্ত বিষয়ে সাহায্য করতে পারি। "
                    "দয়া করে আপনার ফসল, সার, রোগ বা মাঠ ব্যবস্থাপনা সম্পর্কিত প্রশ্ন করুন।"
                )
            elif language == "te":
                return (
                    "నేను కేవలం వ్యవసాయం మరియు బంగాళాదుంప పంట ఆరోగ్యం గురించిన ప్రశ్నలకు మాత్రమే సహాయం చేయగలను. "
                    "దయచేసి మీ పంట, తెగుళ్లు లేదా ఎరువుల గురించి ప్రశ్నలు అడగండి."
                )
            elif language == "mr":
                return (
                    "मी फक्त शेती आणि बटाटा पिकाशी संबंधित प्रश्नांमध्ये मदत करू शकतो. "
                    "कृपया आपल्या पिकाचे आरोग्य, खते किंवा रोग व्यवस्थापनाविषयी प्रश्न विचारा."
                )
            else:
                return (
                    "I am a specialized agricultural assistant focused on crop health and potato cultivation. "
                    "Please ask me questions related to crop diseases, irrigation, soil nutrition, or farm practices."
                )

        # 3. No Relevant Agricultural Documentation Found
        if not retrieved_items:
            if language == "hi":
                return (
                    "माफ़ करें, हमारे पास इस विशिष्ट प्रश्न के लिए आईसीएआर/सीपीआरआई का प्रमाणित दस्तावेज़ नहीं मिला। "
                    "गलत या मनगढ़ंत सलाह से बचने के लिए, कृपया अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें या भारत सरकार के टोल-फ्री किसान कॉल सेंटर 1800-180-1551 पर बात करें।"
                )
            elif language == "pa":
                return (
                    "ਮੁਆਫ਼ ਕਰਨਾ, ਇਸ ਸਵਾਲ ਸੰਬੰਧੀ ਸਾਡੇ ਗਿਆਨ ਭੰਡਾਰ ਵਿੱਚ ਪ੍ਰਮਾਣਿਤ ਖੇਤੀਬਾੜੀ ਦਸਤਾਵੇਜ਼ ਉਪਲਬਧ ਨਹੀਂ ਹਨ। "
                    "ਸਹੀ ਅਤੇ ਸੁਰੱਖਿਅਤ ਸਲਾਹ ਲਈ ਆਪਣੇ ਨੇੜਲੇ ਕ੍ਰਿਸ਼ੀ ਵਿਗਿਆਨ ਕੇਂਦਰ (KVK) ਜਾਂ ਟੋਲ-ਫ੍ਰੀ ਕਿਸਾਨ ਕਾਲ ਸੈਂਟਰ 1800-180-1551 ਨਾਲ ਰਾਬਤਾ ਕਰੋ।"
                )
            elif language == "doi":
                return (
                    "माफ करियो, इस सवाल लेई साड़े कोल आईसीएआर दी तसदीकशुदा जानकारी नेई मिली। "
                    "सच्ची ते सुरक्षित सलाह लेई अपने नजदीकी केवीके जां किसान कॉल सेंटर 1800-180-1551 कन्ने सलाह लओ।"
                )
            elif language == "bn":
                return (
                    "দুঃখিত, এই নির্দিষ্ট প্রশ্নের জন্য আমাদের তথ্যভাণ্ডারে প্রামাণিক আইসিএআর/সিপিআরআই নথি পাওয়া যায়নি। "
                    "সঠিক পরামর্শের জন্য আপনার স্থানীয় কৃষি বিজ্ঞান केंद्र (KVK) বা কিষাণ কল সেন্টার 1800-180-1551-এ যোগাযোগ করুন।"
                )
            elif language == "te":
                return (
                    "క్షమించండి, ఈ ప్రశ్నకు సంబంధించిన ధృవీకరించబడిన ICAR/CPRI పత్రాలు మా వద్ద అందుబాటులో లేవు. "
                    "ఖచ్చితమైన సలహా కోసం మీ సమీప కృషి విజ్ఞాన కేంద్రం (KVK) లేదా టోల్-ఫ్రీ కిసాన్ కాల్ సెంటర్ 1800-180-1551ని సంప్రదించండి."
                )
            elif language == "mr":
                return (
                    "क्षमस्व, या विशिष्ट प्रश्नासाठी आमच्याकडे प्रमाणित आयसीएआर/सीपीआरआय दस्तऐवज उपलब्ध नाही. "
                    "अचूक सल्ल्यासाठी कृपया आपल्या नजीकच्या कृषी विज्ञान केंद्राशी (KVK) किंवा टोल-फ्री किसान कॉल सेंटर 1800-180-1551 शी संपर्क साधा."
                )
            else:
                return (
                    "We do not have verified ICAR/CPRI documentation matching this specific query in our knowledge base. "
                    "To prevent unverified chemical or field risks, please consult your local Krishi Vigyan Kendra (KVK) or call the toll-free Kisan Call Center at 1800-180-1551."
                )

        # 4. Synthesize from Verified Agricultural Chunks
        top_item = retrieved_items[0]
        content = top_item["content"]
        source_title = top_item["metadata"].get("document_title", "ICAR-CPRI Advisory")
        source_org = top_item["metadata"].get("source_name", "ICAR - Central Potato Research Institute (CPRI)")

        if language == "hi":
            prefix = f"**{source_org} ({source_title}) के अनुसार:**\n\n"
            safety_footer = (
                "\n\n*सुरक्षा निर्देश: कोई भी रासायनिक फफूंदनाशक डालने से पहले अपने स्थानीय केवीके या कृषि अधिकारी से पुष्टि करें। आपातकालीन कृषि सलाह हेतु किसान कॉल सेंटर 1800-180-1551 पर संपर्क करें।*"
            )
        elif language == "pa":
            prefix = f"**{source_org} ({source_title}) ਅਨੁਸਾਰ:**\n\n"
            safety_footer = (
                "\n\n*ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ: ਕੋਈ ਵੀ ਦਵਾਈ ਛਿੜਕਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ ਜਾਂ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਜ਼ਰੂਰ ਲਵੋ। ਟੋਲ-ਫ੍ਰੀ ਨੰਬਰ: 1800-180-1551।* "
            )
        elif language == "doi":
            prefix = f"**{source_org} ({source_title}) दे मुताबिक:**\n\n"
            safety_footer = (
                "\n\n*सुरक्षा सलाह: कोई बी दवाई छड़कने शा पैह्ले स्थानीय केवीके जां खेती अफसर कन्ने सलाह लओ। किसान कॉल सेंटर: 1800-180-1551।*"
            )
        elif language == "bn":
            prefix = f"**{source_org} ({source_title}) অনুসারে:**\n\n"
            safety_footer = (
                "\n\n*সুরক্ষা নির্দেশিকা: কোনো রাসায়নিক স্প্রে করার আগে স্থানীয় কৃষি বিজ্ঞান কেন্দ্র (KVK) বা কৃষি আধিকারিকের সাথে পরামর্শ করুন। কিষাণ কল সেন্টার: 1800-180-1551।*"
            )
        elif language == "te":
            prefix = f"**{source_org} ({source_title}) ప్రకారం:**\n\n"
            safety_footer = (
                "\n\n*భద్రతా మార్గదర్శకాలు: ఏదైనా రసాయన మందు పిచికారీ చేయడానికి ముందు స్థానిక కృషి విజ్ఞాన కేంద్రం (KVK) లేదా వ్యవసాయ అధికారితో సంప్రదించండి. కిసాన్ కాల్ సెంటర్: 1800-180-1551.*"
            )
        elif language == "mr":
            prefix = f"**{source_org} ({source_title}) च्या माहितीनुसार:**\n\n"
            safety_footer = (
                "\n\n*सुरक्षा सल्ला: कोणतीही रासायनिक औषध फवारणी करण्यापूर्वी स्थानिक कृषी विज्ञान केंद्र (KVK) किंवा कृषी अधिकाऱ्यांचा सल्ला घ्या. किसान कॉल सेंटर: 1800-180-1551.*"
            )
        else:
            prefix = f"**According to {source_org} ({source_title}):**\n\n"
            safety_footer = (
                "\n\n*Safety Advisory: Chemical interventions must follow registered label guidelines verified with your local Krishi Vigyan Kendra (KVK). For immediate agricultural escalation, contact the toll-free Kisan Call Center at 1800-180-1551.*"
            )

        return f"{prefix}{content}{safety_footer}"


# Global singleton instance
rag_service = RAGService()
