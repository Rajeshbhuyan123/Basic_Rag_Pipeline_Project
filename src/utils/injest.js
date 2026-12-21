/**
 * Steps to ingest data into Pinecone:
 * 1. Load the data from the source (e.g., PDF, text files, etc.)
 * 2. Split the data into chunks (e.g., paragraphs, sentences, etc.)
 * 3. Convert the chunks into vector representations using embeddings
 * 4. Store the vectors in vector database i.e. Pinecone for retrieval
 */

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex, namespace } from "../services/pinecone.js";

// Load the PDF file using PDFLoader
const loader = new PDFLoader("src/data/Rajesh_Kumar_Bhuyan.pdf");
const docs = await loader.load();
// console.log(docs)

// Split the loaded documents into chunks for better processing
const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500, // Size of each chunk in characters
  chunkOverlap: 100, // Overlap between chunks in characters
});

const chunks = await textSplitter.splitDocuments(docs);
// console.log(chunks);

//Embeddings + Vectordb in vector database i.e. Pinecone for retrieval
await PineconeStore.fromDocuments(chunks, embeddings, {
  pineconeIndex,
  namespace,
});

console.log("All data stored in vector database")
