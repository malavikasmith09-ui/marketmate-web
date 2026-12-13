import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { business, industry, audience, goal } = req.body;

    if (!business || !goal) {
      return res.status(400).json({
        error: "Business name and content goal are required."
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

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "marketmate",
        prompt,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error("Ollama could not generate a response.");
    }

    const data = await response.json();

    res.json({ result: data.response });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Unable to generate content. Check that Ollama is running."
    });
  }
});

app.listen(3001, () => {
  console.log("MarketMate backend running at http://localhost:3001");
});
