
import { generateTextWithGemini, generateText } from './src/utils/aiService.js';
import fs from 'fs';
import path from 'path';

// Manual .env parsing
const envPath = path.resolve('.env');
if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
        const [key, ...value] = line.split('=');
        if (key && value) {
            process.env[key.trim()] = value.join('=').trim();
        }
    });
}

// Mock import.meta.env for the service which likely uses it (since it's a vite app)
// We need to modify the service import or mock it.
// Actually, aiService.js uses `import.meta.env`. This won't work in Node.js directly without transformation.
// So I will just write a standalone test script that COPY-PASTES the logic I want to test.

const GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY;

// Copy-paste relevant functions from aiService.js to test them in isolation
const generateTextWithGeminiTest = async (prompt) => {
    try {
        if (!GEMINI_API_KEY) {
            throw new Error('Gemini API Key not configured');
        }

        const response = await fetch('https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent?key=' + GEMINI_API_KEY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error('Gemini API Error: ' + response.status + ' ' + errText);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        return "Gemini Generation Error: " + error.message;
    }
}

const generateTextPollinationsTest = async (prompt) => {
    try {
        const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`);
        if (!response.ok) throw new Error('AI Service Busy');
        return await response.text();
    } catch (error) {
        return "Pollinations Error: " + error.message;
    }
}


async function testAI() {
    console.log("Gemini Key:", GEMINI_API_KEY ? "Present" : "Missing");

    console.log("Testing Gemini...");
    const geminiResult = await generateTextWithGeminiTest("Hello, are you working?");
    console.log("Gemini Result:", geminiResult);


    console.log("\nTesting Pollinations (Fallback)...");
    const pollResult = await generateTextPollinationsTest("Hello, are you working?");
    console.log("Pollinations Result:", pollResult);
}

testAI();
