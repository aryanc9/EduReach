'use server';

import { z } from 'zod';
import { lectureSummarization } from '@/ai/flows/lecture-summarization';
import { summarizeQASession } from '@/ai/flows/qa-session-summarization';
import { generateFlashcards } from '@/ai/flows/flashcard-generation';


const lectureSchema = z.object({
  content: z.string().min(50, 'Lecture content must be at least 50 characters long.'),
});

const qaSchema = z.object({
  content: z.string().min(50, 'Q&A transcript must be at least 50 characters long.'),
});

export async function generateLectureSummary(prevState: any, formData: FormData) {
  const validatedFields = lectureSchema.safeParse({
    content: formData.get('content'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await lectureSummarization({ lectureContent: validatedFields.data.content });
    return { message: 'success', summary: result.summary };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while generating the summary.' };
  }
}


export async function generateQASummary(prevState: any, formData: FormData) {
    const validatedFields = qaSchema.safeParse({
      content: formData.get('content'),
    });
  
    if (!validatedFields.success) {
      return {
        message: 'Validation failed.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
  
    try {
      const result = await summarizeQASession({ qaSessionTranscript: validatedFields.data.content });
      return { message: 'success', summary: result.summary };
    } catch (error) {
      console.error(error);
      return { message: 'An error occurred while generating the summary.' };
    }
}

export async function generateFlashcardsAction(prevState: any, formData: FormData) {
    const validatedFields = lectureSchema.safeParse({
      content: formData.get('content'),
    });
  
    if (!validatedFields.success) {
      return {
        message: 'Validation failed.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
  
    try {
      const result = await generateFlashcards({ lectureContent: validatedFields.data.content });
      return { message: 'success', flashcards: result.flashcards };
    } catch (error) {
      console.error(error);
      return { message: 'An error occurred while generating the flashcards.' };
    }
}
