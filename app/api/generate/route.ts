import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { childAge, sports, competitiveLevel, seasonTiming, schoolCommitment, parentGoals, coaching, injuryHistory } = await req.json();

    if (!childAge || !sports) {
      return NextResponse.json({ error: "Child's age and sport(s) are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert in long-term athlete development (LTAD) specializing in youth sports science, pediatric exercise physiology, and child psychological development in sport.";

    const userPrompt = `Create a comprehensive youth athlete development plan based on:

- **Child's Age**: ${childAge} years old
- **Sport(s)**: ${sports}
- **Competitive Level**: ${competitiveLevel || "Not specified"}
- **Season Timing**: ${seasonTiming || "Not specified"}
- **School Commitment**: ${schoolCommitment || "Not specified"}
- **Parent Goals**: ${parentGoals || "Not specified"}
- **Available Coaching**: ${coaching || "Not specified"}
- **Injury History**: ${injuryHistory || "None"}

Please provide:

1. **Developmental Stage Assessment** — Where ${childAge}-year-old falls on the LTAD framework (FUNDAMENTALS, LEARNING TO TRAIN, TRAINING TO TRAIN, etc.) and what is developmentally appropriate.
2. **Appropriate Training Loads** — Recommended weekly training volume, session length, and intensity for a ${childAge}-year-old in ${sports}, respecting school commitment: ${schoolCommitment || "standard"}.
3. **Skill Progression Roadmap** — A month-by-month or season-by-season skill development sequence for ${sports} that builds foundational competence before specialization.
4. **Recovery Requirements** — Sleep needs, rest day requirements, and recovery protocols specific to the age group (${childAge} years old).
5. **Sport Sampling vs. Specialization Advice** — Given the child's age and competitive level, should they focus on one sport or continue multi-sport participation? Provide evidence-based guidance.
6. **Academic Balance Tips** — How to manage ${sports} training alongside school demands, including scheduling strategies and fatigue management.
7. **Burnout Prevention** — Warning signs of early burnout in youth athletes and specific strategies to maintain long-term love of the game.
8. **Parent Coaching Recommendations** — How parents can best support their child's athletic development without becoming overbearing, based on: ${parentGoals || "general development"}.
9. **Long-Term Pathway** — A 3-5 year development trajectory showing realistic milestones and competitive entry points for ${sports} at ${childAge}.

Be specific and age-appropriate in all recommendations. Prioritize fun, skill development, and long-term health over early competitive results.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("API error:", error?.message || error);
    return NextResponse.json({ error: "Failed to generate development plan. Please try again." }, { status: 500 });
  }
}
