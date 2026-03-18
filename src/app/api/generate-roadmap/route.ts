import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const text = await req.text();
    const body = JSON.parse(text || "{}");
    const topic = body.topic || "Artificial Intelligence";
    const isDeepResearch = body.isDeepResearch === true;

    let prompt;
    if (isDeepResearch) {
      prompt = `
You are an elite academic researcher and subject matter expert. 

Conduct a DEEP, exhaustive technical analysis on the topic: "${topic}".
Go beyond surface-level information. Include advanced terminology, recent breakthroughs, academic context, and rigorous concepts.

Return ONLY a valid JSON object matching this exact structure, where all arrays contain highly detailed, 1-2 sentence paragraphs (not short bullet points):
{
  "overview": "A comprehensive, multi-paragraph academic overview of the topic...",
  "subtopics": ["Detailed explanation of first advanced subtopic...", "Detailed explanation of second advanced subtopic..."],
  "keyConcepts": ["Advanced concept 1 explained in depth...", "Advanced concept 2 explained in depth..."],
  "learningPath": ["Rigorous step 1 with specific prerequisites...", "Rigorous step 2..."],
  "researchPapers": ["Title by Author (Year) - Summary of its significance...", "Title by Author (Year) - ..."],
  "tools": ["Tool 1 - Why it's the industry standard and how it works under the hood...", "Tool 2 - ..."],
  "applications": ["Complex real-world application 1...", "Complex real-world application 2..."],
  "projects": ["Advanced theoretical project 1...", "Advanced engineering project 2..."]
}

Ensure the response is purely JSON.
`;
    } else {
      prompt = `
Generate a structured learning roadmap for ${topic} with sections: Topic Overview, Key Concepts, Beginner, Intermediate, Advanced, Resources, Projects.

Return ONLY a valid JSON object matching this exact structure:
{
  "overview": "Detailed overview...",
  "keyConcepts": ["Concept 1", "Concept 2"],
  "beginnerPath": ["Step 1", "Step 2"],
  "intermediatePath": ["Step 1", "Step 2"],
  "advancedPath": ["Step 1", "Step 2"],
  "resources": ["Resource 1", "Resource 2"],
  "projects": ["Project 1", "Project 2"]
}
`;
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", data);
      throw new Error(data.error?.message || "Error from Groq API");
    }

    const resultContent = data.choices?.[0]?.message?.content || "{}";
    let result;
    try {
      result = JSON.parse(resultContent);
    } catch (e) {
      console.error("Error parsing JSON from Groq:", e);
      result = isDeepResearch ? {
        overview: resultContent,
        subtopics: [],
        keyConcepts: [],
        learningPath: [],
        researchPapers: [],
        tools: [],
        applications: [],
        projects: []
      } : {
        overview: resultContent,
        keyConcepts: [],
        beginnerPath: [],
        intermediatePath: [],
        advancedPath: [],
        resources: [],
        projects: []
      };
    }
    
    result.isDeepResearch = isDeepResearch;

    return NextResponse.json({ result });
  } catch (error) {
    console.error("ERROR:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
