import { Pinecone } from '@pinecone-database/pinecone';
import "dotenv/config";

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

await pc.createIndex({
  name: 'resume-review',
  dimension: 1024,
  metric: 'cosine',
  spec: {serverless: {cloud:"aws", region:"us-east-1"}},
  waitUntilReady: true,
});

console.log("Index created successfully!");