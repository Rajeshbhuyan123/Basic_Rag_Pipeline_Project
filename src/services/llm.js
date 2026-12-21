import { ChatGroq } from "@langchain/groq";
import "dotenv/config"

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0, //How creative the responses should be
  apiKey: process.env.AI_API_KEY,
});

export const getLLMResponse = async (prompt) => {
  const llmResponse = await llm.invoke(prompt
//     [
//     {
//       role: "system",
//       content:
//         "You are a helpful assistant that provides information based on the provided context.",
//     },
//     {
//       role: "user",
//       content: prompt,
//     },
//   ]
);

return llmResponse
};
