"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Coffee, Maximize, Minimize } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Theme = 'default' | 'rain' | 'girly' | 'calm' | 'focus';

const themeOptions: { value: Theme; label: string; colors: string }[] = [
  { value: 'default', label: 'Default', colors: 'text-primary' },
  { value: 'rain', label: 'Rainy Day', colors: 'text-blue-400' },
  { value: 'girly', label: 'Rose Petal', colors: 'text-pink-400' },
  { value: 'calm', label: 'Ocean Calm', colors: 'text-cyan-400' },
  { value: 'focus', label: 'Deep Focus', colors: 'text-purple-400' },
];

export default function TimerPage() {
  const [initialMinutes, setInitialMinutes] = useState(25);
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [theme, setTheme] = useState<Theme>('default');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const handleTimeUp = useCallback(() => {
    setIsActive(false);
    toast({
        title: "Time's up!",
        description: "Great work! Take a well-deserved break.",
    });
    if (Notification.permission === "granted") {
        new Notification("Time's up!", {
            body: "Your study session has finished. Time for a break!",
        });
    }
  }, [toast]);

  useEffect(() => {
    if (isActive && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
        handleTimeUp();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, seconds, handleTimeUp]);
  
  useEffect(() => {
    // Request notification permission on component mount
    if (Notification.permission !== "denied") {
        Notification.requestPermission();
    }
  }, []);

  const setTimer = (minutes: number) => {
    setIsActive(false);
    setInitialMinutes(minutes);
    setSeconds(minutes * 60);
  };

  const toggleTimer = () => {
    if (seconds > 0) {
        setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setTimer(initialMinutes);
  };
  
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMinutes = parseInt(e.target.value, 10);
    if (!isNaN(newMinutes) && newMinutes > 0) {
        if(!isActive) {
            setTimer(newMinutes);
        } else {
            setInitialMinutes(newMinutes);
        }
    }
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (seconds / (initialMinutes * 60)) * 100;
  const selectedThemeColors = themeOptions.find(t => t.value === theme)?.colors || 'text-primary';

  const timerUI = (
    <Card className={cn("w-full max-w-md text-center transition-colors duration-500", 
        isFullScreen ? 'bg-background/90 backdrop-blur-sm border-0 shadow-2xl' : '')}>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Student Timer</CardTitle>
          <CardDescription>Focus on your studies with a simple countdown timer.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className={cn("flex justify-center items-center gap-4", isFullScreen ? 'flex-col sm:flex-row' : '')}>
                <div className="flex items-center gap-2">
                    <Label htmlFor="minutes">Minutes:</Label>
                    <Input 
                        type="number"
                        id="minutes"
                        value={initialMinutes}
                        onChange={handleTimeChange}
                        className="w-24 text-center text-lg"
                        disabled={isActive}
                    />
                </div>
                 <div className="flex items-center gap-2">
                    <Label htmlFor="theme">Theme:</Label>
                    <Select value={theme} onValueChange={(value: Theme) => setTheme(value)}>
                        <SelectTrigger id="theme" className="w-[150px]">
                            <SelectValue placeholder="Select theme" />
                        </SelectTrigger>
                        <SelectContent>
                            {themeOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
            </div>
          <div className="relative h-64 w-64 mx-auto">
            <svg className="absolute inset-0" viewBox="0 0 100 100">
                <circle className="stroke-current text-secondary" strokeWidth="5" cx="50" cy="50" r="45" fill="transparent"></circle>
                <circle
                    className={cn("stroke-current transition-all duration-500", selectedThemeColors)}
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
        <CardFooter className="flex flex-col gap-4">
            <div className="flex justify-center gap-4">
                <Button onClick={toggleTimer} size="lg" className="w-32">
                    {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
                    {isActive ? 'Pause' : 'Start'}
                </Button>
                <Button onClick={resetTimer} variant="outline" size="lg">
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Reset
                </Button>
            </div>
            <div className="flex justify-center gap-2">
                <Button onClick={() => setTimer(5)} variant="ghost" size="sm">
                    <Coffee className="mr-2 h-4 w-4" /> Short Break (5m)
                </Button>
                <Button onClick={() => setTimer(15)} variant="ghost" size="sm">
                    <Coffee className="mr-2 h-4 w-4" /> Long Break (15m)
                </Button>
            </div>
        </CardFooter>
      </Card>
  );

  return (
    <div className={cn("flex justify-center", isFullScreen ? 'fixed inset-0 bg-background/80 backdrop-blur-sm z-50 items-center' : '')}>
      {!isFullScreen ? (
        <Button onClick={() => setIsFullScreen(true)} variant="outline" size="icon" className="absolute top-24 right-4 z-10">
            <Maximize className="h-4 w-4"/>
            <span className="sr-only">Full Screen</span>
        </Button>
      ) : (
         <Button onClick={() => setIsFullScreen(false)} variant="outline" size="icon" className="absolute top-4 right-4 z-50">
            <Minimize className="h-4 w-4"/>
            <span className="sr-only">Exit Full Screen</span>
        </Button>
      )}
      {timerUI}
    </div>
  );
}
