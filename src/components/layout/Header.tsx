"use client";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import React from "react";

const navLinks = [
  { href: "/#calculator", label: "Calculator", isAnchor: true },
  { href: "/history", label: "History" },
  { href: "/methodology", label: "Methodology" },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const NavLinkItems = () => (
    <>
      {navLinks.map((link) => {
        const isActive = link.isAnchor ? pathname === '/' : pathname === link.href;
        return (
          <Link 
            key={link.href}
            href={link.href} 
            onClick={() => isSheetOpen && setIsSheetOpen(false)}
            className={cn(
              "transition-colors hover:text-primary",
              isActive ? "text-primary font-semibold" : "text-muted-foreground",
            )}
          >
            {link.label}
          </Link>
        )
      })}
       <a href="https://github.com/firebase/studio-extra-sauce" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          GitHub
        </a>
    </>
  );
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" aria-label="Homepage">
          <Logo />
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <NavLinkItems />
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
           <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Open Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="pt-12">
                    <SheetHeader>
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-6 text-lg font-medium">
                        <NavLinkItems />
                    </nav>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
