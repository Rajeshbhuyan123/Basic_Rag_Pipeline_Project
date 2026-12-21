# RAG Pipeline – PDF-Based Question Answering System

## 📌 Project Overview

This project demonstrates the implementation of a **Retrieval-Augmented Generation (RAG) Pipeline** using Node.js, Pinecone, and Groq LLM.

The system allows users to upload a PDF document, extract its content, divide the extracted text into smaller chunks, generate vector embeddings, and store those embeddings in a Pinecone vector database.

When a user asks a question, the system retrieves the most relevant chunks from the vector database and provides them as contextual information to an LLM. The LLM then generates an accurate and context-aware response based on the retrieved information.

The primary goal is to enable users to interact with PDF documents using natural language.

## ⚙️ Technologies Used

- **Node.js** – Backend runtime environment.
- **Express.js** – API development and request handling.
- **Pinecone** – Vector database for storing and retrieving embeddings.
- **Groq** – LLM inference for generating responses.
- **Embedding Model** – Converts text chunks into numerical vector representations.
- **PDF Parser** – Extracts textual content from uploaded PDF files.

## 🔄 RAG Pipeline Architecture

The project follows two major workflows:

### 1. Document Ingestion Pipeline

This process converts an uploaded PDF into searchable vector representations.

1. **PDF Upload:** The user uploads a PDF document.
2. **Text Extraction:** Extract textual content from the PDF using a PDF parsing library.
3. **Text Chunking:** Split the extracted content into smaller, manageable chunks.
4. **Chunk Overlap:** Maintain overlapping text between consecutive chunks to preserve contextual continuity.
5. **Embedding Generation:** Convert each text chunk into a numerical vector using an embedding model.
6. **Vector Storage:** Store the generated embeddings along with their original text and metadata in Pinecone.

### 2. Retrieval and Generation Pipeline

This process retrieves relevant information and generates answers using an LLM.

1. **User Query:** The user submits a question about the uploaded PDF.
2. **Query Embedding:** Convert the user's question into a vector using the same embedding model.
3. **Similarity Search:** Search Pinecone for the most relevant document chunks using vector similarity.
4. **Context Retrieval:** Retrieve the top-K matching chunks from the vector database.
5. **Context Construction:** Combine the retrieved chunks with the user's question to construct the LLM prompt.
6. **LLM Processing:** Send the contextual prompt to the Groq API.
7. **Response Generation:** The LLM generates a response based on the retrieved document context.

## 🧠 Understanding Context Window Management

A context window is the maximum amount of information an LLM can process in a single interaction, measured in tokens.

In a RAG system, the context window plays an important role because the retrieved document chunks, system instructions, conversation history, and user query must fit within the model's token limit.

This project handles context management through:

- **Chunk Size:** Dividing large documents into smaller text segments.
- **Chunk Overlap:** Maintaining contextual continuity between chunks.
- **Top-K Retrieval:** Retrieving only the most relevant chunks instead of sending the entire document.
- **Token Management:** Controlling the amount of retrieved context sent to the LLM.
- **Prompt Construction:** Structuring the retrieved information and user query efficiently.

This approach helps reduce unnecessary tokens, manage context limitations, and improve response relevance.

## 🏗️ Architecture Flow

```text
             PDF Upload
                 |
                 v
           PDF Text Extraction
                 |
                 v
             Text Chunking
                 |
                 v
          Chunk Overlapping
                 |
                 v
          Embedding Generation
                 |
                 v
          Pinecone Vector DB
                 |
                 |
        ---------------------
                 |
                 v
             User Query
                 |
                 v
          Query Embedding
                 |
                 v
          Pinecone Similarity
               Search
                 |
                 v
          Retrieve Relevant
               Chunks
                 |
                 v
          Context Construction
                 |
                 v
             Groq LLM
                 |
                 v
          Generated Response
```

## 🚀 Key Features

- PDF document upload and text extraction.
- Automatic text chunking and overlapping.
- Vector embedding generation.
- Semantic search using Pinecone.
- Context-aware question answering.
- LLM integration using Groq.
- Context window and token management.
- Retrieval-based response generation.

## 🎯 Project Objective

The objective of this project is to understand and implement the core concepts of Retrieval-Augmented Generation (RAG), including document ingestion, embeddings, vector databases, semantic retrieval, prompt engineering, and context window management.

It demonstrates how external knowledge can be connected to an LLM to generate relevant, document-specific responses while reducing the need to provide the entire document to the model.

## 🔮 Future Enhancements

- Support for multiple PDF documents.
- Metadata-based filtering.
- Conversation history and conversational memory.
- Hybrid search (Keyword + Vector Search).
- Reranking retrieved chunks.
- Streaming LLM responses.
- Source citations and document references.
- Advanced context window optimization.

---

**Built with Node.js, Pinecone, and Groq | Exploring Retrieval-Augmented Generation (RAG).**
