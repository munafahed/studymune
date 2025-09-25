"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';

export default function TimerPage() {
  const [initialMinutes, setInitialMinutes] = useState(25);
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
        setIsActive(false);
        alert("Time's up!");
        // Optional: Add a sound notification
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, seconds]);

  const toggleTimer = () => {
    if (seconds > 0) {
        setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setSeconds(initialMinutes * 60);
  };
  
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMinutes = parseInt(e.target.value, 10);
    if (!isNaN(newMinutes) && newMinutes > 0) {
        setInitialMinutes(newMinutes);
        if(!isActive) {
            setSeconds(newMinutes * 60);
        }
    }
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (seconds / (initialMinutes * 60)) * 100;

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Student Timer</CardTitle>
          <CardDescription>Focus on your studies with a simple countdown timer.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="flex justify-center items-center">
                <Input 
                    type="number"
                    value={initialMinutes}
                    onChange={handleTimeChange}
                    className="w-24 text-center text-lg mr-2"
                    disabled={isActive}
                />
                <Label htmlFor="minutes">minutes</Label>
            </div>
          <div className="relative h-64 w-64 mx-auto">
            <svg className="absolute inset-0" viewBox="0 0 100 100">
                <circle className="stroke-current text-secondary" strokeWidth="5" cx="50" cy="50" r="45" fill="transparent"></circle>
                <circle
                    className="stroke-current text-primary transition-all duration-500"
                    strokeWidth="5"
                    cx="50"
                    cy="50"
                    r="45"
                    fill="transparent"
                    strokeDasharray="282.74"
                    strokeDashoffset={282.74 - (progress / 100) * 282.74}
                    transform="rotate(-90 50 50)"
                ></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <h2 className="text-5xl font-mono font-bold">{formatTime(seconds)}</h2>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
          <Button onClick={toggleTimer} size="lg" className="w-32">
            {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
            {isActive ? 'Pause' : 'Start'}
          </Button>
          <Button onClick={resetTimer} variant="outline" size="lg">
            <RotateCcw className="mr-2 h-5 w-5" />
            Reset
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
