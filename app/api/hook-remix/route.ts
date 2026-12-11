import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetNiche = (body.targetNiche || '').trim().slice(0, 100);
    const hookPattern = (body.hookPattern || '').trim().slice(0, 300);
    const stealableTemplate = (body.stealableTemplate || '').trim().slice(0, 400);
    const whyItWorked = (body.whyItWorked || '').trim().slice(0, 500);

    if (!targetNiche) {
      return NextResponse.json(
        { error: 'Please enter your niche or offer first.' },
        { status: 400 }
      );
    }

    if (!hookPattern && !stealableTemplate) {
      return NextResponse.json(
        { error: 'Missing source hook pattern to remix.' },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            variations: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  angle: { type: SchemaType.STRING },
                  spoken_hook: { type: SchemaType.STRING },
                  on_screen_text: { type: SchemaType.STRING },
                  cta_line: { type: SchemaType.STRING },
                },
                required: ['angle', 'spoken_hook', 'on_screen_text', 'cta_line'],
              },
            },
          },
          required: ['variations'],
        },
      },
    });

    const prompt = `You are a viral short-form Instagram Reels copywriter.
Take the proven viral hook structure below and rewrite 3 high-retention variations specifically tailored for the user's target niche.

Source Hook Pattern: ${hookPattern}
Fill-in-the-Blank Template: ${stealableTemplate}
Psychological Mechanism: ${whyItWorked}
Target Niche / Product: ${targetNiche}

Rules:
1. Keep every spoken_hook under 15 words so it fits cleanly inside the first 3 seconds of a Reel.
2. Keep on_screen_text under 8 words (safe-zone friendly, high contrast).
3. Make each of the 3 angles distinct (e.g., "Contrarian / Myth-Busting", "Specific Outcome / Case Study", "Costly Mistake Warning").
4. Include a clear comment-keyword or bio-link cta_line tailored to the target niche.`;

    const result = await model.generateContent(prompt);
    const parsed = JSON.parse(result.response.text());

    return NextResponse.json({
      variations: Array.isArray(parsed.variations) ? parsed.variations.slice(0, 3) : [],
    });
  } catch (err) {
    console.error('Hook Remix Error:', err);
    return NextResponse.json(
      { error: 'Could not generate hook remixes right now. Please try again.' },
      { status: 500 }
    );
  }
}
