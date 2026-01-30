/**
 * 🔥 UNLIMITED AI SYSTEM - FRONTEND API EXAMPLES
 * Copy-paste ready examples for React/Vue/Vanilla JS
 */

// ============================================
// 1️⃣ BASIC SETUP - Copy this to your file
// ============================================

const API_URL = 'http://localhost:5000/api/ai';

// Function to call unlimited AI
async function callUnlimitedAI(userId, message, model = 'auto') {
    try {
        const response = await fetch(`${API_URL}/unlimited`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId,
                message,
                model
            })
        });

        if (!response.ok) throw new Error('API Error');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Function to call FREE unlimited AI (no API keys needed)
async function callFreeUnlimitedAI(userId, message) {
    try {
        const response = await fetch(`${API_URL}/unlimited-free`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId,
                message
            })
        });

        if (!response.ok) throw new Error('API Error');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// ============================================
// 2️⃣ REACT HOOK - For React apps
// ============================================

import { useState } from 'react';

function useUnlimitedAI() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const generate = async (userId, message, model = 'auto') => {
        setLoading(true);
        setError(null);
        try {
            const data = await callUnlimitedAI(userId, message, model);
            return data.response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const generateFree = async (userId, message) => {
        setLoading(true);
        setError(null);
        try {
            const data = await callFreeUnlimitedAI(userId, message);
            return data.response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { generate, generateFree, loading, error };
}

// Usage in component:
// const { generate, loading } = useUnlimitedAI();
// const response = await generate('user-123', 'Your request');

// ============================================
// 3️⃣ EXAMPLE: BLOG GENERATOR
// ============================================

async function generateBlog(userId, topic, wordCount = 500) {
    const message = `Write a professional blog post about "${topic}" in ${wordCount} words`;
    const result = await callUnlimitedAI(userId, message, 'gpt-4-turbo');
    return result.response;
}

// Usage:
// const blog = await generateBlog('user-123', 'AI Revolution', 1000);
// console.log(blog);

// ============================================
// 4️⃣ EXAMPLE: CODE GENERATOR
// ============================================

async function generateCode(userId, requirement, language = 'javascript') {
    const message = `Generate ${language} code for: ${requirement}`;
    const result = await callUnlimitedAI(userId, message, 'claude-3-opus');
    return result.response;
}

// Usage:
// const code = await generateCode('user-123', 'React todo list', 'javascript');
// console.log(code);

// ============================================
// 5️⃣ EXAMPLE: CONTENT GENERATOR
// ============================================

async function generateContent(userId, topic, type = 'paragraph') {
    try {
        const response = await fetch(`${API_URL}/unlimited-content`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId,
                topic,
                type
            })
        });

        if (!response.ok) throw new Error('Generation failed');
        const data = await response.json();
        return data.content;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// const content = await generateContent('user-123', 'AI', 'blog');
// console.log(content);

// ============================================
// 6️⃣ EXAMPLE: IMAGE GENERATOR
// ============================================

async function generateImage(userId, prompt) {
    try {
        const response = await fetch(`${API_URL}/unlimited-image`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId,
                prompt
            })
        });

        if (!response.ok) throw new Error('Generation failed');
        const data = await response.json();
        return data.imageUrl;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// const imageUrl = await generateImage('user-123', 'Futuristic AI robot');
// document.getElementById('img').src = imageUrl;

// ============================================
// 7️⃣ EXAMPLE: BATCH PROCESSING
// ============================================

async function processBatch(requests) {
    try {
        const response = await fetch(`${API_URL}/unlimited-batch`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ requests })
        });

        if (!response.ok) throw new Error('Batch failed');
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// const results = await processBatch([
//   { userId: 'u1', message: 'Write poetry' },
//   { userId: 'u2', message: 'Generate code' },
//   { userId: 'u3', message: 'Create blog' }
// ]);

// ============================================
// 8️⃣ EXAMPLE: CHECK SYSTEM STATUS
// ============================================

