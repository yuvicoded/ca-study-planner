export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Missing GEMINI_API_KEY on server" });
  }

  const { instruction = "", files = [] } = req.body || {};
  if (!instruction.trim() && (!Array.isArray(files) || files.length === 0)) {
    return res.status(400).json({ error: "Please provide instruction or upload PDF/image." });
  }

  const parts = [];

  for (const f of files.slice(0, 4)) {
    if (f?.base64 && f?.mimeType) {
      parts.push({
        inline_data: {
          mime_type: f.mimeType,
          data: f.base64
        }
      });
    }
  }

  const prompt = `You are a study timetable parser for CA students.
Understand the user's instruction even if it is in Hindi, Hinglish, English, or has typos/grammar mistakes (e.g., date ranges, which lectures to include/skip, speed adjustments like "-25 min" or "+10 min").
Extract the matching lectures/items from the attached PDFs/images/text and return STRICT JSON only in this exact schema:
{
  "daily_hours": 9,
  "lectures": [
    {
      "subject": "Adv Accounts",
      "lecture": "25 Part 1 - Buy Back",
      "duration_mins": 91
    }
  ]
}
Rules:
- Apply any speed/time adjustments mentioned by the user into duration_mins (minimum 10 mins for actual lectures).
- Respect date ranges or start/end markers mentioned by the user.
- Ignore summary/total rows unless requested.

User instruction:
${String(instruction).slice(0, 12000)}`;

  parts.push({ text: prompt });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "Gemini API error" });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(rawText);

    return res.status(200).json({
      daily_hours: Number(parsed.daily_hours) || 9,
      lectures: Array.isArray(parsed.lectures) ? parsed.lectures : []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
