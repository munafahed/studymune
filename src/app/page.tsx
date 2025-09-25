import ToolCard from '@/components/tool-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BookText, Clapperboard, FileText, Languages, Presentation, Zap } from 'lucide-react';
import Link from 'next/link';

const toolGroups = [
  {
    title: 'File & Document Tools',
    description: 'Summarize, convert, and generate documents with ease.',
    href: '/dashboard/document-tools',
    icon: <FileText className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'document-tools'),
  },
  {
    title: 'Study & Learning Tools',
    description: 'Create quizzes, flashcards, and study plans to ace your exams.',
    href: '/dashboard/study-tools',
    icon: <BookText className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'study-tools'),
  },
  {
    title: 'Video & Audio Tools',
    description: 'Transcribe lectures and summarize audio content effortlessly.',
    href: '/dashboard/video-audio-tools',
    icon: <Clapperboard className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'video-audio-tools'),
  },
  {
    title: 'Presentation & Content',
    description: 'Generate presentations and design beautiful slides in minutes.',
    href: '/dashboard/presentation-tools',
    icon: <Presentation className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'presentation-tools'),
  },
  {
    title: 'Language & Communication',
    description: 'Correct grammar, rewrite text, and translate between languages.',
    href: '/dashboard/language-tools',
    icon: <Languages className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'language-tools'),
  },
  {
    title: 'Productivity & Automation',
    description: 'Automate your workflow with content schedulers and format converters.',
    href: '/dashboard/productivity-tools',
    icon: <Zap className="w-8 h-8" />,
    image: PlaceHolderImages.find((img) => img.id === 'productivity-tools'),
  },
];

export default function Home() {
  return (
    <div className="w-full">
      <section className="text-center py-20 px-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-4">
          Welcome to Scholar Suite
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Your all-in-one platform for academic productivity. From summarizing files to generating presentations, we've got the tools to help you succeed.
        </p>
        <Link href="/dashboard/document-tools" className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-primary text-primary-foreground font-medium shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>

      <section className="py-16 bg-secondary/50 px-4">
        <div className="container mx-auto">
          <h2 className="font-headline text-4xl font-bold text-center mb-12 text-primary">
            Explore Our Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {toolGroups.map((group) => (
              <ToolCard
                key={group.title}
                title={group.title}
                description={group.description}
                href={group.href}
                icon={group.icon}
                imageUrl={group.image?.imageUrl}
                imageHint={group.image?.imageHint}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
