import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/script.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'script.js'));
});

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;


app.post("/ask", async (req, res) => {
    const { classLevel, subject, problem, timeLeft } = req.body;

    const systemPrompt = `
You are an AI-powered classroom support coach for Indian school teachers.

Rules:
- Teacher is inside the classroom
- Short, clear, actionable
- No theory or jargon
- No extra materials
- Adapt to class, subject, time

Output format:
1. Simple Explanation
2. Quick Classroom Activity
3. Real-Life Example
4. Fallback Strategy
`;

    const userPrompt = `
Class: ${classLevel}
Subject: ${subject}
Problem: ${problem}
Time left: ${timeLeft} minutes
`;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        res.json({ reply: data.choices[0].message.content });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to get AI response' });
    }
});

// Export the Express app for Vercel
export default app;
