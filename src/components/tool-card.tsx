import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

type ToolCardProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  imageUrl?: string;
  imageHint?: string;
};

export default function ToolCard({ title, description, href, icon, imageUrl, imageHint }: ToolCardProps) {
  return (
    <Link href={href} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        {imageUrl && (
          <div className="overflow-hidden h-48 relative">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={imageHint}
            />
          </div>
        )}
        <CardHeader className="flex-row items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
                {icon}
            </div>
            <div>
                <CardTitle className="font-headline text-xl">{title}</CardTitle>
            </div>
        </CardHeader>
        <CardContent>
          <CardDescription>{description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
