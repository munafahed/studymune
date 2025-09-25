import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="text-center py-20 px-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-4">
            Welcome to Scholar Suite
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Your all-in-one platform for academic productivity. From summarizing files to generating presentations, we've got the tools to help you succeed.
          </p>
          <Link href="/dashboard" className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-primary text-primary-foreground font-medium shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </section>
        <section className="py-16 bg-secondary/50 px-4">
            <div className="container mx-auto">
                <Image 
                    src="https://picsum.photos/seed/dashboard/1200/800"
                    alt="Scholar Suite Dashboard Preview"
                    width={1200}
                    height={800}
                    className="rounded-lg shadow-2xl"
                    data-ai-hint="dashboard preview"
                />
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
