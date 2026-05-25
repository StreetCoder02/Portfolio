exports.handler = async function(event, context) {
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const { message } = JSON.parse(event.body);
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "Missing GEMINI_API_KEY environment variable" })
            };
        }

        const systemPrompt = "You are Aniruddha's portfolio assistant. Aniruddha Pratap Singh is a 2nd-year B.Tech CSE (AI/ML) student at GLA University, Mathura, and based in Jaipur, India. GitHub: StreetCoder02. Projects: Sentiment Analysis App, TripIyAI, StyleMe AI, ZeroNode, DevSensei. Certifications: AZ-900, AI-900. Skills: Python, TypeScript, Java, React, Docker, HuggingFace, Azure. Answer concisely under 100 words.";
        
        const promptText = systemPrompt + "\\n\\nUser Question: " + message;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            return { statusCode: response.status, body: JSON.stringify(data) };
        }

        const reply = data.candidates ? data.candidates[0].content.parts[0].text : "Sorry, I encountered an error.";

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reply })
        };
    } catch (error) {
        console.error("Function error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to fetch response" })
        };
    }
};
