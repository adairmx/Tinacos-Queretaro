import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import CitySelector from "@/components/sections/CitySelector";
import logo from "@assets/Logo-Monster-sin-fondo_1766172236864.webp";

import { useQuery } from "@tanstack/react-query";
import type { SiteSettings } from "@shared/schema";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/settings"],
  });

  const siteTitle = settings?.title || "MonsterCo";
  const siteDescription = settings?.description || "Lavado de tinacos y cisternas";

  const links = [
    { name: "Inicio", href: "/#home" },
    { name: "Servicios", href: "/#services" },
    { name: "Zonas", href: "/#zones" },
    { name: "Precios", href: "/#pricing" },
    { name: "Blog", href: "/blog" },
    { name: "Contacto", href: "/#contact" },
  ];

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "#");
      if (location.pathname === "/") {
        // Already on home page, just scroll
        const element = document.querySelector(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // Navigate to home page then scroll
        navigate("/");
        // Give time for navigation to happen before scrolling
        setTimeout(() => {
          const element = document.querySelector(targetId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    } else {
      // Regular navigation (e.g. /blog)
      navigate(href);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        <Link to="/" className="flex shrink-0 items-center gap-2 sm:gap-3 min-h-11 hover:opacity-90 transition-opacity">
            <img 
              src={logo} 
              alt={`${siteTitle} - Lavado de Tinacos en Querétaro`} 
              className="h-8 sm:h-10 w-auto object-contain"
              width="40"
              height="40"
              loading="eager"
            />
            <div className="flex w-min flex-col sm:w-auto">
                <span className="font-brand font-black text-2xl sm:text-4xl text-black leading-none tracking-wide whitespace-nowrap" style={{ WebkitTextStroke: "1px hsl(var(--primary))" }}>
                    {siteTitle}
                </span>
                <span className="text-[0.6rem] sm:text-xs font-bold text-black uppercase tracking-wider leading-tight">
                    {siteDescription}
                </span>
            </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          <CitySelector />
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavigation(e, link.href)}
              className="inline-flex min-h-11 items-center text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <Button className="min-h-11 bg-accent hover:bg-accent/90 text-slate-950 font-bold" asChild>
            <a href="/#contact" onClick={(e) => handleNavigation(e, "/#contact")}>
              Cotizar Ahora
            </a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex min-w-0 flex-1 items-center justify-end gap-1">
          <CitySelector />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 -mr-1.5" aria-label="Abrir menú">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-1 mt-8">
                <div className="pb-3 mb-2 border-b">
                  <span className="text-xs text-muted-foreground font-semibold block mb-2">Tu Ciudad:</span>
                  <CitySelector className="w-full" />
                </div>
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavigation(e, link.href)}
                    className="flex min-h-11 items-center text-lg font-medium hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="mt-3 min-h-11 bg-accent hover:bg-accent/90 text-slate-950 font-bold w-full" asChild>
                  <a href="/#contact" onClick={(e) => handleNavigation(e, "/#contact")}>
                    Cotizar Ahora
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
