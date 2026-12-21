import "dotenv/config";
import {getLLMResponse} from "./src/services/llm.js";
import { prompt } from "./src/services/ask.js";

// let prompt = "What are skills Rajesh has?";

const response = await getLLMResponse(prompt);

console.log(response.content);