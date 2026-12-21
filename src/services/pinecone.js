import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";
import "dotenv/config";

//Embeddings model for converting text into vector representations
/**
 * - Chunks are created in 1024 dimension
 * - Cosine algorithm/format is used to store the vectors
 */
export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

export const pineconeIndex = pc.Index(process.env.PINECONE_INDEX); // reads PINECONE_INDEX

export const namespace = "rajesh-resume"; //Namespace for storing vectors related to Rajesh's resume (subset of the index)

//converting indexese into embedded vector store for retrieval
export const getvectorStore = () => {
   return PineconeStore.fromExistingIndex(embeddings, { pineconeIndex, namespace });
};


