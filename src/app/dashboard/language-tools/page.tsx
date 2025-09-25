import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LanguageToolsPage() {
  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-headline font-bold text-primary">Language & Communication Tools</h1>
        <p className="text-muted-foreground mt-2">Refine your writing with our unified language tool.</p>
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>This section is under construction. Check back later for our powerful language tools!</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
