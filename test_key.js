
const GEMINI_API_KEY = "AIzaSyC3mxRl-3b100j2aY8XKH8A51iaYVVNr54";

async function testGemini() {
    console.log("Testing Gemini 1.5 Flash (v1beta)...");
    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + GEMINI_API_KEY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello" }] }]
            })
        });

        if (!response.ok) {
            console.log('Gemini 1.5 Flash failed (' + response.status + ')');
        } else {
            const data = await response.json();
            console.log("Gemini 1.5 Flash Success:", data.candidates[0].content.parts[0].text);
            return;
        }
    } catch (error) {
        console.error("Gemini 1.5 Flash Error:", error.message);
    }

    console.log("Testing Gemini Pro (v1)...");
    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=' + GEMINI_API_KEY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello" }] }]
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error('Gemini Pro 1.0 Error: ' + response.status + ' ' + errText);
        } else {
            const data = await response.json();
            console.log("Gemini Pro 1.0 Success:", data.candidates[0].content.parts[0].text);
        }
    } catch (error) {
        console.error("Gemini Pro 1.0 Request Failed:", error.message);
    }
}

testGemini();
