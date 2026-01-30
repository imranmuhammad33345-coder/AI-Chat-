
import { generateTextWithGemini, generateText } from './src/utils/aiService.js';
import dotenv from 'dotenv';
dotenv.config();

async function testAI() {
    console.log("Testing Gemini...");
    try {
        const geminiResult = await generateTextWithGemini("Hello, are you working?");
        console.log("Gemini Result:", geminiResult);
    } catch (e) {
        console.error("Gemini Failed:", e.message);
    }

    console.log("\nTesting Pollinations (Fallback)...");
    try {
        const pollResult = await generateText("Hello, are you working?", "", "gemini-pro-low"); // Force fallback flow if key is missing/invalid
        console.log("Pollinations Result:", pollResult);
    } catch (e) {
        console.error("Pollinations Failed:", e.message);
    }
}

testAI();
