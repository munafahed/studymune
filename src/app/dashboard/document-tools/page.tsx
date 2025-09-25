"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Search,
  ChevronDown,
  Star,
  FileText,
  BookOpen,
  Type,
  Globe,
  Briefcase,
  GraduationCap,
  FlaskConical,
  Paperclip,
  Lightbulb,
  Shield,
  Palette,
  Megaphone,
  Hash,
  MessageSquare,
  Quote,
  Zap,
  Languages,
  Combine,
  ScanSearch,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

const AiWriterToolCard = ({
  icon,
  title,
  description,
  isFavorite,
  href
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  isFavorite: boolean;
  href: string;
}) => {
  const [favorite, setFavorite] = useState(isFavorite);

  return (
    <Link href={href} className="group block h-full">
        <Card className="hover:shadow-lg transition-shadow h-full">
        <CardHeader>
            <div className="flex justify-between items-start">
                <Avatar className="mb-4 bg-secondary">
                    <AvatarFallback className="bg-transparent text-primary">{icon}</AvatarFallback>
                </Avatar>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                        e.preventDefault();
                        setFavorite(!favorite)
                    }}
                    className="w-8 h-8"
                >
                    <Star className={`w-5 h-5 ${favorite ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                </Button>
            </div>
            <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <CardDescription>{description}</CardDescription>
        </CardContent>
        </Card>
    </Link>
  );
};


const categories = [
    "All", "Favorite", "Writing & Content", "Website", "UPSC", 
    "Travel & Lifestyle", "Scholarship", "Research / PhD", 
    "Job Search", "IIT-JEE", "IELTS", "GMAT", "Entertainment", 
    "Email", "Business", "Academic & Education"
];

const tools = [
    { id: 'summarize', href: '/dashboard/summarize', icon: <FileText className="w-6 h-6" />, title: 'Summarize Text', description: 'Effortlessly condense large text into shorter summaries. Save time and increase productivity.', category: 'Writing & Content', isFavorite: true },
    { id: 'article', href: '/dashboard/essay-generator', icon: <BookOpen className="w-6 h-6" />, title: 'Article Generator', description: 'Instantly create unique articles on any topic. Boost engagement, improve SEO, and save time.', category: 'Writing & Content', isFavorite: false },
    { id: 'multi-language-summary', href: '/dashboard/multi-language-summary', icon: <Languages className="w-6 h-6" />, title: 'Multi-language Summary', description: 'Summarize text from one language to another.', category: 'Writing & Content', isFavorite: false },
    { id: 'language-tools', href: '/dashboard/language-tools', icon: <Combine className="w-6 h-6" />, title: 'Unified Language Tools', description: 'Grammar check, rewrite, or translate text.', category: 'Writing & Content', isFavorite: false },
    { id: 'ai_detector', href: '/dashboard/ai-detector', icon: <ScanSearch className="w-6 h-6" />, title: 'AI Detector', description: 'Analyze text to determine the probability of AI-generated content.', category: 'Academic & Education', isFavorite: true },
    { id: 'regenerate_text', href: '/dashboard/regenerate-text', icon: <Wand2 className="w-6 h-6" />, title: 'Regenerate Text', description: 'Rewrite text to sound more natural and human-like.', category: 'Writing & Content', isFavorite: true },
    { id: 'product_name', href: '#', icon: <Type className="w-6 h-6" />, title: 'Product Name Generator', description: 'Create catchy product names with ease. Attract customers and boost sales effortlessly.', category: 'Business', isFavorite: false },
    { id: 'blog_post', href: '#', icon: <Megaphone className="w-6 h-6" />, title: 'Blog Post Ideas', description: 'Unlock your creativity with unique blog post ideas. Generate endless inspiration and take your content to the next level.', category: 'Writing & Content', isFavorite: true },
    { id: 'instagram_captions', href: '#', icon: <Palette className="w-6 h-6" />, title: 'Instagram Captions', description: 'Elevate your Instagram game with captivating captions. Generate unique captions that engage followers and increase your reach.', category: 'Social Media', isFavorite: false },
    { id: 'instagram_hashtags', href: '#', icon: <Hash className="w-6 h-6" />, title: 'Instagram Hashtags', description: 'Boost your Instagram reach with relevant hashtags. Generate optimal, trending hashtags and increase your visibility.', category: 'Social Media', isFavorite: true },
    { id: 'paragraph_generator', href: '#', icon: <MessageSquare className="w-6 h-6" />, title: 'Paragraph Generator', description: 'Generate a paragraph with keywords and description. Never struggle with writer\'s block again. Generate flawless paragraphs that captivate readers.', category: 'Writing & Content', isFavorite: false },
    { id: 'faq_generator', href: '#', icon: <Quote className="w-6 h-6" />, title: 'FAQ Generator (All Datas)', description: 'Quickly create helpful FAQs. Our bi-powered generator provides custom responses to common questions in seconds.', category: 'Business', isFavorite: false },
];


export default function DocumentToolsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredTools = tools.filter(tool => {
        if (activeCategory === "All") return true;
        if (activeCategory === "Favorite") return tool.isFavorite;
        // A simple check, can be expanded for more complex category mapping
        return tool.category === activeCategory || (activeCategory === "Academic & Education" && ['Writing & Content', 'Research / PhD'].includes(tool.category));
    });

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 bg-background">
      <div className="mb-6">
        <Button variant="link" className="text-muted-foreground p-0 h-auto" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mt-2">AI Writer</h1>
        <p className="text-muted-foreground">Text Generator & AI Copywriting Assistant</p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {categories.map((category) => (
            <Button 
                key={category} 
                variant={activeCategory === category ? 'secondary' : 'ghost'}
                onClick={() => setActiveCategory(category)}
                className="rounded-full"
            >
                {category}
            </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTools.map((tool) => (
            <AiWriterToolCard
                key={tool.id}
                href={tool.href}
                icon={tool.icon}
                title={tool.title}
                description={tool.description}
                isFavorite={tool.isFavorite}
            />
        ))}
      </div>
    </div>
  );
}
