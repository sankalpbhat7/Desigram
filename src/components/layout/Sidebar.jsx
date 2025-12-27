"use client";

import Link from "next/link";
import { Home, Search, PlusSquare, Heart, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LogoIcon } from "@/components/ui/Logo";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", icon: Home, href: "/" },
    { label: "Search", icon: Search, href: "/search" },
    { label: "Create", icon: PlusSquare, href: "/create" },
    { label: "Notifications", icon: Heart, href: "/notifications" },
    { label: "Profile", icon: User, href: "/profile" },
  ];

  return (
    <aside className="bg-background fixed top-0 left-0 z-40 h-screen w-16 border-r transition-all md:w-64">
      <div className="flex h-full flex-col justify-between px-3 py-4 md:px-6">
        <div>
          <div className="mb-8 flex items-center justify-center gap-2 md:justify-start">
            <LogoIcon className="h-8 w-8" />
            <h1 className="hidden text-2xl font-bold md:block">Desigram</h1>
            <div className="block text-2xl font-bold md:hidden">DG</div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 rounded-md p-3 transition-all duration-200 hover:scale-105 hover:font-bold",
                  pathname === item.href
                    ? "text-foreground font-bold bg-secondary/50"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-6 w-6" />
                <span className="hidden text-base md:block">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
