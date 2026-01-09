import { QdrantClient } from "@qdrant/js-client-rest";
import { AxiosError } from "axios";
import { type NextRequest } from "next/server";
import { Ollama } from "ollama";
import { v4 as uuid } from "uuid";

import faqs from "@/data/faq.json";
import { FAQIndexPayload } from "@/types";

const QDRANT_COLLECTION_NAME =
  process.env.QDRANT_COLLECTION_NAME || "help";
const EMBEDDING_MODEL_NAME =
  process.env.EMBEDDING_MODEL_NAME || "nomic-embed-text";
const EMBEDDING_MODEL_SIZE = process.env.EMBEDDING_MODEL_SIZE || 768;
const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://localhost:11434";
const QDRANT_URL = process.env.QDRANT_URL || "http://localhost:6333";

const ollama = new Ollama({ host: OLLAMA_HOST });
const qdrantClient = new QdrantClient({
  url: QDRANT_URL,
});

async function storeVectorEmbedding(
  vector: number[],
  payload: Record<string, unknown>,
) {
  try {
    await qdrantClient.upsert(QDRANT_COLLECTION_NAME, {
      wait: true,
      points: [
        {
          id: uuid(),
          vector,
          payload,
        },
      ],
    });
  } catch (error) {
    console.error("storeVectorEmbedding", error);
  }
}

async function createCollection(collectionName: string) {
  try {
    await qdrantClient.getCollection(collectionName);
  } catch (error: unknown) {
    const embeddingModelSize = EMBEDDING_MODEL_SIZE;
    if ((error as AxiosError)?.status === 404) {
      await qdrantClient.createCollection(collectionName, {
        vectors: { size: +embeddingModelSize || 768, distance: "Cosine" },
      });
    }
  }
}

async function getVector(prompt: string) {
  const vector = await ollama.embeddings({
    model: EMBEDDING_MODEL_NAME,
    prompt,
  });

  return vector.embedding;
}

async function getRelevantFAQs(query: string, collectionName: string) {
  const vector = await getVector(query);

  const searchResult = await qdrantClient.search(collectionName, {
    vector,
    limit: 5,
    score_threshold: 0.6,
  });

  return searchResult;
}

export async function POST() {
  // Transform faq into FAQIndexPayload shape
  const faqIndices: FAQIndexPayload[] = [];

  for (let i = 0; i < faqs.length; i++) {
    const faqSubject = faqs[i];

    for (let j = 0; j < faqSubject.faqs.length; j++) {
      const faqPair = faqSubject.faqs[j];

      const faqIndex: FAQIndexPayload = {
        index: `${faqSubject.subject}: ${faqPair.question}`,
        pageContent: faqPair.answer,
        metadata: {
          question: faqPair.question,
          subject: faqSubject.subject,
        },
      };

      faqIndices.push(faqIndex);
    }
  }

  // Delete existing QDrant collection
  await qdrantClient.deleteCollection(QDRANT_COLLECTION_NAME);

  // Create QDrant collection
  await createCollection(QDRANT_COLLECTION_NAME);

  // Iterate FAQ Indices to store embeddings
  for (let k = 0; k < faqIndices.length; k++) {
    const faqIndex = faqIndices[k];

    const vector = await getVector(faqIndex.index);
    const payload = {
      pageContent: faqIndex.pageContent,
      metadata: faqIndex.metadata,
    };

    console.log(`Embedding: ${faqIndex.index}`);
    await storeVectorEmbedding(vector, payload);
  }

  return Response.json(faqIndices);
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query");

  if (!query) {
    throw new Error("Invalid query");
  }

  const result = await getRelevantFAQs(query, QDRANT_COLLECTION_NAME);

  return Response.json(result);
}
