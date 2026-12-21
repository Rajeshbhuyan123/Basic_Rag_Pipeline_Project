import { getLLMResponse } from "./llm.js";
import { getvectorStore } from "./pinecone.js";

const question = "From which college Rajesh Graduated and in which year?"

const vectorStore = await getvectorStore()

const result = await vectorStore.similaritySearch(question,3)

const context = result.map((docs) => docs.pageContent).join("\n")

export const prompt = `Answer the question from only this context if
                answer is not in the context then say "I don't know
                
                context: ${context}
                
                question: ${question}`

// const response = await getLLMResponse(prompt)

// console.log(response.content)