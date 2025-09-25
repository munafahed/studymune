import Link from "next/link";
import { ArrowUpRight, CheckCircle, Users, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";

export default function DashboardPage() {
  const tokensUsed = 45;
  const totalTokens = 100;
  const tokenPercentage = (tokensUsed / totalTokens) * 100;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex!</h1>
        <p className="text-muted-foreground">Here&apos;s a quick overview of your academic workspace.</p>
      </div>

      <div className="relative rounded-xl bg-gradient-to-tr from-primary/20 to-accent/20 p-8 overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold">Explore Our New AI Tools!</h2>
          <p className="text-muted-foreground mt-2 max-w-lg">
            Boost your productivity with our latest features, including AI-powered summarization and citation generation.
          </p>
          <Button className="mt-4">Learn More</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Premium</div>
            <p className="text-xs text-muted-foreground">
              Unlimited access to all tools.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+5</div>
             <p className="text-xs text-muted-foreground">
              Invite more to collaborate.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
             <p className="text-xs text-muted-foreground">
              Across all tools this month.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tokens Used</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tokensUsed} / {totalTokens}</div>
             <p className="text-xs text-muted-foreground mb-2">
              You&apos;ve used {tokenPercentage}% of your tokens.
            </p>
            <Progress value={tokenPercentage} className="h-2" />
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>Invite Your Team</CardTitle>
            <CardDescription>
              Collaborate on projects by inviting your classmates or team members.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center -space-x-2 mb-4">
              <Image src="https://i.pravatar.cc/150?img=1" width={40} height={40} alt="User 1" className="rounded-full border-2 border-background" />
              <Image src="https://i.pravatar.cc/150?img=2" width={40} height={40} alt="User 2" className="rounded-full border-2 border-background" />
              <Image src="https://i.pravatar.cc/150?img=3" width={40} height={40} alt="User 3" className="rounded-full border-2 border-background" />
            </div>
            <Button>
              Invite a member <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
    </div>
  )
}
