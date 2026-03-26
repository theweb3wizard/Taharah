"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Github } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Link href="/report" passHref>
              <Button>
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </Link>
             <a href="https://github.com/firebase/studio-extra-sauce" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon">
                <Github />
              </Button>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