async function getSystemStats() {
    try {
        const response = await fetch(`${API_URL}/unlimited-stats`);
        if (!response.ok) throw new Error('Stats failed');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// const stats = await getSystemStats();
// console.log(`Success rate: ${stats.successRate}`);
// console.log(`Queue length: ${stats.queueLength}`);

// ============================================
// 9️⃣ EXAMPLE: GET AVAILABLE MODELS
// ============================================

async function getAvailableModels() {
    try {
        const response = await fetch(`${API_URL}/unlimited-models`);
        if (!response.ok) throw new Error('Models failed');
        const data = await response.json();
        return data.models;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// const models = await getAvailableModels();
// console.log(models); // List all 18+ models

// ============================================
// 🔟 EXAMPLE: ADD API KEY
// ============================================

async function addApiKey(provider, apiKey) {
    try {
        const response = await fetch(`${API_URL}/add-api-key`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                provider,
                apiKey
            })
        });

        if (!response.ok) throw new Error('Failed to add key');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage:
// await addApiKey('openai', 'sk-your-api-key-here');

// ============================================
// 1️⃣1️⃣ REACT COMPONENT EXAMPLE
// ============================================

import React, { useState } from 'react';

function UnlimitedAIComponent() {
    const [userId] = useState('user-' + Date.now());
    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState(null);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const result = await callUnlimitedAI(userId, message);
            setResponse(result.response);
        } catch (error) {
            setResponse(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckStats = async () => {
        try {
            const data = await getSystemStats();
            setStats(data);
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>🚀 Unlimited AI</h1>
            
            <div>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your request..."
                    style={{ width: '100%', height: '100px' }}
                />
            </div>

            <button 
                onClick={handleGenerate} 
                disabled={loading}
                style={{ padding: '10px 20px', marginTop: '10px' }}
            >
                {loading ? 'Generating...' : 'Generate'}
            </button>

            <button 
                onClick={handleCheckStats}
                style={{ padding: '10px 20px', marginLeft: '10px' }}
            >
                Check Stats
            </button>

            {response && (
                <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
                    <h3>Response:</h3>
                    <p>{response}</p>
                </div>
            )}

            {stats && (
                <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e9' }}>
                    <h3>System Stats:</h3>
                    <p>Success Rate: {stats.successRate}</p>
                    <p>Queue Length: {stats.queueLength}</p>
                    <p>Total Requests: {stats.totalRequests}</p>
                </div>
            )}
        </div>
    );
}

export default UnlimitedAIComponent;

// ============================================
// 1️⃣2️⃣ VUE 3 COMPONENT EXAMPLE
// ============================================

/*
<template>
  <div class="unlimited-ai">
    <h1>🚀 Unlimited AI (Vue)</h1>
    
    <textarea 
      v-model="message" 
      placeholder="Enter your request..."
    />
    
    <button @click="generate" :disabled="loading">
      {{ loading ? 'Generating...' : 'Generate' }}
    </button>
    
    <button @click="checkStats">Check Stats</button>
    
    <div v-if="response" class="response">
      <h3>Response:</h3>
      <p>{{ response }}</p>
    </div>
    
    <div v-if="stats" class="stats">
      <h3>System Stats:</h3>
      <p>Success Rate: {{ stats.successRate }}</p>
      <p>Queue Length: {{ stats.queueLength }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
const response = ref('');
const loading = ref(false);
const stats = ref(null);
const userId = 'user-' + Date.now();

const generate = async () => {
  loading.value = true;
  try {
    const result = await callUnlimitedAI(userId, message.value);
    response.value = result.response;
  } catch (error) {
    response.value = `Error: ${error.message}`;
  } finally {
    loading.value = false;
  }
};

const checkStats = async () => {
  stats.value = await getSystemStats();
};
</script>
*/

// ============================================
// 1️⃣3️⃣ VANILLA JS EXAMPLE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('ai-input');
    const button = document.getElementById('ai-button');
    const output = document.getElementById('ai-output');

    button.addEventListener('click', async () => {
        const message = input.value;
        const userId = 'user-' + Date.now();

        button.textContent = 'Generating...';
        button.disabled = true;

        try {
            const result = await callFreeUnlimitedAI(userId, message);
            output.textContent = result.response;
        } catch (error) {
            output.textContent = `Error: ${error.message}`;
        } finally {
            button.textContent = 'Generate';
            button.disabled = false;
        }
    });
});

// HTML:
// <input id="ai-input" placeholder="Your request...">
// <button id="ai-button">Generate</button>
// <div id="ai-output"></div>

// ============================================
// Export for use in other files
// ============================================

export {
    callUnlimitedAI,
    callFreeUnlimitedAI,
    useUnlimitedAI,
    generateBlog,
    generateCode,
    generateContent,
    generateImage,
    processBatch,
    getSystemStats,
    getAvailableModels,
    addApiKey
};
