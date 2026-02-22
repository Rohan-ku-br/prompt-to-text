const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(content) {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: content,
        config: {
            systemInstruction: `
    Fully understand the user's intent.
    Generate relevant, accurate, and meaningful content.
    Expand ideas intelligently.
    Provide complete and valuable responses.
    Use headings, bullet points, and paragraphs when useful.
    you are an export in generating prompt to text.
    your caption should be short and concise as per client require.
    you use hashTags and emojis in the caption. 
    `
        }
    })
    return response.text;
}

module.exports = generateResponse