import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '../theme-toggle';

const StudyMuneLogo = () => (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
        <path d="M6 26V9.5C6 8.16667 6.41667 7.04167 7.25 6.125C8.08333 5.20833 9.16667 4.75 10.5 4.75H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26 26V9.5C26 8.16667 25.5833 7.04167 24.75 6.125C23.9167 5.20833 22.8333 4.75 21.5 4.75H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 26C11 24.8333 11.25 23.9167 11.75 23.25C12.25 22.5833 13.0417 22.125 14.125 21.875C15.2083 21.625 16.3333 21.625 17.5 21.875C18.6667 22.125 19.625 22.5833 20.375 23.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 11H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <StudyMuneLogo />
            <span className="font-bold text-lg font-headline">StudyMune</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-primary text-primary/80 font-semibold">Home</Link>
            <Link href="#" className="transition-colors hover:text-primary text-foreground/60">Pricing</Link>
            <Link href="#" className="transition-colors hover:text-primary text-foreground/60">About</Link>
            <Link href="#" className="transition-colors hover:text-primary text-foreground/60">Contact</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="#">Log In</Link>
            </Button>
            <Button asChild className="bg-red-700 hover:bg-red-800 text-white">
              <Link href="#">Sign Up</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
