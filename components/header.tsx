"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  LayoutDashboard,
  Calendar,
  PanelLeft,
  Settings,
  User,
  LogOut,
  Menu,
  Monitor,
  Image,
} from "lucide-react";

const mainNavItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    title: "Eventi",
    href: "/events",
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    title: "Grafica",
    href: "/graphics",
    icon: <Image className="h-5 w-5" />,
  },
  {
    title: "CasparCG",
    href: "/casparcg",
    icon: <Monitor className="h-5 w-5" />,
  },
  {
    title: "Playout",
    href: "/playout",
    icon: <PanelLeft className="h-5 w-5" />,
  },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Verifica se l'utente è loggato
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/user");
        if (response.ok) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error("Errore nel controllo dell'autenticazione:", error);
      }
    };

    checkAuth();
  }, []);

  // Gestione logout
  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (response.ok) {
        window.location.href = "/login";
      }
    } catch (error) {
      console.error("Errore durante il logout:", error);
    }
  };

  return (
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="container flex h-16 items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="font-bold text-xl">BoxeManager</span>
            </Link>
            <nav className="flex items-center space-x-4 lg:space-x-6">
              {mainNavItems.map((item) => (
                  <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                          "flex items-center text-sm font-medium transition-colors hover:text-primary",
                          pathname === item.href
                              ? "text-foreground"
                              : "text-muted-foreground"
                      )}
                  >
                    {item.icon}
                    <span className="ml-2">{item.title}</span>
                  </Link>
              ))}
            </nav>
          </div>

          <Button
              variant="ghost"
              className="flex md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>

          <div className="flex flex-1 items-center justify-end">
            {isLoggedIn ? (
                <nav className="flex items-center">
                  <Link href="/settings" className="mr-2">
                    <Button variant="ghost" size="icon">
                      <Settings className="h-5 w-5" />
                      <span className="sr-only">Impostazioni</span>
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                    <span className="sr-only">Logout</span>
                  </Button>
                </nav>
            ) : (
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    Accedi
                  </Button>
                </Link>
            )}
          </div>
        </div>

        {isMobileMenuOpen && (
            <div className="container pb-3 md:hidden">
              <nav className="flex flex-col space-y-3">
                {mainNavItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center rounded-md px-2 py-1 text-sm font-medium",
                            pathname === item.href
                                ? "bg-primary/10 text-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.icon}
                      <span className="ml-2">{item.title}</span>
                    </Link>
                ))}
              </nav>
            </div>
        )}
      </header>
  );
}