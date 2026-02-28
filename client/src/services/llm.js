import { CreateMLCEngine } from "@mlc-ai/web-llm";

// Using a lightweight model suitable for local inference on consumer hardware
// Switching to 1B model for faster inference and "surprisal" checks as requested
export const SELECTED_MODEL = "Llama-3.2-1B-Instruct-q4f16_1-MLC";

class LLMService {
  constructor() {
    this.engine = null;
    this.modelId = SELECTED_MODEL;
  }

  async initialize(progressCallback) {
    if (this.engine) return;

    try {
      this.engine = await CreateMLCEngine(
        this.modelId,
        { 
          initProgressCallback: progressCallback,
          logLevel: "INFO" // or "DEBUG"
        }
      );
      console.log("LLM Engine initialized");
    } catch (error) {
      console.error("Failed to initialize LLM Engine:", error);
      throw error;
    }
  }

  async chat(messages, streamCallback) {
    if (!this.engine) {
      throw new Error("Engine not initialized");
    }

    try {
      const chunks = await this.engine.chat.completions.create({
        messages,
        stream: true,
      });

      let fullResponse = "";
      for await (const chunk of chunks) {
        const content = chunk.choices[0]?.delta?.content || "";
        fullResponse += content;
        if (streamCallback) {
          streamCallback(content, fullResponse);
        }
      }
      return fullResponse;
    } catch (error) {
      console.error("Chat completion failed:", error);
      throw error;
    }
  }
  
  async getStats() {
      if(!this.engine) return null;
      return await this.engine.runtimeStatsText();
  }
}

export const llmService = new LLMService();
