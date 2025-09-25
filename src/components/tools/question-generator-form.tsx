"use client";

import { useState } from 'react';
import { generateQuestions } from '@/ai/flows/question-generation';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, AlertCircle, Copy, HelpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function QuestionGeneratorForm() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("Please enter some text to generate questions from.");
      return;
    }

    setIsLoading(true);
    setError("");
    setQuestions([]);

    try {
      const result = await generateQuestions({ text });
      setQuestions(result.questions);
    } catch (e) {
      setError("An error occurred during question generation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (questions.length > 0) {
      const questionsText = questions.join('\n');
      navigator.clipboard.writeText(questionsText);
      toast({
        title: "Copied!",
        description: "The questions have been copied to your clipboard.",
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Question Generator</CardTitle>
        <CardDescription>Generate insightful questions from any text or document.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="input-text">Your Text</Label>
            <Textarea
              id="input-text"
              placeholder="Paste the text you want to generate questions from..."
              rows={10}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isLoading}
            />
          </div>
          
          <Button type="submit" className="w-full" disabled={isLoading || !text.trim()}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <HelpCircle className="mr-2 h-4 w-4" />}
            {isLoading ? 'Generating...' : 'Generate Questions'}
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

      {questions.length > 0 && (
        <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
            <div className='w-full'>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-headline text-xl font-semibold">Generated Questions</h3>
                    <Button onClick={handleCopy} variant="outline" size="icon">
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy</span>
                    </Button>
                </div>
                <div className="p-4 rounded-md bg-secondary/50 space-y-2">
                  <ul className="list-disc list-inside space-y-2">
                    {questions.map((q, index) => (
                      <li key={index}>{q}</li>
                    ))}
                  </ul>
                </div>
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
