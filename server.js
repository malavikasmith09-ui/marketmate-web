
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MarketMate AI backend is running!");
});

app.post("/generate", async (req, res) => {
  try {
    const { business, industry, audience, goal } = req.body;

    if (!business || !goal) {
      return res.status(400).json({
        error: "Business name and content goal are required."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "AI service is not configured."
      });
    }

    const prompt = `
You are MarketMate AI, a professional marketing assistant.

Business: ${business}
Industry: ${industry}
Target audience: ${audience || "General customers"}
Content requested: ${goal}

Create useful, creative and original marketing content.
Use clear headings and practical suggestions.
Do not invent business facts or customer reviews.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{
            role: "user",
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            maxOutputTokens: 1500
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({
        error: "The AI service could not generate content."
      });
    }

    const result = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("");

    if (!result) {
      return res.status(502).json({
        error: "The AI service returned an empty response."
      });
    }

    res.json({ result });

  } catch (error) {
    console.error("MarketMate error:", error);
    res.status(500).json({
      error: "Unable to generate content. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MarketMate backend running on port ${PORT}`);
});
