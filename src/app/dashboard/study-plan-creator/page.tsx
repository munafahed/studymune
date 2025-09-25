import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ComingSoonPage() {
  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Coming Soon!</CardTitle>
          <CardDescription>This tool is under construction. Please check back later.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
