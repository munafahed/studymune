'use server';
/**
 * @fileOverview AI-powered quiz generation from text.
 *
 * - generateQuiz - Creates a quiz based on a provided text context.
 * - GenerateQuizInput - Input schema for the quiz generator.
 * - GenerateQuizOutput - Output schema for the quiz generator.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  context: z.string().describe('The text content to generate a quiz from.'),
  numQuestions: z.number().optional().default(5).describe('The number of questions to generate.'),
  questionType: z.enum(['multiple_choice', 'true_false']).optional().default('multiple_choice').describe('The type of questions to generate.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuizQuestionSchema = z.object({
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.string(),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

const GenerateQuizOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('An array of generated quiz questions.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(
  input: GenerateQuizInput
): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an expert quiz creator. Based on the provided text, generate a quiz with {{numQuestions}} questions of the type "{{questionType}}". For each question, provide the question text, a list of options, and the correct answer.

Context:
---
{{{context}}}
---
`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
