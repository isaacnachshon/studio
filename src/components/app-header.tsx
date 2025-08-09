"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  UserCircle,
  LogOut,
  Menu,
  Wind,
  BrainCircuit,
  PersonStanding,
  MessagesSquare,
  HelpCircle,
  LayoutDashboard,
  ShieldQuestion,
  Siren,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LogoIcon } from "./logo-icon";
import { EmergencyButton } from "./emergency-button";

const navLinks = [
  { href: "/dashboard", label: "מסך הבית", icon: LayoutDashboard },
  { href: "/dashboard/breathing", label: "תרגילי נשימה", icon: Wind },
  { href: "/dashboard/meditation", label: "מדיטציה", icon: BrainCircuit },
  { href: "/dashboard/yoga", label: "יוגה", icon: PersonStanding },
  { href: "/dashboard/chat", label: "שיחה פתוחה", icon: MessagesSquare },
  { href: "/dashboard/rights", label: "זכויות ומידע", icon: ShieldQuestion },
  { href: "/dashboard/support", label: "תמיכה בחרדה", icon: HelpCircle },
];

export function AppHeader() {
  const pathname = usePathname();

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn("flex items-center gap-4 text-sm font-medium text-muted-foreground", className)}>
      {navLinks.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "transition-colors hover:text-foreground",
            pathname === href && "text-foreground font-semibold",
            "flex items-center gap-2"
          )}
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/dashboard" className="mr-6 flex items-center space-x-2">
            <LogoIcon className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">דבר איתי אחי</span>
          </Link>
          <div className="hidden md:flex">
            <NavLinks />
          </div>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">פתח תפריט</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <Link href="/dashboard" className="mb-8 flex items-center gap-2">
                <LogoIcon className="h-6 w-6 text-primary" />
                <span className="font-bold">דבר איתי אחי</span>
              </Link>
              <NavLinks className="flex-col items-start gap-6 text-lg" />
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
            <EmergencyButton isHeaderButton={true} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://placehold.co/100x100/FFB6C1/333333.png" alt="User avatar" data-ai-hint="person face" />
                  <AvatarFallback>YN</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">יוסי כהן</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    yosi@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile">
                  <UserCircle className="mr-2 h-4 w-4" />
                  <span>פרופיל</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>התנתקות</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
