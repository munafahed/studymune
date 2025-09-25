'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Plus,
  Zap,
  ChevronDown,
  Globe,
  RefreshCw,
} from 'lucide-react';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="flex-1 p-8 bg-secondary/50">
      <header className="flex items-center justify-between pb-6 border-b">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search for templates and documents..."
            className="pl-10 bg-background"
          />
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">No Active Subscription</p>
          <Button>
            <Zap className="mr-2 h-4 w-4" /> Upgrade
          </Button>
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <RefreshCw className="h-5 w-5" />
          </Button>
          <div className="w-8 h-8 rounded-full bg-primary" />
        </div>
      </header>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Dashboard</p>
            <h1 className="text-3xl font-bold">Welcome, muna.</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">My Documents</Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> New
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="mt-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
            <TabsTrigger value="your-plan">Your Plan</TabsTrigger>
            <TabsTrigger value="team">Team Members</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="overview">Overview</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-6">
        <Card className="bg-gradient-to-r from-teal-400 to-cyan-500 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">
              Cover Letters That Get You Noticed
            </h2>
            <p className="text-sm opacity-90 mt-1">
              Generate personalized, job-winning cover letters that showcase
              your strengths and make a lasting impression.
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
                + Try Now
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20">Dismiss</Button>
            </div>
          </div>
          <div className="w-24 h-24 relative">
             <Image src="/megaphone.svg" alt="Megaphone" width={96} height={96} />
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <h3 className="font-semibold">Hey, How can I help you?</h3>
            </div>
            <div className="relative mt-4">
              <Input
                placeholder="Search for templates and documents..."
                className="pr-10"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            </div>
            <Button variant="ghost" className="mt-2 text-primary hover:text-primary">
              <Plus className="mr-2 h-4 w-4" /> Create a Blank Document
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Your Plan</h3>
            <p className="text-sm text-muted-foreground">
              You have no subscription at the moment. Please select a
              subscription plan or a token pack. Total <b>10,000</b> word and{' '}
              <b>5</b> image tokens left.
            </p>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative w-40 h-20">
                <svg viewBox="0 0 36 18" className="w-full h-full">
                    <path
                        d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32"
                        fill="none"
                        stroke="hsl(var(--secondary))"
                        strokeWidth="4"
                    />
                    <path
                        d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32"
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="4"
                        strokeDasharray="50.265, 100"
                        strokeDashoffset="0"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center -translate-y-2">
                    <span className="text-2xl font-bold">10,000</span>
                    <span className="text-xs text-muted-foreground">Tokens</span>
                </div>
            </div>
            <div className="flex items-center gap-4 text-xs mt-2">
                <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span>Remaining</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    <span>Used</span>
                </div>
            </div>

            <Button variant="outline" className="mt-4">
              <Plus className="mr-2 h-4 w-4" /> Select a Plan
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-semibold">
              Add your team members&apos; email address to start collaborating. ✨
            </h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center -space-x-2 mb-4">
              <Image src="https://i.pravatar.cc/150?img=1" width={40} height={40} alt="User 1" className="rounded-full border-2 border-background" />
              <Image src="https://i.pravatar.cc/150?img=2" width={40} height={40} alt="User 2" className="rounded-full border-2 border-background" />
              <Image src="https://i.pravatar.cc/150?img=3" width={40} height={40} alt="User 3" className="rounded-full border-2 border-background" />
            </div>
            <div className="relative">
              <Input placeholder="email address" />
              <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <ChevronDown className="h-4 w-4 rotate-270" />
              </Button>
            </div>
            <Button className="w-full mt-2">Invite Friends</Button>
          </CardContent>
        </Card>
      </div>

       <div className="mt-6">
        <h2 className="text-xl font-bold">Recently Launched</h2>
        <Tabs defaultValue="documents" className="mt-4">
          <TabsList>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="templates">Favorite Templates</TabsTrigger>
          </TabsList>
          <TabsContent value="documents">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground">No documents yet.</p>
              </CardContent>
            </Card>
          </TabsContent>
           <TabsContent value="templates">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground">No favorite templates yet.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

    </div>
  );
}
