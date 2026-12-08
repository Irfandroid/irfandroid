export const currentFocus = [
  {
    index: "01",
    title: "RAG",
    question: "Ground answers in retrieved source context.",
    note: "I verify retrieval, provenance, and the boundary between evidence and generation.",
    tone: "clay",
  },
  {
    index: "02",
    title: "Retrieval Quality",
    question: "Control what enters the context window.",
    note: "Thresholds, deduplication, metadata quality, and explicit failure paths.",
    tone: "clay",
  },
  {
    index: "03",
    title: "LLM Evaluation",
    question: "Separate fluent output from supported output.",
    note: "Claims should trace back to artifacts, decisions, and tests.",
    tone: "clay",
  },
  {
    index: "04",
    title: "AI Engineering",
    question: "Own the full decision path, not only the model.",
    note: "Data, retrieval, prompts, APIs, fallbacks, and the user-facing result.",
    tone: "clay",
  },
  {
    index: "05",
    title: "Data Pipelines",
    question: "Treat input quality as a system property.",
    note: "Normalization, metadata, and observability shape what a model can do.",
    tone: "clay",
  },
] as const;

export const capabilityGroups = {
  "AI / ML": [
    "Machine learning",
    "RAG and retrieval",
    "Embeddings and vector search",
    "LLM applications",
    "Probability calibration",
    "Credit-risk scoring",
    "Evaluation and testing",
    "Safety and quality gates",
  ],
  Engineering: [
    "Python",
    "scikit-learn / Streamlit",
    "FastAPI / REST APIs",
    "Supabase pgvector",
    "Jina embeddings",
    "Gemini structured JSON",
    "Pytest / SSE",
  ],
} as const;
