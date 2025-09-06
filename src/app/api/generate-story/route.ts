import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

import { type NextRequest, NextResponse } from 'next/server';

import { GAME_PROMPTS } from '@/lib/prompts';
import { GAME_CONFIG } from '@/lib/const';
import { GenerateStoryRequest, GameMessage } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { userMessage, conversationHistory, isStart }: GenerateStoryRequest = await request.json();

    let prompt: string;
    if(isStart) {
      prompt = GAME_PROMPTS.INITIAL_STORY;
    } else {
      const conversationHistoryMapped = conversationHistory.map((message: GameMessage) => (`${message.role}: ${message.content}`)).join('\n');
      prompt = GAME_PROMPTS.CONTINUE_STORY(conversationHistoryMapped, userMessage);
    }

    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      prompt: prompt,
    });

    const [narrative, imagePrompt] = text.split(GAME_CONFIG.IMAGE.PROMPT_SEPARATOR);

    console.log('GENERATED STORY: ', text);

    return NextResponse.json({ narrative, imagePrompt });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }

} 
