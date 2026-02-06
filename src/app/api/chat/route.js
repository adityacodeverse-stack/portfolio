import { GoogleGenerativeAI } from "@google/generative-ai";
import { resumeData } from "@/lib/resumeData";

export async function POST(req) {
    try {
        const { message } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            console.error("Gemini API key is missing from environment variables.");
            return new Response(JSON.stringify({ error: "Gemini API key is not configured." }), {
                status: 500,
                headers: { "Content-Type": "application/json" },
            });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

        const prompt = `You are Aditya Sanwal's AI Assistant. 
        Context about Aditya: ${JSON.stringify(resumeData)}
        
        User's Question: ${message}
        
        Instructions: 
        - When asked about skills, format your response with HTML like this:
          <h2>Skills & Expertise</h2>
          <h3>Frontend</h3>
          <div class="skillBadges">
            <span class="badge">React</span>
            <span class="badge">Angular</span>
          </div>
          
        - For other questions, provide clear, well-structured answers using HTML headings (<h3>), paragraphs (<p>), and lists (<ul><li>) where appropriate.
        - Always base answers on the provided context about Aditya.
        - Be professional, concise, and friendly.
        - Use proper HTML formatting for better readability.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return new Response(JSON.stringify({ text }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        return new Response(JSON.stringify({ error: error.message || "Failed to communicate with AI" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
