import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import FileSummarizationForm from '@/components/tools/file-summarization-form';
import { Bot, FileText, Languages, PenLine } from 'lucide-react';

const otherTools = [
  { title: "Text to PDF", icon: <FileText className="h-6 w-6" />, description: "Convert your text into a downloadable PDF document." },
  { title: "Essay / Report Generator", icon: <PenLine className="h-6 w-6" />, description: "Generate essays or reports from a text prompt or file." },
  { title: "Citation Generator", icon: <Bot className="h-6 w-6" />, description: "Create citations in APA, MLA, and other styles." },
  { title: "Multi-language Summarization", icon: <Languages className="h-6 w-6" />, description: "Summarize text and get the output in your chosen language." },
];

export default function DocumentToolsPage() {
  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-headline font-bold text-primary">File &amp; Document Tools</h1>
        <p className="text-muted-foreground mt-2">A powerful suite of tools to manage your documents effectively.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <FileSummarizationForm />
        </div>
        <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-headline font-semibold text-primary">More Document Tools</h2>
            {otherTools.map(tool => (
                 <Card key={tool.title} className="bg-muted/30">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-md text-primary">
                            {tool.icon}
                        </div>
                        <div>
                            <CardTitle className="font-headline text-lg">{tool.title}</CardTitle>
                            <CardDescription className="text-sm">{tool.description}</CardDescription>
                        </div>
                    </CardHeader>
                 </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
