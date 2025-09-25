"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  MessageSquare,
  FlaskConical,
  Youtube,
  FileJson,
  Eye,
  PenSquare,
  ScanSearch,
  BookCopy,
  Wand2,
  ListTodo,
  Code,
  ImageIcon,
  Clapperboard,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const studyTools = [
  { href: "/dashboard/document-tools", label: "AI Study Tools", icon: BookOpen },
  { href: "#", label: "24/7 AI Teachers", icon: MessageSquare },
  { href: "#", label: "Project Topic Generator", icon: FlaskConical },
  { href: "#", label: "AI YouTube", icon: Youtube },
  { href: "#", label: "AI File Chat", icon: FileJson },
  { href: "#", label: "AI Vision", icon: Eye },
  { href: "#", label: "AI Editor", icon: PenSquare },
  { href: "#", label: "AI Detector", icon: ScanSearch },
  { href: "#", label: "AI Plagiarism", icon: BookCopy },
  { href: "#", label: "AI Article Wizard", icon: Wand2 },
  { href: "#", label: "SEO Tool", icon: ListTodo },
  { href: "#", label: "AI Code", icon: Code },
];

const imageTools = [
    { href: "#", label: "AI Image", icon: ImageIcon },
    { href: "#", label: "AI Video", icon: Clapperboard }
];


export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 bg-card border-r flex flex-col">
        <div className="h-16 border-b px-6 flex items-center justify-between">
            <div className="flex items-center">
                <div className="w-8 h-8 bg-primary rounded-lg mr-2"></div>
                <h1 className="text-lg font-bold">Student AI</h1>
            </div>
            <Button variant="ghost" size="icon">
                <ChevronLeft className="h-5 w-5" />
            </Button>
        </div>
      <nav className="flex-1 p-4 space-y-4 overflow-y-auto">
        <div>
            <h2 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">User</h2>
            <ul className="space-y-1">
                <li>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </Link>
                </li>
                <li>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <FileText className="h-5 w-5" />
                        <span>Documents</span>
                    </Link>
                </li>
            </ul>
        </div>
        <div>
          <h2 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Study Tools</h2>
          <ul className="space-y-1">
            {studyTools.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors",
                    pathname === item.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Image and Studio Tools</h2>
          <ul className="space-y-1">
            {imageTools.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors",
                    pathname === item.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
