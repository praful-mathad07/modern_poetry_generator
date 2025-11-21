import { NextRequest, NextResponse } from "next/server";
import ZAI from 'z-ai-web-dev-sdk';

const languagePrompts = {
  hindi: "Generate authentic medieval Indian poetry in Hindi (Devanagari script). Use classical poetic forms like Doha, Chaupai, or Soratha. Include themes of love, nature, spirituality, or valor as appropriate. Write in a traditional, lyrical style that reflects the grandeur of medieval Indian literature.",
  english: "Generate medieval Indian style poetry in English. The poetry should reflect the grandeur, themes, and stylistic elements of medieval Indian literature while being accessible in English. Include themes like romance, nature, spirituality, war, devotion, or royalty. Use rich imagery and classical poetic structure.",
  kannada: "Generate authentic medieval Indian poetry in Kannada script. Use traditional Kannada poetic forms like Vachana, Sangatya, or Tripadi. Draw inspiration from medieval Kannada poets and the rich literary tradition. Include themes of devotion (Bhakti), love, nature, or philosophy. Write in classical, lyrical Kannada style.",
  marathi: "Generate authentic medieval Indian poetry in Marathi (Devanagari script). Draw inspiration from the medieval Marathi literary tradition, including Warkari poetry and forms like Abhanga, Ovi, or Phada. Include themes of devotion to Vitthal, love, nature, and social values. Write in the lyrical, spiritual style characteristic of medieval Marathi saints and poets."
};

const themePrompts = {
  romance: "Focus on themes of love, romance, and relationships. Include imagery of beloved, separation, union, and the emotions of lovers.",
  nature: "Focus on themes of nature, seasons, landscapes, and the natural world. Include imagery of mountains, rivers, forests, flowers, and animals.",
  spiritual: "Focus on spiritual themes, divine love, meditation, and the quest for enlightenment. Include mystical and philosophical elements.",
  war: "Focus on themes of war, valor, heroism, and battle. Include imagery of warriors, weapons, victory, and sacrifice.",
  devotion: "Focus on devotional themes, worship of deities, and religious devotion. Include elements of bhakti and divine connection.",
  royalty: "Focus on themes of kings, queens, palaces, and royal life. Include imagery of grandeur, court life, and regal splendor."
};

export async function POST(request: NextRequest) {
  try {
    const { language, theme, customPrompt } = await request.json();

    if (!language || !theme) {
      return NextResponse.json(
        { error: "Language and theme are required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    let prompt = `${languagePrompts[language as keyof typeof languagePrompts]}\n\n`;
    prompt += `Theme: ${themePrompts[theme as keyof typeof themePrompts]}\n\n`;
    
    if (customPrompt) {
      prompt += `Additional context: ${customPrompt}\n\n`;
    }
    
    prompt += `Please generate a complete, well-structured poem that reflects the medieval Indian poetic tradition. The poem should be meaningful, lyrical, and culturally authentic. Write only the poem itself without any additional commentary or explanation.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a master poet specializing in medieval Indian literature across multiple languages including Hindi, English, Kannada, and Marathi. You have deep knowledge of classical poetic forms, themes, and stylistic elements from medieval India.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const poetry = completion.choices[0]?.message?.content;

    if (!poetry) {
      throw new Error('No poetry generated');
    }

    return NextResponse.json({
      poetry: poetry.trim(),
      language,
      theme,
      success: true
    });

  } catch (error: any) {
    console.error('Error generating poetry:', error);
    return NextResponse.json(
      { 
        error: "Failed to generate poetry", 
        details: error.message 
      },
      { status: 500 }
    );
  }
}