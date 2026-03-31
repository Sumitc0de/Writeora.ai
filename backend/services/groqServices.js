const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Calls Groq AI with a specific prompt.
 * @param {string} prompt - The prompt to send to the AI.
 * @param {string} model - The model to use (default: llama-3.3-70b-versatile).
 * @returns {Promise<string>} - The AI generated text.
 */
const callGroq = async (prompt, model = "llama-3.3-70b-versatile") => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: model,
      temperature: 0.7,
      max_tokens: 4096,
      top_p: 1,
      stream: false,
    });

    return chatCompletion.choices[0]?.message?.content || "";
  } catch (err) {
    console.error("Groq AI Error:", err.message);
    throw new Error("AI Assistant is currently unavailable. Please try again later.");
  }
};

module.exports = callGroq;
