"use client";

import { useState } from 'react';
import { generateQuiz, type QuizQuestion } from '@/ai/flows/quiz-generation';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, AlertCircle, ListChecks, Check, X } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function QuizGeneratorForm() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("Please enter some text to generate a quiz from.");
      return;
    }
    setIsLoading(true);
    setError("");
    setQuiz([]);
    setAnswers({});
    setSubmitted(false);

    try {
      const result = await generateQuiz({ context: text });
      setQuiz(result.questions);
    } catch (e) {
      setError("An error occurred during quiz generation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: answer }));
  };
  
  const checkAnswers = () => {
    let correctAnswers = 0;
    quiz.forEach((q, i) => {
        if (answers[i] === q.correctAnswer) {
            correctAnswers++;
        }
    });
    setScore(correctAnswers);
    setSubmitted(true);
    toast({
        title: "Quiz Submitted!",
        description: `You scored ${correctAnswers} out of ${quiz.length}.`
    })
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Quiz Generator</CardTitle>
        <CardDescription>Create a quiz from any text to test your knowledge.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="input-text">Your Text</Label>
            <Textarea
              id="input-text"
              placeholder="Paste the text to generate a quiz from..."
              rows={10}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isLoading}
            />
          </div>
          
          <Button type="submit" className="w-full" disabled={isLoading || !text.trim()}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ListChecks className="mr-2 h-4 w-4" />}
            {isLoading ? 'Generating...' : 'Generate Quiz'}
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </form>

      {quiz.length > 0 && (
        <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
            <div className='w-full space-y-4'>
                <h3 className="font-headline text-xl font-semibold">Generated Quiz</h3>
                {quiz.map((q, index) => (
                    <div key={index} className="p-4 border rounded-lg bg-secondary/50">
                        <p className="font-semibold mb-2">{index + 1}. {q.question}</p>
                        <RadioGroup onValueChange={(value) => handleAnswerChange(index, value)} disabled={submitted}>
                            {q.options.map((option, i) => {
                                const isCorrect = submitted && option === q.correctAnswer;
                                const isSelected = answers[index] === option;
                                const isIncorrect = submitted && isSelected && option !== q.correctAnswer;
                                return (
                                <div key={i} className={cn("flex items-center space-x-2 p-2 rounded-md",
                                    isCorrect && "bg-green-500/20",
                                    isIncorrect && "bg-red-500/20"
                                )}>
                                    <RadioGroupItem value={option} id={`q${index}-o${i}`} />
                                    <Label htmlFor={`q${index}-o${i}`} className="flex-1">{option}</Label>
                                    {isCorrect && <Check className="h-4 w-4 text-green-700" />}
                                    {isIncorrect && <X className="h-4 w-4 text-red-700" />}
                                </div>
                                );
                            })}
                        </RadioGroup>
                    </div>
                ))}
                 <Button onClick={checkAnswers} className="w-full" disabled={submitted}>
                    Submit Quiz
                </Button>
                {submitted && (
                    <div className="text-center font-bold text-lg p-4 bg-primary/10 rounded-lg">
                        Your Score: {score} / {quiz.length}
                    </div>
                )}
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
