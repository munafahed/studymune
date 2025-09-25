import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="text-center py-20 px-4 bg-secondary/30">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-4">
            Welcome to Scholar Suite
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Your all-in-one platform for academic productivity. From summarizing files to generating presentations, we've got the tools to help you succeed.
          </p>
          <Button asChild size="lg">
            <Link href="/dashboard">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>
        <section className="py-16 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-4xl font-bold">A Glimpse of Our Tools</h2>
                    <p className="text-muted-foreground mt-2">The right tools to streamline your academic journey.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                        <h3 className="text-xl font-bold text-primary mb-2">AI Summarizer</h3>
                        <p className="text-muted-foreground">Condense long documents into key points instantly.</p>
                    </div>
                    <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                        <h3 className="text-xl font-bold text-primary mb-2">Citation Generator</h3>
                        <p className="text-muted-foreground">Create accurate citations in APA, MLA, and more.</p>
                    </div>
                    <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                        <h3 className="text-xl font-bold text-primary mb-2">Presentation AI</h3>
                        <p className="text-muted-foreground">Generate complete presentations from your notes.</p>
                    </div>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
