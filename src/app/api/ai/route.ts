import { openai } from '@ai-sdk/openai';
import { generateObject, generateText } from 'ai';
import { NextResponse } from 'next/server';
import { type NextRequest } from 'next/server';
import {z} from 'zod'

export async function GET(req: NextRequest) {
  const result = await generateObject({
    model: openai('gpt-4o-mini'),
    prompt: 'Traduza "O melhor do mundo" ',
    system: "Você é uma ia de traducao, apenas traduza.",
    schema: z.object({
        en: z.string().describe("Traducao para o ingles"),
        es: z.string().describe("Traducao para o espanhol"),
        fr: z.string().describe("Traducao para o francês")
    })
  })

  return NextResponse.json({message: result.object})
}
